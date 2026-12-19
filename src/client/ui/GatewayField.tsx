/**
 * The gateway's configuration fields, drawn with the DSHG page's own controls.
 *
 * The gateway's plugins page keeps its DSH-primitive controls. On the merged
 * page the same fields use the glassbox control language (the switch, the
 * dshgb Select, the dshgb inputs and chips), so the page reads as one design
 * and the light/dark tokens come from one place. Behaviour (risky writes,
 * confirmations, the inert layer) stays in the shared `useGatewayConfig` hook.
 */
import { useEffect, useId, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Select } from './Select.tsx'
import {
  addEntry,
  choiceValue,
  countValue,
  listValue,
  parseCount,
  removeEntry,
  switchValue,
  type FieldSpec,
} from '../../gateway/client/fields.ts'
import type { Key as GatewayKey, T as GatewayT } from '../../gateway/client/locales.ts'
import { excludeChoices, toggleExcluded } from '../../gateway/client/providerChoice.ts'
import type { GatewayConfig } from '../../gateway/client/useGatewayConfig.ts'

/** A switch-styled checkbox that keeps the native input for accessibility. */
export function SwitchRow({
  label,
  hint,
  checked,
  onChange,
  disabled = false,
}: {
  label: string
  hint?: string
  checked: boolean
  onChange: (next: boolean) => void
  disabled?: boolean
}): JSX.Element {
  return (
    <label className="dshgb-set-switchrow" data-disabled={disabled ? 'true' : undefined}>
      <input
        type="checkbox"
        className="dshgb-set-input"
        aria-label={label}
        checked={checked}
        disabled={disabled}
        onChange={(event) => onChange(event.target.checked)}
      />
      <span className="dshgb-set-switch" aria-hidden="true"><span className="dshgb-set-switch-knob" /></span>
      <span className="dshgb-set-switchtext">
        <span className="dshgb-set-switchlabel">{label}</span>
        {hint !== undefined && hint !== '' && <span className="dshgb-set-switchhint">{hint}</span>}
      </span>
    </label>
  )
}

export interface GatewayFieldProps {
  readonly gwT: GatewayT
  readonly gw: GatewayConfig
  readonly field: FieldSpec
}

/**
 * One gateway field in the page's own style.
 *
 * The field's words (name and hint) still come from the gateway's locale;
 * only the frame around them is glassbox's. A field made inert by the chosen
 * intercept layer says so instead of its normal hint, the same reading the
 * gateway's own page gives.
 */
export function GatewayField({ gwT, gw, field }: GatewayFieldProps): JSX.Element {
  const key = field.key
  const title = gwT(`cfg.f.${key}` as GatewayKey)
  const hint = gw.inert(field) ? gwT(`cfg.inert.${key}` as GatewayKey) : gwT(`cfg.f.${key}.hint` as GatewayKey)
  const note = gw.note(field)

  if (field.kind === 'switch') {
    return (
      <div className="dshgb-gwfield" data-kind="switch">
        <SwitchRow
          label={title}
          hint={hint}
          checked={switchValue(gw.value(key), field.default)}
          disabled={gw.disabled || gw.inert(field)}
          onChange={(next) => { void gw.write(field, next) }}
        />
        {note !== undefined && note !== null && <div className="dshgb-gwfield-note">{note}</div>}
      </div>
    )
  }

  let control: ReactNode
  switch (field.kind) {
    case 'choice':
      control = (
        <Select
          label={title}
          value={choiceValue(gw.value(key), field.choices, field.default)}
          options={field.choices.map((c) => ({ value: c, label: gwT(`cfg.f.${key}.${c}` as GatewayKey) }))}
          disabled={gw.disabled}
          onChange={(next) => { void gw.write(field, next) }}
        />
      )
      break
    case 'count':
      control = <GatewayCount gw={gw} gwT={gwT} field={field} />
      break
    case 'list':
      control = <GatewayList gw={gw} gwT={gwT} field={field} />
      break
    case 'providers':
      control = <GatewayProviders gw={gw} gwT={gwT} field={field} />
      break
  }

  return (
    <div className="dshgb-gwfield" data-kind={field.kind}>
      <div className="dshgb-gwfield-row">
        <span className="dshgb-gwfield-title">{title}</span>
        {control}
      </div>
      {hint !== '' && <p className="dshgb-gwfield-hint">{hint}</p>}
      {note !== undefined && note !== null && <div className="dshgb-gwfield-note">{note}</div>}
    </div>
  )
}

/** A whole number saved on blur or Enter, only when valid and changed. */
function GatewayCount({
  gw,
  gwT,
  field,
}: {
  gw: GatewayConfig
  gwT: GatewayT
  field: Extract<FieldSpec, { kind: 'count' }>
}): JSX.Element {
  const value = countValue(gw.value(field.key), field.min, field.default)
  const [draft, setDraft] = useState(String(value))
  // the number on its way: Enter, then the blur a confirmation dialog causes, must not send it twice
  const sending = useRef<number | undefined>(undefined)
  useEffect(() => setDraft(String(value)), [value])
  const parsed = parseCount(draft, field.min)
  const commit = (): void => {
    if (parsed === undefined || parsed === value || parsed === sending.current) return
    sending.current = parsed
    void gw.write(field, parsed).then(() => { sending.current = undefined })
  }
  const title = gwT(`cfg.f.${field.key}` as GatewayKey)
  return (
    <div className="dshgb-gwfield-count">
      <input
        type="number"
        inputMode="numeric"
        min={field.min}
        step={1}
        className="dshgb-gwfield-num"
        aria-label={title}
        aria-invalid={parsed === undefined}
        value={draft}
        disabled={gw.disabled}
        onChange={(event) => setDraft(event.target.value)}
        onBlur={commit}
        onKeyDown={(event) => { if (event.key === 'Enter') commit() }}
      />
      {parsed === undefined && (
        <span className="dshgb-gwfield-error" role="alert">
          {gwT('cfg.countInvalid' as GatewayKey, { min: field.min })}
        </span>
      )}
    </div>
  )
}

/** A list of strings: an input that adds one on Enter or Add, and a tag for each. */
function GatewayList({
  gw,
  gwT,
  field,
}: {
  gw: GatewayConfig
  gwT: GatewayT
  field: Extract<FieldSpec, { kind: 'list' }>
}): JSX.Element {
  const list = listValue(gw.value(field.key), field.default)
  const [draft, setDraft] = useState('')
  const [saving, setSaving] = useState(false)
  const title = gwT(`cfg.f.${field.key}` as GatewayKey)
  const next = addEntry(list, draft, field.anyCase)
  const add = (): void => {
    if (!next || gw.disabled || saving) return
    const sent = draft
    setSaving(true)
    void gw.write(field, next).then((ok) => {
      setSaving(false)
      // the field may have been edited while the change was on its way: keep what is there now
      if (ok) setDraft((now) => (now === sent ? '' : now))
    })
  }
  return (
    <div className="dshgb-gwfield-list">
      <div className="dshgb-gwfield-add">
        <input
          type="text"
          className="dshgb-gwfield-text"
          value={draft}
          placeholder={gwT(`cfg.f.${field.key}.placeholder` as GatewayKey)}
          aria-label={title}
          disabled={gw.disabled}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter') {
              event.preventDefault()
              add()
            }
          }}
        />
        <button
          type="button"
          className="dshgb-settings-btn dshgb-gwfield-addbtn"
          disabled={gw.disabled || saving || !next}
          onClick={add}
        >
          {gwT('cfg.add' as GatewayKey)}
        </button>
      </div>
      {list.length === 0
        ? <p className="dshgb-gwfield-hint">{gwT('cfg.listEmpty' as GatewayKey)}</p>
        : (
          <div className="dshgb-gwfield-tags">
            {list.map((entry) => (
              <span key={entry} className="dshgb-gwfield-tag" title={entry}>
                <span className="dshgb-gwfield-tagtext">{entry}</span>
                <button
                  type="button"
                  className="dshgb-gwfield-tagx"
                  aria-label={gwT('cfg.remove' as GatewayKey, { name: entry })}
                  disabled={gw.disabled}
                  onClick={() => { void gw.write(field, removeEntry(list, entry)) }}
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        )}
    </div>
  )
}

/** The provider checkboxes: tick the ones that should be left alone. */
function GatewayProviders({
  gw,
  gwT,
  field,
}: {
  gw: GatewayConfig
  gwT: GatewayT
  field: Extract<FieldSpec, { kind: 'providers' }>
}): JSX.Element {
  const excluded = listValue(gw.value(field.key), [])
  const rows = excludeChoices(gw.providers ?? [], excluded)
  const listed = new Set(rows.map((row) => row.id))
  return (
    <div className="dshgb-gwfield-providers">
      {rows.length === 0 && <p className="dshgb-gwfield-hint">{gwT('cfg.listEmpty' as GatewayKey)}</p>}
      {rows.map((row) => (
        <label key={row.id} className="dshgb-set-cat" data-on={row.excluded ? 'true' : 'false'}>
          <input
            type="checkbox"
            className="dshgb-set-input"
            aria-label={row.name}
            checked={row.excluded}
            disabled={gw.disabled}
            onChange={() => {
              void gw.write(field, toggleExcluded(listValue(gw.value(field.key), []), row.id))
            }}
          />
          <span className="dshgb-set-cat-tick" aria-hidden="true">
            <svg viewBox="0 0 12 12" width="10" height="10"><path d="M2 6.2 4.8 9 10 3.4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </span>
          <span className="dshgb-set-cat-label">
            {row.registered ? row.name : gwT('cfg.providerAbsent' as GatewayKey, { name: row.name })}
          </span>
        </label>
      ))}
      {excluded.length > 0 && listed.size === 0 && (
        <p className="dshgb-gwfield-hint">{gwT('cfg.excludedNone' as GatewayKey)}</p>
      )}
    </div>
  )
}
