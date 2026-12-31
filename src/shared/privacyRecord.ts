/**
 * One privacy-record model for both halves of dsh-glassgate, and the one
 * retention policy both stores apply.
 *
 * The composer half (redactions made in the browser before text is sent) and
 * the gateway half (values masked before a request leaves the host) keep
 * their own stores: one is a localStorage redaction log, the other a JSONL
 * request log written by the host. This module is the read model both are
 * projected onto for the combined records view, and the retention rule both
 * read from the same Cordis config (`keepDays` / `keepRecords`).
 *
 * Nothing here holds a raw value: a record is counts and kind names only.
 */

/** Which half produced a record. */
export type PrivacyLayer = 'composer' | 'gateway'

/** One kind of value a record covers, with how many places it counted. */
export interface PrivacyRecordItem {
  /** Composer: a category id (`phone`, `apikey`, …). Gateway: a value kind (`PHONE`, `API_KEY`, …). */
  kind: string
  count: number
}

/** One normalized privacy event, whichever store it came from. */
export interface PrivacyRecord {
  /** `composer:<id>` or `gateway:<key>`: unique across the two stores. */
  id: string
  /** Epoch milliseconds. */
  at: number
  layer: PrivacyLayer
  /** Session hash (composer) or the host's session id (gateway), when known. */
  session?: string
  /** Total places the record covers. */
  total: number
  /** Counts per kind, in first-seen order; never original text. */
  items: PrivacyRecordItem[]
  /** Gateway records only: image inputs the request carried, never inspected (docs/adr/0046). */
  images?: number
  /** A composer record the user took back; gateway records have no such state. */
  undone?: boolean
}

/** The shared retention window: days of history and how many records at most. */
export interface RetentionPolicy {
  keepDays: number
  keepRecords: number
}

export const DAY_MS = 86_400_000

/** Defaults mirror the gateway config schema's `keepDays` / `keepRecords`. */
export const DEFAULT_RETENTION: RetentionPolicy = { keepDays: 30, keepRecords: 500 }

function positiveInt(value: unknown, min: number): number | undefined {
  if (typeof value !== 'number' || !Number.isFinite(value) || value < min) return undefined
  return Math.floor(value)
}

/**
 * The retention policy out of a namespace section value (what a settings
 * snapshot carries). Missing or malformed fields fall back to the defaults,
 * so an old host without the fields keeps working.
 */
export function retentionOf(section: unknown): RetentionPolicy {
  const out: RetentionPolicy = { ...DEFAULT_RETENTION }
  if (section === null || typeof section !== 'object' || Array.isArray(section)) return out
  const value = section as Record<string, unknown>
  const days = positiveInt(value.keepDays, 1)
  const count = positiveInt(value.keepRecords, 10)
  if (days !== undefined) out.keepDays = days
  if (count !== undefined) out.keepRecords = count
  return out
}

/**
 * The single retention rule: of records stamped `at` (epoch ms), keep those
 * inside the last `keepDays` days, newest first, at most `keepRecords`.
 */
export function retainRecords<T extends { at: number }>(
  records: readonly T[],
  now: number,
  policy: RetentionPolicy,
): T[] {
  const oldest = now - policy.keepDays * DAY_MS
  const kept = records.filter((record) => Number.isFinite(record.at) && record.at >= oldest)
  kept.sort((a, b) => b.at - a.at)
  return kept.slice(0, Math.max(0, policy.keepRecords))
}

/** The part of a composer record the unified model reads. */
export interface ComposerRecordLike {
  id: string
  at: number
  session: string
  items: readonly { category: string; count: number }[]
  undone?: boolean
}

function counted(items: readonly PrivacyRecordItem[]): PrivacyRecordItem[] {
  const byKind = new Map<string, number>()
  for (const item of items) byKind.set(item.kind, (byKind.get(item.kind) ?? 0) + item.count)
  return [...byKind].map(([kind, count]) => ({ kind, count }))
}

function totalOf(items: readonly PrivacyRecordItem[]): number {
  return items.reduce((sum, item) => sum + item.count, 0)
}

/** Projects a composer-side redaction record onto the unified model. */
export function fromComposerRecord(record: ComposerRecordLike): PrivacyRecord {
  const items = counted(record.items.map((item) => ({ kind: item.category, count: item.count })))
  return {
    id: `composer:${record.id}`,
    at: record.at,
    layer: 'composer',
    session: record.session,
    total: totalOf(items),
    items,
    ...(record.undone === true ? { undone: true } : {}),
  }
}

/** The part of a gateway record the unified model reads. */
export interface GatewayRecordLike {
  key: number
  time: string
  session?: string
  n: number
  values: readonly { kind: string; n: number }[]
  /** Image inputs the request carried, never inspected (docs/adr/0046). */
  images?: number
}

/** Projects a gateway-side request record onto the unified model; undefined when its time is unreadable. */
export function fromGatewayRecord(record: GatewayRecordLike): PrivacyRecord | undefined {
  const at = Date.parse(record.time)
  if (!Number.isFinite(at)) return undefined
  const items = counted(record.values.map((value) => ({ kind: value.kind, count: value.n })))
  return {
    id: `gateway:${record.key}`,
    at,
    layer: 'gateway',
    ...(record.session !== undefined && record.session !== '' ? { session: record.session } : {}),
    total: typeof record.n === 'number' && Number.isFinite(record.n) ? record.n : totalOf(items),
    items,
    ...(typeof record.images === 'number' && Number.isFinite(record.images) && record.images > 0 ? { images: record.images } : {}),
  }
}

/**
 * The one combined list: both layers projected onto `PrivacyRecord`, put
 * through the same retention policy, newest first. Ties keep the left input
 * first (composer before gateway).
 */
export function mergePrivacyRecords(
  composer: readonly PrivacyRecord[],
  gateway: readonly PrivacyRecord[],
  now: number,
  policy: RetentionPolicy,
): PrivacyRecord[] {
  const merged = [...composer, ...gateway]
  const kept = retainRecords(merged, now, policy)
  // Array.prototype.sort is stable (ES2019): equal timestamps stay composer-first.
  return kept
}
