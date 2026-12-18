import { expect, it } from 'vitest'
import { createRecordStore, RECORDS_KEY } from '../../src/client/store/records.ts'
import { DAY_MS, type RetentionPolicy } from '../../src/shared/privacyRecord.ts'

function memory() {
  const mem = new Map<string, string>()
  const storage = {
    getItem: (key: string) => mem.get(key) ?? null,
    setItem: (key: string, value: string) => void mem.set(key, value),
  }
  return { mem, storage: storage as never }
}

it('applies the shared keepDays / keepRecords policy read at call time', () => {
  const t0 = 100 * DAY_MS
  let now = t0
  let tick = 0
  const policy: RetentionPolicy = { keepDays: 3, keepRecords: 2 }
  const { mem, storage } = memory()
  const store = createRecordStore(storage, {
    now: () => now,
    id: () => `r${++tick}`,
    retention: () => policy,
  })
  const append = () => store.append({ session: 'h', via: 'replace', items: [] })

  append() // r1 @ t0
  now = t0 + DAY_MS
  append() // r2 @ t0+1d
  now = t0 + 2 * DAY_MS
  append() // r3 @ t0+2d
  // keepRecords = 2: r1 is gone although it is still inside keepDays.
  expect(store.listAll().map((record) => record.id)).toEqual(['r3', 'r2'])
  now = t0 + 4 * DAY_MS
  append() // r4 @ t0+4d
  // keepDays = 3 after the clock moves: r2 (t0+1d) stays at the boundary.
  expect(store.listAll().map((record) => record.id)).toEqual(['r4', 'r3'])
  expect(JSON.parse(mem.get(RECORDS_KEY) ?? '[]')).toHaveLength(2)

  now = t0 + 6 * DAY_MS
  expect(store.listAll().map((record) => record.id)).toEqual(['r4'])
  expect(store.count()).toBe(1)

  // The policy object is read at call time: loosening it cannot resurrect rows.
  policy.keepDays = 10
  policy.keepRecords = 500
  expect(store.listAll().map((record) => record.id)).toEqual(['r4'])
})

it('prunes persisted records at load with the same policy', () => {
  const t0 = 100 * DAY_MS
  const { storage } = memory()
  let now = t0
  let tick = 0
  const legacy = createRecordStore(storage, { now: () => now, id: () => `r${++tick}` })
  legacy.append({ session: 'h', via: 'replace', items: [] })
  now = t0 + 50 * DAY_MS
  legacy.append({ session: 'h', via: 'replace', items: [] })

  const reopened = createRecordStore(storage, { now: () => now, retention: () => ({ keepDays: 30, keepRecords: 500 }) })
  expect(reopened.listAll().map((record) => record.id)).toEqual(['r2'])
})
