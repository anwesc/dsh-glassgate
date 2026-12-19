/**
 * The one set of detection categories the two halves of the plugin share.
 *
 * The composer's (glassbox) 13 categories were the full set; the gateway's two
 * coarse switches (`secrets`, `personal`) are the same ground cut in half. With
 * the settings merged there is one grid, and the gateway decides whether a
 * finder runs by asking which category owns its kind, instead of reading the
 * two old booleans. This module is the pure mapping both sides import.
 */
export const PRIVACY_CATEGORIES = [
  'phone', 'idcard', 'bankcard', 'crypto', 'dictionary', 'email', 'network',
  'identity', 'apikey', 'secret', 'pem', 'dsn', 'suspicious',
] as const

export type PrivacyCategory = (typeof PRIVACY_CATEGORIES)[number]

/** A default for each of the 13 categories, the value of `enabled` for every one. */
export function categoriesWith(enabled: boolean): Record<PrivacyCategory, boolean> {
  const out = {} as Record<PrivacyCategory, boolean>
  for (const c of PRIVACY_CATEGORIES) out[c] = enabled
  return out
}

/** Every category on: the unified default (was: gateway personal data off). */
export const DEFAULT_CATEGORIES: Readonly<Record<PrivacyCategory, boolean>> = categoriesWith(true)

/** Reads the `composer.categories` map: missing or non-boolean reads as the default (on). */
export function readCategories(raw: unknown): Record<PrivacyCategory, boolean> {
  const out = { ...DEFAULT_CATEGORIES }
  if (raw === null || typeof raw !== 'object' || Array.isArray(raw)) return out
  for (const c of PRIVACY_CATEGORIES) {
    const v = (raw as Record<string, unknown>)[c]
    if (typeof v === 'boolean') out[c] = v
  }
  return out
}

/** Categories that used to sit behind the gateway's `secrets` switch. */
export const SECRET_CATEGORIES: readonly PrivacyCategory[] = ['secret', 'apikey', 'pem', 'crypto', 'network', 'dsn', 'suspicious']

/** Categories that used to sit behind the gateway's `personal` switch. */
export const PERSONAL_CATEGORIES: readonly PrivacyCategory[] = ['phone', 'idcard', 'bankcard', 'email', 'identity']

const SECRET_SIDE: ReadonlySet<PrivacyCategory> = new Set(SECRET_CATEGORIES)
const PERSONAL_SIDE: ReadonlySet<PrivacyCategory> = new Set(PERSONAL_CATEGORIES)

/** The old two switches read as the 13 categories (kept for callers that have not moved to the grid). */
export function categoriesFromSwitches(secrets: boolean, personal: boolean): Record<PrivacyCategory, boolean> {
  const out = categoriesWith(false)
  for (const c of PRIVACY_CATEGORIES) out[c] = SECRET_SIDE.has(c) ? secrets : PERSONAL_SIDE.has(c) ? personal : true
  return out
}

/** Whether a side of the old two-switch split has at least one category on (for readouts that still speak of it). */
export function sideEnabled(categories: Partial<Record<PrivacyCategory, boolean>>, side: 'secrets' | 'personal'): boolean {
  const list = side === 'secrets' ? SECRET_CATEGORIES : PERSONAL_CATEGORIES
  return list.some((c) => categories[c] === true)
}

/** The categories an egress body runs with: the grid, with personal data gated by its own switch (docs/adr/0042). */
export function egressCategories(
  categories: Record<PrivacyCategory, boolean>,
  egressPersonal: boolean,
): Record<PrivacyCategory, boolean> {
  const out = { ...categories }
  for (const c of PERSONAL_CATEGORIES) out[c] = categories[c] === true && egressPersonal
  return out
}

/** The grid a masker option asks for: its categories when given, else its two old switches. */
export function maskCategories(options: {
  secrets?: boolean
  personal?: boolean
  categories?: Partial<Record<PrivacyCategory, boolean>>
}): Record<PrivacyCategory, boolean> {
  if (options.categories !== undefined) return readCategories(options.categories)
  return categoriesFromSwitches(options.secrets === true, options.personal === true)
}

/**
 * Which shared category owns a gateway mask kind. The gateway's own kinds are
 * its two old switches split along the same lines; the glassbox-only finder's
 * kinds map to the category that produced them.
 */
export const KIND_CATEGORY: Readonly<Record<string, PrivacyCategory>> = {
  SECRET: 'secret',
  API_KEY: 'apikey',
  TOKEN: 'secret',
  PRIVATE_KEY: 'pem',
  COOKIE: 'secret',
  EMAIL: 'email',
  PHONE: 'phone',
  ID_CARD: 'idcard',
  BANK_CARD: 'bankcard',
  TERM: 'dictionary',
  IDENTITY: 'identity',
  CRYPTO: 'crypto',
  NETWORK: 'network',
  DSN: 'dsn',
  SUSPICIOUS: 'suspicious',
}

/** The category that owns `kind`; an unknown kind stays with the secret category, as before. */
export function kindCategory(kind: string): PrivacyCategory {
  return KIND_CATEGORY[kind.toUpperCase()] ?? 'secret'
}
