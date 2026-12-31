import { useMemo, useState } from 'react'
import type { Category } from '../detector/types.ts'
import type { Translator } from '../kit.ts'
import type { SeamObservation } from '../store/seams.ts'

/** A step kind as the host reports it. */
type StepKind = 'user' | 'tool-call' | 'tool-result' | 'assistant' | 'context' | 'system'

/** Props for the flow view. */
export interface PrivacyFlowProps {
  readonly observations: readonly SeamObservation[]
  readonly t: Translator
  /** Draw the section title and note here; off when the page already has a head. */
  readonly showHead?: boolean
}

/** Locale key per step kind: what a person would say happened. */
const STEP_KEY: Record<StepKind, string> = {
  user: 'flow.step.user',
  'tool-call': 'flow.step.toolCall',
  'tool-result': 'flow.step.toolResult',
  assistant: 'flow.step.assistant',
  context: 'flow.step.context',
  system: 'flow.step.system',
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

/** Accent per category, used by the dots, the tags and the breakdown bars. */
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

/** How many items each category contributed across a set of steps, largest first. */
function totalsOf(steps: readonly FlowStep[]): Array<[string, number]> {
  const summed = new Map<string, number>()
  for (const step of steps) {
    for (const [category, value] of Object.entries(step.observation.counts)) {
      summed.set(category, (summed.get(category) ?? 0) + value)
    }
  }
  return [...summed.entries()].sort((a, b) => b[1] - a[1] || weightOf(a[0]) - weightOf(b[0]))
}

const pad = (value: number): string => String(value).padStart(2, '0')

/** Wall-clock time of an observation: HH:mm, or HH:mm:ss in the rows. */
function clock(at: number, seconds = true): string {
  const date = new Date(at)
  const base = `${pad(date.getHours())}:${pad(date.getMinutes())}`
  return seconds ? `${base}:${pad(date.getSeconds())}` : base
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

interface StepHit {
  readonly lane: FlowLane
  readonly step: FlowStep
  readonly count: number
}

interface CategoryGroup {
  readonly category: string
  readonly items: number
  readonly steps: readonly StepHit[]
}

/** How long without a turn counter still reads as "the next turn started". */
const SILENCE_MS = 90_000

/**
 * The privacy flow, as a short report instead of a long list:
 *
 * - A summary first: how many items were seen, in how many steps, and a
 *   category filter to narrow the timeline.
 * - "By time": one collapsible card per turn, newest first, all collapsed by
 *   default so a long session still opens as a short report. A row says in
 *   plain words what happened and how many items it hit; clicking it unfolds
 *   the detail (time, turn, status, share).
 * - "By category": the report the other way round — which categories appeared,
 *   how many items each, and on which steps. All groups start closed.
 * - Whenever anything is open, a sticky button at the flow's bottom-right
 *   collapses every turn, step detail and category again in one click without
 *   scrolling back up — and it stays inside the report, off the host sidebar.
 */
export function PrivacyFlow({ observations, t, showHead = true }: PrivacyFlowProps): JSX.Element | null {
  const [view, setView] = useState<'time' | 'category'>('time')
  const [filter, setFilter] = useState<string | null>(null)
  const [expanded, setExpanded] = useState<ReadonlySet<number>>(() => new Set())
  const [selected, setSelected] = useState<string | null>(null)
  // `null` means all categories are closed; a category name opens just that one.
  const [openCat, setOpenCat] = useState<string | null>(null)

  const { lanes, totals, groups, itemCount, hitSteps, count } = useMemo(() => {
    const sorted = [...observations].sort((a, b) => a.at - b.at)
    if (sorted.length === 0) {
      return {
        lanes: [] as FlowLane[],
        totals: [] as Array<[string, number]>,
        groups: [] as CategoryGroup[],
        itemCount: 0,
        hitSteps: 0,
        count: 0,
      }
    }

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
    let itemCount = 0
    let hitSteps = 0
    for (const observation of sorted) {
      let stepTotal = 0
      for (const [category, value] of Object.entries(observation.counts)) {
        summed.set(category, (summed.get(category) ?? 0) + value)
        stepTotal += value
      }
      if (stepTotal > 0) hitSteps += 1
      itemCount += stepTotal
    }
    const totals = [...summed.entries()].sort((a, b) => b[1] - a[1] || weightOf(a[0]) - weightOf(b[0]))

    // The same steps, grouped by category: which categories appeared, how
    // many items each, and every step that carried one.
    const byCategory = new Map<string, { items: number; steps: StepHit[] }>()
    for (const laneItem of laneList) {
      for (const step of laneItem.steps) {
        for (const [category, value] of Object.entries(step.observation.counts)) {
          if (value <= 0) continue
          const group = byCategory.get(category) ?? { items: 0, steps: [] }
          group.items += value
          group.steps.push({ lane: laneItem, step, count: value })
          byCategory.set(category, group)
        }
      }
    }
    const groups: CategoryGroup[] = [...byCategory.entries()]
      .map(([category, group]) => ({ category, items: group.items, steps: group.steps }))
      .sort((a, b) => b.items - a.items || weightOf(a.category) - weightOf(b.category))

    return { lanes: laneList, totals, groups, itemCount, hitSteps, count: sorted.length }
  }, [observations])

  if (count === 0) {
    return (
      <section className="dshgb-pcard dshgb-flow">
        {showHead ? (
          <header className="dshgb-flow-head">
            <div>
              <h4>{t('flow.title')}</h4>
              <p className="dshgb-flow-note">{t('flow.empty')}</p>
            </div>
          </header>
        ) : (
          <p className="dshgb-flow-empty">{t('flow.empty')}</p>
        )}
      </section>
    )
  }

  const activeFilter = filter !== null && totals.some(([category]) => category === filter) ? filter : null
  const visibleLanes = activeFilter === null
    ? lanes
    : lanes
        .map((lane) => ({
          ...lane,
          steps: lane.steps.filter((step) => (step.observation.counts[activeFilter] ?? 0) > 0),
        }))
        .filter((lane) => lane.steps.length > 0)
  const allExpanded = visibleLanes.length > 0 && visibleLanes.every((lane) => expanded.has(lane.number))

  const chooseFilter = (next: string | null): void => {
    if (next === activeFilter) return
    setFilter(next)
    setSelected(null)
    // Whatever the next subset is, it opens collapsed: the filter is meant to
    // shorten the report, not to unfold every matching turn at once.
    setExpanded(new Set())
  }

  const toggleAll = (): void => {
    setExpanded(allExpanded ? new Set() : new Set(visibleLanes.map((lane) => lane.number)))
  }

  const toggleLane = (number: number): void => {
    const closing = expanded.has(number)
    const next = new Set(expanded)
    if (closing) next.delete(number)
    else next.add(number)
    setExpanded(next)
    if (closing) setSelected(null)
  }

  // Anything open in the current view — at least one turn, or a category group.
  // When nothing is open there is nothing to collapse, so the button stays hidden.
  const anythingOpen = view === 'time'
    ? visibleLanes.some((lane) => expanded.has(lane.number))
    : openCat !== null
  const collapseEverything = (): void => {
    setExpanded(new Set())
    setSelected(null)
    setOpenCat(null)
  }

  return (
    <section className="dshgb-pcard dshgb-flow" data-view={view}>
      <div className="dshgb-flow-bar">
        {showHead && (
          <div className="dshgb-flow-title">
            <h4>{t('flow.title')}</h4>
            <p className="dshgb-flow-note">{t('flow.note')}</p>
          </div>
        )}
        <div className="dshgb-flow-tabs" role="tablist" aria-label={t('flow.view.label')}>
          <button
            type="button"
            role="tab"
            aria-selected={view === 'time'}
            className="dshgb-flow-tab"
            data-active={view === 'time' ? 'true' : undefined}
            onClick={() => { setView('time') }}
          >
            {t('flow.view.time')}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={view === 'category'}
            className="dshgb-flow-tab"
            data-active={view === 'category' ? 'true' : undefined}
            onClick={() => { setView('category') }}
          >
            {t('flow.view.category')}
          </button>
        </div>
      </div>

      <div className="dshgb-flow-summary">
        <div className="dshgb-flow-sumline">
          <span className="dshgb-flow-bignum">{itemCount}</span>
          <div className="dshgb-flow-sumtext">
            <span className="dshgb-flow-sumtitle">
              {t('flow.summary.title').replace('{steps}', String(hitSteps))}
            </span>
            <span className="dshgb-flow-sumsub">
              {t('flow.summary.sub').replace('{n}', String(count))}
            </span>
          </div>
        </div>

        {view === 'time' && totals.length > 0 && (
          <div className="dshgb-flow-filters" role="group" aria-label={t('flow.filter')}>
            <span className="dshgb-flow-filterlabel">{t('flow.filter')}</span>
            <button
              type="button"
              className="dshgb-flow-filter"
              data-active={activeFilter === null ? 'true' : undefined}
              aria-pressed={activeFilter === null}
              onClick={() => { chooseFilter(null) }}
            >
              {t('flow.filter.all').replace('{n}', String(itemCount))}
            </button>
            {totals.map(([category, value]) => (
              <button
                key={category}
                type="button"
                className="dshgb-flow-filter"
                data-active={activeFilter === category ? 'true' : undefined}
                aria-pressed={activeFilter === category}
                onClick={() => { chooseFilter(category) }}
              >
                <span className="dshgb-flow-dot" style={{ background: colorOf(category) }} />
                {t(`category.${category}`)} {value}
              </button>
            ))}
          </div>
        )}
      </div>

      {view === 'time' ? (
        <>
          <div className="dshgb-flow-turnbar">
            <span>
              {activeFilter === null
                ? t('flow.timeline.meta').replace('{n}', String(lanes.length))
                : t('flow.filter.meta')
                    .replace('{name}', t(`category.${activeFilter}`))
                    .replace('{n}', String(visibleLanes.length))}
            </span>
            {visibleLanes.length > 0 && (
              <button type="button" className="dshgb-flow-linkbtn" onClick={toggleAll}>
                {allExpanded ? t('flow.collapseAll') : t('flow.expandAll')}
              </button>
            )}
          </div>

          <div className="dshgb-flow-turns">
            {[...visibleLanes].reverse().map((lane) => {
              const open = expanded.has(lane.number)
              const laneTotals = totalsOf(lane.steps)
              const laneItems = laneTotals.reduce((sum, [, value]) => sum + value, 0)
              const first = lane.steps[0]!.observation.at
              const last = lane.steps[lane.steps.length - 1]!.observation.at
              return (
                <section key={lane.number} className="dshgb-flow-lane" data-open={open ? 'true' : 'false'}>
                  <button
                    type="button"
                    className="dshgb-flow-lanehead"
                    aria-expanded={open}
                    onClick={() => { toggleLane(lane.number) }}
                  >
                    <span className="dshgb-flow-lanename">{t('flow.turn').replace('{n}', String(lane.number))}</span>
                    <span className="dshgb-flow-lanerange">{clock(first, false)} – {clock(last, false)}</span>
                    <span className="dshgb-flow-lanecats">
                      {laneTotals.map(([category, value]) => (
                        <span key={category} className="dshgb-flow-tag">
                          <span className="dshgb-flow-dot" style={{ background: colorOf(category) }} />
                          {t(`category.${category}`)} ×{value}
                        </span>
                      ))}
                    </span>
                    <span className="dshgb-flow-lanemeta">
                      {laneItems > 0
                        ? t('flow.turnMeta')
                            .replace('{steps}', String(lane.steps.length))
                            .replace('{items}', String(laneItems))
                        : t('flow.turnMeta.clean').replace('{steps}', String(lane.steps.length))}
                    </span>
                    <span className="dshgb-flow-chev" aria-hidden="true">{open ? '▴' : '▾'}</span>
                  </button>

                  {open && (
                    <ol className="dshgb-flow-steps">
                      {lane.steps.map((step) => {
                        const observation = step.observation
                        const kind = (observation.kind as StepKind | undefined) ?? 'system'
                        const style = KIND_STYLE[kind] ?? KIND_STYLE.system
                        const isOpen = selected === step.id
                        const entries = categoriesOf(observation.counts)
                        const stepItems = entries.reduce((sum, [, value]) => sum + value, 0)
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
                              <span className="dshgb-flow-time">{clock(observation.at)}</span>
                              <span className="dshgb-flow-what">
                                <b>{t(STEP_KEY[kind])}</b>
                                {observation.tool !== undefined && (
                                  <span className="dshgb-flow-tool">{observation.tool}</span>
                                )}
                                {observation.error === true && (
                                  <span className="dshgb-flow-badge">{t('workflow.detail.errorYes')}</span>
                                )}
                              </span>
                              <span
                                className="dshgb-flow-hits"
                                data-zero={stepItems === 0 ? 'true' : undefined}
                              >
                                {stepItems === 0 ? '—' : t('flow.hits').replace('{n}', String(stepItems))}
                              </span>
                              <span className="dshgb-flow-chev" aria-hidden="true">{isOpen ? '▴' : '▾'}</span>
                            </button>

                            {isOpen && (
                              <div className="dshgb-flow-detail">
                                <dl className="dshgb-flow-props">
                                  <div>
                                    <dt>{t('workflow.detail.time')}</dt>
                                    <dd>{clock(observation.at)}</dd>
                                  </div>
                                  <div>
                                    <dt>{t('workflow.detail.turn')}</dt>
                                    <dd>{t('flow.turn').replace('{n}', String(lane.number))}</dd>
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
                                    const share = observation.total === 0
                                      ? 0
                                      : Math.round((value / observation.total) * 100)
                                    return (
                                      <div key={category} className="dshgb-flow-meter">
                                        <span className="dshgb-flow-meterlabel">
                                          <span className="dshgb-flow-dot" style={{ background: colorOf(category) }} />
                                          {t(`category.${category}`)}
                                        </span>
                                        <span className="dshgb-flow-metertrack">
                                          <span
                                            className="dshgb-flow-meterfill"
                                            style={{ width: `${Math.max(4, share)}%`, background: colorOf(category) }}
                                          />
                                        </span>
                                        <span className="dshgb-flow-metervalue">×{value}</span>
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
                  )}
                </section>
              )
            })}
          </div>
        </>
      ) : (
        <>
          <p className="dshgb-flow-catlead">
            {groups.length === 0 ? t('flow.category.empty') : t('flow.category.lead')}
          </p>
          {groups.map((group) => {
            const open = openCat === group.category
            return (
              <div key={group.category} className="dshgb-flow-catblock" data-open={open ? 'true' : 'false'}>
                <button
                  type="button"
                  className="dshgb-flow-cathead"
                  aria-expanded={open}
                  onClick={() => { setOpenCat(open ? null : group.category) }}
                >
                  <span className="dshgb-flow-catdot" style={{ background: colorOf(group.category) }} />
                  <span className="dshgb-flow-catname">{t(`category.${group.category}`)}</span>
                  <span className="dshgb-flow-catcount">
                    {t('flow.category.meta')
                      .replace('{items}', String(group.items))
                      .replace('{steps}', String(group.steps.length))}
                  </span>
                  <span className="dshgb-flow-chev" aria-hidden="true">{open ? '▴' : '▾'}</span>
                </button>
                {open && (
                  <ul className="dshgb-flow-catlist">
                    {[...group.steps].reverse().map(({ lane, step, count: hits }) => {
                      const observation = step.observation
                      const kind = (observation.kind as StepKind | undefined) ?? 'system'
                      return (
                        <li key={step.id} className="dshgb-flow-catrow">
                          <span className="dshgb-flow-time">{clock(observation.at)}</span>
                          <span className="dshgb-flow-what">
                            <b>{t(STEP_KEY[kind])}</b>
                            {observation.tool !== undefined && (
                              <span className="dshgb-flow-tool">{observation.tool}</span>
                            )}
                          </span>
                          <span className="dshgb-flow-catturn">{t('flow.turn').replace('{n}', String(lane.number))}</span>
                          <span className="dshgb-flow-catcount-cell">{t('flow.hits').replace('{n}', String(hits))}</span>
                        </li>
                      )
                    })}
                  </ul>
                )}
              </div>
            )
          })}
        </>
      )}

      {anythingOpen && (
        <button
          type="button"
          className="dshgb-flow-float"
          onClick={collapseEverything}
          aria-label={t('flow.quickCollapse')}
          title={t('flow.quickCollapse')}
        >
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M6 13l6-6 6 6M6 19l6-6 6 6"
              stroke="currentColor"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          {t('flow.quickCollapse')}
        </button>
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
