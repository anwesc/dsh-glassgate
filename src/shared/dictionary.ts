/**
 * The user's custom dictionary, shared by the composer (glassbox) scanner and
 * the gateway host layer. Both read the same entries out of the plugin's
 * Cordis config (`composer.dictionary`), so this module only holds the pure
 * shape and validation neither side can disagree on.
 */

/** Categories a dictionary entry can report as. */
export const DICTIONARY_CATEGORIES = [
  'phone', 'idcard', 'bankcard', 'crypto', 'email', 'network',
  'identity', 'apikey', 'secret', 'pem', 'dsn', 'suspicious', 'dictionary',
] as const

export type DictionaryCategory = (typeof DICTIONARY_CATEGORIES)[number]

/**
 * How a dictionary hit is replaced in the draft. No value (undefined) follows
 * the global replace style; the explicit ones override it for that entry:
 * `placeholder` (the category label), `mask` (the masked shape) or `custom`
 * (the entry's own `replacementText`, verbatim).
 */
export const DICTIONARY_REPLACEMENTS = ['placeholder', 'mask', 'custom'] as const

export type DictionaryReplacement = (typeof DICTIONARY_REPLACEMENTS)[number]

/** One user-declared sensitive term. */
export interface DictionaryEntry {
  /** The literal text to match; compared case-insensitively. */
  readonly value: string
  /** Which category the hit reports as. */
  readonly category: DictionaryCategory
  /** Optional note shown in the tooltip (`【自定义：note】`). */
  readonly note?: string
  /** Per-entry replacement override; undefined follows the global style. */
  readonly replacement?: DictionaryReplacement
  /** The text a `custom` replacement shows in place of the value. */
  readonly replacementText?: string
}

/** localStorage key the dictionary lived under before it moved into the config. */
export const DICTIONARY_KEY = 'dshgb.dictionary.v1'

/** Hard cap: a dictionary is a short list of team-specific terms. */
export const DICTIONARY_MAX = 500

/** Longest usable value. */
export const DICTIONARY_VALUE_MAX = 200

const CATEGORIES = new Set<string>(DICTIONARY_CATEGORIES)
const REPLACEMENTS = new Set<string>(DICTIONARY_REPLACEMENTS)

/** The category an entry reports as: an unknown one falls back to `dictionary`. */
export function normalizeDictionaryCategory(value: unknown): DictionaryCategory {
  return typeof value === 'string' && CATEGORIES.has(value) ? value as DictionaryCategory : 'dictionary'
}

/** Whether a parsed value is a usable entry. */
export function isValidDictionaryEntry(value: unknown): value is DictionaryEntry {
  if (value === null || typeof value !== 'object') return false
  const candidate = value as Partial<DictionaryEntry>
  if (typeof candidate.value !== 'string' || candidate.value.length === 0) return false
  if (candidate.value.length > DICTIONARY_VALUE_MAX) return false
  if (typeof candidate.category !== 'string' || !CATEGORIES.has(candidate.category)) return false
  if (candidate.note !== undefined && typeof candidate.note !== 'string') return false
  if (candidate.replacement !== undefined &&
    (typeof candidate.replacement !== 'string' || !REPLACEMENTS.has(candidate.replacement))) return false
  if (candidate.replacementText !== undefined &&
    (typeof candidate.replacementText !== 'string' || candidate.replacementText.length > DICTIONARY_VALUE_MAX)) return false
  return true
}

/** Deep-copies valid entries out of an unknown payload, capping the count. */
export function sanitizeDictionary(parsed: unknown): DictionaryEntry[] {
  if (!Array.isArray(parsed)) return []
  const seen = new Set<string>()
  const entries: DictionaryEntry[] = []
  for (const raw of parsed) {
    if (!isValidDictionaryEntry(raw)) continue
    const key = raw.value.toLowerCase()
    if (seen.has(key)) continue
    seen.add(key)
    entries.push({
      value: raw.value,
      category: raw.category,
      ...(raw.note !== undefined && raw.note !== '' ? { note: raw.note } : {}),
      ...(raw.replacement !== undefined ? { replacement: raw.replacement } : {}),
      ...(raw.replacementText !== undefined && raw.replacementText !== '' ? { replacementText: raw.replacementText } : {}),
    })
    if (entries.length >= DICTIONARY_MAX) break
  }
  return entries
}

/** The literal words the gateway layer treats as TERM: this dictionary's values, in order. */
export function dictionaryWords(parsed: unknown): string[] {
  return sanitizeDictionary(parsed).map((entry) => entry.value)
}
