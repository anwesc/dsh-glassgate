import { describe, expect, it } from 'vitest'
import { GLASSBOX_CSS } from '../../src/client/ui/styles.ts'

/** The declaration block of the first rule whose selector starts with `selector`. */
function blockOf(selector: string): string {
  const start = GLASSBOX_CSS.indexOf(`${selector} {`)
  expect(start).toBeGreaterThanOrEqual(0)
  const end = GLASSBOX_CSS.indexOf('}', start)
  return GLASSBOX_CSS.slice(start, end)
}

function zIndexOf(selector: string): number {
  const match = /z-index:\s*(\d+)/.exec(blockOf(selector))
  expect(match, `${selector} declares a numeric z-index`).not.toBeNull()
  return Number(match![1])
}

describe('composer detection bar stacking', () => {
  it('sits above host sidebars and floating panes, below host menus', () => {
    const z = zIndexOf('.dshgb-bar')
    // The bar is portalled to <body>, so it competes with the host's overlay
    // layers: better-sidebar's panel host (25), the native right sidebar
    // (20, fullscreen 40), DockKit floating panes (60) and the raised zone
    // (72–73). The Timeline tab lives in that sidebar — at z-index 4 the bar
    // was painted underneath it.
    expect(z).toBeGreaterThan(73)
    // DSH menus and popovers start at 100; modals at 1000; toasts at 1100.
    // The hint must stay under those.
    expect(z).toBeLessThan(100)
  })

  it('keeps the plugin dropdown list above the bar', () => {
    expect(zIndexOf('.dshgb-select-list')).toBeGreaterThan(zIndexOf('.dshgb-bar'))
  })
})
