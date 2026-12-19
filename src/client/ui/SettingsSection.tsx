import { useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { CATEGORY_ORDER } from '../detector/types.ts'
import type { Translator } from '../kit.ts'
import { scanDraft } from '../detector/engine.ts'
import { buildReplacement } from '../detector/replace.ts'
import type { RecordStore } from '../store/records.ts'
import type { DictionaryStore } from '../store/dictionary.ts'
import type { Settings, SettingsStore } from '../store/settings.ts'
import { DictionarySection } from './DictionarySection.tsx'
import { GatewayField, SwitchRow } from './GatewayField.tsx'
import { Select } from './Select.tsx'
import type { UpdateController } from './useUpdateController.ts'
import { FIELDS, switchValue, type FieldSpec } from '../../gateway/client/fields.ts'
import type { T as GatewayT } from '../../gateway/client/locales.ts'
import type { ClientCtx } from '../../gateway/client/rpc.ts'
import { useGatewayConfig, type GatewayConfig, type RowForm } from '../../gateway/client/useGatewayConfig.ts'

/** Detection categories in the fixed order the settings page lists them. */
const CATEGORIES = CATEGORY_ORDER

/** The sample draft the replacement-style preview runs on. */
const PREVIEW_SAMPLE = '电话 13800138000，邮箱 zhang.san@qq.com'

/** What the page needs to draw the gateway's own controls itself. */
export interface GatewaySettingsBinding {
  readonly ctx: ClientCtx
  readonly t: GatewayT
  /** The form when the host hands one over; otherwise the settings mirror is read. */
  readonly form?: RowForm
}

/** Props for the settings page (the DSHG page's Settings tab). */
export interface SettingsSectionProps {
  readonly t: Translator
  readonly store: SettingsStore
  /**
   * Which part of the settings the page shows: the general settings tab, the
   * record settings under the records tab, or the outbound settings under the
   * flow tab. Defaults to the general part.
   */
  readonly part?: 'general' | 'records' | 'flow'
  /** The user's custom dictionary; absent hides the manager. */
  readonly dictionary?: DictionaryStore
  /** Optional records facade; absent disables clearing (nothing to clear). */
  readonly records?: RecordStore & { count?: () => number }
  /** The self-update controller; absent hides the About block. */
  readonly update?: UpdateController
  /** The gateway's configuration form and translator; absent hides its controls. */
  readonly gateway?: GatewaySettingsBinding
  /** The whitewashing action for the gateway's own masking records. */
  readonly clearGatewayRecords?: () => Promise<boolean>
}

/** The outcome of a confirmed clear, shown beside the button. */
interface ClearedState {
  readonly count: number | null
}

/** One card in the settings grid. */
function SettingsCard({
  title,
  hint,
  children,
  wide = false,
  index = 0,
}: {
  title?: string
  hint?: string
  children: ReactNode
  wide?: boolean
  index?: number
}): JSX.Element {
  return (
    <section className="dshgb-set-card" data-wide={wide ? 'true' : undefined} style={{ ['--i' as string]: index }}>
      {title !== undefined && (
        <header className="dshgb-set-cardhead">
          <h3>{title}</h3>
          {hint !== undefined && <p>{hint}</p>}
        </header>
      )}
      <div className="dshgb-set-cardbody">{children}</div>
    </section>
  )
}

/** The gateway field with this key (they all exist: fields.test.ts). */
function fieldFor(key: FieldSpec['key']): FieldSpec {
  return FIELDS.find((f) => f.key === key) as FieldSpec
}

/** How much a composer record mode keeps: nothing, this session, or on disk. */
function recordLevel(mode: Settings['records']): number {
  return mode === 'off' ? 0 : mode === 'session' ? 1 : 2
}

/**
 * The record mode the page shows for both layers. The composer's three-way
 * mode and the gateway's persist switch are read together: whichever keeps
 * less wins, so a hand-edited mismatch never shows as more than is saved.
 */
function mergedRecordMode(composer: Settings['records'], gatewayRecord: boolean): Settings['records'] {
  const level = Math.min(recordLevel(composer), gatewayRecord ? 2 : 1)
  return level === 0 ? 'off' : level === 1 ? 'session' : 'persist'
}

/**
 * The settings page: a grid of cards mirroring the DSHQ/DSHC card language.
 *
 * The glassbox controls mirror the shared `SettingsStore`; the gateway's rows
 * come from the one `useGatewayConfig` hook the plugin-page form uses as well,
 * so a field behaves the same in both and the merged page needs no embedded
 * second form. Everything is written through the same live config: changes
 * apply from the next request.
 *
 * Clearing records takes two clicks: the first flips the button into its
 * confirm state, the second clears and reports how many records were removed.
 */
export function SettingsSection(props: SettingsSectionProps): JSX.Element {
  if (props.gateway === undefined) return <SettingsView {...props} gw={undefined} gwT={undefined} />
  return <GatewayBoundSettings {...props} gateway={props.gateway} />
}

/** Keeps the gateway hook out of the branch without a gateway (hooks run unconditionally). */
function GatewayBoundSettings(props: SettingsSectionProps & { gateway: GatewaySettingsBinding }): JSX.Element {
  const gw = useGatewayConfig(props.gateway.ctx, props.gateway.t, props.gateway.form)
  return <SettingsView {...props} gw={gw} gwT={props.gateway.t} />
}

interface SettingsViewProps extends SettingsSectionProps {
  readonly gw: GatewayConfig | undefined
  readonly gwT: GatewayT | undefined
}

function SettingsView({ t, store, records, dictionary, update, gateway, clearGatewayRecords, gw, gwT, part = 'general' }: SettingsViewProps): JSX.Element {
  const [settings, setSettings] = useState<Settings>(() => store.get())
  const [confirming, setConfirming] = useState(false)
  const [cleared, setCleared] = useState<ClearedState | null>(null)
  const [gatewayClearFailed, setGatewayClearFailed] = useState(false)

  // Follow external store changes; unsubscribe on unmount. An unrelated
  // settings change disarms a pending clear confirmation.
  useEffect(() => {
    setSettings(store.get())
    return store.subscribe((next) => {
      setSettings(next)
      setConfirming(false)
    })
  }, [store])

  const patch = (next: Partial<Settings>): void => {
    store.set(next)
  }

  const clearRecords = (): void => {
    if (records === undefined) return
    if (!confirming) {
      setConfirming(true)
      setCleared(null)
      setGatewayClearFailed(false)
      return
    }
    const count = records.count?.()
    records.clear()
    setCleared({ count: count ?? null })
    setConfirming(false)
    if (clearGatewayRecords !== undefined) {
      setGatewayClearFailed(false)
      void clearGatewayRecords().then(
        (ok) => { if (!ok) setGatewayClearFailed(true) },
        () => setGatewayClearFailed(true),
      )
    }
  }

  // Live preview of the replacement style: the sample draft is scanned with
  // the current category switches and rewritten with the current style, so
  // toggling either option shows the exact result immediately.
  const preview = useMemo(() => {
    const hits = scanDraft(PREVIEW_SAMPLE, {
      categories: settings.categories,
      highEntropy: settings.highEntropy,
    })
    return buildReplacement(PREVIEW_SAMPLE, hits, {
      style: settings.style,
      numberPlaceholders: settings.numberPlaceholders,
    }).text
  }, [settings.categories, settings.highEntropy, settings.style, settings.numberPlaceholders])

  const enabledCount = CATEGORIES.filter((category) => settings.categories[category]).length

  const gatewayOn = gw !== undefined && gwT !== undefined

  /** One gateway field drawn with the page's own controls (GatewayField). */
  const gatewayRow = (key: FieldSpec['key']): ReactNode => {
    if (gw === undefined || gwT === undefined) return null
    return <GatewayField key={key} gwT={gwT} gw={gw} field={fieldFor(key)} />
  }

  // The record mode is one choice over two stored fields: the composer's
  // three-way mode and the gateway's on-disk switch. A hand-edited mismatch
  // is shown as the more conservative of the two and called out below.
  const gatewayRecord = gw === undefined ? false : switchValue(gw.value('record'), true)
  const recordMode = gw === undefined ? settings.records : mergedRecordMode(settings.records, gatewayRecord)
  const recordMismatch = gw !== undefined && gatewayRecord !== (settings.records === 'persist')
  // One choice, two stored fields. The gateway's write goes first because it
  // may ask for confirmation (turning recording off is a risky change): only
  // once it lands does the composer after it change too. A cancelled or failed
  // gateway write therefore leaves both layers as they were.
  const setRecordMode = (next: Settings['records']): void => {
    if (gw === undefined) {
      patch({ records: next })
      return
    }
    const want = next === 'persist'
    if (switchValue(gw.value('record'), true) === want) {
      patch({ records: next })
      return
    }
    void gw.write(fieldFor('record'), want).then((ok) => {
      if (ok) patch({ records: next })
    })
  }

  const general = part === 'general'
  const recordsPart = part === 'records'
  const flowPart = part === 'flow'

  return (
    <div className="dshgb-set dshgb-scope">
      <div className="dshgb-set-grid">
        {general && (
          <>
            <SettingsCard index={0}>
              <div className="dshgb-set-master">
                <div className="dshgb-set-mastertext">
                  <h2>{t('settings.title')}</h2>
                  <p className="dshgb-set-masterhint">{t('settings.masterHint')}</p>
                </div>
                <label className="dshgb-set-masterswitch">
                  <input
                    type="checkbox"
                    className="dshgb-set-input"
                    aria-label={t('settings.enabled')}
                    checked={settings.enabled}
                    onChange={(event) => patch({ enabled: event.target.checked })}
                  />
                  <span className="dshgb-set-switch" aria-hidden="true"><span className="dshgb-set-switch-knob" /></span>
                  <span className="dshgb-set-masterlabel">{t('settings.enabled')}</span>
                </label>
              </div>
              {gatewayOn && <div className="dshgb-set-gwrows dshgb-set-gwrows-first">{gatewayRow('enabled')}</div>}
            </SettingsCard>

            <SettingsCard
              index={1}
              title={t('settings.categories')}
              hint={t('settings.categoriesHint').replace('{on}', String(enabledCount)).replace('{total}', String(CATEGORIES.length))}
            >
              <div className="dshgb-set-categories">
                {CATEGORIES.map((category) => (
                  <label key={category} className="dshgb-set-cat" data-on={settings.categories[category] ? 'true' : 'false'}>
                    <input
                      type="checkbox"
                      className="dshgb-set-input"
                      aria-label={t(`category.${category}`)}
                      checked={settings.categories[category]}
                      onChange={(event) =>
                        patch({
                          categories: { ...settings.categories, [category]: event.target.checked },
                        })
                      }
                    />
                    <span className="dshgb-set-cat-tick" aria-hidden="true">
                      <svg viewBox="0 0 12 12" width="10" height="10"><path d="M2 6.2 4.8 9 10 3.4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </span>
                    <span className="dshgb-set-cat-label">{t(`category.${category}`)}</span>
                  </label>
                ))}
              </div>
            </SettingsCard>

            <SettingsCard index={2} title={t('settings.style')} hint={t('settings.styleHint')} wide>
              <div className="dshgb-set-styles" role="radiogroup" aria-label={t('settings.style')}>
                <label className="dshgb-set-style" data-on={settings.style === 'mask' ? 'true' : 'false'}>
                  <input
                    type="radio"
                    className="dshgb-set-input"
                    name="dshgb-style"
                    aria-label={t('settings.styleMask')}
                    checked={settings.style === 'mask'}
                    onChange={() => patch({ style: 'mask' })}
                  />
                  <span className="dshgb-set-style-dot" aria-hidden="true" />
                  <span className="dshgb-set-style-text">
                    <span className="dshgb-set-style-title">{t('settings.styleMask')}</span>
                    <span className="dshgb-set-style-desc">{t('settings.styleMaskHint')}</span>
                  </span>
                </label>
                <label className="dshgb-set-style" data-on={settings.style === 'placeholder' ? 'true' : 'false'}>
                  <input
                    type="radio"
                    className="dshgb-set-input"
                    name="dshgb-style"
                    aria-label={t('settings.styleTag')}
                    checked={settings.style === 'placeholder'}
                    onChange={() => patch({ style: 'placeholder' })}
                  />
                  <span className="dshgb-set-style-dot" aria-hidden="true" />
                  <span className="dshgb-set-style-text">
                    <span className="dshgb-set-style-title">{t('settings.styleTag')}</span>
                    <span className="dshgb-set-style-desc">{t('settings.styleTagHint')}</span>
                  </span>
                </label>
                <SwitchRow
                  label={t('settings.numberPlaceholders')}
                  checked={settings.numberPlaceholders}
                  onChange={(next) => patch({ numberPlaceholders: next })}
                />
              </div>
              <div className="dshgb-set-preview" aria-live="polite">
                <span className="dshgb-set-preview-label">{t('settings.previewLabel')}</span>
                <div className="dshgb-set-preview-rows">
                  <div className="dshgb-set-preview-row">
                    <span className="dshgb-set-preview-tag">{t('settings.previewBefore')}</span>
                    <code>{PREVIEW_SAMPLE}</code>
                  </div>
                  <div className="dshgb-set-preview-row dshgb-set-preview-after">
                    <span className="dshgb-set-preview-tag">{t('settings.previewAfter')}</span>
                    <code>{preview}</code>
                  </div>
                </div>
              </div>
              {gatewayOn && (
                <div className="dshgb-set-gwrows">
                  {gatewayRow('shape')}
                  {gatewayRow('maskKeys')}
                  {gatewayRow('restoreLog')}
                  {gatewayRow('toolGuard')}
                </div>
              )}
            </SettingsCard>

            <SettingsCard index={3} title={t('settings.advanced')}>
              <div className="dshgb-set-fields">
                <div className="dshgb-set-field">
                  <span className="dshgb-set-field-label">{t('settings.highEntropy')}</span>
                  <Select
                    label={t('settings.highEntropy')}
                    value={settings.highEntropy}
                    options={[
                      { value: 'off', label: t('settings.highEntropyOff') },
                      { value: 'hint', label: t('settings.highEntropyHint') },
                      { value: 'check', label: t('settings.highEntropyCheck') },
                    ]}
                    onChange={(next) => patch({ highEntropy: next })}
                  />
                </div>
                {gatewayOn && (
                  <div className="dshgb-set-gwrows">
                    {gatewayRow('intercept')}
                    {gatewayRow('excludeProviders')}
                    {gatewayRow('showPanel')}
                  </div>
                )}
              </div>
            </SettingsCard>

            {update !== undefined && (
              <SettingsCard index={4} title={t('about.title')} wide>
                <AboutSection t={t} update={update} />
              </SettingsCard>
            )}

            <SettingsCard index={5}>
              <div className="dshgb-set-language">
                <span>{t('settings.language')}</span>
                <span className="dshgb-set-language-value">{t('settings.languageHost')}</span>
              </div>
            </SettingsCard>

            {gatewayOn && (
              <p className="dshgb-set-foot pgw-cfg__foot">
                {gwT('cfg.applies')} {gwT('cfg.others')}
              </p>
            )}
          </>
        )}

        {recordsPart && (
          <SettingsCard index={0} title={t('settings.recordTitle')} hint={t('settings.recordHint')}>
            <div className="dshgb-set-fields">
              <div className="dshgb-set-field">
                <span className="dshgb-set-field-label">{t('settings.records')}</span>
                <Select
                  label={t('settings.records')}
                  value={recordMode}
                  options={[
                    { value: 'off', label: t('settings.recordsOff') },
                    { value: 'session', label: t('settings.recordsSession') },
                    { value: 'persist', label: t('settings.recordsPersist') },
                  ]}
                  onChange={(next) => setRecordMode(next as Settings['records'])}
                />
              </div>
              {recordMismatch && (
                <p className="dshgb-set-note" role="status">{t('settings.recordsMismatch')}</p>
              )}
              {gatewayOn && (
                <div className="dshgb-set-gwrows">
                  {gatewayRow('keepDays')}
                  {gatewayRow('recordContext')}
                  {gatewayRow('vendorView')}
                </div>
              )}
              <div className="dshgb-set-clear">
                <button
                  type="button"
                  className="dshgb-settings-btn dshgb-set-clearbtn"
                  aria-label={t(confirming ? 'settings.clearConfirm' : 'settings.clearRecords')}
                  disabled={records === undefined}
                  onClick={clearRecords}
                >
                  {t(confirming ? 'settings.clearConfirm' : 'settings.clearRecords')}
                </button>
                {cleared !== null && (
                  <span className="dshgb-settings-status" role="status" aria-live="polite">
                    {t('settings.cleared')}
                    {cleared.count !== null ? ` (${cleared.count})` : ''}
                  </span>
                )}
                {gatewayClearFailed && (
                  <span className="dshgb-settings-status" role="alert">
                    {t('settings.clearGatewayFailed')}
                  </span>
                )}
              </div>
            </div>
          </SettingsCard>
        )}

        {flowPart && (
          <>
            <SettingsCard index={0} title={t('page.tab.flow')} hint={t('settings.flowHint')}>
              <SwitchRow
                label={t('settings.hostObserve')}
                hint={t('settings.hostObserveHint')}
                checked={settings.hostObserve}
                onChange={(next) => patch({ hostObserve: next })}
              />
            </SettingsCard>
            {gatewayOn && (
              <SettingsCard index={1} title={t('settings.egress')} hint={t('settings.egressHint')}>
                <div className="dshgb-set-gwrows">
                  {gatewayRow('egressHosts')}
                  {gatewayRow('egressPersonal')}
                  {gatewayRow('egressNonJson')}
                </div>
              </SettingsCard>
            )}
          </>
        )}
      </div>
      {gatewayOn && gw !== undefined ? gw.confirmation : null}
    </div>
  )
}

/**
 * The About block: version, install kind, a manual check, and the update run
 * with its live percentage. It reads the same controller as the page header, so
 * starting an update in one place is reflected in the other.
 */
function AboutSection({ t, update }: { t: Translator; update: UpdateController }): JSX.Element {
  const busy = update.checking || update.updating
  const progress = update.progress
  return (
    <div className="dshgb-about">
      <dl className="dshgb-about-rows">
        <div>
          <dt>{t('about.version')}</dt>
          <dd className="dshgb-about-version">
            {update.current ?? t('about.unknown')}
            {progress?.running === true && (
              <span className="dshgb-about-percent" aria-live="polite">
                {Math.round(progress.percent)}%
              </span>
            )}
          </dd>
        </div>
        <div>
          <dt>{t('about.install')}</dt>
          <dd>{update.installKind === 'local' ? t('about.local') : t('about.npm')}</dd>
        </div>
        <div>
          <dt>{t('about.package')}</dt>
          <dd><code>dsh-glassbox</code></dd>
        </div>
      </dl>
      {progress?.running === true && (
        <div className="dshgb-about-progress" role="status" aria-live="polite">
          <span className="dshgb-about-progress-fill" style={{ width: `${Math.max(2, Math.min(100, progress.percent))}%` }} aria-hidden="true" />
          <span className="dshgb-about-progress-text">{progress.message}</span>
        </div>
      )}
      <div className="dshgb-about-actions">
        <button
          type="button"
          className="dshgb-settings-btn"
          disabled={busy}
          aria-label={t('about.check')}
          onClick={() => { void update.check() }}
        >
          {update.checking ? t('about.checking') : t('about.check')}
        </button>
        {update.info !== null && (
          <button
            type="button"
            className="dshgb-settings-btn dshgb-about-update"
            disabled={busy}
            aria-label={t('about.update').replace('{latest}', update.info.latest)}
            onClick={() => { void update.run() }}
          >
            {update.updating
              ? t('about.updating').replace('{percent}', String(Math.round(progress?.percent ?? 0)))
              : t('about.update').replace('{latest}', update.info.latest)}
          </button>
        )}
      </div>
      {update.message !== null && (
        <p className="dshgb-about-message" role="status" aria-live="polite">{update.message}</p>
      )}
    </div>
  )
}
