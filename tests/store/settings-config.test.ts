import { describe, expect, it } from 'vitest'
import {
  DEFAULT_SETTINGS,
  composerValue,
  createSettingsStore,
  decodeComposer,
  SETTINGS_KEY,
  type ComposerConfigForm,
  type ComposerConfigOp,
  type Settings,
} from '../../src/client/store/settings.ts'
import {
  DICTIONARY_KEY,
  createDictionaryStore,
} from '../../src/client/store/dictionary.ts'

/** localStorage stand-in that also supports the cleanup `removeItem`. */
function memoryStorage(initial: Record<string, string> = {}) {
  const mem = new Map(Object.entries(initial))
  return {
    mem,
    storage: {
      getItem: (key: string) => mem.get(key) ?? null,
      setItem: (key: string, value: string) => void mem.set(key, value),
      removeItem: (key: string) => void mem.delete(key),
    },
  }
}

interface FakeFormOptions {
  composer?: Partial<Settings>
  user?: unknown
  writable?: boolean
  status?: string
  refuse?: boolean
}

/** A ConfigForm stand-in: holds a namespace snapshot and applies `mutate`. */
function createFakeForm(options: FakeFormOptions = {}) {
  let snapshot = {
    status: options.status ?? 'ready',
    value: { showPanel: false, composer: { ...DEFAULT_SETTINGS, ...(options.composer ?? {}) } },
    user: options.user ?? {},
    writable: options.writable ?? true,
  }
  const writes: (readonly ComposerConfigOp[])[] = []
  const listeners = new Set<() => void>()
  const notify = (): void => { for (const fn of [...listeners]) fn() }
  const form: ComposerConfigForm = {
    getSnapshot: () => snapshot,
    set: async () => false,
    subscribe: (fn) => {
      listeners.add(fn)
      return () => { listeners.delete(fn) }
    },
    mutate: async (ops) => {
      writes.push(ops)
      if (options.refuse === true) return false
      const op = ops[0]
      if (op !== undefined && op.op === 'set' && op.path.join('.') === 'composer') {
        snapshot = {
          ...snapshot,
          value: { ...snapshot.value, composer: op.value as Settings },
          user: { ...(snapshot.user as object), composer: op.value },
        }
      }
      notify()
      return true
    },
  }
  return {
    form,
    writes,
    patch(next: Partial<typeof snapshot>) {
      snapshot = { ...snapshot, ...next }
      notify()
    },
  }
}

const flush = (): Promise<void> => new Promise((resolve) => { setTimeout(resolve, 0) })

describe('composer settings as part of the plugin config', () => {
  it('reads the composer section from config and writes edits back through the form', async () => {
    const fake = createFakeForm({ composer: { style: 'mask' } })
    const store = createSettingsStore(null)
    store.bindConfig(fake.form)
    expect(store.get().style).toBe('mask')
    expect(store.get()).not.toBe(DEFAULT_SETTINGS)

    store.set({ style: 'placeholder', categories: { ...DEFAULT_SETTINGS.categories, phone: false } })
    await flush()
    expect(fake.writes).toHaveLength(1)
    expect(fake.writes[0]).toEqual([{ op: 'set', path: ['composer'], value: composerValue(store.get()) }])
    const written = (fake.form.getSnapshot().value as { composer: Settings }).composer
    expect(written.style).toBe('placeholder')
    expect(written.categories.phone).toBe(false)
  })

  it('follows the form when another browser edits the config', () => {
    const fake = createFakeForm()
    const store = createSettingsStore(null)
    store.bindConfig(fake.form)
    expect(store.get().style).toBe('placeholder')
    const seen: string[] = []
    store.subscribe((next) => { seen.push(next.style) })
    fake.patch({ value: { showPanel: false, composer: { ...DEFAULT_SETTINGS, style: 'mask' } } })
    expect(store.get().style).toBe('mask')
    expect(seen).toEqual(['mask'])
  })

  it('migrates a legacy localStorage snapshot into config once, then drops it', async () => {
    const legacy = { ...DEFAULT_SETTINGS, categories: { ...DEFAULT_SETTINGS.categories, phone: false }, style: 'mask' as const }
    const { mem, storage } = memoryStorage({ [SETTINGS_KEY]: JSON.stringify(legacy) })
    const fake = createFakeForm()
    const store = createSettingsStore(storage as never)
    expect(store.get().style).toBe('mask')
    store.bindConfig(fake.form)
    expect(fake.writes).toHaveLength(1)
    expect((fake.writes[0]?.[0]?.value as Settings).style).toBe('mask')
    await flush()
    expect(mem.has(SETTINGS_KEY)).toBe(false)
    expect((fake.form.getSnapshot().value as { composer: Settings }).composer.style).toBe('mask')
    expect((fake.form.getSnapshot().value as { composer: Settings }).composer.categories.phone).toBe(false)
  })

  it('does not overwrite a composer the user layer already carries', () => {
    const { storage } = memoryStorage({ [SETTINGS_KEY]: JSON.stringify({ ...DEFAULT_SETTINGS, style: 'mask' }) })
    const fake = createFakeForm({ user: { composer: { ...DEFAULT_SETTINGS, style: 'placeholder' } } })
    const store = createSettingsStore(storage as never)
    store.bindConfig(fake.form)
    expect(fake.writes).toHaveLength(0)
    expect(store.get().style).toBe('placeholder')
  })

  it('holds a write made before the form is ready, then sends it to config', async () => {
    const fake = createFakeForm({ status: 'loading' })
    const store = createSettingsStore(null)
    store.bindConfig(fake.form)
    store.set({ style: 'mask' })
    expect(store.get().style).toBe('mask')
    expect(fake.writes).toHaveLength(0)
    fake.patch({ status: 'ready' })
    await flush()
    expect(fake.writes).toHaveLength(1)
    expect((fake.writes[0]?.[0]?.value as Settings).style).toBe('mask')
  })

  it('falls back to the config snapshot when the write is refused', async () => {
    const fake = createFakeForm({ composer: { style: 'mask' }, refuse: true })
    const store = createSettingsStore(null)
    store.bindConfig(fake.form)
    store.set({ style: 'placeholder' })
    expect(store.get().style).toBe('placeholder')
    await flush()
    expect(store.get().style).toBe('mask')
  })

  it('degrades to localStorage again when the form goes away', async () => {
    const { mem, storage } = memoryStorage()
    const fake = createFakeForm({ composer: { style: 'mask' } })
    const store = createSettingsStore(storage as never)
    store.bindConfig(fake.form)
    expect(store.get().style).toBe('mask')
    store.bindConfig(undefined)
    store.set({ style: 'placeholder' })
    expect(JSON.parse(mem.get(SETTINGS_KEY) ?? '{}').style).toBe('placeholder')
  })

  it('decodeComposer fills defaults for missing or malformed fields', () => {
    expect(decodeComposer(undefined)).toBeUndefined()
    expect(decodeComposer(null)).toBeUndefined()
    expect(decodeComposer({ style: 'bogus', enabled: 'yes', categories: { phone: false, nosuch: true } })).toEqual({
      ...DEFAULT_SETTINGS,
      categories: { ...DEFAULT_SETTINGS.categories, phone: false },
    })
    expect(decodeComposer({ dictionary: 'nope' })?.dictionary).toEqual([])
  })

  it('carries the dictionary in composer.dictionary and saves edits through the form', async () => {
    const fake = createFakeForm()
    const store = createSettingsStore(null)
    store.bindConfig(fake.form)
    const dictionary = createDictionaryStore(null, store)

    expect(dictionary.get()).toEqual([])
    expect(dictionary.add({ value: 'Project Bluebird', category: 'identity', note: '项目' })).toBe(true)
    expect(dictionary.get()).toEqual([{ value: 'Project Bluebird', category: 'identity', note: '项目' }])
    await flush()
    expect(fake.writes).toHaveLength(1)
    expect(fake.writes[0]).toEqual([{ op: 'set', path: ['composer'], value: composerValue(store.get()) }])
    expect((fake.writes[0]?.[0]?.value as Settings).dictionary).toEqual([
      { value: 'Project Bluebird', category: 'identity', note: '项目' },
    ])

    dictionary.remove('Project Bluebird')
    await flush()
    expect(fake.writes).toHaveLength(2)
    expect((fake.writes[1]?.[0]?.value as Settings).dictionary).toEqual([])
    expect(store.get().dictionary).toEqual([])
  })

  it('migrates a legacy localStorage dictionary into the config once, then drops it', async () => {
    const legacy = [{ value: 'Project Bluebird', category: 'identity', note: '项目' }]
    const { mem, storage } = memoryStorage({ [DICTIONARY_KEY]: JSON.stringify(legacy) })
    const fake = createFakeForm()
    const store = createSettingsStore(storage as never)
    expect(store.get().dictionary).toEqual(legacy)
    store.bindConfig(fake.form)
    expect(fake.writes).toHaveLength(1)
    expect((fake.writes[0]?.[0]?.value as Settings).dictionary).toEqual(legacy)
    await flush()
    expect(mem.has(DICTIONARY_KEY)).toBe(false)
    expect((fake.form.getSnapshot().value as { composer: Settings }).composer.dictionary).toEqual(legacy)
  })

  it('keeps the config dictionary when it already has entries and drops the stale localStorage copy', () => {
    const { mem, storage } = memoryStorage({
      [DICTIONARY_KEY]: JSON.stringify([{ value: 'Old Term', category: 'dictionary' }]),
    })
    const fake = createFakeForm({
      composer: { dictionary: [{ value: 'New Term', category: 'identity' }] },
    })
    const store = createSettingsStore(storage as never)
    store.bindConfig(fake.form)
    expect(fake.writes).toHaveLength(0)
    expect(store.get().dictionary).toEqual([{ value: 'New Term', category: 'identity' }])
    expect(mem.has(DICTIONARY_KEY)).toBe(false)
  })

  it('migrates a legacy settings snapshot and a legacy dictionary together', async () => {
    const legacyDictionary = [{ value: 'Project Bluebird', category: 'identity' }]
    const { mem, storage } = memoryStorage({
      [SETTINGS_KEY]: JSON.stringify({ ...DEFAULT_SETTINGS, style: 'mask' }),
      [DICTIONARY_KEY]: JSON.stringify(legacyDictionary),
    })
    const fake = createFakeForm()
    const store = createSettingsStore(storage as never)
    store.bindConfig(fake.form)
    expect(fake.writes).toHaveLength(1)
    const composer = fake.writes[0]?.[0]?.value as Settings
    expect(composer.style).toBe('mask')
    expect(composer.dictionary).toEqual(legacyDictionary)
    await flush()
    expect(mem.has(SETTINGS_KEY)).toBe(false)
    expect(mem.has(DICTIONARY_KEY)).toBe(false)
  })
})
