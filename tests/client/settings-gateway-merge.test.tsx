import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, expect, it } from 'vitest'
import { createSettingsStore } from '../../src/client/store/settings.ts'
import { SettingsSection } from '../../src/client/ui/SettingsSection.tsx'
import type { T as GatewayT } from '../../src/gateway/client/locales.ts'
import type { ClientCtx } from '../../src/gateway/client/rpc.ts'
import type { FieldOp, RowForm } from '../../src/gateway/client/useGatewayConfig.ts'

afterEach(cleanup)

const t = (key: string): string => key
const gwT = ((key: string) => key) as GatewayT

function fakeCtx(): ClientCtx {
  return {
    get: () => undefined,
    effect: () => undefined,
    slots: { inject: () => undefined, register: () => undefined },
    locale: { register: () => undefined, bind: () => gwT },
  } as unknown as ClientCtx
}

function formWith(value: Record<string, unknown>): { form: RowForm; writes: FieldOp[][] } {
  const state = { status: 'ready', value, revision: 1, writable: true }
  const writes: FieldOp[][] = []
  const form: RowForm = {
    get state() {
      return state
    },
    mutate: async (ops) => {
      writes.push([...ops])
      return true
    },
  }
  return { form, writes }
}

it('draws the gateway fields in the merged cards instead of a second embedded form', () => {
  const store = createSettingsStore(null)
  const { form } = formWith({ enabled: true, record: true })
  render(<SettingsSection t={t} store={store} gateway={{ ctx: fakeCtx(), t: gwT, form }} />)

  // every gateway field except `record` (offered by the shared record selector) has one row
  for (const key of [
    'enabled', 'shape', 'maskKeys', 'restoreLog', 'toolGuard', 'keepDays', 'recordContext',
    'vendorView', 'egressHosts', 'egressPersonal', 'egressNonJson', 'intercept',
    'excludeProviders', 'showPanel',
  ]) {
    expect(screen.getByText(`cfg.f.${key}`)).toBeTruthy()
  }
  expect(screen.queryByText('cfg.title')).toBeNull()
  // the gateway's own master switch sits beside glassbox's and is not the same control
  expect(screen.getAllByText('cfg.f.enabled')).toHaveLength(1)
})

it('writes the gateway record switch together with the shared three-way record mode', async () => {
  const store = createSettingsStore(null)
  const { form, writes } = formWith({ enabled: true, record: true })
  render(<SettingsSection t={t} store={store} gateway={{ ctx: fakeCtx(), t: gwT, form }} />)

  fireEvent.click(screen.getByLabelText('settings.records'))
  fireEvent.click(screen.getByRole('option', { name: 'settings.recordsSession' }))

  // turning gateway recording off is a risky change: the confirmation comes first
  expect(store.get().records).toBe('persist')
  expect(writes).toHaveLength(0)
  fireEvent.click(screen.getByRole('button', { name: 'cfg.risk.confirm' }))

  await waitFor(() => expect(writes).toHaveLength(1))
  expect(writes[0]).toEqual([{ op: 'set', path: ['record'], value: false }])
  await waitFor(() => expect(store.get().records).toBe('session'))
})

it('leaves both layers alone when the gateway confirmation is cancelled', async () => {
  const store = createSettingsStore(null)
  const { form, writes } = formWith({ enabled: true, record: true })
  render(<SettingsSection t={t} store={store} gateway={{ ctx: fakeCtx(), t: gwT, form }} />)

  fireEvent.click(screen.getByLabelText('settings.records'))
  fireEvent.click(screen.getByRole('option', { name: 'settings.recordsSession' }))
  fireEvent.click(screen.getByRole('button', { name: 'cancel' }))

  await new Promise((resolve) => setTimeout(resolve, 0))
  expect(writes).toHaveLength(0)
  expect(store.get().records).toBe('persist')
})

it('shows the more conservative record mode and notes a hand-edited mismatch', () => {
  const store = createSettingsStore(null)
  const { form } = formWith({ enabled: true, record: false })
  render(<SettingsSection t={t} store={store} gateway={{ ctx: fakeCtx(), t: gwT, form }} />)

  // composer says persist, gateway says no disk record: the page shows session and says why
  expect(screen.getByText('settings.recordsMismatch')).toBeTruthy()
  fireEvent.click(screen.getByLabelText('settings.records'))
  fireEvent.click(screen.getByRole('option', { name: 'settings.recordsSession' }))
  expect(store.get().records).toBe('session')
  expect(screen.queryByText('settings.recordsMismatch')).toBeNull()
})

it('leaves the gateway controls out when no gateway binding is given', () => {
  const store = createSettingsStore(null)
  render(<SettingsSection t={t} store={store} />)
  expect(screen.queryByText('cfg.f.enabled')).toBeNull()
  expect(screen.queryByText('settings.egress')).toBeNull()
  // the shared controls still work without a gateway
  fireEvent.click(screen.getByLabelText('settings.enabled'))
  expect(store.get().enabled).toBe(false)
})
