/**
 * The state behind the gateway's configuration controls: the entry's form
 * (from the settings mirror, or handed over by the row page), the ordered
 * writes, the confirmation a risky change asks for, and the provider list the
 * picker needs. One hook, so the plugins page's own section and the merged
 * DSHG settings page draw the same controls with the same rules.
 */
import { Button, RiskConfirmation } from '@deepseek-ai/dsh-client-ui-primitives'
import { createElement as h, useEffect, useId, useMemo, useRef, useState, useSyncExternalStore } from 'react'
import type { ReactNode } from 'react'

import { CountField, ListEditor, Select, SwitchControl } from './configControls.ts'
import { choiceValue, countValue, listValue, pickedSummary, riskOf, switchValue, type FieldSpec, type RiskyChange } from './fields.ts'
import { useLive } from './live.ts'
import type { Key, T } from './locales.ts'
import { configForms, findNamespace } from './panelConfig.ts'
import { excludeChoices, toggleExcluded } from './providerChoice.ts'
import { fetchProviders, type ClientCtx, type ProviderEntry } from './rpc.ts'
import { panelFailure, panelFailureText } from './sidebar.ts'
import { WriteQueue, type QueueState } from './writeQueue.ts'

/** One path-addressed write, as the settings service takes it. */
export interface FieldOp {
  op: 'set'
  path: readonly string[]
  value: unknown
}

/** The page's form, as `plugins.row.config` hands it over. */
export interface RowForm {
  state: { status: string; value?: Record<string, unknown>; revision?: number; writable: boolean }
  mutate(ops: readonly FieldOp[], revision?: number): Promise<boolean>
}

/** The entry's form found in the settings mirror, for the copy of this page that gets no `form` prop. */
function useMirrorForm(): RowForm | undefined {
  const [, bump] = useState(0)
  const forms = useSyncExternalStore(configForms.subscribe, configForms.get)
  const mirror = useMemo(() => {
    try {
      return forms?.describe()
    } catch {
      return undefined
    }
  }, [forms])
  useEffect(() => {
    if (!mirror) return
    void Promise.resolve(mirror.ensure()).catch(() => {})
    return mirror.subscribe(() => bump((n) => n + 1))
  }, [mirror])
  const view = mirror?.getSnapshot().view
  const ns = useMemo(() => (view ? findNamespace(view.namespaces) : undefined), [view])
  const form = useMemo(() => {
    try {
      return forms && ns !== undefined ? forms.get(ns) : undefined
    } catch {
      return undefined
    }
  }, [forms, ns])
  useEffect(() => (form ? form.subscribe(() => bump((n) => n + 1)) : undefined), [form])
  // the form's snapshot keeps its identity until it changes, so it is the memo's key
  const snap = form?.getSnapshot()
  return useMemo(() => {
    if (!form || !snap) return undefined
    const mutate = form.mutate
    const write = mutate
      ? (ops: readonly FieldOp[], revision?: number) => mutate.call(form, ops, revision)
      : async (ops: readonly FieldOp[]): Promise<boolean> => {
          // a form without the batch call: one field at a time, which is all this page writes
          for (const op of ops) if (!(await form.set(op.path.join('.'), op.value))) return false
          return true
        }
    return { state: { status: snap.status, value: snap.value, revision: snap.revision, writable: snap.writable !== false }, mutate: write }
  }, [form, snap])
}

/** Locale keys built from a field's name (they all exist: test/fields.test.ts checks them). */
const key = (s: string): Key => s as Key

/** A change waiting on its confirmation, and how to tell its caller whether it was written. */
interface Asking {
  f: FieldSpec
  next: unknown
  change: RiskyChange
  resolve(ok: boolean): void
}

/** The gateway settings controls, bound to one form; everything both pages need. */
export interface GatewayConfig {
  readonly ids: string
  readonly form: RowForm | undefined
  /** The form's status is ready; before that the page shows defaults, not the saved ones. */
  readonly ready: boolean
  readonly writable: boolean
  readonly disabled: boolean
  /** The layer chosen in the form: under llm/stream two switches cannot be honoured. */
  readonly layer: 'stream' | 'dispatcher'
  readonly busy: boolean
  readonly failed: boolean
  readonly providers: readonly ProviderEntry[] | null
  readonly unavailable: boolean
  /** Retry the provider list after it could not be read. */
  retry(): void
  /** The field's value: the saved one, or the one still on its way. */
  value(k: FieldSpec['key']): unknown
  /** Whether the current layer makes this switch inert (it stays where it is, and says so). */
  inert(f: FieldSpec): boolean
  /** Writes `next` to `f`, asking first when the change is a risky one; resolves with whether it was written. */
  write(f: FieldSpec, next: unknown): Promise<boolean>
  /** The control for one field, already wired to `write`. */
  control(f: FieldSpec): ReactNode
  /** A note under the field: why the tab would not appear, or why the provider list is unavailable. */
  note(f: FieldSpec): ReactNode
  /** The hint under the field, or the line that says the layer makes it inert. */
  showHint(f: FieldSpec): ReactNode
  /** The provider's display name, falling back to its id. */
  providerName(id: string): string
  /** The risk-confirmation dialog (always rendered; it opens itself while a change waits). */
  confirmation: ReactNode
}

export function useGatewayConfig(ctx: ClientCtx, t: T, handed?: RowForm): GatewayConfig {
  const mirrored = useMirrorForm()
  const form = handed ?? mirrored
  // the queue sends with the form as it is when each write goes, not as it was when it was queued
  const formRef = useRef(form)
  formRef.current = form
  const [queueState, setQueueState] = useState<QueueState>({ busy: false, failed: false })
  const [queue] = useState(
    () =>
      new WriteQueue((path, value, followOn) => {
        const f = formRef.current
        if (!f) return Promise.resolve(false)
        // the first write is fenced by the revision the page read; the ones queued behind it by the latest
        return f.mutate([{ op: 'set', path: [path], value }], followOn ? undefined : f.state.revision)
      }, setQueueState),
  )
  const [asking, setAsking] = useState<Asking | null>(null)
  const [ack, setAck] = useState(false)
  const failure = useSyncExternalStore(panelFailure.subscribe, panelFailure.get)
  const ids = useId()
  const [providers, setProviders] = useState<ProviderEntry[] | null>(null)
  const [unavailable, setUnavailable] = useState(false)
  const [tries, setTries] = useState(0)
  const live = useLive()
  useEffect(() => {
    const signal = live.next()
    void fetchProviders(ctx, signal).then((r) => {
      if (signal.aborted) return
      setUnavailable(!r.ok)
      setProviders(r.ok ? r.value : [])
    })
  }, [ctx, tries, live])
  const state = form?.state
  const ready = state?.status === 'ready'
  const writable = state?.writable !== false
  const saved = state?.value ?? {}
  // what each field shows and the next change starts from: the saved value, or the one still on its way
  const value = (k: FieldSpec['key']): unknown => queue.latest(k, saved[k])
  const disabled = !ready || !writable
  // Where the gateway intercepts, as this form says it: choosing llm/stream
  // here already greys out the switches that half cannot honour (docs/adr/0040).
  const layer: 'stream' | 'dispatcher' = value('intercept') === 'stream' ? 'stream' : 'dispatcher'
  /** A switch the stream half cannot honour: it stays where it is, and says so. */
  const inert = (f: FieldSpec): boolean => layer === 'stream' && (f.key === 'maskKeys' || f.key === 'vendorView')
  const providerName = (id: string): string => providers?.find((p) => p.id.toLowerCase() === id.toLowerCase())?.name ?? id
  /** Writes `next` to `f`, asking first when the change is a risky one; resolves with whether it was written. */
  const write = (f: FieldSpec, next: unknown): Promise<boolean> => {
    if (disabled) return Promise.resolve(false)
    const change = riskOf(f, value(f.key), next)
    if (!change) return queue.write(f.key, next)
    return new Promise((resolve) => {
      setAck(false)
      setAsking((was) => {
        // a newer risky change replaces one still being asked about
        was?.resolve(false)
        return { f, next, change, resolve }
      })
    })
  }
  const closeAsking = (ok: boolean): void => {
    const a = asking
    setAsking(null)
    setAck(false)
    if (!a) return
    if (ok) void queue.write(a.f.key, a.next).then(a.resolve)
    else a.resolve(false)
  }
  const control = (f: FieldSpec): ReactNode => {
    const title = t(key(`cfg.f.${f.key}`))
    switch (f.kind) {
      case 'switch':
        return h(SwitchControl, { label: title, checked: switchValue(value(f.key), f.default), disabled: disabled || inert(f), onChange: (next) => void write(f, next) })
      case 'choice': {
        const now = choiceValue(value(f.key), f.choices, f.default)
        return h(Select, {
          label: t(key(`cfg.f.${f.key}.${now}`)),
          labelledBy: `${ids}${f.key}`,
          items: f.choices.map((c) => ({ id: c, label: t(key(`cfg.f.${f.key}.${c}`)) })),
          selectedId: now,
          disabled,
          onSelect: (id) => {
            if (id !== now) void write(f, id)
          },
        })
      }
      case 'list':
        return h(ListEditor, { t, label: title, list: listValue(value(f.key), f.default), anyCase: f.anyCase, placeholder: t(key(`cfg.f.${f.key}.placeholder`)), disabled, onChange: (next) => write(f, next) })
      case 'count':
        return h(CountField, { t, value: countValue(value(f.key), f.min, f.default), min: f.min, label: title, disabled, onChange: (next) => write(f, next) })
      case 'providers':
        return providerSelect(f)
    }
  }
  const providerSelect = (f: FieldSpec): ReactNode => {
    const excluded = listValue(value(f.key), [])
    const rows = excludeChoices(providers ?? [], excluded)
    const names = rows.filter((r) => r.excluded).map((r) => r.name)
    const summary = pickedSummary(names, t('cfg.sep'))
    const label = summary.kind === 'none' ? t('cfg.excludedNone') : summary.kind === 'some' ? summary.names : t('cfg.excludedMany', { names: summary.names, n: summary.n })
    return h(Select, {
      label,
      labelledBy: `${ids}${f.key}`,
      multi: true,
      // an excluded id without an adapter stays listed so it can be unchecked
      items: rows.map((r) => ({ id: r.id, label: r.registered ? r.name : t('cfg.providerAbsent', { name: r.name }) })),
      selectedIds: rows.filter((r) => r.excluded).map((r) => r.id),
      disabled,
      // each tick starts from the choice as it will be once the ticks before it are saved
      onSelect: (id) => void write(f, toggleExcluded(listValue(value(f.key), []), id)),
    })
  }
  const note = (f: FieldSpec): ReactNode => {
    // why the tab would not appear, said where the switch is (docs/adr/0017)
    if (f.key === 'showPanel' && failure) return h('div', { className: 'pgw-cfg__desc pgw-cfg__desc--error' }, t('cfg.sidebarFailed', { reason: panelFailureText(failure, t) }))
    if (f.key === 'excludeProviders' && unavailable)
      return h(
        'div',
        { className: 'pgw-cfg__desc pgw-cfg__desc--error' },
        t('cfg.providerListUnavailable'),
        ' ',
        h(Button, { variant: 'outline', size: 'sm', onClick: () => setTries((n) => n + 1) }, t('cfg.retry')),
      )
    return undefined
  }
  /** What replaces a field's hint where the current layer makes the field inert. */
  const showHint = (f: FieldSpec): ReactNode => (inert(f) ? h('div', { className: 'pgw-cfg__desc' }, t(key(`cfg.inert.${f.key}`))) : note(f))
  const confirm = asking ? riskWords(asking, t, asking.f.key === 'excludeProviders' ? providerName : (x) => x) : null
  const confirmation = h(RiskConfirmation, {
    open: asking !== null,
    title: confirm?.title ?? '',
    description: confirm?.body ?? '',
    acknowledgeLabel: confirm?.ack ?? '',
    cancelLabel: t('card.cancel'),
    closeLabel: t('card.close'),
    confirmLabel: t('cfg.risk.confirm'),
    acknowledged: ack,
    onAcknowledgedChange: setAck,
    onCancel: () => closeAsking(false),
    onConfirm: () => closeAsking(true),
  })
  return {
    ids,
    form,
    ready,
    writable,
    disabled,
    layer,
    busy: queueState.busy,
    failed: queueState.failed,
    providers,
    unavailable,
    retry: () => setTries((n) => n + 1),
    value,
    inert,
    write,
    control,
    note,
    showHint,
    providerName,
    confirmation,
  }
}

/** The confirmation's words for a risky change: what it costs, in general and for this field. */
function riskWords(a: Asking, t: T, name: (entry: string) => string): { title: string; body: string; ack: string } {
  const { change } = a
  const params: Record<string, string | number> = {}
  const names = change.added ?? change.removed
  if (names) params.names = names.map(name).join(t('cfg.sep'))
  if (change.from !== undefined) params.from = change.from
  if (change.to !== undefined) params.to = change.to
  return {
    title: t(change.risk === 'send' ? 'cfg.risk.send.title' : change.risk === 'delete' ? 'cfg.risk.delete.title' : 'cfg.risk.log.title'),
    body: t(key(`cfg.r.${a.f.key}`), params),
    ack: t(change.risk === 'send' ? 'cfg.risk.send.ack' : change.risk === 'delete' ? 'cfg.risk.delete.ack' : 'cfg.risk.log.ack'),
  }
}
