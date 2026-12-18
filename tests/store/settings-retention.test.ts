import { expect, it } from 'vitest'
import { createSettingsStore, DEFAULT_SETTINGS, type ComposerConfigForm } from '../../src/client/store/settings.ts'
import { DEFAULT_RETENTION } from '../../src/shared/privacyRecord.ts'

it('reads the shared record retention from the plugin config and follows edits', () => {
  let snapshot = {
    status: 'ready',
    value: { showPanel: false, composer: { ...DEFAULT_SETTINGS }, keepDays: 7, keepRecords: 42 },
    user: {},
    writable: true,
  }
  const listeners = new Set<() => void>()
  const form = {
    getSnapshot: () => snapshot,
    set: async () => false,
    subscribe: (fn: () => void) => {
      listeners.add(fn)
      return () => { listeners.delete(fn) }
    },
    mutate: async () => true,
  } as unknown as ComposerConfigForm
  const store = createSettingsStore(null)
  expect(store.retention()).toEqual(DEFAULT_RETENTION)

  store.bindConfig(form)
  expect(store.retention()).toEqual({ keepDays: 7, keepRecords: 42 })

  const notifications: number[] = []
  store.subscribe(() => { notifications.push(1) })
  snapshot = { ...snapshot, value: { ...snapshot.value, keepDays: 3 } }
  for (const fn of listeners) fn()
  expect(store.retention()).toEqual({ keepDays: 3, keepRecords: 42 })
  expect(notifications).toHaveLength(1)

  store.bindConfig(undefined)
  expect(store.retention()).toEqual(DEFAULT_RETENTION)
})
