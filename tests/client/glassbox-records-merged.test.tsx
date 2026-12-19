import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it } from 'vitest'
import { createDictionaryStore } from '../../src/client/store/dictionary.ts'
import { createRecordStore } from '../../src/client/store/records.ts'
import { createSeamClient } from '../../src/client/store/seams.ts'
import { createSettingsStore } from '../../src/client/store/settings.ts'
import { GlassboxPage } from '../../src/client/ui/GlassboxPage.tsx'
import type { GatewayRecordLike } from '../../src/shared/privacyRecord.ts'

afterEach(cleanup)

const t = (key: string): string => key

function mountWithGateway(gatewayFeed: () => Promise<readonly GatewayRecordLike[] | undefined>) {
  const store = createSettingsStore(null)
  const now = Date.now()
  let tick = 0
  const records = createRecordStore(null, { now: () => now, id: () => `r${++tick}` })
  records.append({
    session: 'hashed',
    via: 'replace',
    items: [
      { category: 'phone', ruleId: 'phone', count: 1, previews: ['138****8001'], placeholder: '【手机号】' },
    ],
  })
  render(
    <GlassboxPage
      t={t}
      store={store}
      records={records}
      dictionary={createDictionaryStore(null)}
      seams={createSeamClient(undefined)}
      gatewayRecords={<div>gateway-panel-stub</div>}
      gatewayFeed={gatewayFeed}
    />,
  )
  return { store, records }
}

it('merges composer and gateway records into one timeline, newest first', async () => {
  const gatewayTime = new Date(Date.now() - 60_000).toISOString()
  mountWithGateway(async () => [
    { key: 7, time: gatewayTime, n: 2, values: [{ kind: 'EMAIL', n: 2 }] },
  ])
  fireEvent.click(screen.getByRole('tab', { name: /page.tab.records/ }))
  expect(screen.getByRole('button', { name: 'page.records.source.all' })).toBeTruthy()
  expect(await screen.findByText('page.records.layer.gateway')).toBeTruthy()
  expect(screen.getByText('page.records.layer.composer')).toBeTruthy()
  // Gateway kinds get a category label when one exists; the count is shown.
  expect(screen.getByText('category.email')).toBeTruthy()
  expect(screen.getByText('×2')).toBeTruthy()
  const layers = screen.getAllByText(/^page\.records\.layer\./)
  expect(layers.map((node) => node.textContent)).toEqual(['page.records.layer.composer', 'page.records.layer.gateway'])
})

it('keeps the per-source views reachable from the merged record view', async () => {
  mountWithGateway(async () => [])
  fireEvent.click(screen.getByRole('tab', { name: /page.tab.records/ }))
  fireEvent.click(screen.getByRole('button', { name: 'page.records.source.gateway' }))
  expect(screen.getByText('gateway-panel-stub')).toBeTruthy()
  fireEvent.click(screen.getByRole('button', { name: 'page.records.source.composer' }))
  expect(screen.getByText('138****8001')).toBeTruthy()
})

it('says so when the gateway feed cannot be read', async () => {
  mountWithGateway(async () => undefined)
  fireEvent.click(screen.getByRole('tab', { name: /page.tab.records/ }))
  expect(await screen.findByText('page.records.gatewayFeedFailed')).toBeTruthy()
})

it('shows one page of a long record list and expands it on demand', async () => {
  const store = createSettingsStore(null)
  let tick = 0
  const records = createRecordStore(null, { id: () => `r${++tick}` })
  for (let i = 0; i < 25; i += 1) {
    records.append({
      session: 'hashed',
      via: 'replace',
      items: [
        { category: 'phone', ruleId: 'phone', count: 1, previews: [`138****${String(i).padStart(4, '0')}`], placeholder: '【手机号】' },
      ],
    })
  }
  render(
    <GlassboxPage
      t={t}
      store={store}
      records={records}
      dictionary={createDictionaryStore(null)}
      seams={createSeamClient(undefined)}
      gatewayRecords={<div>gateway-panel-stub</div>}
      gatewayFeed={async () => []}
    />,
  )
  fireEvent.click(screen.getByRole('tab', { name: /page.tab.records/ }))
  expect(await screen.findByText('page.records.shown')).toBeTruthy()
  expect(document.querySelectorAll('.dshgb-page-record')).toHaveLength(20)
  fireEvent.click(screen.getByRole('button', { name: 'page.records.showMore' }))
  expect(document.querySelectorAll('.dshgb-page-record')).toHaveLength(25)
  fireEvent.click(screen.getByRole('button', { name: 'page.records.showLess' }))
  expect(document.querySelectorAll('.dshgb-page-record')).toHaveLength(20)
})
