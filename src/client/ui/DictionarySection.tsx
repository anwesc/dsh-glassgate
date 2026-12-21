import { useEffect, useId, useRef, useState, type FormEvent } from 'react'
import { CATEGORY_ORDER, type Category } from '../detector/types.ts'
import type { Translator } from '../kit.ts'
import {
  DICTIONARY_MAX,
  DICTIONARY_VALUE_MAX,
  sanitizeDictionary,
  type DictionaryEntry,
  type DictionaryPatch,
  type DictionaryReplacement,
  type DictionaryStore,
} from '../store/dictionary.ts'
import { Select } from './Select.tsx'

/** Categories a dictionary entry can report as: the same 13 the detector uses. */
const ENTRY_CATEGORIES: readonly Category[] = [
  'dictionary',
  ...CATEGORY_ORDER.filter((category) => category !== 'dictionary'),
]

/** The per-entry replacement choice: '' follows the global style. */
type ReplacementChoice = '' | DictionaryReplacement

/** Everything the add / edit form collects for one term. */
interface EntryDraft {
  readonly value: string
  readonly category: Category
  readonly replacement: ReplacementChoice
  readonly replacementText: string
  readonly note: string
}

const EMPTY_DRAFT: EntryDraft = {
  value: '',
  category: 'dictionary',
  replacement: '',
  replacementText: '',
  note: '',
}

function draftOf(entry: DictionaryEntry): EntryDraft {
  return {
    value: entry.value,
    category: entry.category,
    replacement: entry.replacement ?? '',
    replacementText: entry.replacementText ?? '',
    note: entry.note ?? '',
  }
}

/** The label a dictionary placeholder shows, with or without a note. */
function placeholderLabel(note: string): string {
  return note !== '' ? `【自定义：${note}】` : '【自定义】'
}

/**
 * What this entry will actually show when it hits. It mirrors the detector's
 * rules: an empty custom text falls back to the global style, because that is
 * what the replacement engine does.
 */
function replacementEffect(t: Translator, entry: DictionaryEntry): string {
  if (entry.replacement === undefined) return t('dictionary.effect.inherit')
  if (entry.replacement === 'placeholder') {
    return `${t('dictionary.replacement.placeholder')} → ${placeholderLabel(entry.note ?? '')}`
  }
  if (entry.replacement === 'mask') return t('dictionary.replacement.mask')
  const text = entry.replacementText ?? ''
  if (text === '') return t('dictionary.effect.customMissing')
  return `${t('dictionary.replacement.custom')} → ${text}`
}

interface EntryError {
  readonly field: 'value' | 'replacementText' | 'form'
  readonly message: string
}

interface EntryFormProps {
  readonly t: Translator
  readonly mode: 'add' | 'edit'
  readonly initial: EntryDraft
  /** The current list, used to reject a renamed duplicate before saving. */
  readonly entries: readonly DictionaryEntry[]
  /** The value the edited entry currently has; absent for a new entry. */
  readonly originalValue?: string
  onSubmit(draft: EntryDraft): boolean
  onCancel(): void
}

/**
 * One form for both adding a term and editing an existing one. Every field
 * that the saved entry actually stores is visible and labelled, including the
 * per-entry replacement that used to live only in the list rows.
 */
function EntryForm({ t, mode, initial, entries, originalValue, onSubmit, onCancel }: EntryFormProps): JSX.Element {
  const [draft, setDraft] = useState<EntryDraft>(initial)
  const [error, setError] = useState<EntryError | null>(null)
  const uid = useId()
  const ids = {
    title: `${uid}-title`,
    value: `${uid}-value`,
    valueHint: `${uid}-value-hint`,
    valueError: `${uid}-value-error`,
    replacementText: `${uid}-replacement-text`,
    replacementTextHint: `${uid}-replacement-text-hint`,
    replacementTextError: `${uid}-replacement-text-error`,
    note: `${uid}-note`,
    noteHint: `${uid}-note-hint`,
  }
  const valueError = error !== null && error.field === 'value' ? error : null
  const replacementTextError = error !== null && error.field === 'replacementText' ? error : null
  const formError = error !== null && error.field === 'form' ? error.message : null

  const update = (patch: Partial<EntryDraft>): void => {
    setDraft((current) => ({ ...current, ...patch }))
    setError(null)
  }

  const submit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault()
    const value = draft.value.trim()
    let nextError: EntryError | null = null
    if (value === '') {
      nextError = { field: 'value', message: t('dictionary.error.valueEmpty') }
    } else if (value.length > DICTIONARY_VALUE_MAX) {
      nextError = {
        field: 'value',
        message: t('dictionary.error.valueLong').replace('{max}', String(DICTIONARY_VALUE_MAX)),
      }
    } else if (entries.some((entry) => entry.value !== originalValue && entry.value.toLowerCase() === value.toLowerCase())) {
      nextError = { field: 'value', message: t('dictionary.error.duplicate') }
    } else if (draft.replacement === 'custom' && draft.replacementText.trim() === '') {
      nextError = { field: 'replacementText', message: t('dictionary.error.customRequired') }
    }
    if (nextError !== null) {
      setError(nextError)
      return
    }
    if (!onSubmit({ ...draft, value })) {
      setError({ field: 'form', message: t('dictionary.error.saveFailed') })
    }
  }

  return (
    <form className="dshgb-dict-form" aria-labelledby={ids.title} onSubmit={submit} noValidate>
      <h4 id={ids.title} className="dshgb-dict-form-title">
        {mode === 'add' ? t('dictionary.addNew') : t('dictionary.editTitle')}
      </h4>
      <div className="dshgb-dict-form-grid">
        <div className="dshgb-dict-field dshgb-dict-field-wide">
          <label className="dshgb-dict-label" htmlFor={ids.value}>{t('dictionary.valueLabel')}</label>
          <input
            id={ids.value}
            type="text"
            className="dshgb-dictionary-input"
            value={draft.value}
            maxLength={DICTIONARY_VALUE_MAX}
            placeholder={t('dictionary.valuePlaceholder')}
            autoFocus
            aria-invalid={valueError !== null ? true : undefined}
            aria-describedby={valueError !== null ? ids.valueError : ids.valueHint}
            onChange={(event) => update({ value: event.target.value })}
          />
          <span id={ids.valueHint} className="dshgb-dict-field-hint">
            {t('dictionary.valueHint').replace('{max}', String(DICTIONARY_VALUE_MAX))}
          </span>
          {valueError !== null && (
            <p id={ids.valueError} className="dshgb-dict-field-error" role="alert">{valueError.message}</p>
          )}
        </div>

        <div className="dshgb-dict-field">
          <span className="dshgb-dict-label">{t('dictionary.categoryLabel')}</span>
          <Select
            label={t('dictionary.categoryLabel')}
            preferAbove
            value={draft.category}
            options={ENTRY_CATEGORIES.map((category) => ({ value: category, label: t(`category.${category}`) }))}
            onChange={(category) => update({ category })}
          />
          <span className="dshgb-dict-field-hint">{t('dictionary.categoryHint')}</span>
        </div>

        <div className="dshgb-dict-field">
          <span className="dshgb-dict-label">{t('dictionary.replacementLabel')}</span>
          <Select
            label={t('dictionary.replacementLabel')}
            preferAbove
            value={draft.replacement}
            options={[
              { value: '', label: t('dictionary.replacement.inherit') },
              { value: 'placeholder', label: t('dictionary.replacement.placeholder') },
              { value: 'mask', label: t('dictionary.replacement.mask') },
              { value: 'custom', label: t('dictionary.replacement.custom') },
            ]}
            onChange={(replacement) => update({ replacement })}
          />
          <span className="dshgb-dict-field-hint">{t('dictionary.replacementHint')}</span>
        </div>

        {draft.replacement === 'custom' && (
          <div className="dshgb-dict-field dshgb-dict-field-wide">
            <label className="dshgb-dict-label" htmlFor={ids.replacementText}>
              {t('dictionary.replacementTextLabel')}
            </label>
            <input
              id={ids.replacementText}
              type="text"
              className="dshgb-dictionary-input"
              value={draft.replacementText}
              maxLength={DICTIONARY_VALUE_MAX}
              placeholder={t('dictionary.replacementTextPlaceholder')}
              aria-invalid={replacementTextError !== null ? true : undefined}
              aria-describedby={replacementTextError !== null ? ids.replacementTextError : ids.replacementTextHint}
              onChange={(event) => update({ replacementText: event.target.value })}
            />
            <span id={ids.replacementTextHint} className="dshgb-dict-field-hint">
              {t('dictionary.replacementTextHint')}
            </span>
            {replacementTextError !== null && (
              <p id={ids.replacementTextError} className="dshgb-dict-field-error" role="alert">
                {replacementTextError.message}
              </p>
            )}
          </div>
        )}

        <div className="dshgb-dict-field dshgb-dict-field-wide">
          <label className="dshgb-dict-label" htmlFor={ids.note}>{t('dictionary.noteLabel')}</label>
          <input
            id={ids.note}
            type="text"
            className="dshgb-dictionary-input"
            value={draft.note}
            maxLength={40}
            placeholder={t('dictionary.notePlaceholder')}
            aria-describedby={ids.noteHint}
            onChange={(event) => update({ note: event.target.value })}
          />
          <span id={ids.noteHint} className="dshgb-dict-field-hint">{t('dictionary.noteHint')}</span>
        </div>
      </div>

      <div className="dshgb-dict-form-foot">
        {formError !== null && (
          <p className="dshgb-dict-field-error" role="alert">{formError}</p>
        )}
        <div className="dshgb-dict-form-actions">
          <button type="button" className="dshgb-settings-btn" onClick={onCancel}>
            {t('dictionary.cancel')}
          </button>
          <button type="submit" className="dshgb-settings-btn dshgb-dict-primary">
            {mode === 'add' ? t('dictionary.add') : t('dictionary.save')}
          </button>
        </div>
      </div>
    </form>
  )
}

/** The parsed file waiting for the user to confirm that it replaces the list. */
interface ImportPreview {
  readonly entries: readonly DictionaryEntry[]
  readonly skipped: number
}

/** Props for the dictionary manager inside the settings section. */
export interface DictionarySectionProps {
  readonly t: Translator
  readonly store: DictionaryStore
}

/**
 * The custom dictionary manager: a summary list with per-entry editing, one
 * shared add/edit form, plus JSON import and export. Import and clear both ask
 * for confirmation first, because each replaces or removes the whole list.
 */
export function DictionarySection({ t, store }: DictionarySectionProps): JSX.Element {
  const [entries, setEntries] = useState<readonly DictionaryEntry[]>(() => store.get())
  const [editing, setEditing] = useState<string | null>(null)
  const [showAdd, setShowAdd] = useState(false)
  const [importPreview, setImportPreview] = useState<ImportPreview | null>(null)
  const [notice, setNotice] = useState<string | null>(null)
  const [ioError, setIoError] = useState<string | null>(null)
  const [clearArmed, setClearArmed] = useState(false)
  const fileInput = useRef<HTMLInputElement>(null)

  useEffect(() => store.subscribe((list) => setEntries(list)), [store])

  // A pending clear confirmation or import preview refers to the list as it
  // was; once the list changes from anywhere, those prompts no longer apply.
  useEffect(() => {
    setClearArmed(false)
    setImportPreview(null)
  }, [entries])

  const resetTransient = (): void => {
    setClearArmed(false)
    setImportPreview(null)
    setIoError(null)
    setNotice(null)
  }

  const openAdd = (): void => {
    resetTransient()
    setEditing(null)
    setShowAdd(true)
  }

  const startEdit = (value: string): void => {
    resetTransient()
    setShowAdd(false)
    setEditing(value)
  }

  const saveNew = (draft: EntryDraft): boolean => {
    const ok = store.add({
      value: draft.value.trim(),
      category: draft.category,
      ...(draft.note !== '' ? { note: draft.note } : {}),
      ...(draft.replacement !== '' ? { replacement: draft.replacement } : {}),
      ...(draft.replacement === 'custom' ? { replacementText: draft.replacementText } : {}),
    })
    if (ok) setShowAdd(false)
    return ok
  }

  const saveEdit = (originalValue: string, draft: EntryDraft): boolean => {
    const patch: DictionaryPatch = {
      value: draft.value.trim(),
      category: draft.category,
      note: draft.note === '' ? undefined : draft.note,
      replacement: draft.replacement === '' ? undefined : draft.replacement,
      replacementText: draft.replacement === 'custom' ? draft.replacementText : undefined,
    }
    const ok = store.update(originalValue, patch)
    if (ok) setEditing(null)
    return ok
  }

  const remove = (value: string): void => {
    setNotice(null)
    setIoError(null)
    store.remove(value)
  }

  const stageImport = async (file: File): Promise<void> => {
    setNotice(null)
    setIoError(null)
    try {
      const parsed: unknown = JSON.parse(await file.text()) as unknown
      if (!Array.isArray(parsed)) {
        setImportPreview(null)
        setIoError(t('dictionary.error.importInvalid'))
        return
      }
      const incoming = sanitizeDictionary(parsed)
      if (incoming.length === 0) {
        setImportPreview(null)
        setIoError(t('dictionary.error.importEmpty'))
        return
      }
      setImportPreview({ entries: incoming, skipped: Math.max(0, parsed.length - incoming.length) })
    } catch {
      setImportPreview(null)
      setIoError(t('dictionary.error.importInvalid'))
    }
  }

  const confirmImport = (): void => {
    if (importPreview === null) return
    const skipped = importPreview.skipped
    const count = store.import(importPreview.entries)
    if (count === 0) {
      setImportPreview(null)
      setIoError(t('dictionary.error.importEmpty'))
      return
    }
    const done = t('dictionary.import.done').replace('{count}', String(count))
    setNotice(skipped > 0
      ? `${done} ${t('dictionary.import.skippedDone').replace('{count}', String(skipped))}`
      : done)
    setImportPreview(null)
    setIoError(null)
    setClearArmed(false)
    setEditing(null)
    setShowAdd(false)
  }

  const clearAll = (): void => {
    if (!clearArmed) {
      setImportPreview(null)
      setIoError(null)
      setNotice(null)
      setClearArmed(true)
      return
    }
    const count = entries.length
    store.clear()
    setClearArmed(false)
    setImportPreview(null)
    setIoError(null)
    setEditing(null)
    setShowAdd(false)
    setNotice(t('dictionary.clearDone').replace('{count}', String(count)))
  }

  return (
    <div className="dshgb-dictionary">
      <div className="dshgb-dict-head">
        <span className="dshgb-dict-count">
          <span className="dshgb-dict-count-num">{entries.length}</span>
          <span className="dshgb-dict-count-max">/ {DICTIONARY_MAX}</span>
        </span>
        <span className="dshgb-dict-count-label">{t('dictionary.countLabel')}</span>
      </div>

      {entries.length === 0
        ? (
            <div className="dshgb-dict-empty">
              <span className="dshgb-dict-empty-mark" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 5.5h10.5A2 2 0 0 1 17.5 7.5v11H6.5A1.5 1.5 0 0 1 5 17Z" />
                  <path d="M5 17a1.5 1.5 0 0 1 1.5-1.5h11M8.5 9h5.5" />
                </svg>
              </span>
              <span>{t('dictionary.empty')}</span>
            </div>
          )
        : (
            <ul className="dshgb-dictionary-list" data-editing={editing !== null ? 'true' : undefined}>
              {entries.map((entry) => (
                <li key={entry.value} className="dshgb-dict-item">
                  {editing === entry.value
                    ? (
                        <EntryForm
                          t={t}
                          mode="edit"
                          initial={draftOf(entry)}
                          entries={entries}
                          originalValue={entry.value}
                          onSubmit={(draft) => saveEdit(entry.value, draft)}
                          onCancel={() => setEditing(null)}
                        />
                      )
                    : (() => {
                        const effect = replacementEffect(t, entry)
                        const customMissing = entry.replacement === 'custom' && (entry.replacementText ?? '') === ''
                        return (
                          <div className="dshgb-dict-row">
                            <div className="dshgb-dict-main">
                              <div className="dshgb-dict-line">
                                <span className="dshgb-dictionary-value">{entry.value}</span>
                                <span className="dshgb-dict-badge">{t(`category.${entry.category}`)}</span>
                                {entry.note !== undefined && entry.note !== '' && (
                                  <span className="dshgb-dict-note" title={entry.note}>
                                    <span className="dshgb-dict-meta-tag">{t('dictionary.noteLabel')}</span>
                                    {entry.note}
                                  </span>
                                )}
                              </div>
                              <div className="dshgb-dict-effect">
                                <span className="dshgb-dict-meta-tag">{t('dictionary.effectLabel')}</span>
                                <span className="dshgb-dict-effect-value" data-warn={customMissing ? 'true' : undefined} title={effect}>
                                  {effect}
                                </span>
                              </div>
                            </div>
                            <div className="dshgb-dict-actions">
                              <button type="button" className="dshgb-dict-action" onClick={() => startEdit(entry.value)}>
                                {t('dictionary.edit')}
                              </button>
                              <button
                                type="button"
                                className="dshgb-dict-action"
                                aria-label={`${t('dictionary.remove')} ${entry.value}`}
                                onClick={() => remove(entry.value)}
                              >
                                {t('dictionary.removeShort')}
                              </button>
                            </div>
                          </div>
                        )
                      })()}
                </li>
              ))}
            </ul>
          )}

      {showAdd
        ? (
            <EntryForm
              t={t}
              mode="add"
              initial={EMPTY_DRAFT}
              entries={entries}
              onSubmit={saveNew}
              onCancel={() => setShowAdd(false)}
            />
          )
        : (
            <button type="button" className="dshgb-dict-addtoggle" onClick={openAdd}>
              <span className="dshgb-dict-plus" aria-hidden="true">＋</span>
              {t('dictionary.addNew')}
            </button>
          )}

      <div className="dshgb-dictionary-io">
        <button
          type="button"
          className="dshgb-settings-btn"
          onClick={() => {
            const blob = new Blob([JSON.stringify(entries, null, 2)], { type: 'application/json' })
            const url = URL.createObjectURL(blob)
            const link = document.createElement('a')
            link.href = url
            link.download = 'dsh-glassbox-dictionary.json'
            link.click()
            URL.revokeObjectURL(url)
          }}
        >
          {t('dictionary.export')}
        </button>
        <button
          type="button"
          className="dshgb-settings-btn"
          onClick={() => fileInput.current?.click()}
        >
          {t('dictionary.import')}
        </button>
        <input
          ref={fileInput}
          type="file"
          accept="application/json,.json"
          hidden
          onChange={(event) => {
            const input = event.currentTarget
            const file = input.files?.[0]
            if (file !== undefined) void stageImport(file)
            input.value = ''
          }}
        />
        <button
          type="button"
          className="dshgb-settings-btn dshgb-dict-clearbtn"
          onClick={clearAll}
          disabled={entries.length === 0}
        >
          {clearArmed ? t('dictionary.clearConfirm').replace('{count}', String(entries.length)) : t('dictionary.clear')}
        </button>
      </div>

      {importPreview !== null && (
        <section className="dshgb-dict-confirm" role="group" aria-label={t('dictionary.import.confirmTitle')}>
          <strong className="dshgb-dict-confirm-title">{t('dictionary.import.confirmTitle')}</strong>
          <p className="dshgb-dict-confirm-text">
            {t('dictionary.import.confirmBody')
              .replace('{count}', String(importPreview.entries.length))
              .replace('{current}', String(entries.length))}
          </p>
          {importPreview.skipped > 0 && (
            <p className="dshgb-dict-confirm-note">
              {t('dictionary.import.skipped').replace('{count}', String(importPreview.skipped))}
            </p>
          )}
          <div className="dshgb-dict-confirm-actions">
            <button type="button" className="dshgb-settings-btn dshgb-dict-primary" onClick={confirmImport}>
              {t('dictionary.import.confirmAction')}
            </button>
            <button
              type="button"
              className="dshgb-settings-btn"
              onClick={() => setImportPreview(null)}
            >
              {t('dictionary.cancel')}
            </button>
          </div>
        </section>
      )}
      {ioError !== null && (
        <p className="dshgb-dictionary-error" role="alert">{ioError}</p>
      )}
      {notice !== null && (
        <p className="dshgb-dictionary-notice" role="status">{notice}</p>
      )}
    </div>
  )
}
