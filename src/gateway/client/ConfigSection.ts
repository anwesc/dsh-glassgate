/**
 * This plugin's configuration, drawn in two official places from one component
 * (docs/adr/0017, docs/adr/0018):
 *  - the bundle's detail page (`plugins.bundle.config`), inline, where the
 *    entry's form is taken from the settings mirror;
 *  - the plugin manager's row page (`plugins.row.config`), which hands the
 *    entry's `form` over itself.
 * Both write through the same revision-aware `mutate`, one write at a time
 * (writeQueue.ts), and both use the Web shell's own controls (configControls.ts).
 *
 * The fields are the everyday ones (fields.ts, docs/adr/0021), all volatile:
 * a change applies from the next model request, without remounting the plugin.
 * A change that sends content as it is or deletes kept data is confirmed
 * first, with the shell's RiskConfirmation.
 * Each group folds; a folded group's header says its state, and which groups
 * are open is kept in this browser.
 *
 * The state and the controls live in useGatewayConfig.ts; the merged DSHG
 * settings page uses the same hook, so a field behaves the same in both.
 */
import { createElement as h, Fragment, useState } from 'react'
import type { ReactNode } from 'react'

import { Fold, Row } from './configControls.ts'
import { FIELDS, GROUPS, groupSummary, inline, type FieldSpec, type GroupId } from './fields.ts'
import type { Key, T } from './locales.ts'
import { useGatewayConfig, type FieldOp, type RowForm } from './useGatewayConfig.ts'
import type { ClientCtx } from './rpc.ts'

export type { FieldOp, RowForm }

/** Where the open groups are kept, so the page comes back as it was left. */
const OPEN_KEY = 'dsh-glassgate.config.open'

/** The groups open on first visit: the masking switches. */
const FIRST_OPEN: readonly GroupId[] = ['mask']

function readOpen(): GroupId[] {
  try {
    const raw: unknown = JSON.parse(globalThis.localStorage?.getItem(OPEN_KEY) ?? 'null')
    if (Array.isArray(raw)) return GROUPS.filter((g) => raw.includes(g))
  } catch {
    // unreadable or unavailable storage: start as on a first visit
  }
  return [...FIRST_OPEN]
}

function writeOpen(open: readonly GroupId[]): void {
  try {
    globalThis.localStorage?.setItem(OPEN_KEY, JSON.stringify(open))
  } catch {
    // storage full or blocked: the page still folds, it just forgets
  }
}

/** Locale keys built from a field's name (they all exist: test/fields.test.ts checks them). */
const key = (s: string): Key => s as Key

export function ConfigSection(props: { ctx: ClientCtx; t: T; form?: RowForm }): ReactNode {
  const { t } = props
  const cfg = useGatewayConfig(props.ctx, props.t, props.form)
  const [open, setOpen] = useState<GroupId[]>(readOpen)
  const toggle = (g: GroupId): void =>
    setOpen((was) => {
      const next = was.includes(g) ? was.filter((x) => x !== g) : GROUPS.filter((x) => x === g || was.includes(x))
      writeOpen(next)
      return next
    })
  if (!cfg.form) return h('div', { className: 'pgw-empty' }, t('cfg.unavailable'))
  // a form that is there but not ready (the settings service refused the value)
  // shows defaults that are not the saved ones: say it is still being read
  const loading = cfg.ready ? null : h('div', { className: 'pgw-cfg__desc', role: 'status' }, t('cfg.loading'))
  const shown = Object.fromEntries(FIELDS.map((f) => [f.key, cfg.value(f.key)]))
  const group = (g: GroupId): ReactNode => {
    const fields = FIELDS.filter((f) => f.group === g)
    const name = t(key(`cfg.g.${g}`))
    const isOpen = open.includes(g)
    const parts = groupSummary(g, shown)
    const problem = fields.some((f) => cfg.note(f) !== undefined)
    const summary = cfg.ready
      ? [
          ...parts.map((p, i) => h('span', { key: i, className: p.off ? 'pgw-fold__part pgw-fold__part--off' : 'pgw-fold__part' }, t(key(p.key), p.params))),
          problem ? h('span', { key: 'problem', className: 'pgw-fold__part pgw-fold__part--error' }, t('cfg.s.problem')) : null,
        ]
      : null
    return h(
      Fold,
      { key: g, title: name, summary, open: isOpen, toggleLabel: t(isOpen ? 'cfg.collapse' : 'cfg.expand', { name }), onToggle: () => toggle(g) },
      fields.map((f) =>
        h(Row, { key: f.key, title: t(key(`cfg.f.${f.key}`)), titleId: `${cfg.ids}${f.key}`, hint: t(key(`cfg.f.${f.key}.hint`)), note: cfg.showHint(f), inline: inline(f), half: f.half === true }, cfg.control(f)),
      ),
    )
  }
  return h(
    Fragment,
    null,
    h(
      'section',
      { className: 'pgw-cfg', 'aria-busy': cfg.busy || undefined },
      // the row page carries its own heading; the inline section on the bundle page needs one
      props.form ? null : h('h3', { className: 'pgw-title' }, t('cfg.title')),
      cfg.failed ? h('div', { className: 'pgw-notice pgw-notice--error', role: 'alert' }, t('cfg.failed')) : null,
      loading,
      h('div', { className: 'pgw-cfg__folds' }, GROUPS.map(group)),
      h('p', { className: 'pgw-cfg__desc pgw-cfg__foot' }, t('cfg.applies'), ' ', t('cfg.others')),
    ),
    cfg.confirmation,
  )
}
