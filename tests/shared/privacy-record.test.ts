import { describe, expect, it } from 'vitest'
import {
  DAY_MS,
  DEFAULT_RETENTION,
  fromComposerRecord,
  fromGatewayRecord,
  mergePrivacyRecords,
  retainRecords,
  retentionOf,
} from '../../src/shared/privacyRecord.ts'

describe('the one privacy-record read model', () => {
  it('projects a composer record, adding counts of the same category', () => {
    const record = fromComposerRecord({
      id: 'abc',
      at: 1700000000000,
      session: 'hash',
      items: [
        { category: 'phone', count: 2 },
        { category: 'email', count: 1 },
        { category: 'phone', count: 1 },
      ],
    })
    expect(record).toEqual({
      id: 'composer:abc',
      at: 1700000000000,
      layer: 'composer',
      session: 'hash',
      total: 4,
      items: [{ kind: 'phone', count: 3 }, { kind: 'email', count: 1 }],
    })
    expect(fromComposerRecord({ id: 'u', at: 1, session: 'h', items: [], undone: true }).undone).toBe(true)
  })

  it('projects a gateway record: time, counted kinds, and no session unless the host gave one', () => {
    const record = fromGatewayRecord({
      key: 7,
      time: '2026-01-01T00:00:00.000Z',
      session: 'sess',
      n: 5,
      values: [{ kind: 'PHONE', n: 2 }, { kind: 'EMAIL', n: 1 }, { kind: 'PHONE', n: 2 }],
    })
    expect(record).toEqual({
      id: 'gateway:7',
      at: Date.parse('2026-01-01T00:00:00.000Z'),
      layer: 'gateway',
      session: 'sess',
      total: 5,
      items: [{ kind: 'PHONE', count: 4 }, { kind: 'EMAIL', count: 1 }],
    })
    const anonymous = fromGatewayRecord({ key: 8, time: '2026-01-01T00:00:00.000Z', n: 1, values: [] })
    expect(anonymous).toBeDefined()
    expect('session' in (anonymous ?? {})).toBe(false)
    expect(fromGatewayRecord({ key: 9, time: 'not a time', n: 1, values: [] })).toBeUndefined()
  })

  it('merges both layers newest first, composer before gateway on a tie', () => {
    const at = 1700000000000
    const composer = [
      fromComposerRecord({ id: 'old', at: at - 100, session: 'h', items: [] }),
      fromComposerRecord({ id: 'new', at, session: 'h', items: [] }),
    ]
    const gateway = [
      fromGatewayRecord({ key: 1, time: new Date(at).toISOString(), n: 0, values: [] })!,
    ]
    const merged = mergePrivacyRecords(composer, gateway, at, DEFAULT_RETENTION)
    expect(merged.map((record) => record.id)).toEqual(['composer:new', 'gateway:1', 'composer:old'])
    expect(mergePrivacyRecords(composer, gateway, at, { keepDays: 30, keepRecords: 2 }).map((record) => record.id))
      .toEqual(['composer:new', 'gateway:1'])
  })

  it('retains only records inside keepDays and at most keepRecords', () => {
    const now = 100 * DAY_MS
    const rows = [
      { id: 'ancient', at: now - 40 * DAY_MS },
      { id: 'edge', at: now - 30 * DAY_MS },
      { id: 'recent', at: now },
    ]
    expect(retainRecords(rows, now, { keepDays: 30, keepRecords: 500 }).map((row) => row.id)).toEqual(['recent', 'edge'])
    expect(retainRecords(rows, now, { keepDays: 30, keepRecords: 1 }).map((row) => row.id)).toEqual(['recent'])
    expect(retainRecords([{ id: 'nan', at: Number.NaN }], now, DEFAULT_RETENTION)).toEqual([])
  })

  it('reads the shared policy from a config section value, falling back on bad input', () => {
    expect(retentionOf({ keepDays: 7, keepRecords: 42 })).toEqual({ keepDays: 7, keepRecords: 42 })
    expect(retentionOf({})).toEqual(DEFAULT_RETENTION)
    expect(retentionOf(undefined)).toEqual(DEFAULT_RETENTION)
    expect(retentionOf(null)).toEqual(DEFAULT_RETENTION)
    expect(retentionOf('nope')).toEqual(DEFAULT_RETENTION)
    expect(retentionOf({ keepDays: 0, keepRecords: 5 })).toEqual(DEFAULT_RETENTION)
    expect(retentionOf({ keepDays: 2.9, keepRecords: 10.7 })).toEqual({ keepDays: 2, keepRecords: 10 })
  })
})
