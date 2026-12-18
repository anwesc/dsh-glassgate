import type { ReplaceStyle } from '../detector/replace.ts'
import type { Category } from '../detector/types.ts'
import { DEFAULT_RETENTION, retentionOf, type RetentionPolicy } from '../../shared/privacyRecord.ts'
import { DICTIONARY_KEY, sanitizeDictionary, type DictionaryEntry } from '../../shared/dictionary.ts'

/** Persisted, user-editable settings for the redaction client. */
export interface Settings {
  enabled: boolean
  categories: Record<Category, boolean>
  style: ReplaceStyle
  numberPlaceholders: boolean
  highEntropy: 'off' | 'hint' | 'check'
  records: 'persist' | 'session' | 'off'
  /** Ask the host half for seam counts (tool/model traffic); counts only. */
  hostObserve: boolean
  /**
   * One custom dictionary for both layers: the composer's pre-send scan and
   * the gateway host's egress masker read this same list (the host treats the
   * values as its TERM words).
   */
  dictionary: DictionaryEntry[]
}

/** localStorage key the settings snapshot lives under (the pre-config source, and the fallback when no settings service is there). */
export const SETTINGS_KEY = 'dshgb.settings.v1'

/** Everything on, placeholder style, persist records. */
export const DEFAULT_SETTINGS: Settings = {
  enabled: true,
  /** Host-half seam observation (counts only, never text). */
  hostObserve: true,
  categories: {
    phone: true,
    idcard: true,
    bankcard: true,
    crypto: true,
    dictionary: true,
    email: true,
    network: true,
    identity: true,
    apikey: true,
    secret: true,
    pem: true,
    dsn: true,
    suspicious: true,
  },
  style: 'placeholder',
  numberPlaceholders: true,
  highEntropy: 'hint',
  records: 'persist',
  dictionary: [],
}

/** Shape of the storage the store degrades gracefully around. */
export type SettingsStorage = Pick<Storage, 'getItem' | 'setItem'>

export type SettingsStore = ReturnType<typeof createSettingsStore>

/** One `set` at a path of this plugin's Cordis config (dsh-settings' SettingsPathOpView). */
export interface ComposerConfigOp {
  op: 'set'
  path: readonly string[]
  value: unknown
}

/**
 * The part of dsh-client-ui-settings' `ConfigForm` the store uses: a snapshot
 * whose value is this plugin's namespace section, its subscription, and the
 * ordered write. `mutate` is preferred; `set` (one top-level field) is the
 * older fallback.
 */
export interface ComposerConfigForm {
  getSnapshot(): { status?: string; value?: unknown; user?: unknown; writable?: boolean }
  subscribe(listener: () => void): () => void
  mutate?(ops: readonly ComposerConfigOp[]): Promise<boolean>
  set(field: string, value: unknown): Promise<boolean>
}

/** Fresh copy of the defaults (categories included). */
function defaultsSnapshot(): Settings {
  return { ...DEFAULT_SETTINGS, categories: { ...DEFAULT_SETTINGS.categories }, dictionary: [] }
}

/**
 * Shallow-merges `patch` over `base`, skipping undefined values, and
 * deep-merges `categories` over the base categories so partial or older
 * stored payloads stay valid without deeper validation.
 */
function mergeSettings(base: Settings, patch: Partial<Settings>): Settings {
  const merged: Settings = { ...base }
  const writable = merged as Record<keyof Settings, unknown>
  for (const key of Object.keys(patch) as (keyof Settings)[]) {
    if (key === 'categories') continue
    const value = patch[key]
    if (value !== undefined) writable[key] = value
  }
  const patchCategories = patch.categories
  merged.categories =
    patchCategories !== undefined && typeof patchCategories === 'object'
      ? { ...merged.categories, ...patchCategories }
      : { ...base.categories }
  if (patch.dictionary !== undefined) merged.dictionary = sanitizeDictionary(patch.dictionary)
  return merged
}

/** The stored snapshot as a plain object, or undefined when absent/unreadable/not an object. */
function storedSettings(storage: SettingsStorage | null): Partial<Settings> | undefined {
  if (storage === null) return undefined
  let raw: string | null
  try {
    raw = storage.getItem(SETTINGS_KEY)
  } catch {
    return undefined
  }
  if (raw === null) return undefined
  let parsed: unknown
  try {
    parsed = JSON.parse(raw)
  } catch {
    return undefined
  }
  if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) return undefined
  return parsed as Partial<Settings>
}

/**
 * The `composer` object out of a namespace section value. Undefined when the
 * host does not serve one (an older host, or this row is not the plugin's).
 */
export function composerSection(value: unknown): unknown {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) return undefined
  const section = (value as Record<string, unknown>).composer
  return section !== null && typeof section === 'object' && !Array.isArray(section) ? section : undefined
}

/**
 * The composer side of a hosted config section as Settings, filling every
 * absent or wrongly-typed field from the defaults. Undefined when the host
 * serves no `composer` object at all.
 */
export function decodeComposer(section: unknown): Settings | undefined {
  if (section === null || typeof section !== 'object' || Array.isArray(section)) return undefined
  const out = defaultsSnapshot()
  const c = section as Record<string, unknown>
  if (typeof c.enabled === 'boolean') out.enabled = c.enabled
  if (c.categories !== null && typeof c.categories === 'object' && !Array.isArray(c.categories)) {
    const categories = c.categories as Record<string, unknown>
    for (const key of Object.keys(out.categories) as Category[]) {
      if (typeof categories[key] === 'boolean') out.categories[key] = categories[key]
    }
  }
  if (c.style === 'placeholder' || c.style === 'mask') out.style = c.style
  if (typeof c.numberPlaceholders === 'boolean') out.numberPlaceholders = c.numberPlaceholders
  if (c.highEntropy === 'off' || c.highEntropy === 'hint' || c.highEntropy === 'check') out.highEntropy = c.highEntropy
  if (c.records === 'persist' || c.records === 'session' || c.records === 'off') out.records = c.records
  if (typeof c.hostObserve === 'boolean') out.hostObserve = c.hostObserve
  out.dictionary = sanitizeDictionary(c.dictionary)
  return out
}

/** The plain `composer` object a config write carries (what the host's schema validates). */
export function composerValue(settings: Settings): Record<string, unknown> {
  return {
    ...settings,
    categories: { ...settings.categories },
    dictionary: settings.dictionary.map((entry) => ({ ...entry })),
  } as unknown as Record<string, unknown>
}

/** Whether the user layer already has a `composer` object (so migration must not run). */
function userHasComposer(user: unknown): boolean {
  return user !== null && typeof user === 'object' && !Array.isArray(user) && Object.prototype.hasOwnProperty.call(user, 'composer')
}

/** Writes the full snapshot; write failures degrade to in-memory settings. */
function persistSettings(storage: SettingsStorage | null, settings: Settings): void {
  if (storage === null) return
  try {
    storage.setItem(SETTINGS_KEY, JSON.stringify(settings))
    clearStoredDictionary(storage)
  } catch {
    // Ignore: settings keep working in memory.
  }
}

/** Drops the legacy snapshot once the config is the source of truth. */
function clearStoredSettings(storage: SettingsStorage | null): void {
  if (storage === null) return
  try {
    const removable = storage as SettingsStorage & { removeItem?: (key: string) => void }
    if (typeof removable.removeItem === 'function') removable.removeItem(SETTINGS_KEY)
    // A storage without removeItem: a non-object value reads as "nothing stored".
    else storage.setItem(SETTINGS_KEY, 'null')
  } catch {
    // Ignore: nothing more to clean, the user layer already holds the settings.
  }
}

/** The pre-config dictionary snapshot, if any is left in localStorage. */
function storedDictionary(storage: SettingsStorage | null): DictionaryEntry[] {
  if (storage === null) return []
  let raw: string | null
  try {
    raw = storage.getItem(DICTIONARY_KEY)
  } catch {
    return []
  }
  if (raw === null) return []
  try {
    return sanitizeDictionary(JSON.parse(raw))
  } catch {
    return []
  }
}

/** Drops the legacy dictionary snapshot once the config is the source of truth. */
function clearStoredDictionary(storage: SettingsStorage | null): void {
  if (storage === null) return
  try {
    const removable = storage as SettingsStorage & { removeItem?: (key: string) => void }
    if (typeof removable.removeItem === 'function') removable.removeItem(DICTIONARY_KEY)
    // A storage without removeItem: a non-array value reads as "nothing stored".
    else storage.setItem(DICTIONARY_KEY, 'null')
  } catch {
    // Ignore: the config now holds the dictionary.
  }
}

/**
 * Settings store. Two sources, one shape:
 *  - no settings service (`bindConfig` never called, or called with undefined):
 *    the original localStorage-backed store;
 *  - bound to the plugin's Cordis config form: the `composer` object of that
 *    namespace is the source of truth, `set` writes it through the form, and
 *    a localStorage snapshot left by an older version is migrated once (the
 *    user layer has no `composer` yet). Changes from another browser/tab
 *    arrive through the form's snapshot subscription.
 *
 * Storage is optional and every access is failure-tolerant: a null storage or
 * a throwing getItem/setItem degrades to in-memory behavior without throwing.
 */
export function createSettingsStore(storage: SettingsStorage | null) {
  let settings = loadSettings(storage)
  const subscribers = new Set<(s: Settings) => void>()
  /**
   * The shared record retention, read from the same config section value as
   * the gateway host: one `keepDays` / `keepRecords` for both stores.
   */
  let retention: RetentionPolicy = { ...DEFAULT_RETENTION }

  let form: ComposerConfigForm | undefined
  let offForm: (() => void) | undefined
  let formReady = false
  let migrationTried = false
  /** A change made before the form became ready, written once it is. */
  let pendingWrite: Settings | undefined

  function notify(): void {
    for (const fn of subscribers) fn(settings)
  }

  function writeComposer(next: Settings): void {
    const f = form
    if (f === undefined) return
    const value = composerValue(next)
    const write = f.mutate !== undefined
      ? f.mutate([{ op: 'set', path: ['composer'], value }])
      : f.set('composer', value)
    void Promise.resolve(write).then((ok) => {
      if (form !== f) return
      if (ok) {
        // The config holds the settings now: the legacy copy must not survive.
        clearStoredSettings(storage)
        clearStoredDictionary(storage)
        return
      }
      // Refused: the still-current snapshot is the truth; show it again.
      adopt()
    }, () => {
      if (form === f) adopt()
    })
  }

  function adopt(): void {
    const f = form
    if (f === undefined) return
    let snap: ReturnType<ComposerConfigForm['getSnapshot']>
    try {
      snap = f.getSnapshot()
    } catch {
      return
    }
    if (snap.status !== 'ready') {
      formReady = false
      return
    }
    const nextRetention = retentionOf(snap.value)
    if (nextRetention.keepDays !== retention.keepDays || nextRetention.keepRecords !== retention.keepRecords) {
      retention = nextRetention
      notify()
    }
    const decoded = decodeComposer(composerSection(snap.value))
    if (decoded === undefined) {
      formReady = false
      return
    }
    formReady = true

    if (pendingWrite !== undefined) {
      const next = pendingWrite
      pendingWrite = undefined
      if (JSON.stringify(next) !== JSON.stringify(settings)) {
        settings = next
        notify()
      }
      writeComposer(next)
      return
    }

    // First look at a ready form: bring an older localStorage snapshot into
    // the config, unless the user layer already carries composer settings.
    if (!migrationTried) {
      migrationTried = true
      const legacyDictionary = storedDictionary(storage)
      if (!userHasComposer(snap.user) && snap.writable !== false) {
        const legacy = storedSettings(storage)
        if (legacy !== undefined) {
          settings = mergeSettings(defaultsSnapshot(), legacy)
          if (settings.dictionary.length === 0 && legacyDictionary.length > 0) settings.dictionary = legacyDictionary
          notify()
          writeComposer(settings)
          return
        }
      }
      // The composer settings may already live in config (the previous version
      // did not put the dictionary there): bring a legacy dictionary over when
      // the config has none, and drop the stale copy when it does.
      if (legacyDictionary.length > 0) {
        if (decoded.dictionary.length > 0) {
          clearStoredDictionary(storage)
        } else if (snap.writable !== false) {
          settings = { ...decoded, dictionary: legacyDictionary }
          notify()
          writeComposer(settings)
          return
        }
      }
    }

    if (JSON.stringify(decoded) !== JSON.stringify(settings)) {
      settings = decoded
      notify()
    }
  }

  return {
    get(): Settings {
      return settings
    },
    /** The shared record retention (config `keepDays` / `keepRecords`, else the defaults). */
    retention(): RetentionPolicy {
      return retention
    },
    set(patch: Partial<Settings>): void {
      settings = mergeSettings(settings, patch)
      if (form === undefined) {
        persistSettings(storage, settings)
      } else if (formReady) {
        writeComposer(settings)
      } else {
        pendingWrite = settings
      }
      notify()
    },
    subscribe(fn: (s: Settings) => void): () => void {
      subscribers.add(fn)
      return () => {
        subscribers.delete(fn)
      }
    },
    /**
     * Follows the plugin's config form; undefined falls back to localStorage.
     * Returns the disposer. Binding the same form again is a no-op.
     */
    bindConfig(next: ComposerConfigForm | undefined): () => void {
      if (next === form) return () => {}
      if (offForm !== undefined) {
        offForm()
        offForm = undefined
      }
      form = next
      formReady = false
      migrationTried = false
      pendingWrite = undefined
      if (next === undefined) {
        retention = { ...DEFAULT_RETENTION }
        return () => {}
      }
      const onChange = (): void => { adopt() }
      offForm = next.subscribe(onChange)
      adopt()
      return () => {
        if (form === next) {
          offForm?.()
          offForm = undefined
          form = undefined
          formReady = false
        }
      }
    },
  }
}

/** Reads and merges the stored snapshot; any failure yields the defaults. */
function loadSettings(storage: SettingsStorage | null): Settings {
  const base = defaultsSnapshot()
  const stored = storedSettings(storage)
  const settings = stored === undefined ? base : mergeSettings(base, stored)
  if (settings.dictionary.length === 0) {
    const legacy = storedDictionary(storage)
    if (legacy.length > 0) settings.dictionary = legacy
  }
  return settings
}
