import test from 'node:test'
import assert from 'node:assert/strict'
import { randomBytes } from 'node:crypto'

import { defaults, resolveConfig } from '../src/gateway/config.ts'
import { ImagesBlocked, PrivacyEngine } from '../src/gateway/engine.ts'
import { decodeRecord } from '../src/gateway/records.ts'
import { ValueTable } from '../src/gateway/redact/known.ts'
import { Masker } from '../src/gateway/redact/mask.ts'
import { countImages } from '../src/gateway/redact/images.ts'
import { maskStructuredRequest, type WireRequest } from '../src/gateway/stream.ts'

const DATA = 'data:image/png;base64,iVBORw0KGgo='
const KEY = 'sk-' + 'proj-IMAGESimages0123456789abcd'
const info = { host: 'api.example.com', path: '/v1/chat/completions' }

function engine(over: Record<string, unknown> = {}) {
  return new PrivacyEngine(randomBytes(32), resolveConfig({ ...defaults, ...over } as never))
}

test('images are counted by structure across the chat protocols', () => {
  assert.equal(countImages(JSON.parse(JSON.stringify({ messages: [{ role: 'user', content: 'hello' }] }))), 0)
  // OpenAI Chat Completions
  assert.equal(countImages({ messages: [{ role: 'user', content: [{ type: 'text', text: 'look' }, { type: 'image_url', image_url: { url: DATA } }] }] }), 1)
  // OpenAI Responses: input_image under input[].content
  assert.equal(countImages({ input: [{ role: 'user', content: [{ type: 'input_image', image_url: 'https://example.com/a.png' }] }] }), 1)
  // Anthropic: image block, and a tool_result whose content holds an image
  assert.equal(countImages({ messages: [{ role: 'user', content: [{ type: 'image', source: { type: 'base64', media_type: 'image/png', data: 'AAAA' } }, { type: 'tool_result', content: [{ type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: 'BBBB' } }] }] }] }), 2)
  // Gemini: inlineData and fileData with an image MIME type
  assert.equal(countImages({ contents: [{ parts: [{ text: 'hi' }, { inlineData: { mimeType: 'image/png', data: 'AAAA' } }, { fileData: { mimeType: 'image/jpeg', fileUri: 'gs://b/a.jpg' } }] }] }), 2)
})

test('non-image payloads, prose and tool definitions do not count', () => {
  assert.equal(countImages({ contents: [{ parts: [{ inlineData: { mimeType: 'application/pdf', data: 'AAAA' } }] }] }), 0)
  assert.equal(countImages({ messages: [{ role: 'user', content: 'see ' + DATA + ' in the doc' }] }), 0)
  assert.equal(countImages({ messages: [{ role: 'user', content: DATA }] }), 1)
  assert.equal(countImages({ tools: [{ type: 'function', function: { name: 'f', description: DATA, parameters: { properties: { image: { type: 'image' } } } } }], messages: [{ role: 'user', content: 'hi' }] }), 0)
  // an image part is one picture: its own data URL is not counted a second time
  assert.equal(countImages({ messages: [{ role: 'user', content: [{ type: 'image_url', image_url: { url: DATA } }] }] }), 1)
})

test('maskJSON reports images and leaves their bytes alone while text is still masked', () => {
  const masker = new Masker(randomBytes(32), new ValueTable(5000), { secrets: true, protectEnvBlock: true, protectTools: true })
  const body = JSON.stringify({
    model: 'm',
    messages: [{ role: 'user', content: [{ type: 'text', text: `my key ${KEY}` }, { type: 'image_url', image_url: { url: DATA } }] }],
  })
  const r = masker.maskJSON(body)
  assert.ok(r)
  assert.equal(r.images, 1)
  assert.equal(r.n, 1)
  assert.ok(r.text.includes(DATA), 'the image data URL must go through untouched')
  assert.ok(!r.text.includes(KEY))
  const clean = masker.maskJSON(JSON.stringify({ model: 'm', messages: [{ role: 'user', content: 'hi' }] }))
  assert.equal(clean?.images, undefined)
})

test('allow sends the request and records the image count, unblocked', () => {
  const e = engine()
  const body = JSON.stringify({ model: 'm', messages: [{ role: 'user', content: [{ type: 'image_url', image_url: { url: DATA } }] }] })
  const ex = e.maskRequest(body, info)
  assert.ok(ex)
  assert.equal(ex.text, body)
  ex.finish()
  const [r] = e.records.recent()
  assert.equal(r?.images, 1)
  assert.equal(r?.n, 0)
  assert.equal(r?.blocked, undefined)
  assert.ok(!JSON.stringify(r).includes('iVBORw0KGgo'))
})

test('block refuses an image request, names only the count and records it blocked', () => {
  const e = engine({ images: 'block' })
  const body = JSON.stringify({ model: 'm', messages: [{ role: 'user', content: [{ type: 'image_url', image_url: { url: DATA } }] }] })
  assert.throws(
    () => e.maskRequest(body, info),
    (err: unknown) => err instanceof ImagesBlocked && err.images === 1 && /1 image/.test(err.message) && !err.message.includes('iVBORw0KGgo'),
  )
  const [r] = e.records.recent()
  assert.equal(r?.blocked, true)
  assert.equal(r?.images, 1)
  assert.equal(e.records.stats().today.blocked, 1)
  // a text-only request is still masked and sent under the same setting
  const text = JSON.stringify({ model: 'm', messages: [{ role: 'user', content: `key ${KEY}` }] })
  const ex = e.maskRequest(text, info)
  assert.ok(ex)
  assert.ok(!ex.text.includes(KEY))
})

test('a persisted row keeps its image count and a malformed one is refused', () => {
  const line = JSON.stringify({ time: new Date().toISOString(), n: 0, values: [], tookMs: 1, images: 2 })
  assert.equal(decodeRecord(line)?.images, 2)
  assert.equal(decodeRecord(JSON.stringify({ time: new Date().toISOString(), n: 0, values: [], images: -1 })), undefined)
})

test('the only-images-request row does not appear without images', () => {
  const e = engine()
  const ex = e.maskRequest(JSON.stringify({ model: 'm', messages: [{ role: 'user', content: 'plain text' }] }), info)
  assert.ok(ex)
  ex.finish()
  assert.equal(e.records.recent().length, 0)
})

test('stream layer counts image blocks, records them and blocks under images: block', () => {
  const block = { type: 'image', data: 'iVBORw0KGgo=' }
  const options = (): WireRequest => ({ provider: 'openai', model: 'm', sessionId: 's', messages: [{ role: 'user', content: [block as never] }] })
  const allow = engine({ intercept: 'stream' })
  const outcome = maskStructuredRequest(allow, options(), 'openai', 's', 'chat')
  outcome.finish()
  const [r] = allow.records.recent()
  assert.equal(r?.images, 1)
  assert.equal(r?.n, 0)
  assert.equal(r?.blocked, undefined)

  const deny = engine({ intercept: 'stream', images: 'block' })
  assert.throws(() => maskStructuredRequest(deny, options(), 'openai', 's', 'chat'), (err: unknown) => err instanceof ImagesBlocked && err.images === 1)
  const [b] = deny.records.recent()
  assert.equal(b?.blocked, true)
  assert.equal(b?.images, 1)
})
