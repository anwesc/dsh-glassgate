/**
 * Cross-layer behaviour of the merge: the glassbox detector's remaining
 * categories as gateway finders, and the two placeholder dialects in one
 * text. Glassbox placeholders (`【手机号】`, `138****8000`) are one-way and
 * must pass the gateway untouched and never come back from its value table;
 * the gateway's own placeholders are restorable and must not be found again
 * by either library.
 */
import test from 'node:test'
import assert from 'node:assert/strict'
import { randomBytes } from 'node:crypto'
import { ValueTable } from '../src/gateway/redact/known.ts'
import { Masker } from '../src/gateway/redact/mask.ts'
import { Restorer } from '../src/gateway/redact/restore.ts'
import { Config, resolveConfig } from '../src/gateway/config.ts'

const WALLET = '0x52908400098527886E0F7030069857D2E4169EE7'
const base = { secrets: true, personal: true, protectEnvBlock: true, protectTools: true }

function masking(options: Record<string, unknown> = {}) {
  const table = new ValueTable(5000)
  return { table, masker: new Masker(randomBytes(32), table, { ...base, ...options }) }
}

test('the glassbox categories the gateway lacks are masked with gateway kinds and restored from its table', () => {
  const { table, masker } = masking()
  const text = `wallet ${WALLET} host 8.8.8.8 香港身份证 A123456A`
  const out = masker.maskText(text)
  assert.equal(out.n, 3)
  assert.deepEqual(out.hits.map((h) => h.kind).sort(), ['CRYPTO', 'IDENTITY', 'NETWORK'])
  assert.match(out.hits.find((h) => h.kind === 'CRYPTO')!.placeholder, /^⟦DSH_REDACTED:CRYPTO_[a-z2-7]{8}⟧$/)
  assert.match(out.hits.find((h) => h.kind === 'NETWORK')!.placeholder, /^⟦DSH_REDACTED:NETWORK_[a-z2-7]{8}⟧$/)
  assert.match(out.hits.find((h) => h.kind === 'IDENTITY')!.placeholder, /^⟦DSH_REDACTED:IDENTITY_[a-z2-7]{8}⟧$/)
  // The reply goes through the same table: these are the gateway's own
  // placeholders, so they are put back.
  assert.equal(new Restorer(table).restoreText(`reply: ${out.text} done`), `reply: ${text} done`)
})

test('masking is idempotent: neither library finds a placeholder again', () => {
  const { masker } = masking()
  const once = masker.maskText(`wallet ${WALLET} host 8.8.8.8 香港身份证 A123456A`)
  const twice = masker.maskText(once.text)
  assert.equal(twice.n, 0)
  assert.equal(twice.text, once.text)
})

test('the composer gate: identity documents follow personal, addresses follow secrets', () => {
  const noPersonal = masking({ personal: false }).masker
  const a = noPersonal.maskText('香港身份证 A123456A host 8.8.8.8')
  assert.equal(a.hits.filter((h) => h.kind === 'IDENTITY').length, 0)
  assert.equal(a.hits.filter((h) => h.kind === 'NETWORK').length, 1)

  const noSecrets = masking({ secrets: false }).masker
  const b = noSecrets.maskText(`香港身份证 A123456A wallet ${WALLET}`)
  assert.equal(b.hits.filter((h) => h.kind === 'NETWORK' || h.kind === 'CRYPTO').length, 0)
  assert.equal(b.hits.filter((h) => h.kind === 'IDENTITY').length, 1)
})

test('glassbox placeholders and mask styles pass the gateway untouched and never restore', () => {
  const { table, masker } = masking()
  const text = '我的手机号【手机号】和邮箱【邮箱】，手机 138****8000'
  const out = masker.maskText(text)
  assert.equal(out.n, 0)
  assert.equal(out.text, text)
  // Not in the gateway's value table, so nothing to put back.
  assert.equal(new Restorer(table).restoreText(out.text), text)
})

test('in one text only the gateway-masked remainder is restored', () => {
  const { table, masker } = masking()
  const out = masker.maskText('联系【手机号】，服务器 8.8.8.8')
  assert.equal(out.n, 1)
  assert.equal(out.hits[0]?.kind, 'NETWORK')
  const restored = new Restorer(table).restoreText(`回复：${out.text}`)
  assert.equal(restored, '回复：联系【手机号】，服务器 8.8.8.8')
  assert.ok(!restored.includes('⟦DSH_REDACTED:'))
})

test('one dictionary: composer.dictionary reaches the gateway as TERM words', () => {
  const parsed = Config!({ composer: { dictionary: [{ value: 'Project Bluebird', category: 'identity', note: '项目' }] } } as never)
  const cfg = resolveConfig(parsed as never)
  assert.deepEqual(cfg.words, ['Project Bluebird'])
  const { table, masker } = masking({ words: cfg.words })
  const out = masker.maskText('the Project Bluebird ships Friday')
  assert.equal(out.n, 1)
  assert.equal(out.hits[0]?.kind, 'TERM')
  assert.equal(out.hits[0]?.by, 'word')
  assert.equal(new Restorer(table).restoreText(out.text), 'the Project Bluebird ships Friday')
})

test('the old words list still works and joins the dictionary without duplicates', () => {
  assert.deepEqual(
    resolveConfig({
      words: ['Acme', 'Acme'],
      composer: { dictionary: [{ value: 'Acme', category: 'dictionary' }, { value: 'Beta', category: 'identity' }] } as never,
    }).words,
    ['Acme', 'Beta'],
  )
  // Malformed dictionary entries are ignored; the legacy list is not.
  assert.deepEqual(
    resolveConfig({
      words: ['Legacy'],
      composer: { dictionary: [{ value: '', category: 'dictionary' }, { value: 'x', category: 'nope' }, 'junk'] } as never,
    }).words,
    ['Legacy'],
  )
})

test('personal data is covered by default, including on the outbound egress layer', () => {
  const cfg = resolveConfig({})
  assert.equal(Object.values(cfg.categories).filter(Boolean).length, 13)
  assert.equal(cfg.personal, true)
  assert.equal(cfg.secrets, true)
  assert.equal(cfg.egressPersonal, true)
})
