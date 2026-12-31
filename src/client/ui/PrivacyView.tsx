import { useCallback, useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import type { Category } from '../detector/types.ts'
import type { SessionSlotProps, Translator } from '../kit.ts'
import type { RecordStore, RedactionRecord } from '../store/records.ts'
import { hashSessionId } from '../store/records.ts'
import type { SeamClient, SeamObservation } from '../store/seams.ts'
import { PrivacyFlow } from './PrivacyFlow.tsx'
import type { SettingsStore } from '../store/settings.ts'

/** How often the seam list is re-read while the tab is open. */
const POLL_MS = 4000

/** Props for the session's privacy view tab. */
export interface PrivacyViewProps extends SessionSlotProps {
  readonly t: Translator
  /** The records facade; absent means nothing to show. */
  readonly records?: RecordStore
  /** Host seam counts; absent hides the outbound section. */
  readonly seams?: SeamClient
  readonly store?: SettingsStore
  /** The gateway layer's per-session card, embedded under the redaction timeline. */
  readonly gatewayPanel?: ReactNode
}

/** Category counts across the session's records, most frequent first. */
function categoryTotals(records: readonly RedactionRecord[]): Array<[Category, number]> {
  const counts = new Map<Category, number>()
  for (const record of records) {
    if (record.undone === true) continue
    for (const item of record.items) {
      counts.set(item.category, (counts.get(item.category) ?? 0) + item.count)
    }
  }
  return [...counts.entries()].sort((a, b) => b[1] - a[1])
}

/** One seam observation joined to the receipt it belongs to, when there is one. */
interface SeamRow {
  readonly observation: SeamObservation
}

/**
 * The session's privacy timeline.
 *
 * Three things it answers, in the order a user asks them:
 *
 * 1. **What did I redact?** — the timeline of redaction actions, each with the
 *    masked value and the placeholder it became.
 * 2. **What crossed the wire anyway?** — seam observations from the host half,
 *    refreshed on a timer while the tab is open rather than behind a button.
 * 3. **Which message was it?** — a seam observation carries a fingerprint of
 *    the text it saw, and a receipt carries the fingerprint of the redacted
 *    draft it produced; a match means "this is the message you redacted".
 *    Observations with no matching receipt are the ones worth acting on: text
 *    left the machine without passing through the bar.
 *
 * Every value here is masked. The records store never holds a raw value and
 * the seam log never holds text at all, so this view cannot leak one.
 */
export function PrivacyView({
  t,
  records,
  seams,
  store,
  sessionId,
  gatewayPanel,
}: PrivacyViewProps): JSX.Element {
  const [records_, setRecords] = useState<readonly RedactionRecord[]>([])
  const [observations, setObservations] = useState<readonly SeamObservation[]>([])
  const [tick, setTick] = useState(0)
  const [autoRefresh, setAutoRefresh] = useState(true)
  const mounted = useRef(true)

  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
    }
  }, [])

  // Records + receipts: re-read on mount, on a manual refresh, and whenever the
  // tab is re-opened (the host remounts the view on switch).
  useEffect(() => {
    if (records === undefined || sessionId === undefined) {
      setRecords([])
      return
    }
    setRecords(records.list(hashSessionId(sessionId)))
  }, [records, sessionId, tick])

  const loadSeams = useCallback(async (): Promise<void> => {
    if (seams === undefined || sessionId === undefined) {
      setObservations([])
      return
    }
    if (store !== undefined && !store.get().hostObserve) {
      setObservations([])
      return
    }
    const list = await seams.get(sessionId)
    if (mounted.current) setObservations(list)
  }, [seams, sessionId, store])

  // Initial load plus a poll: the host observes events continuously, so a
  // snapshot behind a button goes stale within one turn.
  useEffect(() => {
    void loadSeams()
    if (!autoRefresh) return
    const timer = setInterval(() => {
      void loadSeams()
    }, POLL_MS)
    return () => clearInterval(timer)
  }, [loadSeams, autoRefresh, tick])

  if (records === undefined) {
    return (
      <div className="dshgb-privacy-view dshgb-scope">
        <p className="dshgb-privacy-empty">{t('privacy.disabled')}</p>
      </div>
    )
  }

  const totals = categoryTotals(records_)
  const actions = records_.filter((record) => record.undone !== true)
  const items = totals.reduce((sum, [, count]) => sum + count, 0)

  // Join each observation to the redaction whose output it saw.
  //
  // Records are the source of truth here, not receipts: a record is durable
  // (it survives a page reload) and carries the same fingerprint, while
  // receipts live only as long as the tab. The receipt is a nice-to-have that
  // adds the per-item detail; the binding is decided by the record.
  // Every seam observation is, by definition, text the host saw with sensitive
  // content still in it: a redacted draft contains only placeholders, so the
  // detector finds nothing and the host records nothing. There is therefore no
  // "this one was redacted" case to match — an observation is always a bypass.
  // (An earlier version tried to bind observations to receipts by fingerprint;
  // it could never fire, because the redacted text and the observed text are
  // different strings by construction.)
  const unhandled = observations

  return (
    <div className="dshgb-privacy-view dshgb-scope">
      <div className="dshgb-privacy-inner">
      <header className="dshgb-privacy-head">
        <div className="dshgb-privacy-heading">
          <h3>{t('privacy.title')}</h3>
          <p className="dshgb-privacy-sub">{t('privacy.subtitle')}</p>
        </div>
        <div className="dshgb-privacy-actions">
          <button
            type="button"
            role="switch"
            aria-checked={autoRefresh}
            aria-label={t('privacy.autoRefresh')}
            className="dshgb-switch"
            onClick={() => setAutoRefresh((value) => !value)}
          >
            <span className="dshgb-switch-track" aria-hidden="true">
              <span className="dshgb-switch-knob" />
            </span>
            <span className="dshgb-switch-label">{t('privacy.autoRefresh')}</span>
          </button>
          <button
            type="button"
            className="dshgb-btn"
            onClick={() => setTick((value) => value + 1)}
            aria-label={t('privacy.refresh')}
          >
            {t('privacy.refresh')}
          </button>
        </div>
      </header>

      <section className="dshgb-pcard dshgb-privacy-overview" aria-label={t('privacy.overview')}>
        <div className="dshgb-privacy-kpis">
          <div className="dshgb-privacy-kpi">
            <span className="dshgb-privacy-kpi-value">{actions.length}</span>
            <span className="dshgb-privacy-kpi-text">
              <span className="dshgb-privacy-kpi-label">{t('privacy.kpi.actions')}</span>
              <span className="dshgb-privacy-kpi-sub">{t('privacy.kpi.items').replace('{n}', String(items))}</span>
            </span>
          </div>
          <div className="dshgb-privacy-kpi" data-tone={unhandled.length > 0 ? 'warn' : undefined}>
            <span className="dshgb-privacy-kpi-value">{unhandled.length}</span>
            <span className="dshgb-privacy-kpi-text">
              <span className="dshgb-privacy-kpi-label">{t('privacy.kpi.seams')}</span>
              <span className="dshgb-privacy-kpi-sub">{t('privacy.kpi.seamsSub')}</span>
            </span>
          </div>
        </div>

        {unhandled.length > 0 && (
          <div className="dshgb-privacy-alert" role="alert">
            <strong>{t('privacy.alert.title')}</strong>
            <p>
              {t('privacy.alert.body').replace('{n}', String(unhandled.length))}
            </p>
          </div>
        )}

        {actions.length === 0 ? (
          <div className="dshgb-privacy-empty-box">
            <p className="dshgb-privacy-empty-title">{t('privacy.emptyTitle')}</p>
            <p className="dshgb-privacy-empty-hint">{t('privacy.emptyHint')}</p>
          </div>
        ) : (
          <>
            {totals.length > 0 && (
              <div className="dshgb-privacy-chips">
                {totals.map(([category, count]) => (
                  <span key={category} className="dshgb-chip">
                    {t(`category.${category}`)} ×{count}
                  </span>
                ))}
              </div>
            )}
            <ol className="dshgb-privacy-timeline">
              {actions.map((record) => (
                <li key={record.id} className="dshgb-privacy-entry">
                  <time className="dshgb-privacy-time">
                    {new Date(record.at).toLocaleString()}
                  </time>
                  <span className="dshgb-privacy-via">{t(`privacy.via.${record.via}`)}</span>
                  <ul className="dshgb-privacy-items">
                    {record.items.map((item, index) => (
                      <li key={index}>
                        <span className="dshgb-privacy-cat">{t(`category.${item.category}`)}</span>
                        <span className="dshgb-privacy-preview">{item.previews[0] ?? ''}</span>
                        <span className="dshgb-privacy-arrow" aria-hidden="true">→</span>
                        <span className="dshgb-privacy-placeholder">{item.placeholder}</span>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </>
        )}
      </section>

      <PrivacyFlow observations={observations} t={t} />

      {gatewayPanel !== undefined && (
        <section className="dshgb-pcard dshgb-gateway-section" aria-label={t('privacy.gatewaySection')}>
          <header className="dshgb-pcard-head">
            <h4>{t('privacy.gatewaySection')}</h4>
          </header>
          {gatewayPanel}
        </section>
      )}
      </div>
    </div>
  )
}
