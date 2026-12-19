import { useMemo, useState } from 'react'
import type { Category } from '../detector/types.ts'
import type { Translator } from '../kit.ts'
import type { SeamObservation } from '../store/seams.ts'

/** A step kind as the host reports it. */
type StepKind = 'user' | 'tool-call' | 'tool-result' | 'assistant' | 'context' | 'system'

/** Props for the flow timeline. */
export interface PrivacyFlowProps {
  readonly observations: readonly SeamObservation[]
  readonly t: Translator
}

/** Locale key per step kind. */
const KIND_KEY: Record<StepKind, string> = {
  user: 'workflow.kind.user',
  'tool-call': 'workflow.kind.toolCall',
  'tool-result': 'workflow.kind.toolResult',
  assistant: 'workflow.kind.assistant',
  context: 'workflow.kind.context',
  system: 'workflow.kind.system',
}

/** Colours for the small kind glyph square and its label. */
const KIND_STYLE: Record<StepKind, { color: string; bg: string; glyph: string }> = {
  user: { color: '#4f46e5', bg: '#eef0fe', glyph: 'M12 12a4 4 0 100-8 4 4 0 000 8zm-7 9a7 7 0 0114 0' },
  'tool-call': { color: '#b45309', bg: '#fef3c7', glyph: 'M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.8-3.8a6 6 0 01-7.9 7.9l-6.4 6.4a2 2 0 01-2.8-2.8l6.4-6.4a6 6 0 017.9-7.9l-3.8 3.8z' },
  'tool-result': { color: '#92400e', bg: '#fef3c7', glyph: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' },
  assistant: { color: '#0369a1', bg: '#e0f2fe', glyph: 'M8 10h8M8 14h5m7-2a9 9 0 11-3.6-7.2L21 4v9a9 9 0 01-9 9z' },
  context: { color: '#475569', bg: '#f1f5f9', glyph: 'M4 6h16M4 12h16M4 18h10' },
  system: { color: '#475569', bg: '#f1f5f9', glyph: 'M12 3l8 4v5c0 4.5-3.2 7.9-8 9-4.8-1.1-8-4.5-8-9V7l8-4z' },
}

/** Sort order for categories: the ones users worry about first. */
const CATEGORY_WEIGHT: Partial<Record<Category, number>> = {
  apikey: 0, pem: 0,
  secret: 1, idcard: 1, bankcard: 1, dsn: 1,
  phone: 2, crypto: 2, dictionary: 2,
  email: 3, identity: 3,
  network: 4, suspicious: 5,
}

/** Accent per category, used by the dots and the breakdown bars. */
const CATEGORY_COLOR: Partial<Record<Category, string>> = {
  apikey: '#d1445f', pem: '#d1445f',
  secret: '#d97706', idcard: '#d97706', bankcard: '#d97706', dsn: '#d97706',
  phone: '#4f46e5', crypto: '#4f46e5', dictionary: '#4f46e5',
  email: '#0ea5e9', identity: '#0ea5e9',
  network: '#94a3b8', suspicious: '#94a3b8',
}

const weightOf = (category: string): number => CATEGORY_WEIGHT[category as Category] ?? 9
const colorOf = (category: string): string => CATEGORY_COLOR[category as Category] ?? '#94a3b8'

/** The categories of one step, heaviest first. */
function categoriesOf(counts: Readonly<Record<string, number>>): Array<[string, number]> {
  return Object.entries(counts).sort((a, b) => weightOf(a[0]) - weightOf(b[0]) || b[1] - a[1])
}

interface FlowStep {
  readonly id: string
  readonly observation: SeamObservation
}

interface FlowLane {
  readonly index: number
  readonly number: number
  readonly steps: readonly FlowStep[]
}

/** How long without a turn counter still reads as "the next turn started". */
const SILENCE_MS = 90_000

/**
 * The privacy flow, drawn as a vertical timeline: one row per turn, one card
 * per step. No canvas, no panning, no zooming — the previous graph put steps in
 * a dotted canvas that scrolled sideways and took a click to read; a plain
 * list shows every count in place and opens the detail under the row.
 *
 * A row is a button: the glyph and kind say who acted, the tool name says
 * what, the chips say which categories crossed it and how many. Clicking the
 * row unfolds the detail (time, status, per-category share) beneath it.
 */
export function PrivacyFlow({ observations, t }: PrivacyFlowProps): JSX.Element | null {
  const [selected, setSelected] = useState<string | null>(null)

  const { lanes, totals, count } = useMemo(() => {
    const sorted = [...observations].sort((a, b) => a.at - b.at)
    if (sorted.length === 0) return { lanes: [] as FlowLane[], totals: [] as Array<[string, number]>, count: 0 }

    // One lane per turn: an explicit host turn wins; otherwise a user step or
    // a long silence opens the next turn. Mirrors what the graph used to do.
    let lane = 0
    const buckets = new Map<number, FlowStep[]>()
    sorted.forEach((observation, index) => {
      if (observation.turn !== undefined) {
        lane = observation.turn
      } else if (index === 0 || observation.kind === 'user' || observation.at - sorted[index - 1]!.at > SILENCE_MS) {
        lane += 1
      }
      if (lane === 0) lane = 1
      const bucket = buckets.get(lane) ?? []
      bucket.push({ id: `n${index}`, observation })
      buckets.set(lane, bucket)
    })
    const numbers = [...buckets.keys()].sort((a, b) => a - b)
    const laneList: FlowLane[] = numbers.map((number, index) => ({
      index,
      number,
      steps: buckets.get(number)!,
    }))

    const summed = new Map<string, number>()
    for (const observation of sorted) {
      for (const [category, value] of Object.entries(observation.counts)) {
        summed.set(category, (summed.get(category) ?? 0) + value)
      }
    }
    return {
      lanes: laneList,
      totals: categoriesOf(Object.fromEntries(summed)),
      count: sorted.length,
    }
  }, [observations])

  if (count === 0) {
    return (
      <section className="dshgb-flow">
        <header className="dshgb-flow-head">
          <div>
            <h4>{t('flow.title')}</h4>
            <p className="dshgb-flow-note">{t('flow.empty')}</p>
          </div>
        </header>
      </section>
    )
  }

  return (
    <section className="dshgb-flow">
      <header className="dshgb-flow-head">
        <div>
          <h4>{t('flow.title')}</h4>
          <p className="dshgb-flow-note">{t('flow.note')}</p>
        </div>
        <span className="dshgb-flow-meta">{t('flow.meta').replace('{n}', String(count))}</span>
      </header>

      <div className="dshgb-flow-timeline">
        {lanes.map((lane) => (
          <section key={lane.index} className="dshgb-flow-lane">
            <header className="dshgb-flow-lanehead">
              <span className="dshgb-flow-lanename">{t('flow.turn').replace('{n}', String(lane.number))}</span>
              <span className="dshgb-flow-lanemeta">{t('flow.steps').replace('{n}', String(lane.steps.length))}</span>
            </header>
            <ol className="dshgb-flow-steps">
              {lane.steps.map((step) => {
                const observation = step.observation
                const kind = (observation.kind as StepKind | undefined) ?? 'system'
                const style = KIND_STYLE[kind] ?? KIND_STYLE.system
                const isOpen = selected === step.id
                const entries = categoriesOf(observation.counts)
                return (
                  <li key={step.id} className="dshgb-flow-step" data-open={isOpen ? 'true' : 'false'}>
                    <button
                      type="button"
                      className="dshgb-flow-node"
                      aria-expanded={isOpen}
                      onClick={() => { setSelected(isOpen ? null : step.id) }}
                    >
                      <span className="dshgb-flow-glyph" style={{ background: style.bg, color: style.color }}>
                        <Glyph kind={kind} />
                      </span>
                      <span className="dshgb-flow-body">
                        <span className="dshgb-flow-kind" style={{ color: style.color }}>
                          {t(KIND_KEY[kind])}
                          {observation.error === true && (
                            <span className="dshgb-flow-badge">{t('workflow.detail.errorYes')}</span>
                          )}
                        </span>
                        <span className="dshgb-flow-name">
                          {observation.tool ?? t('workflow.detail.noTool')}
                        </span>
                      </span>
                      <span className="dshgb-flow-counts">
                        {entries.map(([category, value]) => (
                          <span key={category} className="dshgb-flow-chip">
                            <span className="dshgb-flow-dot" style={{ background: colorOf(category) }} />
                            {t(`category.${category}`)}×{value}
                          </span>
                        ))}
                      </span>
                      <span className="dshgb-flow-toggle" aria-hidden="true">
                        {isOpen ? t('flow.collapse') : t('flow.expand')}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="dshgb-flow-detail">
                        <dl className="dshgb-flow-props">
                          <div>
                            <dt>{t('workflow.detail.time')}</dt>
                            <dd>{new Date(observation.at).toLocaleTimeString()}</dd>
                          </div>
                          <div>
                            <dt>{t('workflow.detail.status')}</dt>
                            <dd data-error={observation.error === true ? 'true' : undefined}>
                              {observation.error === true ? t('workflow.detail.errorYes') : t('workflow.detail.ok')}
                            </dd>
                          </div>
                        </dl>
                        <div className="dshgb-flow-breakdown">
                          {entries.map(([category, value]) => {
                            const share = observation.total === 0 ? 0 : Math.round((value / observation.total) * 100)
                            return (
                              <div key={category} className="dshgb-flow-bar">
                                <span className="dshgb-flow-barlabel">{t(`category.${category}`)}</span>
                                <span className="dshgb-flow-bartrack">
                                  <span
                                    className="dshgb-flow-barfill"
                                    style={{ width: `${Math.max(4, share)}%`, background: colorOf(category) }}
                                  />
                                </span>
                                <span className="dshgb-flow-barvalue">×{value}</span>
                              </div>
                            )
                          })}
                        </div>
                        <p className="dshgb-flow-detailnote">{t('workflow.detail.note')}</p>
                      </div>
                    )}
                  </li>
                )
              })}
            </ol>
          </section>
        ))}
      </div>

      {totals.length > 0 && (
        <dl className="dshgb-flow-totals">
          {totals.map(([category, value]) => (
            <div key={category}>
              <dt>
                <span className="dshgb-flow-dot" style={{ background: colorOf(category) }} />
                {t(`category.${category}`)}
              </dt>
              <dd>×{value}</dd>
            </div>
          ))}
        </dl>
      )}
    </section>
  )
}

/** A glyph for a kind. */
function Glyph({ kind }: { kind: StepKind }): JSX.Element {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d={KIND_STYLE[kind].glyph}
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
