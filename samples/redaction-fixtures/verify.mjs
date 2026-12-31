#!/usr/bin/env node
/**
 * 本地校验 samples/redaction-fixtures 里的脱敏样张。
 *
 * 运行（在工作区根目录，Node >= 24 直接跑 TypeScript 源码）：
 *   node samples/redaction-fixtures/verify.mjs
 *
 * 做两件事：
 *   1. 用发送前层 scanDraft 扫每份文件，核对默认勾选 / 未勾选的类别计数是否与 manifest.json 一致；
 *   2. 用出网层 Masker.maskJSON 把整份文件当一条 user message，核对命中数与类别。
 * 全程只在本机跑，不发任何网络请求，也不打印任何原始敏感值。
 *
 * 注意：manifest 是当前版本检测器的基线快照，不是「正确答案」。规则改动后计数可能有意变化；
 * 不一致时看差异，别直接改快照了事。
 */
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { randomBytes } from 'node:crypto'
import { fileURLToPath } from 'node:url'

import { scanDraft } from '../../src/client/detector/engine.ts'
import { buildReplacement } from '../../src/client/detector/replace.ts'
import { DEFAULT_CATEGORIES, categoriesWith } from '../../src/shared/categories.ts'
import { Masker } from '../../src/gateway/redact/mask.ts'
import { ValueTable } from '../../src/gateway/redact/known.ts'

const here = path.dirname(fileURLToPath(import.meta.url))
const manifest = JSON.parse(readFileSync(path.join(here, 'manifest.json'), 'utf8'))
const dictionary = JSON.parse(readFileSync(path.join(here, manifest.dictionaryFile), 'utf8'))
const words = dictionary.map((entry) => entry.value)

const options = { categories: DEFAULT_CATEGORIES, highEntropy: 'hint', dictionary }
let failures = 0
let warnings = 0

function countByCategory(hits) {
  const out = {}
  for (const hit of hits) out[hit.category] = (out[hit.category] ?? 0) + 1
  return out
}
function stable(value) {
  return JSON.stringify(Object.fromEntries(Object.entries(value).sort(([a], [b]) => a.localeCompare(b))))
}
function same(actual, expected) {
  return stable(actual) === stable(expected)
}
function fmt(counts) {
  const entries = Object.entries(counts).sort(([a], [b]) => a.localeCompare(b))
  return entries.length === 0 ? '—' : entries.map(([k, n]) => `${k}×${n}`).join(' ')
}
function noteFailure(name, message) {
  failures += 1
  console.log(`  ✗ ${name}：${message}`)
}

console.log('dsh-glassgate 脱敏样张 — 本机校验（不联网）\n')

for (const item of manifest.files) {
  const text = readFileSync(path.join(here, item.file), 'utf8')
  const hits = scanDraft(text, options)
  const checked = hits.filter((h) => h.defaultChecked)
  const unchecked = hits.filter((h) => !h.defaultChecked)
  const checkedBy = countByCategory(checked)
  const uncheckedBy = countByCategory(unchecked)

  console.log(`${item.file} — ${item.scene}`)

  if (same(checkedBy, item.clientChecked)) {
    console.log(`  ✓ 发送前层默认勾选 ${checked.length} 条：${fmt(checkedBy)}`)
  } else {
    noteFailure('发送前层默认勾选', `实际 ${fmt(checkedBy)}，基线 ${fmt(item.clientChecked)}`)
  }
  if (same(uncheckedBy, item.clientUnchecked)) {
    console.log(`  ✓ 发送前层默认未勾选 ${unchecked.length} 条：${fmt(uncheckedBy)}`)
  } else {
    noteFailure('发送前层默认未勾选', `实际 ${fmt(uncheckedBy)}，基线 ${fmt(item.clientUnchecked)}`)
  }

  // 用发送前层的真实替换逻辑做事后检查：默认勾选的命中是否都被换成了占位符。
  const { text: redacted, replacements } = buildReplacement(text, checked, {
    style: 'placeholder',
    numberPlaceholders: true,
  })
  if (replacements.length !== checked.length) {
    noteFailure('发送前层替换', `replacement 数 ${replacements.length} ≠ 命中数 ${checked.length}`)
  }
  const emptyPreview = replacements.filter((r) => r.preview.length === 0).length
  if (emptyPreview > 0) noteFailure('发送前层替换', `${emptyPreview} 条替换文本为空`)

  // 同一命中值可能在同一文件里有未检测到的重复出现（典型：无标签的姓名）。
  // 这里如实报告「替换后还看得到的原值」，但不判失败 —— 这正是语义识别的边界。
  const serialized = JSON.stringify(redacted)
  const left = checked.filter((h) => serialized.includes(JSON.stringify(h.value).slice(1, -1)))
  if (left.length > 0) {
    warnings += 1
    console.log(`  ⚠ 发送前层替换后仍出现 ${left.length} 个已命中的原值（多为无标签重复）：${fmt(countByCategory(left))}`)
  }
  const againChecked = scanDraft(redacted, options).filter((h) => h.defaultChecked)
  if (againChecked.length > 0) {
    warnings += 1
    console.log(`  ⚠ 替换后复扫又出现 ${againChecked.length} 条默认勾选：${fmt(countByCategory(againChecked))}（占位符被赋值类规则二次命中，不是原值泄露）`)
  }

  // 出网层：整段文件文本当 user message 的 JSON 请求体。
  const masker = new Masker(randomBytes(32), new ValueTable(5000), {
    categories: categoriesWith(true),
    words,
    protectEnvBlock: true,
    protectTools: true,
    shape: false,
    maskKeys: true,
    context: true,
  })
  const body = JSON.stringify({ model: 'deepseek-chat', messages: [{ role: 'user', content: text }] })
  const result = masker.maskJSON(body, 'api.deepseek.com')
  if (result === null) {
    noteFailure('出网层', 'maskJSON 没有认出这是模型请求')
    continue
  }
  const kinds = {}
  for (const h of result.hits) kinds[h.kind] = (kinds[h.kind] ?? 0) + 1
  if (result.n !== item.gatewayHits || !same(kinds, item.gatewayKinds)) {
    noteFailure('出网层', `实际 ${result.n} 条 ${fmt(kinds)}，基线 ${item.gatewayHits} 条 ${fmt(item.gatewayKinds)}`)
  } else {
    console.log(`  ✓ 出网层命中 ${result.n} 条：${fmt(kinds)}`)
  }
  if (result.n > 0) {
    try {
      JSON.parse(result.text)
    } catch {
      noteFailure('出网层', 'maskJSON 输出不是合法 JSON')
    }
  }

  // 发送前层已经命中、但出网层输出中仍然原样可见的值。只提示，不判失败：
  // 两层规则本来就不同（例如网关不跑 IBAN / 高熵 finder），而且没有标签的重复值也属于语义边界。
  const gatewayLeft = checked.filter((h) => result.text.includes(JSON.stringify(h.value).slice(1, -1)))
  if (gatewayLeft.length > 0) {
    warnings += 1
    console.log(`  ⚠ 出网层输出仍含 ${gatewayLeft.length} 个发送前层已勾选的原值：${fmt(countByCategory(gatewayLeft))}`)
  }
  console.log('')
}

if (failures > 0) {
  console.log(`结果：${failures} 项与 manifest 基线不一致；另 ${warnings} 条观察项。`)
  process.exitCode = 1
} else {
  console.log(`结果：全部与 manifest 基线一致；另 ${warnings} 条观察项（⚠ 不是失败，见上方说明）。`)
}
console.log('提示：⚠ 观察项是样张暴露的现有边界（两层规则差异 / 语义识别边界 / 占位符二次命中），不改变基线核对结果。')
