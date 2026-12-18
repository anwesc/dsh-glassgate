/**
 * The gateway's per-session card as it appears inside the merged Privacy
 * view. The gateway client used to register its own `conversation.view` tab;
 * the merged client keeps one Privacy tab and embeds this card in it.
 */
import { createElement as h, type ReactNode } from 'react'

import { NS, type T } from './locales.ts'
import type { ClientCtx } from './rpc.ts'
import { StatsCard } from './StatsCard.ts'

export interface GatewayPanelProps {
  readonly ctx: ClientCtx
  readonly sessionId?: string
}

export function GatewayPanel({ ctx, sessionId }: GatewayPanelProps): ReactNode {
  // The gateway half has its own namespace; the merged entry may run without
  // a locale service, in which case the identity translator is the fallback.
  const locale = (ctx as { locale?: ClientCtx['locale'] }).locale
  const t = (locale !== undefined ? locale.bind(NS) : (key: string) => key) as T
  return h(StatsCard, { ctx, t, panel: true, ...(sessionId === undefined ? {} : { sessionId }) })
}
