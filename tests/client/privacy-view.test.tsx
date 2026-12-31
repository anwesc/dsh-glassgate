import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import { createRecordStore, hashSessionId } from '../../src/client/store/records.ts'
import { createSeamClient } from '../../src/client/store/seams.ts'
import { createSettingsStore } from '../../src/client/store/settings.ts'
import { PrivacyView } from '../../src/client/ui/PrivacyView.tsx'

afterEach(() => {
  cleanup()
})

const t = (key: string, vars?: Record<string, string>): string => {
  const table: Record<string, string> = {
    'privacy.title': '会话隐私',
    'privacy.empty': '这个会话还没有脱敏动作。',
    'privacy.summary': '共 {actions} 次脱敏，{items} 项',
    'privacy.subtitle': '本会话里你脱敏了什么、哪些内容绕过了输入框。',
    'privacy.overview': '会话概览',
    'privacy.kpi.actions': '脱敏动作',
    'privacy.kpi.items': '覆盖 {n} 项',
    'privacy.kpi.seams': '绕过输入框',
    'privacy.kpi.seamsSub': '宿主观测到、未经发送前脱敏',
    'privacy.emptyTitle': '本会话还没有脱敏动作',
    'privacy.emptyHint': '在输入框检测到敏感信息后，勾选并点「一键脱敏」；这里会出现每次替换的对照。',
    'privacy.via.replace': '替换草稿',
    'privacy.tab': '隐私',
    'category.phone': '手机号',
    'category.apikey': 'API Key',
    'privacy.seamsTitle': '出网与工具侧（Host 观测）',
    'privacy.seamsNote': '只记数量，不记内容。',
    'privacy.seam.tool': '工具结果',
    'privacy.seam.llm': '模型流',
    'flow.title': '隐私数据流',
    'flow.note': '每次发送前，脱敏层在你和模型之间看见的敏感信息。',
    'flow.turn': '第 {n} 轮',
    'flow.view.label': '查看方式',
    'flow.view.time': '按时间',
    'flow.view.category': '按类别',
    'flow.summary.title': '项敏感信息，出现在 {steps} 个环节里',
    'flow.summary.sub': '本次会话共 {n} 个环节。这里只记录数量，不保存原文。',
    'flow.filter': '按类别筛选',
    'flow.filter.all': '全部 {n}',
    'flow.filter.meta': '含「{name}」的环节 · {n} 轮',
    'flow.timeline.meta': '共 {n} 轮',
    'flow.expandAll': '全部展开',
    'flow.collapseAll': '全部收起',
    'flow.quickCollapse': '快速收起',
    'flow.turnMeta': '{steps} 步 · 命中 {items} 项',
    'flow.turnMeta.clean': '{steps} 步 · 未发现',
    'flow.hits': '{n} 项',
    'flow.step.user': '你发出的消息',
    'flow.step.toolCall': '调用工具',
    'flow.step.toolResult': '工具返回结果',
    'flow.step.assistant': '助手回复',
    'flow.step.context': '上下文送入模型',
    'flow.step.system': '系统提示',
    'flow.category.lead': '按类别看：哪类敏感信息最多，它又流过了哪些环节。',
    'flow.category.empty': '这次会话没有命中任何敏感信息。',
    'flow.category.meta': '{items} 项 · {steps} 个环节',
    'workflow.detail.time': '时间',
    'workflow.detail.turn': '轮次',
    'workflow.detail.status': '状态',
    'workflow.detail.ok': '正常',
    'workflow.detail.note': '只记数量，不记原文。',
    'workflow.title': '隐私工作流',
    'workflow.meta': '{turns} 轮 · {steps} 个环节',
    'workflow.note': '按时间顺序列出敏感信息流经的每一步',
    'workflow.all': '全部',
    'workflow.turn': '第 {n} 轮',
    'workflow.turnMeta': '{n} 个环节',
    'workflow.kind.user': '用户消息',
    'workflow.kind.toolCall': '工具调用',
    'workflow.kind.toolResult': '工具结果',
    'workflow.kind.assistant': '助手回复',
    'workflow.kind.context': '上下文',
    'workflow.kind.system': '系统',
    'workflow.detail.total': '本环节命中',
    'workflow.detail.tool': '工具',
    'workflow.detail.error': '状态',
    'workflow.detail.errorYes': '调用失败',
    'workflow.emptyFilter': '这个类别没有流经任何环节。',
    'privacy.seam.redacted': '已脱敏',
    'privacy.seam.unhandled': '未经过脱敏',
    'privacy.autoRefresh': '自动刷新',
    'privacy.bound': '这条已脱敏',
    'privacy.boundHint': '绑定说明',
    'privacy.alert.title': '有内容绕过了输入框',
    'privacy.alert.body': '{n} 处接缝观测到敏感信息',
    'category.email': '邮箱',
    'privacy.refresh': '刷新',
  }
  let out = table[key] ?? key
  for (const [name, value] of Object.entries(vars ?? {})) out = out.replace(`{${name}}`, value)
  return out
}

/** A records store with one redaction action. */
function recordsWithOneAction() {
  const store = createRecordStore(null)
  store.append({
    session: hashSessionId('s1'),
    via: 'replace',
    items: [
      {
        category: 'phone',
        ruleId: 'phone.cn',
        count: 1,
        previews: ['138****8000'],
        placeholder: '【手机号】',
      },
    ],
  })
  return store
}

it('renders the session timeline from records', () => {
  const records = recordsWithOneAction()
  render(<PrivacyView sessionId="s1" t={t} records={records} />)
  expect(document.body.textContent).toContain('会话隐私')
  expect(document.body.textContent).toContain('138****8000')
  expect(document.body.textContent).toContain('【手机号】')
  expect(document.body.textContent).toContain('替换草稿')
})

it('shows an empty state when nothing was redacted', () => {
  const records = createRecordStore(null)
  render(<PrivacyView sessionId="s1" t={t} records={records} />)
  expect(document.body.textContent).toContain('本会话还没有脱敏动作')
  expect(document.body.textContent).toContain('一键脱敏')
})

it('merges host seam counts and never shows their text', async () => {
  const records = recordsWithOneAction()
  const fetchImpl = vi.fn(async () =>
    new Response(
      JSON.stringify({
        session: 's1',
        observations: [{ at: 1700000000000, seam: 'tool', kind: 'tool-result', tool: 'bash', counts: { phone: 2 }, total: 2 }],
      }),
      { status: 200, headers: { 'content-type': 'application/json' } },
    ),
  )
  const seams = createSeamClient(fetchImpl as unknown as typeof fetch)
  render(<PrivacyView sessionId="s1" t={t} records={records} seams={seams} store={createSettingsStore(null)} />)

  await act(async () => {
    await Promise.resolve()
  })
  // The flow graph renders each step as an SVG node.
  expect(document.querySelector('.dshgb-flow')).not.toBeNull()
  // Turns open folded; the card itself already carries the counts.
  expect(document.querySelectorAll('.dshgb-flow-node').length).toBe(0)
  fireEvent.click(document.querySelector('.dshgb-flow-lanehead')!)
  expect(document.querySelectorAll('.dshgb-flow-node').length).toBeGreaterThan(0)
  expect(document.body.textContent).toContain('手机号 ×2')
})

it('skips the seam fetch when host observation is off', async () => {
  const fetchImpl = vi.fn(async () => new Response('{"observations":[]}', { status: 200 }))
  const seams = createSeamClient(fetchImpl as unknown as typeof fetch)
  const store = createSettingsStore(null)
  store.set({ hostObserve: false })
  render(<PrivacyView sessionId="s1" t={t} records={createRecordStore(null)} seams={seams} store={store} />)
  await act(async () => {
    await Promise.resolve()
  })
  expect(fetchImpl).not.toHaveBeenCalled()
})

it('renders nothing from a failed seam fetch', async () => {
  const fetchImpl = vi.fn(async () => new Response('nope', { status: 500 }))
  const seams = createSeamClient(fetchImpl as unknown as typeof fetch)
  render(<PrivacyView sessionId="s1" t={t} records={createRecordStore(null)} seams={seams} store={createSettingsStore(null)} />)
  await act(async () => {
    await Promise.resolve()
  })
  expect(document.body.textContent).not.toContain('出网与工具侧')
})

it('degrades when records are disabled entirely', () => {
  render(<PrivacyView sessionId="s1" t={(key) => (key === 'privacy.disabled' ? '记录已关闭' : key)} />)
  expect(screen.getByText('记录已关闭')).toBeTruthy()
})

// ---------------------------------------------------------------------------
// Auto-refresh, seam binding and the bypass alert
// ---------------------------------------------------------------------------

/** A seam client that answers from a mutable list. */
function fakeSeams(list: () => unknown[]) {
  const fetchImpl = vi.fn(async () =>
    new Response(JSON.stringify({ observations: list() }), {
      status: 200,
      headers: { 'content-type': 'application/json' },
    }),
  )
  return { client: createSeamClient(fetchImpl as unknown as typeof fetch), fetchImpl }
}

it('refreshes the seam list on its own while the tab is open', async () => {
  vi.useFakeTimers()
  const observations: unknown[] = [
    { at: 1, seam: 'tool', kind: 'tool-result', tool: 'bash', counts: { phone: 1 }, total: 1, fingerprint: 'aaaa' },
  ]
  const { client, fetchImpl } = fakeSeams(() => observations)
  render(
    <PrivacyView
      sessionId="s1"
      t={t}
      records={createRecordStore(null)}
      seams={client}
      store={createSettingsStore(null)}
    />,
  )
  await act(async () => {
    await vi.advanceTimersByTimeAsync(0)
  })
  expect(fetchImpl).toHaveBeenCalledTimes(1)
  // Cards start folded; unfold the turn to watch its steps fill in live.
  fireEvent.click(document.querySelector('.dshgb-flow-lanehead')!)
  expect(document.querySelectorAll('.dshgb-flow-node').length).toBe(1)

  // A new seam arrives; the poll must pick it up without any click. Advance
  // past both the poll interval and the client's own 5s response cache, which
  // is what decides whether a request is actually made.
  observations.push({ at: 2, seam: 'llm', kind: 'assistant', counts: { email: 1 }, total: 1, fingerprint: 'bbbb' })
  await act(async () => {
    await vi.advanceTimersByTimeAsync(9000)
  })
  expect(fetchImpl.mock.calls.length).toBeGreaterThan(1)
  // The second observation became a second node.
  expect(document.querySelectorAll('.dshgb-flow-node').length).toBe(2)
  vi.useRealTimers()
})

it('stops polling when auto-refresh is turned off', async () => {
  vi.useFakeTimers()
  const { client, fetchImpl } = fakeSeams(() => [])
  render(
    <PrivacyView
      sessionId="s1"
      t={t}
      records={createRecordStore(null)}
      seams={client}
      store={createSettingsStore(null)}
    />,
  )
  await act(async () => {
    await vi.advanceTimersByTimeAsync(0)
  })
  const before = fetchImpl.mock.calls.length
  await act(async () => {
    fireEvent.click(screen.getByLabelText('自动刷新'))
  })
  await act(async () => {
    await vi.advanceTimersByTimeAsync(12000)
  })
  // No further requests: the interval is gone, not merely cached.
  expect(fetchImpl.mock.calls.length).toBe(before)
  vi.useRealTimers()
})

it('treats every seam observation as a bypass, by construction', async () => {
  // A redacted draft contains only placeholders, so the detector finds nothing
  // in it and the host records no seam for it. Any observation that does exist
  // is therefore text that left with sensitive content still in it.
  const records = createRecordStore(null)
  records.append({
    session: hashSessionId('s1'),
    via: 'replace',
    items: [
      { category: 'phone', ruleId: 'phone.cn', count: 1, previews: ['138****8000'], placeholder: '【手机号】' },
    ],
    fingerprint: 'redacted-text-hash',
  })
  const { client } = fakeSeams(() => [
    { at: 1, seam: 'user', kind: 'user', counts: { phone: 1 }, total: 1, fingerprint: 'observed-text-hash' },
  ])
  render(
    <PrivacyView sessionId="s1" t={t} records={records} seams={client} store={createSettingsStore(null)} />,
  )
  await act(async () => {
    await Promise.resolve()
  })
  expect(document.body.textContent).toContain('138****8000')
  expect(document.body.textContent).toContain('有内容绕过了输入框')
  // The workflow shows the step; the alert above it is what marks it a bypass.
  fireEvent.click(document.querySelector('.dshgb-flow-lanehead')!)
  expect(document.body.textContent).toContain('你发出的消息')
})

it('warns about a seam with no matching redaction', async () => {
  const { client } = fakeSeams(() => [
    { at: 1, seam: 'tool', kind: 'tool-result', tool: 'bash', counts: { phone: 2 }, total: 2 },
  ])
  render(
    <PrivacyView
      sessionId="s1"
      t={t}
      records={createRecordStore(null)}
      seams={client}
      store={createSettingsStore(null)}
    />,
  )
  await act(async () => {
    await Promise.resolve()
  })
  expect(document.body.textContent).toContain('有内容绕过了输入框')
  fireEvent.click(document.querySelector('.dshgb-flow-lanehead')!)
  expect(document.querySelectorAll('.dshgb-flow-node').length).toBe(1)
})

it('unfolds a step detail under its row when the step is clicked', async () => {
  const { client } = fakeSeams(() => [
    { at: 1, seam: 'tool', kind: 'tool-result', tool: 'bash', counts: { phone: 2 }, total: 2 },
  ])
  render(
    <PrivacyView sessionId="s1" t={t} records={createRecordStore(null)} seams={client} store={createSettingsStore(null)} />,
  )
  await act(async () => {
    await Promise.resolve()
  })
  fireEvent.click(document.querySelector('.dshgb-flow-lanehead')!)
  const node = document.querySelector('.dshgb-flow-node') as HTMLButtonElement
  expect(node.getAttribute('aria-expanded')).toBe('false')
  expect(document.querySelector('.dshgb-flow-detail')).toBeNull()
  fireEvent.click(node)
  expect(node.getAttribute('aria-expanded')).toBe('true')
  expect(document.querySelector('.dshgb-flow-detail')).not.toBeNull()
  // the detail repeats the category count it hit and the time it happened
  expect(document.body.textContent).toContain('手机号×2')
  fireEvent.click(node)
  expect(document.querySelector('.dshgb-flow-detail')).toBeNull()
})

// ---------------------------------------------------------------------------
// Summary-first flow: turn cards, category filter and the by-category report
// ---------------------------------------------------------------------------

const T0 = 1700000000000

async function renderFlow(observations: unknown[]): Promise<void> {
  const { client } = fakeSeams(() => observations)
  render(
    <PrivacyView sessionId="s1" t={t} records={createRecordStore(null)} seams={client} store={createSettingsStore(null)} />,
  )
  await act(async () => {
    await Promise.resolve()
  })
}

it('shows a summary first and one collapsible card per turn, newest first', async () => {
  await renderFlow([
    { at: T0, turn: 1, seam: 'llm', kind: 'user', counts: { phone: 1 }, total: 1 },
    { at: T0 + 1000, turn: 1, seam: 'llm', kind: 'assistant', counts: { phone: 1 }, total: 1 },
    { at: T0 + 2000, turn: 2, seam: 'llm', kind: 'user', counts: { email: 1 }, total: 1 },
  ])
  expect(document.querySelector('.dshgb-flow-bignum')?.textContent).toBe('3')
  expect(document.querySelector('.dshgb-flow-sumtitle')?.textContent).toContain('3 个环节')
  const lanes = [...document.querySelectorAll('.dshgb-flow-lane')]
  expect(lanes.length).toBe(2)
  expect(lanes[0]?.querySelector('.dshgb-flow-lanename')?.textContent).toBe('第 2 轮')
  expect(lanes[0]?.getAttribute('data-open')).toBe('false')
  expect(lanes[1]?.getAttribute('data-open')).toBe('false')
  // Nothing is unfolded by default: a busy session still opens as a short page.
  expect(document.querySelectorAll('.dshgb-flow-node').length).toBe(0)
  expect(document.querySelector('.dshgb-flow-float')).toBeNull()
  fireEvent.click(lanes[0]!.querySelector('.dshgb-flow-lanehead')!)
  expect(document.querySelectorAll('.dshgb-flow-node').length).toBe(1)
  fireEvent.click(lanes[1]!.querySelector('.dshgb-flow-lanehead')!)
  expect(document.querySelectorAll('.dshgb-flow-node').length).toBe(3)
})

it('filters the timeline by category and can return to all', async () => {
  await renderFlow([
    { at: T0, turn: 1, seam: 'llm', kind: 'user', counts: { phone: 1 }, total: 1 },
    { at: T0 + 1000, turn: 2, seam: 'llm', kind: 'user', counts: { email: 1 }, total: 1 },
  ])
  const chips = [...document.querySelectorAll('.dshgb-flow-filter')] as HTMLButtonElement[]
  const emailChip = chips.find((chip) => chip.textContent?.includes('邮箱'))!
  fireEvent.click(emailChip)
  expect(emailChip.getAttribute('aria-pressed')).toBe('true')
  expect(document.querySelectorAll('.dshgb-flow-lane').length).toBe(1)
  expect(document.querySelector('.dshgb-flow-lanename')?.textContent).toBe('第 2 轮')
  expect(document.querySelector('.dshgb-flow-turnbar')?.textContent).toContain('含「邮箱」的环节 · 1 轮')
  expect(document.querySelector('.dshgb-flow-lane')?.getAttribute('data-open')).toBe('false')
  const allChip = chips.find((chip) => chip.textContent?.includes('全部'))!
  fireEvent.click(allChip)
  expect(document.querySelectorAll('.dshgb-flow-lane').length).toBe(2)
})

it('expands every turn at once and folds them all again', async () => {
  await renderFlow([
    { at: T0, turn: 1, seam: 'llm', kind: 'user', counts: { phone: 1 }, total: 1 },
    { at: T0 + 1000, turn: 2, seam: 'llm', kind: 'user', counts: { email: 1 }, total: 1 },
  ])
  expect(document.querySelectorAll('.dshgb-flow-node').length).toBe(0)
  expect(document.querySelector('.dshgb-flow-float')).toBeNull()
  fireEvent.click(screen.getByRole('button', { name: '全部展开' }))
  expect(document.querySelectorAll('.dshgb-flow-node').length).toBe(2)
  expect(document.querySelector('.dshgb-flow-float')).not.toBeNull()
  fireEvent.click(screen.getByRole('button', { name: '全部收起' }))
  expect(document.querySelectorAll('.dshgb-flow-node').length).toBe(0)
  expect(document.querySelector('.dshgb-flow-float')).toBeNull()
})

it('offers a by-category report with the largest category first, all folded', async () => {
  await renderFlow([
    { at: T0, turn: 1, seam: 'llm', kind: 'user', counts: { phone: 2, email: 1 }, total: 3 },
    { at: T0 + 1000, turn: 2, seam: 'llm', kind: 'assistant', counts: { phone: 1 }, total: 1 },
  ])
  fireEvent.click(screen.getByRole('tab', { name: '按类别' }))
  const blocks = [...document.querySelectorAll('.dshgb-flow-catblock')]
  expect(blocks.length).toBe(2)
  expect(blocks[0]?.querySelector('.dshgb-flow-catname')?.textContent).toBe('手机号')
  expect(blocks[0]?.getAttribute('data-open')).toBe('false')
  expect(blocks[1]?.getAttribute('data-open')).toBe('false')
  expect(document.querySelectorAll('.dshgb-flow-catrow').length).toBe(0)
  expect(document.querySelector('.dshgb-flow-float')).toBeNull()
  fireEvent.click(blocks[0]!.querySelector('.dshgb-flow-cathead')!)
  expect(blocks[0]?.querySelectorAll('.dshgb-flow-catrow').length).toBe(2)
  fireEvent.click(blocks[1]!.querySelector('.dshgb-flow-cathead')!)
  expect(blocks[1]?.querySelectorAll('.dshgb-flow-catrow').length).toBe(1)
  expect(blocks[0]?.getAttribute('data-open')).toBe('false')
})

it('shows a quick-collapse button inside the flow only while something is open, and folds it all in one click', async () => {
  await renderFlow([
    { at: T0, turn: 1, seam: 'llm', kind: 'user', counts: { phone: 1 }, total: 1 },
    { at: T0 + 1000, turn: 2, seam: 'llm', kind: 'assistant', counts: { email: 1 }, total: 1 },
  ])
  expect(document.querySelector('.dshgb-flow-float')).toBeNull()
  fireEvent.click(document.querySelectorAll('.dshgb-flow-lanehead')[0]!)
  expect(document.querySelector('.dshgb-flow-float')).not.toBeNull()
  expect(screen.getByRole('button', { name: '快速收起' })).toBeTruthy()
  // It must live inside the flow card: sticky positioning is bounded by this
  // ancestor, while a child of some other host would escape the card.
  expect(document.querySelector('.dshgb-flow > .dshgb-flow-float')).not.toBeNull()
  // Open a step's detail under the turn as well; one click must fold both.
  fireEvent.click(document.querySelector('.dshgb-flow-node')!)
  expect(document.querySelector('.dshgb-flow-detail')).not.toBeNull()
  fireEvent.click(document.querySelector('.dshgb-flow-float')!)
  expect(document.querySelectorAll('.dshgb-flow-node').length).toBe(0)
  expect(document.querySelectorAll('.dshgb-flow-detail').length).toBe(0)
  expect(document.querySelector('.dshgb-flow-float')).toBeNull()
  // The same button also folds an open category group.
  fireEvent.click(screen.getByRole('tab', { name: '按类别' }))
  fireEvent.click(document.querySelector('.dshgb-flow-cathead')!)
  expect(document.querySelector('.dshgb-flow-catrow')).not.toBeNull()
  expect(document.querySelector('.dshgb-flow-float')).not.toBeNull()
  fireEvent.click(document.querySelector('.dshgb-flow-float')!)
  expect(document.querySelectorAll('.dshgb-flow-catrow').length).toBe(0)
  expect(document.querySelector('.dshgb-flow-float')).toBeNull()
})

it('changes filter without unfolding any turn', async () => {
  await renderFlow([
    { at: T0, turn: 1, seam: 'llm', kind: 'user', counts: { phone: 1 }, total: 1 },
    { at: T0 + 1000, turn: 2, seam: 'llm', kind: 'user', counts: { email: 1 }, total: 1 },
  ])
  fireEvent.click(document.querySelectorAll('.dshgb-flow-lanehead')[0]!)
  expect(document.querySelectorAll('.dshgb-flow-node').length).toBe(1)
  const chips = [...document.querySelectorAll('.dshgb-flow-filter')] as HTMLButtonElement[]
  fireEvent.click(chips.find((chip) => chip.textContent?.includes('邮箱'))!)
  expect(document.querySelectorAll('.dshgb-flow-node').length).toBe(0)
  expect(document.querySelector('.dshgb-flow-float')).toBeNull()
  fireEvent.click(chips.find((chip) => chip.textContent?.includes('全部'))!)
  expect(document.querySelectorAll('.dshgb-flow-node').length).toBe(0)
})

it('keeps a newly arrived turn folded while the tab is open', async () => {
  vi.useFakeTimers()
  const observations: unknown[] = [
    { at: T0, turn: 1, seam: 'llm', kind: 'user', counts: { phone: 1 }, total: 1 },
  ]
  const { client } = fakeSeams(() => observations)
  render(
    <PrivacyView sessionId="s1" t={t} records={createRecordStore(null)} seams={client} store={createSettingsStore(null)} />,
  )
  await act(async () => {
    await vi.advanceTimersByTimeAsync(0)
  })
  observations.push({ at: T0 + 1000, turn: 2, seam: 'llm', kind: 'assistant', counts: { email: 1 }, total: 1 })
  await act(async () => {
    await vi.advanceTimersByTimeAsync(9000)
  })
  expect(document.querySelectorAll('.dshgb-flow-lane').length).toBe(2)
  expect(document.querySelectorAll('.dshgb-flow-node').length).toBe(0)
  expect(document.querySelector('.dshgb-flow-float')).toBeNull()
  vi.useRealTimers()
})
