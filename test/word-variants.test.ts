import test from 'node:test'
import assert from 'node:assert/strict'
import { randomBytes } from 'node:crypto'

import { ValueTable } from '../src/gateway/redact/known.ts'
import { Masker, type MaskOptions } from '../src/gateway/redact/mask.ts'
import { Restorer } from '../src/gateway/redact/restore.ts'
import { wordSpans } from '../src/gateway/redact/find.ts'

const noRules: MaskOptions = { secrets: false, personal: false, protectEnvBlock: true, protectTools: true }

function setup(words: string[]) {
  const table = new ValueTable(500)
  const masker = new Masker(randomBytes(32), table, { ...noRules, words })
  return { table, masker, restorer: new Restorer(table) }
}

test('word matching folds case and separator variants, and one placeholder comes back as the word', () => {
  const { table, masker, restorer } = setup(['星海支付', 'Xinghai Pay'])
  const text = 'A 星海支付 B 星海 支付 C 星海-支付 D XinghaiPay E xinghai pay F XINGHAI_PAY G xinghai-pay H Xinghai.Pay'
  const out = masker.maskText(text)
  assert.equal(out.n, 8)
  const ph = out.text.match(/⟦DSH_REDACTED:TERM_[a-z2-7]{8}⟧/g) ?? []
  assert.equal(ph.length, 8)
  assert.equal(new Set(ph).size, 2)
  assert.ok(!/星海|xinghai|Xinghai|XINGHAI/i.test(out.text))
  assert.deepEqual(new Set(ph.map((p) => table.get(p))), new Set(['星海支付', 'Xinghai Pay']))
  assert.equal(restorer.restoreText(out.text), 'A 星海支付 B 星海支付 C 星海支付 D Xinghai Pay E Xinghai Pay F Xinghai Pay G Xinghai Pay H Xinghai Pay')
})

test('a full-width or differently cased variant matches too; unrelated suffixes do not', () => {
  const { masker } = setup(['Xinghai Pay'])
  assert.equal(masker.maskText('Ｘｉｎｇｈａｉ Ｐａｙ').n, 1)
  assert.equal(masker.maskText('xinghai.com').n, 0)
  assert.equal(masker.maskText('xinghaipayment').n, 1) // still no word boundary, like before
})

test('wordSpans reports the span in the original text', () => {
  const s = '前 星海 支付 后'
  const [hit] = wordSpans(s, ['星海支付'])
  assert.ok(hit)
  assert.equal(s.slice(hit.start, hit.end), '星海 支付')
  assert.equal(hit.term, '星海支付')
})
