import {
  DICTIONARY_KEY,
  DICTIONARY_MAX,
  DICTIONARY_VALUE_MAX,
  normalizeDictionaryCategory,
  sanitizeDictionary,
  type DictionaryCategory,
  type DictionaryEntry,
  type DictionaryReplacement,
} from '../../shared/dictionary.ts'

export {
  DICTIONARY_KEY,
  DICTIONARY_MAX,
  DICTIONARY_VALUE_MAX,
  isValidDictionaryEntry,
  normalizeDictionaryCategory,
  sanitizeDictionary,
  type DictionaryCategory,
  type DictionaryEntry,
  type DictionaryReplacement,
} from '../../shared/dictionary.ts'

export type DictionaryStorage = Pick<Storage, 'getItem' | 'setItem'>

/** The per-entry fields a dictionary edit may change. */
export interface DictionaryPatch {
  value?: string
  category?: DictionaryCategory
  note?: string
  replacement?: DictionaryReplacement
  replacementText?: string
}

/** Builds one stored entry: trims the value, normalises the category, drops empty optionals. */
function draftEntry(entry: Omit<DictionaryEntry, 'note'> & { note?: string }): DictionaryEntry {
  return {
    value: entry.value.trim(),
    category: normalizeDictionaryCategory(entry.category),
    ...(entry.note !== undefined && entry.note !== '' ? { note: entry.note } : {}),
    ...(entry.replacement !== undefined ? { replacement: entry.replacement } : {}),
    ...(entry.replacementText !== undefined && entry.replacementText !== '' ? { replacementText: entry.replacementText } : {}),
  }
}

/**
 * The entry after a patch. An undefined note / replacement field drops the key;
 * an undefined `value` or `category` leaves that field as it is.
 */
function patchedEntry(current: DictionaryEntry, patch: DictionaryPatch): DictionaryEntry {
  const value = 'value' in patch ? (patch.value ?? '').trim() : current.value
  const category = patch.category !== undefined ? normalizeDictionaryCategory(patch.category) : current.category
  const note = 'note' in patch ? patch.note : current.note
  const replacement = 'replacement' in patch ? patch.replacement : current.replacement
  const replacementText = 'replacementText' in patch ? patch.replacementText : current.replacementText
  return {
    value,
    category,
    ...(note !== undefined && note !== '' ? { note } : {}),
    ...(replacement !== undefined ? { replacement } : {}),
    ...(replacementText !== undefined && replacementText !== '' ? { replacementText } : {}),
  }
}

/**
 * Applies an update to the entry found by its current value and returns the
 * next list. Invalid results (empty / over-long / colliding renamed value) are
 * rejected as a whole so callers never persist a half-valid entry.
 */
function editedEntries(
  entries: readonly DictionaryEntry[],
  value: string,
  patch: DictionaryPatch,
): DictionaryEntry[] | null {
  const index = entries.findIndex((candidate) => candidate.value === value)
  if (index < 0) return null
  const next = patchedEntry(entries[index] as DictionaryEntry, patch)
  if (next.value.length === 0 || next.value.length > DICTIONARY_VALUE_MAX) return null
  const key = next.value.toLowerCase()
  if (entries.some((candidate, i) => i !== index && candidate.value.toLowerCase() === key)) return null
  return entries.map((candidate, i) => (i === index ? next : candidate))
}

/**
 * The part of the settings store the dictionary needs. The settings store's
 * `Settings` satisfies it: one dictionary, carried in the plugin's Cordis
 * config next to the other composer settings.
 */
export interface DictionarySettings {
  get(): { readonly dictionary: readonly DictionaryEntry[] }
  set(patch: { dictionary: DictionaryEntry[] }): void
  subscribe(fn: (state: { readonly dictionary: readonly DictionaryEntry[] }) => void): () => void
}

/**
 * Standalone store: the pre-config behaviour, localStorage-backed with an
 * in-memory fallback. Storage is optional and every access is failure-tolerant.
 */
function createLocalDictionaryStore(storage: DictionaryStorage | null): DictionaryStore {
  let entries: DictionaryEntry[] = load(storage)
  const subscribers = new Set<(list: readonly DictionaryEntry[]) => void>()

  function persist(): void {
    if (storage === null) return
    try {
      storage.setItem(DICTIONARY_KEY, JSON.stringify(entries))
    } catch {
      // Ignore: the dictionary keeps working in memory.
    }
  }

  function load(storage: DictionaryStorage | null): DictionaryEntry[] {
    if (storage === null) return []
    try {
      const raw = storage.getItem(DICTIONARY_KEY)
      if (raw === null) return []
      return sanitizeDictionary(JSON.parse(raw))
    } catch {
      return []
    }
  }

  function announce(): void {
    for (const fn of subscribers) fn(entries)
  }

  return {
    get(): readonly DictionaryEntry[] {
      return entries
    },
    add(entry: Omit<DictionaryEntry, 'note'> & { note?: string }): boolean {
      const value = entry.value.trim()
      if (value.length === 0 || value.length > DICTIONARY_VALUE_MAX) return false
      if (entries.some((candidate) => candidate.value.toLowerCase() === value.toLowerCase())) return false
      const next: DictionaryEntry = draftEntry(entry)
      entries = sanitizeDictionary([...entries, next].slice(-DICTIONARY_MAX))
      persist()
      announce()
      return true
    },
    update(value: string, patch: DictionaryPatch): boolean {
      const next = editedEntries(entries, value, patch)
      if (next === null) return false
      entries = next
      persist()
      announce()
      return true
    },
    remove(value: string): void {
      entries = entries.filter((candidate) => candidate.value !== value)
      persist()
      announce()
    },
    clear(): void {
      entries = []
      persist()
      announce()
    },
    /** Replaces the whole dictionary from an imported payload. */
    import(parsed: unknown): number {
      const incoming = sanitizeDictionary(parsed)
      if (incoming.length === 0) return 0
      entries = incoming
      persist()
      announce()
      return incoming.length
    },
    subscribe(fn: (list: readonly DictionaryEntry[]) => void): () => void {
      subscribers.add(fn)
      return () => {
        subscribers.delete(fn)
      }
    },
  }
}

/**
 * Config-backed store: the settings store's `dictionary` is the single source
 * of truth (the plugin's Cordis config), and every edit goes through its
 * `set`, which writes the whole composer section. No localStorage of its own.
 */
function createConfigDictionaryStore(settings: DictionarySettings): DictionaryStore {
  let entries: readonly DictionaryEntry[] = settings.get().dictionary
  const subscribers = new Set<(list: readonly DictionaryEntry[]) => void>()

  function sync(): void {
    const next = settings.get().dictionary
    if (next === entries) return
    entries = next
    for (const fn of subscribers) fn(entries)
  }

  settings.subscribe(sync)

  function write(next: DictionaryEntry[]): void {
    settings.set({ dictionary: next })
    sync()
  }

  return {
    get(): readonly DictionaryEntry[] {
      return entries
    },
    add(entry: Omit<DictionaryEntry, 'note'> & { note?: string }): boolean {
      const value = entry.value.trim()
      if (value.length === 0 || value.length > DICTIONARY_VALUE_MAX) return false
      if (entries.some((candidate) => candidate.value.toLowerCase() === value.toLowerCase())) return false
      const next: DictionaryEntry = draftEntry(entry)
      write([...entries, next].slice(-DICTIONARY_MAX))
      return true
    },
    update(value: string, patch: DictionaryPatch): boolean {
      const next = editedEntries(entries, value, patch)
      if (next === null) return false
      write(next)
      return true
    },
    remove(value: string): void {
      write(entries.filter((candidate) => candidate.value !== value))
    },
    clear(): void {
      write([])
    },
    import(parsed: unknown): number {
      const incoming = sanitizeDictionary(parsed)
      if (incoming.length === 0) return 0
      write(incoming)
      return incoming.length
    },
    subscribe(fn: (list: readonly DictionaryEntry[]) => void): () => void {
      subscribers.add(fn)
      return () => {
        subscribers.delete(fn)
      }
    },
  }
}

/**
 * The dictionary store.
 *
 * With a settings store the dictionary lives in the plugin's Cordis config
 * (`composer.dictionary`) and both the composer and the gateway host read the
 * same entries. Without one (tests, degraded hosts) it keeps the original
 * localStorage-backed behaviour.
 */
export function createDictionaryStore(storage: DictionaryStorage | null, settings?: DictionarySettings): DictionaryStore {
  return settings === undefined ? createLocalDictionaryStore(storage) : createConfigDictionaryStore(settings)
}

export type DictionaryStore = {
  get(): readonly DictionaryEntry[]
  add(entry: Omit<DictionaryEntry, 'note'> & { note?: string }): boolean
  update(value: string, patch: DictionaryPatch): boolean
  remove(value: string): void
  clear(): void
  import(parsed: unknown): number
  subscribe(fn: (list: readonly DictionaryEntry[]) => void): () => void
}
