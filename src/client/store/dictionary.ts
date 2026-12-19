import {
  DICTIONARY_KEY,
  DICTIONARY_MAX,
  normalizeDictionaryCategory,
  sanitizeDictionary,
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

/** The per-entry replacement fields a dictionary edit may change. */
export interface DictionaryPatch {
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

/** The entry after a replacement patch: an undefined field drops the key (back to the global style). */
function patchedEntry(current: DictionaryEntry, patch: DictionaryPatch): DictionaryEntry {
  const replacement = 'replacement' in patch ? patch.replacement : current.replacement
  const replacementText = 'replacementText' in patch ? patch.replacementText : current.replacementText
  return {
    value: current.value,
    category: current.category,
    ...(current.note !== undefined ? { note: current.note } : {}),
    ...(replacement !== undefined ? { replacement } : {}),
    ...(replacementText !== undefined && replacementText !== '' ? { replacementText } : {}),
  }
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
      if (value.length === 0 || value.length > 200) return false
      if (entries.some((candidate) => candidate.value.toLowerCase() === value.toLowerCase())) return false
      const next: DictionaryEntry = draftEntry(entry)
      entries = sanitizeDictionary([...entries, next].slice(-DICTIONARY_MAX))
      persist()
      announce()
      return true
    },
    update(value: string, patch: DictionaryPatch): boolean {
      const index = entries.findIndex((candidate) => candidate.value === value)
      if (index < 0) return false
      const current = entries[index] as DictionaryEntry
      entries = entries.map((candidate, i) => (i === index ? patchedEntry(current, patch) : candidate))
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
      if (value.length === 0 || value.length > 200) return false
      if (entries.some((candidate) => candidate.value.toLowerCase() === value.toLowerCase())) return false
      const next: DictionaryEntry = draftEntry(entry)
      write([...entries, next].slice(-DICTIONARY_MAX))
      return true
    },
    update(value: string, patch: DictionaryPatch): boolean {
      const index = entries.findIndex((candidate) => candidate.value === value)
      if (index < 0) return false
      const current = entries[index] as DictionaryEntry
      write(entries.map((candidate, i) => (i === index ? patchedEntry(current, patch) : candidate)))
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
