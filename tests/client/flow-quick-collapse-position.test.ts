import { describe, expect, it } from 'vitest'
import { GLASSBOX_CSS } from '../../src/client/ui/styles.ts'

/** The declaration block of the first rule whose selector starts with `selector`. */
function blockOf(selector: string): string {
  const start = GLASSBOX_CSS.indexOf(`${selector} {`)
  expect(start).toBeGreaterThanOrEqual(0)
  const end = GLASSBOX_CSS.indexOf('}', start)
  return GLASSBOX_CSS.slice(start, end)
}

describe('quick-collapse button placement', () => {
  it('sticks inside the flow scroller instead of anchoring to the viewport', () => {
    const button = blockOf('.dshgb-flow-float')
    expect(button).toMatch(/position:\s*sticky/)
    // `fixed` put it in the window's bottom-right corner, on top of the host's
    // right sidebar (Timeline). It belongs to the data-flow card now.
    expect(button).not.toMatch(/position:\s*fixed/)
    expect(button).not.toMatch(/\bright:/)
  })

  it('keeps corner clipping without introducing nested scroll containers', () => {
    // `overflow: hidden` would become the scroll container and stop the button
    // from sticking to the page scroller; `clip` clips the rounded corners only.
    expect(blockOf('.dshgb-flow')).toMatch(/overflow:\s*clip/)
    expect(blockOf('.dshgb-page-card')).toMatch(/overflow:\s*clip/)
  })
})
