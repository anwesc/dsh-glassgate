/**
 * Plugin stylesheet, injected once at load and removed on unload.
 *
 * The bar lives in the composer's input dock as a zero-height seat (like
 * dsh-cost's whale), so it never pushes the composer down and never detaches
 * dsh-cost's edge light from the card's top edge. Tokens fall back to the
 * plugin's own palette when dsh-cost's `--dc-*` tokens are absent, and follow
 * the host's dark-theme attribute.
 */

/** Style element marker; one per page. */
const STYLE_ATTR = 'data-dshgb-styles'

/** The plugin's complete CSS. */
export const GLASSBOX_CSS = `
.dshgb-scope {
  --dshgb-gap: var(--dsh-composer-stack-gap, 6px);
  --dshgb-accent: var(--dc-accent, #4f46e5);
  --dshgb-surface: #ffffff;
  --dshgb-ink: #17181c;
  --dshgb-muted: #8b93a1;
  --dshgb-line: rgba(23, 24, 28, 0.10);
  --dshgb-hover: rgba(23, 24, 28, 0.055);
  --dshgb-shadow: 0 10px 30px rgba(15, 23, 42, 0.12), 0 1px 2px rgba(15, 23, 42, 0.06);
  --dshgb-accent-ink: color-mix(in oklch, var(--dshgb-accent) 78%, var(--dshgb-ink));
  --dshgb-tint: color-mix(in oklch, var(--dshgb-accent) 11%, transparent);
  --dshgb-warn: #b45309;
  --dshgb-warn-bg: color-mix(in oklch, var(--dshgb-warn) 10%, transparent);
  --dshgb-warn-line: color-mix(in oklch, var(--dshgb-warn) 36%, transparent);
  font-family: inherit;
}
body[data-ds-dark-theme] .dshgb-scope {
  --dshgb-surface: #1b1d24;
  --dshgb-ink: #e9ebf1;
  --dshgb-muted: #878e9c;
  --dshgb-line: rgba(233, 235, 241, 0.12);
  --dshgb-hover: rgba(233, 235, 241, 0.07);
  --dshgb-shadow: 0 10px 30px rgba(0, 0, 0, 0.45), 0 1px 2px rgba(0, 0, 0, 0.3);
  --dshgb-warn: #e0a33e;
}

/* ---- The composer seat ------------------------------------------------- */
.dshgb-seat {
  /* Out of flow: contributes no flex item, so dsh-cost's whale seat and edge
     light stay flush with the card. The bar itself is fixed and anchored by JS. */
  position: absolute;
  left: 0;
  top: 0;
  width: 0;
  height: 0;
  pointer-events: none;
}

.dshgb-bar {
  /* Width comes from the measured composer card: keep padding inside it so the
     bar's edges land exactly on the card's edges. */
  box-sizing: border-box;
  position: fixed;
  /* Fallback before the first measurement; inline styles take over. */
  left: 16px;
  right: 16px;
  bottom: 96px;
  /* The bar is portalled to <body>, so this competes with the app's own
     overlay layers: the right sidebar (incl. the Timeline tab) and its
     fullscreen mode (20–40), dsh-better-sidebar's panel host (25), DockKit
     floating panes (60) and the raised zone (72–73) all sit above the
     document flow. Stay above all of them so the hint cannot be covered —
     but below DSH menus / popovers (100+), modals (1000) and toasts (1100). */
  z-index: 80;
  display: flex;
  flex-direction: column;
  padding: 7px 10px 7px 8px;
  border: 1px solid var(--dshgb-line);
  border-radius: 14px;
  background: var(--dshgb-surface);
  box-shadow: 0 12px 32px rgba(15, 23, 42, 0.10), 0 2px 6px rgba(15, 23, 42, 0.05);
  color: var(--dshgb-ink);
  font-size: 12.5px;
  line-height: 1.45;
  pointer-events: auto;
  overflow: hidden;
  backdrop-filter: saturate(1.2) blur(12px);
  animation: dshgb-rise 0.18s cubic-bezier(0.22, 1, 0.36, 1);
}
body[data-ds-dark-theme] .dshgb-bar {
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.45), 0 2px 6px rgba(0, 0, 0, 0.3);
}
.dshgb-bar[data-whale="true"] { padding-right: 64px; }
@keyframes dshgb-rise {
  from { opacity: 0; transform: translateY(6px) scale(0.995); }
  to { opacity: 1; transform: none; }
}

/* ---- Gateway fields in the page's own control language ------------------- */
.dshgb-set-switchrow[data-disabled="true"] { opacity: 0.55; cursor: default; }
.dshgb-gwfield { display: flex; flex-direction: column; gap: 5px; padding: 10px 0; border-bottom: 1px solid var(--dshgb-line); }
.dshgb-gwfield:last-child { border-bottom: 0; padding-bottom: 0; }
.dshgb-gwfield-row { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
.dshgb-gwfield-title { font-size: 12.5px; color: var(--dshgb-ink); }
.dshgb-gwfield-hint { margin: 0; color: var(--dshgb-muted); font-size: 11px; line-height: 1.5; white-space: pre-line; }
.dshgb-gwfield-note { font-size: 11px; color: var(--dshgb-muted); }
.dshgb-gwfield-note .pgw-cfg__desc { margin: 0; color: var(--dshgb-muted); font-size: 11px; }
.dshgb-gwfield-note .pgw-cfg__desc--error { color: var(--dshgb-tone-amber); }
.dshgb-gwfield-count { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.dshgb-gwfield-num, .dshgb-gwfield-text {
  height: 30px;
  padding: 0 10px;
  border: 1px solid var(--dshgb-line);
  border-radius: 8px;
  background: var(--dshgb-surface);
  color: var(--dshgb-ink);
  font: inherit;
  font-size: 12px;
}
.dshgb-gwfield-num { width: 96px; }
.dshgb-gwfield-text { flex: 1 1 160px; min-width: 0; }
.dshgb-gwfield-num:focus, .dshgb-gwfield-text:focus {
  outline: none;
  border-color: var(--dshgb-accent);
  box-shadow: 0 0 0 3px color-mix(in oklch, var(--dshgb-accent) 14%, transparent);
}
.dshgb-gwfield-num[aria-invalid="true"] { border-color: var(--dshgb-tone-amber); }
.dshgb-gwfield-error { color: var(--dshgb-tone-amber); font-size: 11px; }
.dshgb-gwfield-list { display: flex; flex-direction: column; gap: 8px; width: 100%; }
.dshgb-gwfield-add { display: flex; align-items: center; gap: 6px; }
.dshgb-gwfield-addbtn { height: 30px; padding: 0 12px; border-radius: 8px; border: 1px solid var(--dshgb-line); font-size: 11.5px; }
.dshgb-gwfield-tags { display: flex; flex-wrap: wrap; gap: 6px; }
.dshgb-gwfield-tag { display: inline-flex; align-items: center; gap: 4px; padding: 2px 4px 2px 9px; border-radius: 999px; background: var(--dshgb-tint); color: var(--dshgb-accent-ink); font-size: 11px; }
.dshgb-gwfield-tagtext { max-width: 260px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dshgb-gwfield-tagx { width: 18px; height: 18px; border: 0; border-radius: 50%; background: transparent; color: inherit; font-size: 14px; line-height: 1; cursor: pointer; }
.dshgb-gwfield-tagx:hover { background: color-mix(in oklch, var(--dshgb-accent) 18%, transparent); }
.dshgb-gwfield-providers { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 8px; width: 100%; }
.dshgb-gwfield-providers .dshgb-set-cat { min-width: 0; }
.dshgb-gwfield-providers .dshgb-set-cat-label { white-space: nowrap; }
.dshgb-select-trigger[disabled] { opacity: 0.55; cursor: default; }

@media (prefers-reduced-motion: reduce) {
  .dshgb-bar { animation: none; }
}

.dshgb-row {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 24px;
}
.dshgb-shield {
  flex: none;
  width: 24px;
  height: 24px;
  display: grid;
  place-items: center;
  border-radius: 8px;
  background: var(--dshgb-tint);
  color: var(--dshgb-accent);
}
.dshgb-shield svg { width: 15px; height: 15px; display: block; }

.dshgb-head {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px 8px;
}
.dshgb-title { font-weight: 600; white-space: nowrap; }
.dshgb-chips { display: inline-flex; flex-wrap: wrap; gap: 4px; }
.dshgb-chip {
  display: inline-flex;
  align-items: center;
  padding: 1px 7px;
  border-radius: 999px;
  background: var(--dshgb-tint);
  color: var(--dshgb-accent-ink);
  font-size: 11px;
  white-space: nowrap;
}
.dshgb-muted { color: var(--dshgb-muted); }
.dshgb-body {
  margin: 8px 0 2px 34px;
  padding-top: 8px;
  border-top: 1px solid var(--dshgb-line);
}
.dshgb-hint { margin-top: 3px; color: var(--dshgb-muted); font-size: 11.5px; }
.dshgb-hint.is-notice { color: var(--dshgb-accent-ink); }

.dshgb-actions { display: flex; align-items: center; gap: 4px; flex: none; }
.dshgb-btn {
  height: 24px;
  padding: 0 9px;
  border: 1px solid transparent;
  border-radius: 7px;
  background: transparent;
  color: var(--dshgb-muted);
  font: inherit;
  font-size: 11.5px;
  line-height: 1;
  cursor: pointer;
  white-space: nowrap;
}
.dshgb-btn:hover { background: var(--dshgb-hover); color: var(--dshgb-ink); }
.dshgb-btn:focus-visible {
  outline: 2px solid var(--dshgb-accent);
  outline-offset: 1px;
}
.dshgb-btn[disabled] { opacity: 0.45; cursor: default; }
.dshgb-btn[disabled]:hover { background: transparent; color: var(--dshgb-muted); }
.dshgb-btn-primary {
  background: var(--dshgb-accent);
  color: #fff;
  font-weight: 600;
}
.dshgb-btn-primary:hover {
  background: color-mix(in oklch, var(--dshgb-accent) 88%, #000);
  color: #fff;
}

.dshgb-list {
  margin-top: 6px;
  display: flex;
  flex-direction: column;
  gap: 1px;
  max-height: 176px;
  overflow-y: auto;
}
.dshgb-item {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 2px 4px 2px 6px;
  border-radius: 7px;
}
.dshgb-item:hover { background: var(--dshgb-hover); }
.dshgb-item-main {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 2px 0;
  cursor: pointer;
}
.dshgb-item input {
  flex: none;
  width: 13px;
  height: 13px;
  margin: 0;
  accent-color: var(--dshgb-accent);
  cursor: pointer;
}
.dshgb-item-cat { font-weight: 600; }
.dshgb-item-value {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11.5px;
  color: var(--dshgb-muted);
}
.dshgb-item-rule {
  margin-left: auto;
  font-size: 10.5px;
  color: color-mix(in oklch, var(--dshgb-muted) 70%, transparent);
  cursor: help;
  text-decoration: underline dotted transparent;
  text-underline-offset: 2px;
}
.dshgb-item-rule:hover {
  color: var(--dshgb-muted);
  text-decoration-color: color-mix(in oklch, var(--dshgb-muted) 50%, transparent);
}
/* Per-item ignore: quiet until the row is hovered, then a small ghost button. */
.dshgb-item-ignore {
  flex: none;
  height: 20px;
  padding: 0 7px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: color-mix(in oklch, var(--dshgb-muted) 80%, transparent);
  font: inherit;
  font-size: 10.5px;
  line-height: 1;
  cursor: pointer;
  opacity: 0;
  transition: opacity 0.12s ease;
}
.dshgb-item:hover .dshgb-item-ignore,
.dshgb-item-ignore:focus-visible { opacity: 1; }
.dshgb-item-ignore:hover { background: var(--dshgb-hover); color: var(--dshgb-ink); }
.dshgb-item-ignore:focus-visible { outline: 2px solid var(--dshgb-accent); outline-offset: 1px; }
.dshgb-apply-inline { margin-top: 6px; align-self: flex-start; }

/* ---- Composer badge (beside the send button) ---------------------------- */
.dshgb-badge {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  height: 24px;
  padding: 0 5px;
  border-radius: 7px;
  color: color-mix(in oklch, var(--dshgb-muted) 85%, transparent);
  font-size: 11px;
  font-weight: 600;
  line-height: 1;
  cursor: default;
  user-select: none;
}
.dshgb-badge svg { width: 15px; height: 15px; display: block; }
.dshgb-badge[data-risky="true"] {
  color: var(--dshgb-accent-ink);
  background: var(--dshgb-tint);
}
.dshgb-badge-count {
  font-variant-numeric: tabular-nums;
  min-width: 9px;
  text-align: center;
}

/* ---- Privacy flow (summary + turn cards / by category) ------------------- */
.dshgb-flow {
  padding: 0 0 12px;
  /* clip still rounds off the corners, but unlike hidden it does not become
     the scroll container — the quick-collapse button below has to stick to
     the page scroller, not to the end of this card. */
  overflow: clip;
}
.dshgb-flow-bar {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  padding: 14px 16px 0;
}
.dshgb-flow-title { min-width: 0; }
.dshgb-flow-title h4, .dshgb-flow-head h4 { margin: 0; font-size: 13.5px; font-weight: 600; }
.dshgb-flow-head { padding: 14px 16px 0; }
.dshgb-flow-note { margin: 4px 0 0; color: var(--dshgb-muted); font-size: 11.5px; }
.dshgb-flow-empty { margin: 0; padding: 0 16px 4px; color: var(--dshgb-muted); font-size: 11.5px; }
.dshgb-flow-tabs {
  display: inline-flex;
  flex: none;
  gap: 3px;
  margin-left: auto;
  padding: 3px;
  border-radius: 10px;
  background: color-mix(in oklch, var(--dshgb-muted) 14%, transparent);
}
.dshgb-flow-tab {
  padding: 4px 12px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: var(--dshgb-muted);
  font: inherit;
  font-size: 11.5px;
  cursor: pointer;
}
.dshgb-flow-tab[data-active="true"] {
  background: var(--dshgb-surface);
  color: var(--dshgb-ink);
  font-weight: 650;
  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.08);
}
.dshgb-flow-tab:focus-visible { outline: 2px solid var(--dshgb-accent); outline-offset: 1px; }

/* Summary: the answer first — how many items, in how many steps. */
.dshgb-flow-summary {
  margin: 12px 16px 0;
  padding: 12px 14px 11px;
  border: 1px solid var(--dshgb-line);
  border-radius: 12px;
  background: var(--dshgb-surface);
}
.dshgb-flow-sumline { display: flex; align-items: center; gap: 14px; }
.dshgb-flow-bignum {
  flex: none;
  display: grid;
  place-items: center;
  min-width: 52px;
  height: 52px;
  padding: 0 8px;
  border-radius: 14px;
  background: var(--dshgb-tint);
  color: var(--dshgb-accent-ink);
  font-size: 25px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  letter-spacing: -0.02em;
}
.dshgb-flow-sumtext { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.dshgb-flow-sumtitle { font-size: 13.5px; font-weight: 600; color: var(--dshgb-ink); }
.dshgb-flow-sumsub { font-size: 11px; color: var(--dshgb-muted); }
.dshgb-flow-filters {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  margin-top: 11px;
  padding-top: 10px;
  border-top: 1px solid var(--dshgb-line);
}
.dshgb-flow-filterlabel { margin-right: 2px; font-size: 11px; color: var(--dshgb-muted); }
.dshgb-flow-filter {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 26px;
  padding: 0 10px;
  border: 1px solid var(--dshgb-line);
  border-radius: 999px;
  background: var(--dshgb-surface);
  color: var(--dshgb-ink);
  font: inherit;
  font-size: 11.5px;
  font-variant-numeric: tabular-nums;
  cursor: pointer;
}
.dshgb-flow-filter:hover { background: var(--dshgb-hover); }
.dshgb-flow-filter[data-active="true"] {
  border-color: color-mix(in oklch, var(--dshgb-accent) 50%, transparent);
  background: var(--dshgb-tint);
  color: var(--dshgb-accent-ink);
  font-weight: 650;
}
.dshgb-flow-filter:focus-visible { outline: 2px solid var(--dshgb-accent); outline-offset: 1px; }

.dshgb-flow-turnbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin: 13px 18px 7px;
  font-size: 11px;
  color: var(--dshgb-muted);
}
.dshgb-flow-linkbtn {
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--dshgb-accent);
  font: inherit;
  font-size: 11px;
  cursor: pointer;
}
.dshgb-flow-linkbtn:hover { text-decoration: underline; }
.dshgb-flow-linkbtn:focus-visible { outline: 2px solid var(--dshgb-accent); outline-offset: 2px; }
.dshgb-flow-turns { display: flex; flex-direction: column; gap: 7px; padding: 0 16px; }

/* Turn cards: one collapsible card per turn, newest first. */
.dshgb-flow-lane {
  border: 1px solid var(--dshgb-line);
  border-radius: 12px;
  background: var(--dshgb-surface);
  overflow: hidden;
}
.dshgb-flow-lane[data-open="true"] { box-shadow: 0 2px 10px rgba(15, 23, 42, 0.05); }
.dshgb-flow-lanehead {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 10px 12px;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}
.dshgb-flow-lanehead:hover { background: var(--dshgb-hover); }
.dshgb-flow-lanehead:focus-visible { outline: 2px solid var(--dshgb-accent); outline-offset: -2px; }
.dshgb-flow-lane[data-open="true"] > .dshgb-flow-lanehead {
  border-bottom: 1px solid var(--dshgb-line);
  background: color-mix(in oklch, var(--dshgb-accent) 4%, transparent);
}
.dshgb-flow-lanename { flex: none; font-size: 12.5px; font-weight: 650; }
.dshgb-flow-lanerange {
  flex: none;
  font-size: 10.5px;
  color: var(--dshgb-muted);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.dshgb-flow-lanecats {
  display: flex;
  flex: 1 1 auto;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 6px;
  min-width: 0;
}
.dshgb-flow-tag {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 1px 7px;
  border-radius: 999px;
  background: var(--dshgb-tint);
  color: var(--dshgb-ink);
  font-size: 10.5px;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.dshgb-flow-lanemeta {
  flex: none;
  margin-left: auto;
  font-size: 10.5px;
  color: var(--dshgb-muted);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.dshgb-flow-chev { flex: none; width: 12px; text-align: center; color: var(--dshgb-muted); font-size: 10px; }

/* Step rows inside a turn: plain words, a time, and the hit count. */
.dshgb-flow-steps { list-style: none; margin: 0; padding: 3px 0 6px; }
.dshgb-flow-step[data-open="true"] { background: color-mix(in oklch, var(--dshgb-accent) 3%, transparent); }
.dshgb-flow-node {
  display: flex;
  align-items: center;
  gap: 9px;
  width: 100%;
  padding: 7px 14px 7px 22px;
  border: 0;
  border-radius: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}
.dshgb-flow-node:hover { background: var(--dshgb-hover); }
.dshgb-flow-node:focus-visible { outline: 2px solid var(--dshgb-accent); outline-offset: -2px; }
.dshgb-flow-glyph {
  display: grid;
  place-items: center;
  flex: none;
  width: 24px;
  height: 24px;
  border-radius: 7px;
}
.dshgb-flow-glyph svg { width: 13px; height: 13px; display: block; }
.dshgb-flow-time {
  flex: none;
  width: 52px;
  font-size: 10.5px;
  color: var(--dshgb-muted);
  font-variant-numeric: tabular-nums;
}
.dshgb-flow-what {
  display: flex;
  align-items: center;
  gap: 6px;
  flex: 1 1 120px;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 12px;
  color: var(--dshgb-ink);
}
.dshgb-flow-what b { font-weight: 600; }
.dshgb-flow-tool {
  padding: 1px 5px;
  border-radius: 5px;
  background: color-mix(in oklch, var(--dshgb-muted) 16%, transparent);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11px;
  overflow: hidden;
  text-overflow: ellipsis;
}
.dshgb-flow-badge {
  padding: 0 4px;
  border-radius: 4px;
  background: #ffe4e6;
  color: #be123c;
  font-size: 9px;
  font-weight: 600;
  white-space: nowrap;
}
.dshgb-flow-hits {
  flex: none;
  font-size: 11px;
  font-weight: 650;
  color: var(--dshgb-accent-ink);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.dshgb-flow-hits[data-zero="true"] { color: var(--dshgb-muted); font-weight: 400; }
.dshgb-flow-dot { width: 6px; height: 6px; border-radius: 50%; flex: none; display: inline-block; }

/* The detail unfolds under its own row instead of floating over the graph. */
.dshgb-flow-detail {
  margin: 2px 14px 8px 46px;
  padding: 10px 12px;
  border: 1px solid var(--dshgb-line);
  border-radius: 10px;
  background: color-mix(in oklch, var(--dshgb-accent) 3%, transparent);
}
.dshgb-flow-props { margin: 0; display: flex; flex-wrap: wrap; gap: 4px 16px; font-size: 10.5px; }
.dshgb-flow-props > div { display: flex; align-items: baseline; gap: 6px; }
.dshgb-flow-props dt { color: var(--dshgb-muted); }
.dshgb-flow-props dd { margin: 0; font-variant-numeric: tabular-nums; }
.dshgb-flow-props dd[data-error="true"] { color: #be123c; font-weight: 600; }
.dshgb-flow-breakdown { margin-top: 9px; display: grid; gap: 5px; max-width: 380px; }
.dshgb-flow-meter {
  display: grid;
  grid-template-columns: minmax(70px, auto) 1fr 28px;
  align-items: center;
  gap: 8px;
  font-size: 11px;
}
.dshgb-flow-meterlabel { display: inline-flex; align-items: center; gap: 5px; white-space: nowrap; }
.dshgb-flow-metertrack {
  height: 6px;
  border-radius: 999px;
  background: color-mix(in oklch, var(--dshgb-muted) 16%, transparent);
  overflow: hidden;
}
.dshgb-flow-meterfill { display: block; height: 100%; border-radius: 999px; }
.dshgb-flow-metervalue { text-align: right; color: var(--dshgb-muted); font-variant-numeric: tabular-nums; }
.dshgb-flow-detailnote { margin: 9px 0 0; color: var(--dshgb-muted); font-size: 10.5px; line-height: 1.5; }

/* By category: the report the other way round. */
.dshgb-flow-catlead { margin: 12px 18px 8px; font-size: 11.5px; color: var(--dshgb-muted); }
.dshgb-flow-catblock {
  margin: 0 16px 7px;
  border: 1px solid var(--dshgb-line);
  border-radius: 12px;
  background: var(--dshgb-surface);
  overflow: hidden;
}
.dshgb-flow-catblock:last-child { margin-bottom: 0; }
.dshgb-flow-cathead {
  display: flex;
  align-items: center;
  gap: 9px;
  width: 100%;
  padding: 11px 14px;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}
.dshgb-flow-cathead:hover { background: var(--dshgb-hover); }
.dshgb-flow-cathead:focus-visible { outline: 2px solid var(--dshgb-accent); outline-offset: -2px; }
.dshgb-flow-catblock[data-open="true"] > .dshgb-flow-cathead {
  border-bottom: 1px solid var(--dshgb-line);
  background: color-mix(in oklch, var(--dshgb-accent) 4%, transparent);
}
.dshgb-flow-catdot { flex: none; width: 10px; height: 10px; border-radius: 50%; }
.dshgb-flow-catname { flex: none; font-size: 13px; font-weight: 650; }
.dshgb-flow-catcount { font-size: 11px; color: var(--dshgb-muted); font-variant-numeric: tabular-nums; }
.dshgb-flow-cathead .dshgb-flow-chev { margin-left: auto; }
.dshgb-flow-catlist { list-style: none; margin: 0; padding: 4px 0 6px; }
.dshgb-flow-catrow { display: flex; align-items: center; gap: 10px; padding: 7px 14px 7px 31px; font-size: 11.5px; }
.dshgb-flow-catrow .dshgb-flow-what { font-size: 11.5px; }
.dshgb-flow-catturn { flex: none; font-size: 10.5px; color: var(--dshgb-muted); white-space: nowrap; }
.dshgb-flow-catcount-cell {
  flex: none;
  width: 42px;
  text-align: right;
  color: var(--dshgb-muted);
  font-variant-numeric: tabular-nums;
}

/* Quick collapse: sticks to the bottom-right of the flow card itself whenever
   something is open. fixed anchored it to the window corner, which put it on
   top of the host's right sidebar; staying in the flow keeps it beside the
   report it folds and reachable without scrolling back up. */
.dshgb-flow-float {
  position: sticky;
  bottom: 14px;
  z-index: 2;
  display: flex;
  align-items: center;
  width: fit-content;
  margin: 10px 16px 4px auto;
  gap: 5px;
  height: 40px;
  padding: 0 16px 0 11px;
  border: 1px solid color-mix(in oklch, var(--dshgb-accent) 60%, transparent);
  border-radius: 999px;
  background: var(--dshgb-accent);
  color: #fff;
  font: inherit;
  font-size: 12.5px;
  font-weight: 650;
  line-height: 1;
  white-space: nowrap;
  box-shadow: 0 12px 28px -10px rgba(15, 23, 42, 0.45), 0 2px 6px rgba(15, 23, 42, 0.14);
  cursor: pointer;
  transition: transform 0.16s var(--dshgb-ease), box-shadow 0.16s var(--dshgb-ease);
}
.dshgb-flow-float:hover {
  transform: translateY(-1px);
  box-shadow: 0 16px 34px -10px rgba(15, 23, 42, 0.5), 0 2px 6px rgba(15, 23, 42, 0.16);
}
.dshgb-flow-float:active { transform: translateY(0); }
.dshgb-flow-float:focus-visible { outline: 2px solid var(--dshgb-accent-ink); outline-offset: 2px; }
.dshgb-flow-float svg { width: 15px; height: 15px; display: block; }
@media (prefers-reduced-motion: reduce) {
  .dshgb-flow-float { transition: none; }
  .dshgb-flow-float:hover { transform: none; }
}

/* ---- Privacy workflow (waterfall + detail pane) -------------------------- */
.dshgb-workflow {
  margin-top: 18px;
  border: 1px solid var(--dshgb-line);
  border-radius: 12px;
  background: var(--dshgb-surface);
  overflow: hidden;
}
.dshgb-workflow-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  padding: 14px 16px 0;
}
.dshgb-workflow-head h4 { margin: 0; font-size: 13.5px; font-weight: 600; }
.dshgb-workflow-meta {
  flex: none;
  color: var(--dshgb-muted);
  font-size: 11px;
  font-variant-numeric: tabular-nums;
  padding-top: 2px;
}
.dshgb-workflow-note { margin: 4px 0 0; color: var(--dshgb-muted); font-size: 11.5px; }

.dshgb-workflow-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  padding: 12px 16px;
  border-bottom: 1px solid var(--dshgb-line);
}
.dshgb-workflow-filter {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 10px;
  border: 1px solid var(--dshgb-line);
  border-radius: 999px;
  background: transparent;
  color: var(--dshgb-muted);
  font: inherit;
  font-size: 11px;
  cursor: pointer;
  transition: background 0.12s ease, color 0.12s ease, border-color 0.12s ease;
}
.dshgb-workflow-filter:hover { color: var(--dshgb-ink); border-color: var(--dshgb-muted); }
.dshgb-workflow-filter[data-active="true"] {
  background: var(--dshgb-accent);
  border-color: var(--dshgb-accent);
  color: #fff;
}
.dshgb-workflow-filter[data-active="true"] .dshgb-workflow-dot { background: #fff !important; }
.dshgb-workflow-dot { width: 7px; height: 7px; border-radius: 50%; flex: none; }

/* Two panes on a wide tab, stacked on a narrow one. The list keeps its own
   scroll so the detail pane stays put while you walk the timeline. */
.dshgb-workflow-body { display: flex; align-items: stretch; min-height: 0; }
.dshgb-workflow-list { flex: 1 1 auto; min-width: 0; padding: 8px 12px 12px; }
.dshgb-workflow-body[data-has-detail="true"] .dshgb-workflow-list {
  border-right: 1px solid var(--dshgb-line);
}
@media (max-width: 860px) {
  .dshgb-workflow-body { flex-direction: column; }
  .dshgb-workflow-body[data-has-detail="true"] .dshgb-workflow-list {
    border-right: 0;
    border-bottom: 1px solid var(--dshgb-line);
  }
}

.dshgb-workflow-turn { margin-top: 8px; }
.dshgb-workflow-turn:first-child { margin-top: 0; }
.dshgb-workflow-turnhead {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 2px 4px 4px;
  color: var(--dshgb-ink);
  font-size: 11px;
  font-weight: 600;
}
.dshgb-workflow-turnmeta { color: var(--dshgb-muted); font-weight: 400; }
.dshgb-workflow-turnline {
  flex: 1 1 auto;
  height: 1px;
  background: var(--dshgb-line);
}

.dshgb-workflow-rows { list-style: none; margin: 0; padding: 0; }
.dshgb-workflow-row { border-radius: 8px; }
.dshgb-workflow-row[data-open="true"] {
  background: color-mix(in oklch, var(--dshgb-accent) 9%, transparent);
  box-shadow: inset 2px 0 0 var(--dshgb-accent);
}
.dshgb-workflow-line {
  display: grid;
  grid-template-columns: 62px auto minmax(0, 88px) minmax(60px, 1fr) 34px 58px;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 5px 6px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: var(--dshgb-ink);
  font: inherit;
  font-size: 11.5px;
  text-align: left;
  cursor: pointer;
}
.dshgb-workflow-line:hover { background: var(--dshgb-hover); }
.dshgb-workflow-line:focus-visible { outline: 2px solid var(--dshgb-accent); outline-offset: -2px; }
.dshgb-workflow-time {
  color: var(--dshgb-muted);
  font-variant-numeric: tabular-nums;
  font-size: 10.5px;
}
.dshgb-workflow-kind {
  justify-self: start;
  padding: 1px 7px;
  border-radius: 5px;
  font-size: 10.5px;
  font-weight: 600;
  white-space: nowrap;
  color: var(--kind, #5b6275);
  background: color-mix(in oklch, var(--kind, #98a0b3) 14%, transparent);
}
.dshgb-workflow-kind[data-error="true"] {
  color: #a82445;
  background: #fde5ea;
}
.dshgb-workflow-tool {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 10.5px;
  color: var(--dshgb-muted);
}
/* The time axis: a hairline with a marker at the step's real offset. */
.dshgb-workflow-axis {
  position: relative;
  height: 14px;
  min-width: 0;
}
.dshgb-workflow-axis::before {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  top: 50%;
  height: 1px;
  background: color-mix(in oklch, var(--dshgb-muted) 22%, transparent);
}
.dshgb-workflow-marker {
  position: absolute;
  top: 50%;
  width: 9px;
  height: 9px;
  margin-left: -4.5px;
  margin-top: -4.5px;
  border-radius: 50%;
  box-shadow: 0 0 0 2px var(--dshgb-surface);
}
.dshgb-workflow-count {
  text-align: right;
  font-variant-numeric: tabular-nums;
  font-weight: 600;
  font-size: 11px;
}
.dshgb-workflow-gap {
  text-align: right;
  color: var(--dshgb-muted);
  font-variant-numeric: tabular-nums;
  font-size: 10px;
}
.dshgb-workflow-empty { color: var(--dshgb-muted); font-size: 11.5px; padding: 8px 4px; }

/* Detail pane: the selected step, its properties, and the category breakdown. */
.dshgb-workflow-detail {
  flex: 0 0 clamp(240px, 38%, 380px);
  min-width: 0;
  padding: 12px 14px 16px;
  background: color-mix(in oklch, var(--dshgb-muted) 4%, transparent);
  overflow-y: auto;
}
.dshgb-workflow-detailhead {
  display: flex;
  align-items: center;
  gap: 8px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--dshgb-line);
}
.dshgb-workflow-detailtitle {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11.5px;
  font-weight: 600;
}
.dshgb-workflow-detailclose {
  flex: none;
  width: 20px;
  height: 20px;
  border: 0;
  border-radius: 5px;
  background: transparent;
  color: var(--dshgb-muted);
  font-size: 15px;
  line-height: 1;
  cursor: pointer;
}
.dshgb-workflow-detailclose:hover { background: var(--dshgb-hover); color: var(--dshgb-ink); }
.dshgb-workflow-props {
  margin: 10px 0 0;
  display: grid;
  gap: 5px;
}
.dshgb-workflow-props > div {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;
  font-size: 11px;
}
.dshgb-workflow-props dt { color: var(--dshgb-muted); }
.dshgb-workflow-props dd {
  margin: 0;
  font-variant-numeric: tabular-nums;
  text-align: right;
}
.dshgb-workflow-props dd[data-error="true"] { color: #a82445; font-weight: 600; }

.dshgb-workflow-breakdown { margin-top: 14px; }
.dshgb-workflow-breakdownhead {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
  font-size: 11px;
  font-weight: 600;
  padding-bottom: 6px;
  border-bottom: 1px solid var(--dshgb-line);
}
.dshgb-workflow-breakdownsum { color: var(--dshgb-muted); font-weight: 400; }
.dshgb-workflow-bar {
  display: grid;
  grid-template-columns: minmax(52px, auto) 1fr 32px;
  align-items: center;
  gap: 8px;
  padding-top: 6px;
  font-size: 11px;
}
.dshgb-workflow-barlabel { color: var(--dshgb-ink); white-space: nowrap; }
.dshgb-workflow-bartrack {
  height: 6px;
  border-radius: 999px;
  background: color-mix(in oklch, var(--dshgb-muted) 14%, transparent);
  overflow: hidden;
}
.dshgb-workflow-barfill { display: block; height: 100%; border-radius: 999px; }
.dshgb-workflow-barvalue {
  text-align: right;
  color: var(--dshgb-muted);
  font-variant-numeric: tabular-nums;
}
.dshgb-workflow-detailnote {
  margin: 14px 0 0;
  padding-top: 10px;
  border-top: 1px solid var(--dshgb-line);
  color: var(--dshgb-muted);
  font-size: 10.5px;
  line-height: 1.5;
}

/* ---- Privacy view (session tab) ------------------------------------------ */
.dshgb-privacy-view {
  /* The host's view area is a flex column that fills the tab; the view has to
     take that height and own its scrolling, or short content floats at the top
     of a tall pane and long content overflows without a scrollbar. */
  flex: 1 1 0;
  min-height: 0;
  overflow-y: auto;
  /* Symmetric padding so a wide pane centres the column and a narrow one keeps
     breathing room; the host's views use the same 24px rhythm. */
  padding: 20px 24px 32px;
  box-sizing: border-box;
  color: var(--dshgb-ink);
  font-size: 13px;
  line-height: 1.55;
}
/* A reading column: full width on narrow panes, centred at the gateway's own
   chat-content width on wide ones, so cards and the flow never stretch across
   the whole tab. */
.dshgb-privacy-inner {
  width: 100%;
  max-width: var(--dsh-chat-content-width, 920px);
  margin: 0 auto;
}
/* One card style for every block on the Privacy tab: overview, flow and the gateway card. */
.dshgb-pcard {
  margin-top: 14px;
  padding: 14px 16px 12px;
  border: 1px solid var(--dshgb-line);
  border-radius: 12px;
  background: var(--dshgb-surface);
  box-sizing: border-box;
}
.dshgb-pcard-head { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; }
.dshgb-pcard-head h4 { margin: 0; font-size: 13.5px; font-weight: 600; }
.dshgb-gateway-section .dshgb-pcard-head { margin-bottom: 8px; }
.dshgb-gateway-section .pgw-card--panel { width: auto; margin: 0; padding: 0; }
.dshgb-privacy-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}
.dshgb-privacy-heading { min-width: 0; }
.dshgb-privacy-head h3 { margin: 0; font-size: 15px; font-weight: 600; }
.dshgb-privacy-sub { margin: 3px 0 0; color: var(--dshgb-muted); font-size: 11.5px; }
.dshgb-privacy-empty { color: var(--dshgb-muted); }
.dshgb-privacy-kpis { display: flex; flex-wrap: wrap; gap: 14px 32px; }
.dshgb-privacy-kpi { display: flex; align-items: baseline; gap: 9px; min-width: 0; }
.dshgb-privacy-kpi-value { font-size: 22px; font-weight: 650; line-height: 1.1; font-variant-numeric: tabular-nums; }
.dshgb-privacy-kpi-text { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.dshgb-privacy-kpi-label { font-size: 12.5px; font-weight: 600; line-height: 1.35; }
.dshgb-privacy-kpi-sub { color: var(--dshgb-muted); font-size: 11px; line-height: 1.35; }
.dshgb-privacy-kpi[data-tone="warn"] .dshgb-privacy-kpi-value { color: var(--dshgb-warn); }
.dshgb-privacy-empty-box { margin-top: 12px; padding: 16px 14px; border: 1px dashed var(--dshgb-line); border-radius: 10px; }
.dshgb-privacy-empty-title { margin: 0; font-size: 12.5px; font-weight: 600; }
.dshgb-privacy-empty-hint { margin: 4px 0 0; color: var(--dshgb-muted); font-size: 11.5px; line-height: 1.55; }
.dshgb-privacy-summary { margin: 6px 0 0; color: var(--dshgb-muted); font-size: 12px; }
.dshgb-privacy-chips { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 12px; }
.dshgb-privacy-timeline {
  list-style: none;
  margin: 12px 0 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.dshgb-privacy-entry {
  padding: 10px 12px;
  border: 1px solid var(--dshgb-line);
  border-radius: 10px;
  background: var(--dshgb-surface);
}
.dshgb-privacy-time { color: var(--dshgb-muted); font-size: 11px; }
.dshgb-privacy-via {
  margin-left: 8px;
  color: var(--dshgb-muted);
  font-size: 11px;
}
.dshgb-privacy-items { list-style: none; margin: 6px 0 0; padding: 0; display: flex; flex-direction: column; gap: 3px; }
.dshgb-privacy-items li { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.dshgb-privacy-cat { font-weight: 600; font-size: 12px; }
.dshgb-privacy-preview {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11.5px;
  color: var(--dshgb-muted);
}
.dshgb-privacy-arrow { color: var(--dshgb-muted); }
.dshgb-privacy-placeholder { font-size: 12px; font-weight: 600; }

/* ---- Privacy view: alert, seam state, auto-refresh ---------------------- */
.dshgb-privacy-actions { display: flex; align-items: center; gap: 10px; }
/* A switch, not a checkbox: the native box reads as "form field" and its
   platform styling is the one thing that never matches the surrounding UI. */
.dshgb-switch {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 2px;
  border: 0;
  background: none;
  color: var(--dshgb-muted);
  font: inherit;
  font-size: 11.5px;
  cursor: pointer;
  user-select: none;
  border-radius: 6px;
}
.dshgb-switch:hover .dshgb-switch-label { color: var(--dshgb-ink); }
.dshgb-switch:focus-visible { outline: 2px solid var(--dshgb-accent); outline-offset: 2px; }
.dshgb-switch-track {
  position: relative;
  flex: none;
  width: 26px;
  height: 15px;
  border-radius: 999px;
  background: color-mix(in oklch, var(--dshgb-muted) 32%, transparent);
  transition: background 0.16s ease;
}
.dshgb-switch-knob {
  position: absolute;
  top: 2px;
  left: 2px;
  width: 11px;
  height: 11px;
  border-radius: 50%;
  background: var(--dshgb-surface);
  box-shadow: 0 1px 2px color-mix(in oklch, #000 22%, transparent);
  transition: transform 0.16s ease;
}
.dshgb-switch[aria-checked="true"] .dshgb-switch-track {
  background: var(--dshgb-accent);
}
.dshgb-switch[aria-checked="true"] .dshgb-switch-knob {
  transform: translateX(11px);
}
.dshgb-switch[aria-checked="true"] .dshgb-switch-label { color: var(--dshgb-ink); }
.dshgb-privacy-alert {
  margin-top: 12px;
  padding: 10px 12px;
  border: 1px solid var(--dshgb-warn-line);
  border-radius: 10px;
  background: var(--dshgb-warn-bg);
}
.dshgb-privacy-alert strong { display: block; font-size: 12.5px; color: var(--dshgb-warn); }
.dshgb-privacy-alert p { margin: 4px 0 0; color: var(--dshgb-muted); font-size: 11.5px; }
.dshgb-privacy-seam {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  padding: 4px 6px;
  border-radius: 7px;
}
.dshgb-privacy-seam[data-unhandled="true"] {
  background: color-mix(in oklch, var(--dshgb-accent) 7%, transparent);
}
.dshgb-privacy-seamcount { color: var(--dshgb-muted); font-size: 11.5px; }
.dshgb-privacy-seamstate {
  margin-left: auto;
  font-size: 10.5px;
  padding: 1px 6px;
  border-radius: 999px;
}
.dshgb-privacy-seamstate[data-bound="true"] {
  color: var(--dshgb-muted);
  background: color-mix(in oklch, var(--dshgb-muted) 12%, transparent);
}
.dshgb-privacy-seamstate[data-bound="false"] {
  color: var(--dshgb-accent-ink);
  background: var(--dshgb-tint);
  font-weight: 600;
}
.dshgb-privacy-bound {
  margin-left: 8px;
  font-size: 10.5px;
  color: var(--dshgb-muted);
  border-bottom: 1px dotted currentColor;
  cursor: help;
}

/* ---- Receipt card -------------------------------------------------------- */
.dshgb-receipt {
  margin-top: 8px;
  padding: 10px 12px;
  border: 1px solid var(--dshgb-line);
  border-radius: 10px;
  background: color-mix(in oklch, var(--dshgb-surface) 96%, var(--dshgb-ink));
}
.dshgb-receipt-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.dshgb-receipt-title { font-weight: 600; }
.dshgb-receipt-note {
  margin: 4px 0 0;
  color: var(--dshgb-muted);
  font-size: 11px;
}
.dshgb-receipt-empty { margin: 6px 0 0; color: var(--dshgb-muted); font-size: 12px; }
.dshgb-receipt-entry { margin-top: 8px; }
.dshgb-receipt-time { color: var(--dshgb-muted); font-size: 10.5px; margin-bottom: 3px; }
.dshgb-receipt-table { width: 100%; border-collapse: collapse; font-size: 11.5px; }
.dshgb-receipt-table td { padding: 2px 4px; }
.dshgb-receipt-masked {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  color: var(--dshgb-muted);
}
.dshgb-receipt-arrow { color: var(--dshgb-muted); width: 16px; text-align: center; }
.dshgb-receipt-placeholder { font-weight: 600; }
.dshgb-receipt-cat {
  text-align: right;
  color: color-mix(in oklch, var(--dshgb-muted) 75%, transparent);
  font-size: 10.5px;
}

/* ---- Dictionary manager ------------------------------------------------- */
.dshgb-dictionary { display: flex; flex-direction: column; gap: 10px; }
.dshgb-dictionary-list {
  list-style: none;
  margin: 0;
  padding: 0;
  max-height: 248px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
/* Editing opens an inline form rather than a clipped row: lift the scroller. */
.dshgb-dictionary-list[data-editing="true"] { max-height: none; overflow: visible; }
.dshgb-dictionary-value { font-weight: 600; overflow-wrap: anywhere; }
.dshgb-dictionary-empty { margin: 0; color: var(--dshgb-muted); font-size: 12px; }
.dshgb-dictionary-input {
  width: 100%;
  height: 32px;
  padding: 0 10px;
  border: 1px solid var(--dshgb-line);
  border-radius: 8px;
  background: var(--dshgb-surface);
  color: var(--dshgb-ink);
  font: inherit;
  font-size: 12px;
  min-width: 0;
  box-sizing: border-box;
  transition: border-color 0.2s var(--dshgb-ease), box-shadow 0.2s var(--dshgb-ease);
}
.dshgb-dictionary-input::placeholder { color: var(--dshgb-muted); opacity: 0.8; }
.dshgb-dictionary-input:focus {
  outline: none;
  border-color: var(--dshgb-accent);
  box-shadow: 0 0 0 3px color-mix(in oklch, var(--dshgb-accent) 14%, transparent);
}
.dshgb-dictionary-input[aria-invalid="true"] { border-color: var(--dshgb-accent-ink); }
.dshgb-dictionary-error { margin: 0; color: var(--dshgb-accent-ink); font-size: 11.5px; }
.dshgb-dictionary-io { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
.dshgb-dictionary-count { margin-left: auto; color: var(--dshgb-muted); font-size: 11px; }

/* ---- Header update affordance ------------------------------------------- */
.dshgb-page-headtop {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  min-width: 0;
}
/* Nothing renders without a newer version, so the pill is only ever visible
   when it has something to say. */
.dshgb-update {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  flex: none;
  height: 26px;
  padding: 0 11px;
  border: 1px solid color-mix(in oklch, var(--dshgb-accent) 30%, transparent);
  border-radius: 999px;
  background: var(--dshgb-tint);
  color: var(--dshgb-accent-ink);
  font: inherit;
  font-size: 11.5px;
  font-weight: 600;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  overflow: hidden;
  transition: border-color 0.15s ease, background 0.15s ease;
}
.dshgb-update:hover { border-color: var(--dshgb-accent); }
.dshgb-update:focus-visible { outline: 2px solid var(--dshgb-accent); outline-offset: 2px; }
.dshgb-update svg { display: block; flex: none; }
.dshgb-update-busy { cursor: default; }
.dshgb-update-busy:hover { border-color: color-mix(in oklch, var(--dshgb-accent) 30%, transparent); }
/* The fill sits behind the label so the percentage stays readable. */
.dshgb-update-fill {
  position: absolute;
  inset: 0 auto 0 0;
  background: var(--dshgb-accent);
  opacity: 0.18;
  transition: width 0.5s ease;
  pointer-events: none;
}
.dshgb-update-label { position: relative; font-variant-numeric: tabular-nums; }

/* ---- About block --------------------------------------------------------- */
.dshgb-about { position: relative; }
.dshgb-about-rows { margin: 0 0 10px; display: grid; gap: 6px; }
.dshgb-about-rows > div {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  font-size: 12.5px;
}
.dshgb-about-rows dt { color: var(--dshgb-muted); }
.dshgb-about-rows dd { margin: 0; text-align: right; }
.dshgb-about-version { display: inline-flex; align-items: baseline; gap: 8px; font-variant-numeric: tabular-nums; font-weight: 600; }
.dshgb-about-percent { color: var(--dshgb-accent-ink); font-size: 10.5px; font-weight: 700; }
.dshgb-about-progress {
  position: relative;
  margin-bottom: 10px;
  height: 22px;
  border-radius: 6px;
  background: color-mix(in oklch, var(--dshgb-muted) 12%, transparent);
  overflow: hidden;
}
.dshgb-about-progress-fill {
  position: absolute;
  inset: 0 auto 0 0;
  background: color-mix(in oklch, var(--dshgb-accent) 35%, transparent);
  transition: width 0.5s ease;
}
.dshgb-about-progress-text {
  position: relative;
  display: block;
  padding: 4px 8px;
  font-size: 11px;
  line-height: 14px;
  color: var(--dshgb-ink);
}
.dshgb-about-actions { display: flex; flex-wrap: wrap; gap: 8px; }
.dshgb-about-update {
  border-color: var(--dshgb-accent);
  background: var(--dshgb-accent);
  color: #fff;
  font-weight: 600;
}
.dshgb-about-update:hover { background: color-mix(in oklch, var(--dshgb-accent) 88%, #000); }
.dshgb-about-update[disabled] { opacity: 0.6; }
.dshgb-about-message { margin: 8px 0 0; color: var(--dshgb-muted); font-size: 11.5px; }

/* ---- Settings section -------------------------------------------------- */
.dshgb-settings {
  display: flex;
  flex-direction: column;
  gap: 14px;
  max-width: 640px;
  color: var(--dshgb-ink);
  font-size: 13px;
  line-height: 1.5;
}
.dshgb-settings h2 {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  letter-spacing: -0.01em;
}
.dshgb-settings fieldset {
  margin: 0;
  padding: 10px 12px;
  border: 1px solid var(--dshgb-line);
  border-radius: 10px;
  background: color-mix(in oklch, var(--dshgb-surface) 96%, var(--dshgb-ink));
}
.dshgb-settings legend {
  padding: 0 4px;
  color: var(--dshgb-muted);
  font-size: 11.5px;
  font-weight: 600;
}
.dshgb-settings label {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 3px 0;
  cursor: pointer;
}
.dshgb-settings input[type="checkbox"],
.dshgb-settings input[type="radio"] {
  width: 14px;
  height: 14px;
  margin: 0;
  accent-color: var(--dshgb-accent);
  cursor: pointer;
}
.dshgb-settings select {
  margin-left: auto;
  min-width: 160px;
  padding: 4px 8px;
  border: 1px solid var(--dshgb-line);
  border-radius: 7px;
  background: var(--dshgb-surface);
  color: var(--dshgb-ink);
  font: inherit;
  font-size: 12.5px;
}
.dshgb-settings-btn {
  height: 28px;
  padding: 0 12px;
  border: 1px solid var(--dshgb-line);
  border-radius: 8px;
  background: var(--dshgb-surface);
  color: var(--dshgb-ink);
  font: inherit;
  font-size: 12.5px;
  cursor: pointer;
}
.dshgb-settings-btn:hover { background: var(--dshgb-hover); }
.dshgb-settings-btn[disabled] { opacity: 0.45; cursor: default; }
.dshgb-settings-status { color: var(--dshgb-muted); font-size: 12px; }

/* ---- DSHG page --------------------------------------------------------- */
.dshgb-page {
  --dshgb-page-bg: #f5f6fa;
  --dshgb-ease: cubic-bezier(0.2, 0.9, 0.25, 1);
  --dshgb-ring-track: color-mix(in oklch, var(--dshgb-ink) 8%, transparent);
  --dshgb-shadow-card: 0 1px 2px rgba(16, 24, 40, 0.04), 0 10px 28px -12px rgba(16, 24, 40, 0.10);
  --dshgb-shadow-lift: 0 18px 40px -18px rgba(16, 24, 40, 0.28), 0 2px 6px rgba(16, 24, 40, 0.05);
  --dshgb-tone-violet: var(--dshgb-accent);
  --dshgb-tone-blue: #2f6bd8;
  --dshgb-tone-teal: #0e9384;
  --dshgb-tone-amber: #b54708;
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 0;
  background-color: var(--dshgb-page-bg);
  background-image:
    linear-gradient(to right, rgba(23, 24, 28, 0.028) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(23, 24, 28, 0.028) 1px, transparent 1px);
  background-size: 22px 22px;
  color: var(--dshgb-ink);
  font-size: 13px;
  line-height: 1.5;
}
body[data-ds-dark-theme] .dshgb-page {
  --dshgb-page-bg: #101218;
  --dshgb-ring-track: rgba(233, 235, 241, 0.10);
  --dshgb-shadow-card: 0 1px 2px rgba(0, 0, 0, 0.35), 0 10px 28px -12px rgba(0, 0, 0, 0.35);
  --dshgb-shadow-lift: 0 18px 40px -18px rgba(0, 0, 0, 0.6), 0 2px 6px rgba(0, 0, 0, 0.3);
  --dshgb-tone-blue: #6f9bff;
  --dshgb-tone-teal: #3ccfb5;
  --dshgb-tone-amber: #f0a43c;
  background-image:
    linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
}

.dshgb-page-head { flex: none; padding: 22px clamp(18px, 2.4vw, 34px) 0; }
.dshgb-page-headtop { display: flex; align-items: center; justify-content: space-between; gap: 14px; min-width: 0; }
.dshgb-page-brand { display: flex; align-items: center; gap: 11px; min-width: 0; }
/* The header tile matches DSHC's lockup: a neutral card square with a hairline,
   holding the mark at 26px. The mark itself is transparent, so the tile reads
   as a slot, not a sticker. */
.dshgb-page-mark {
  display: grid;
  place-items: center;
  flex: none;
  width: 38px;
  height: 38px;
  border-radius: 12px;
  background: var(--dshgb-surface);
  box-shadow: inset 0 0 0 1px var(--dshgb-line), 0 1px 2px rgba(16, 24, 40, 0.06);
}
.dshgb-page-titlewrap { min-width: 0; }
.dshgb-page-title { margin: 0; font-size: 19px; font-weight: 600; letter-spacing: -0.02em; }
.dshgb-page-sub {
  display: block;
  margin-top: 1px;
  color: var(--dshgb-muted);
  font-size: 10.5px;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}
.dshgb-page-tabs {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-top: 16px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--dshgb-line);
  overflow-x: auto;
  scrollbar-width: none;
}
.dshgb-page-tabs::-webkit-scrollbar { display: none; }
.dshgb-page-tab {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex: none;
  height: 32px;
  padding: 0 12px;
  border: 1px solid transparent;
  border-radius: 9px;
  background: transparent;
  color: var(--dshgb-muted);
  font: inherit;
  font-size: 12.5px;
  white-space: nowrap;
  cursor: pointer;
  transition: color 0.2s var(--dshgb-ease), background 0.2s var(--dshgb-ease), border-color 0.2s var(--dshgb-ease);
}
.dshgb-page-tab:hover { color: var(--dshgb-ink); background: var(--dshgb-hover); }
.dshgb-page-tab:focus-visible { outline: 2px solid var(--dshgb-accent); outline-offset: 1px; }
.dshgb-page-tab[data-active="true"] {
  color: var(--dshgb-accent-ink);
  background: var(--dshgb-tint);
  border-color: color-mix(in oklch, var(--dshgb-accent) 24%, transparent);
  font-weight: 600;
}
.dshgb-page-tab svg { width: 15px; height: 15px; display: block; }

.dshgb-page-body {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  padding: 20px clamp(18px, 2.4vw, 34px) 40px;
}
.dshgb-page-pane {
  max-width: 1180px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

/* Cards: the DSHQ/DSHC material — hairline border, layered shadow, and a
   gentle hover lift with a light sheen sweeping across. The lift is skipped
   for users who prefer reduced motion. */
.dshgb-page-card {
  position: relative;
  padding: 20px 22px;
  border: 1px solid var(--dshgb-line);
  border-radius: 18px;
  background: var(--dshgb-surface);
  box-shadow: var(--dshgb-shadow-card);
  /* Like .dshgb-flow: keep the sheen clipped without turning the card into a
     scroll container, so sticky controls inside resolve against the page body. */
  overflow: clip;
  animation: dshgb-page-in 0.45s var(--dshgb-ease) both;
  animation-delay: calc(var(--i, 0) * 60ms);
  transition: transform 0.32s var(--dshgb-ease), box-shadow 0.32s var(--dshgb-ease), border-color 0.32s var(--dshgb-ease);
}
.dshgb-page-card::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: linear-gradient(115deg, transparent 0%, rgba(255, 255, 255, 0.42) 45%, rgba(255, 255, 255, 0.55) 50%, rgba(255, 255, 255, 0.42) 55%, transparent 100%);
  transform: translateX(-120%);
  transition: transform 0.9s cubic-bezier(0.4, 0, 0.2, 1);
  pointer-events: none;
  opacity: 0;
}
body[data-ds-dark-theme] .dshgb-page-card::after {
  background: linear-gradient(115deg, transparent 0%, rgba(255, 255, 255, 0.05) 45%, rgba(255, 255, 255, 0.08) 50%, rgba(255, 255, 255, 0.05) 55%, transparent 100%);
}
.dshgb-page-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--dshgb-shadow-lift);
  border-color: color-mix(in oklch, var(--dshgb-ink) 14%, transparent);
}
.dshgb-page-card:hover::after {
  transform: translateX(120%);
  opacity: 1;
}
@keyframes dshgb-page-in {
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: none; }
}

.dshgb-page-hero {
  display: grid;
  grid-template-columns: auto 1fr;
  align-items: center;
  gap: clamp(20px, 3vw, 38px);
  overflow: hidden;
}
.dshgb-page-hero::before {
  content: '';
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse 55% 90% at 0% 0%, color-mix(in oklch, var(--dshgb-accent) 14%, transparent), transparent 70%),
    radial-gradient(ellipse 40% 60% at 100% 100%, color-mix(in oklch, var(--dshgb-accent) 8%, transparent), transparent 70%);
  pointer-events: none;
}
.dshgb-page-hero > * { position: relative; }
.dshgb-page-hero-copy { min-width: 0; }
.dshgb-page-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 10px;
  color: var(--dshgb-accent-ink);
  font-size: 10.5px;
  font-weight: 600;
  letter-spacing: 0.10em;
  text-transform: uppercase;
}
.dshgb-page-eyebrow-dot { width: 5px; height: 5px; border-radius: 50%; background: var(--dshgb-accent); box-shadow: 0 0 0 3px var(--dshgb-tint); }
.dshgb-page-hero h2 { margin: 0; font-size: 23px; font-weight: 650; letter-spacing: -0.025em; }
.dshgb-page-hero p { margin: 7px 0 0; max-width: 46em; color: var(--dshgb-muted); font-size: 12.5px; }
.dshgb-page-hero-meta { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-top: 14px; }
.dshgb-page-chip {
  display: inline-flex;
  align-items: center;
  padding: 3px 10px;
  border: 1px solid var(--dshgb-line);
  border-radius: 999px;
  color: var(--dshgb-muted);
  font-size: 11px;
  font-weight: 500;
}
.dshgb-page-ring { position: relative; flex: none; width: 132px; height: 132px; }
.dshgb-page-ring svg { display: block; width: 132px; height: 132px; }
.dshgb-page-ring-arc { transition: stroke-dasharray 1.2s var(--dshgb-ease); }
.dshgb-page-ring-value {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
}
.dshgb-page-ring-num { font-size: 26px; font-weight: 650; letter-spacing: -0.03em; font-variant-numeric: tabular-nums; }
.dshgb-page-ring-label { margin-top: 2px; color: var(--dshgb-muted); font-size: 9.5px; letter-spacing: 0.06em; }
.dshgb-page-status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 11px;
  border-radius: 999px;
  background: var(--dshgb-tint);
  color: var(--dshgb-accent-ink);
  font-size: 11px;
  font-weight: 600;
}
.dshgb-page-status[data-on="false"] {
  background: color-mix(in oklch, var(--dshgb-muted) 14%, transparent);
  color: var(--dshgb-muted);
}
.dshgb-page-status-dot { width: 6px; height: 6px; border-radius: 50%; background: currentColor; flex: none; }

.dshgb-page-stats { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; }
.dshgb-page-stats-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.dshgb-page-stat {
  position: relative;
  display: flex;
  align-items: flex-start;
  gap: 13px;
  padding: 16px 16px 14px;
  border: 1px solid var(--dshgb-line);
  border-radius: 16px;
  background: var(--dshgb-surface);
  box-shadow: var(--dshgb-shadow-card);
  animation: dshgb-page-in 0.45s var(--dshgb-ease) both;
  transition: transform 0.32s var(--dshgb-ease), box-shadow 0.32s var(--dshgb-ease), border-color 0.32s var(--dshgb-ease);
}
.dshgb-page-stat:hover {
  transform: translateY(-2px);
  box-shadow: var(--dshgb-shadow-lift);
  border-color: color-mix(in oklch, var(--dshgb-ink) 14%, transparent);
}
.dshgb-page-stat-icon {
  display: grid;
  place-items: center;
  flex: none;
  width: 34px;
  height: 34px;
  border-radius: 10px;
  color: var(--tone, var(--dshgb-tone-violet));
  background: color-mix(in oklch, var(--tone, var(--dshgb-tone-violet)) 12%, transparent);
}
.dshgb-page-stat[data-tone="violet"] { --tone: var(--dshgb-tone-violet); }
.dshgb-page-stat[data-tone="blue"] { --tone: var(--dshgb-tone-blue); }
.dshgb-page-stat[data-tone="teal"] { --tone: var(--dshgb-tone-teal); }
.dshgb-page-stat[data-tone="amber"] { --tone: var(--dshgb-tone-amber); }
.dshgb-page-stat-body { min-width: 0; display: flex; flex-direction: column; }
.dshgb-page-stat-value {
  font-size: 27px;
  font-weight: 650;
  line-height: 1.1;
  letter-spacing: -0.03em;
  font-variant-numeric: tabular-nums;
}
.dshgb-page-stat-label {
  margin-top: 5px;
  color: var(--dshgb-muted);
  font-size: 10.5px;
  font-weight: 600;
  letter-spacing: 0.07em;
  text-transform: uppercase;
}
.dshgb-page-stat-hint { margin-top: 3px; color: color-mix(in oklch, var(--dshgb-muted) 80%, transparent); font-size: 10.5px; }

.dshgb-page-grid { display: grid; grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr); gap: 16px; align-items: start; }
.dshgb-page-section-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 12px;
}
.dshgb-page-section-head h3 { margin: 0; font-size: 14px; font-weight: 600; letter-spacing: -0.01em; }
.dshgb-page-section-sub { margin: 3px 0 0; color: var(--dshgb-muted); font-size: 11.5px; }
.dshgb-page-link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 0;
  border: 0;
  background: none;
  color: var(--dshgb-accent-ink);
  font: inherit;
  font-size: 11.5px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
}
.dshgb-page-link span { transition: transform 0.25s var(--dshgb-ease); }
.dshgb-page-link:hover span { transform: translateX(3px); }
.dshgb-page-link:hover { text-decoration: underline; }
.dshgb-page-scope { color: var(--dshgb-muted); font-size: 11px; }
.dshgb-page-note { margin: 0 0 12px; color: var(--dshgb-muted); font-size: 11.5px; }

.dshgb-page-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 26px 12px;
  color: var(--dshgb-muted);
  font-size: 12.5px;
  text-align: center;
}
.dshgb-page-empty-mark {
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  margin-bottom: 4px;
  border-radius: 12px;
  background: var(--dshgb-tint);
  color: var(--dshgb-accent);
}
.dshgb-page-empty-title { color: var(--dshgb-ink); font-weight: 500; }
.dshgb-page-empty-hint { font-size: 11.5px; }

.dshgb-page-records { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 6px; }
.dshgb-page-record {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 10px 12px;
  border: 1px solid transparent;
  border-radius: 12px;
  animation: dshgb-page-in 0.4s var(--dshgb-ease) both;
  animation-delay: calc(var(--i, 0) * 40ms);
  transition: background 0.2s var(--dshgb-ease), border-color 0.2s var(--dshgb-ease);
}
.dshgb-page-record:hover { background: var(--dshgb-hover); border-color: var(--dshgb-line); }
.dshgb-page-more { display: flex; align-items: center; flex-wrap: wrap; gap: 8px 12px; padding: 12px 2px 0; }
.dshgb-page-more-count { color: var(--dshgb-muted); font-size: 11px; font-variant-numeric: tabular-nums; }
.dshgb-page-more-btn {
  height: 30px;
  padding: 0 14px;
  border: 1px solid var(--dshgb-line);
  border-radius: 8px;
  background: var(--dshgb-surface);
  color: var(--dshgb-ink);
  font: inherit;
  font-size: 11.5px;
  cursor: pointer;
}
.dshgb-page-more-btn:hover { background: var(--dshgb-hover); border-color: var(--dshgb-accent); }
.dshgb-page-more-btn:focus-visible { outline: 2px solid var(--dshgb-accent); outline-offset: 2px; }
.dshgb-page-record-meta { display: flex; align-items: center; gap: 8px; }
.dshgb-page-record-time { color: var(--dshgb-muted); font-size: 10.5px; font-variant-numeric: tabular-nums; }
.dshgb-page-record-via { color: var(--dshgb-muted); font-size: 10.5px; padding: 1px 7px; border-radius: 999px; background: color-mix(in oklch, var(--dshgb-muted) 10%, transparent); }
.dshgb-page-record-items { display: flex; flex-wrap: wrap; gap: 4px 14px; font-size: 11.5px; }
.dshgb-page-record-item { display: inline-flex; align-items: center; gap: 6px; }
.dshgb-page-record-cat { font-weight: 600; }
.dshgb-page-preview {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11px;
  color: var(--dshgb-muted);
}
.dshgb-page-arrow { color: var(--dshgb-muted); }
.dshgb-page-placeholder { font-weight: 600; }

.dshgb-seg {
  display: inline-flex;
  padding: 3px;
  border: 1px solid var(--dshgb-line);
  border-radius: 10px;
  background: color-mix(in oklch, var(--dshgb-muted) 7%, transparent);
}
.dshgb-seg-btn {
  height: 26px;
  padding: 0 11px;
  border: 0;
  border-radius: 7px;
  background: transparent;
  color: var(--dshgb-muted);
  font: inherit;
  font-size: 11.5px;
  cursor: pointer;
  transition: background 0.2s var(--dshgb-ease), color 0.2s var(--dshgb-ease), box-shadow 0.2s var(--dshgb-ease);
}
.dshgb-seg-btn:hover:not([disabled]) { color: var(--dshgb-ink); }
.dshgb-seg-btn[data-active="true"] {
  color: var(--dshgb-ink);
  background: var(--dshgb-surface);
  font-weight: 600;
  box-shadow: 0 1px 2px rgba(16, 24, 40, 0.08);
}
.dshgb-seg-btn[disabled] { opacity: 0.45; cursor: default; }

.dshgb-page-source { display: flex; justify-content: flex-end; margin-bottom: 10px; }
.dshgb-page-card-gateway { padding: 0; }

.dshgb-page-filters { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 12px; }
.dshgb-page-filter {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 10px;
  border: 1px solid var(--dshgb-line);
  border-radius: 999px;
  background: transparent;
  color: var(--dshgb-muted);
  font: inherit;
  font-size: 11px;
  cursor: pointer;
  transition: background 0.15s var(--dshgb-ease), color 0.15s var(--dshgb-ease), border-color 0.15s var(--dshgb-ease);
}
.dshgb-page-filter:hover { color: var(--dshgb-ink); border-color: var(--dshgb-muted); }
.dshgb-page-filter[data-active="true"] {
  background: var(--dshgb-accent);
  border-color: var(--dshgb-accent);
  color: #fff;
}
.dshgb-page-sessions { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin-bottom: 12px; }
.dshgb-page-sessions-label { color: var(--dshgb-muted); font-size: 11px; margin-right: 2px; }
.dshgb-page-session { max-width: min(340px, 100%); }
.dshgb-page-session-title { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dshgb-page-session-count {
  padding-left: 6px;
  border-left: 1px solid color-mix(in oklch, currentColor 25%, transparent);
  font-size: 10px;
  opacity: 0.75;
  font-variant-numeric: tabular-nums;
}
.dshgb-page-flow-actions { display: flex; align-items: center; gap: 10px; }
.dshgb-page-refresh { border: 1px solid var(--dshgb-line); }
.dshgb-flow-alert {
  margin-bottom: 12px;
  padding: 10px 12px;
  border: 1px solid color-mix(in oklch, var(--dshgb-accent) 35%, transparent);
  border-radius: 10px;
  background: color-mix(in oklch, var(--dshgb-accent) 8%, transparent);
}
.dshgb-flow-alert strong { display: block; font-size: 12.5px; }
.dshgb-flow-alert p { margin: 4px 0 0; color: var(--dshgb-muted); font-size: 11.5px; }

.dshgb-page-quick { display: grid; grid-template-columns: 1fr; gap: 8px; }
.dshgb-page-quick-card {
  display: flex;
  align-items: center;
  gap: 11px;
  width: 100%;
  padding: 11px 12px;
  border: 1px solid var(--dshgb-line);
  border-radius: 12px;
  background: var(--dshgb-surface);
  color: var(--dshgb-ink);
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition: transform 0.28s var(--dshgb-ease), box-shadow 0.28s var(--dshgb-ease), border-color 0.28s var(--dshgb-ease), background 0.28s var(--dshgb-ease);
}
.dshgb-page-quick-card:hover {
  transform: translateY(-2px);
  border-color: color-mix(in oklch, var(--dshgb-accent) 32%, transparent);
  box-shadow: var(--dshgb-shadow-lift);
  background: var(--dshgb-surface);
}
.dshgb-page-quick-card:focus-visible { outline: 2px solid var(--dshgb-accent); outline-offset: 2px; }
.dshgb-page-quick-icon {
  display: grid;
  place-items: center;
  flex: none;
  width: 30px;
  height: 30px;
  border-radius: 9px;
  background: var(--dshgb-tint);
  color: var(--dshgb-accent);
}
.dshgb-page-quick-text { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: 1px; }
.dshgb-page-quick-title { font-size: 12.5px; font-weight: 600; }
.dshgb-page-quick-desc { color: var(--dshgb-muted); font-size: 11px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dshgb-page-quick-arrow { flex: none; color: var(--dshgb-muted); transition: transform 0.28s var(--dshgb-ease), color 0.28s var(--dshgb-ease); }
.dshgb-page-quick-card:hover .dshgb-page-quick-arrow { transform: translateX(3px); color: var(--dshgb-accent-ink); }

.dshgb-page .dshgb-settings { max-width: none; }
.dshgb-page .dshgb-dictionary { padding: 0; border: 0; }

/* ---- Feedback ----------------------------------------------------------- */
.dshgb-fb { display: flex; flex-direction: column; gap: 16px; }
.dshgb-fb-hero { display: flex; align-items: flex-start; gap: 14px; }
.dshgb-fb-hero::before {
  content: '';
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse 55% 120% at 0% 0%, color-mix(in oklch, var(--dshgb-accent) 13%, transparent), transparent 70%),
    radial-gradient(ellipse 45% 90% at 100% 0%, color-mix(in oklch, var(--dshgb-tone-blue) 9%, transparent), transparent 70%);
  pointer-events: none;
}
.dshgb-fb-hero > * { position: relative; }
.dshgb-fb-hero-mark {
  display: grid;
  place-items: center;
  flex: none;
  width: 40px;
  height: 40px;
  border-radius: 12px;
  background: var(--dshgb-accent);
  color: #fff;
  box-shadow: 0 10px 24px -12px color-mix(in oklch, var(--dshgb-accent) 70%, transparent);
}
.dshgb-fb-hero-copy { min-width: 0; }
.dshgb-fb-hero-copy h2 { margin: 0; font-size: 21px; font-weight: 650; letter-spacing: -0.025em; }
.dshgb-fb-hero-copy p { margin: 7px 0 0; max-width: 62em; color: var(--dshgb-muted); font-size: 12.5px; }
.dshgb-fb-hero-meta { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }

.dshgb-fb-grid { display: grid; grid-template-columns: minmax(0, 1fr) 400px; gap: 16px; align-items: start; }
.dshgb-fb-col { display: flex; flex-direction: column; gap: 16px; min-width: 0; }
.dshgb-fb-side { display: flex; flex-direction: column; gap: 16px; position: sticky; top: 0; align-self: start; }

.dshgb-fb-cats { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; }
.dshgb-fb-cat {
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 12px;
  border: 1px solid var(--dshgb-line);
  border-radius: 13px;
  background: var(--dshgb-surface);
  color: var(--dshgb-ink);
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition: transform 0.2s var(--dshgb-ease), border-color 0.2s var(--dshgb-ease), background 0.2s var(--dshgb-ease), box-shadow 0.2s var(--dshgb-ease);
}
.dshgb-fb-cat:hover { transform: translateY(-1px); border-color: color-mix(in oklch, var(--dshgb-ink) 20%, transparent); }
.dshgb-fb-cat[data-on="true"] {
  border-color: color-mix(in oklch, var(--dshgb-accent) 55%, transparent);
  background: var(--dshgb-tint);
  box-shadow: 0 0 0 3px color-mix(in oklch, var(--dshgb-accent) 10%, transparent);
}
.dshgb-fb-cat-top { display: flex; align-items: center; justify-content: space-between; margin-bottom: 6px; }
.dshgb-fb-cat-icon {
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  border-radius: 9px;
  color: var(--kind, var(--dshgb-accent));
  background: color-mix(in oklch, var(--kind, var(--dshgb-accent)) 12%, transparent);
  transition: background 0.2s var(--dshgb-ease), color 0.2s var(--dshgb-ease);
}
.dshgb-fb-cat[data-kind="bug"] { --kind: #c0392b; }
.dshgb-fb-cat[data-kind="feature"] { --kind: var(--dshgb-accent); }
.dshgb-fb-cat[data-kind="question"] { --kind: var(--dshgb-tone-blue); }
.dshgb-fb-cat[data-on="true"] .dshgb-fb-cat-icon { background: var(--dshgb-accent); color: #fff; }
.dshgb-fb-cat-tick {
  display: grid;
  place-items: center;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: var(--dshgb-accent);
  color: #fff;
}
.dshgb-fb-cat-label { font-size: 12.5px; font-weight: 600; }
.dshgb-fb-cat-hint { color: var(--dshgb-muted); font-size: 11px; line-height: 1.4; }

.dshgb-fb-field { display: block; margin-top: 14px; }
.dshgb-fb-field:first-of-type { margin-top: 0; }
.dshgb-fb-fieldhead { display: flex; align-items: baseline; justify-content: space-between; gap: 10px; font-size: 11.5px; font-weight: 500; }
.dshgb-fb-count { color: var(--dshgb-muted); font-size: 10px; font-variant-numeric: tabular-nums; }
.dshgb-fb-input, .dshgb-fb-textarea {
  width: 100%;
  margin-top: 6px;
  padding: 8px 11px;
  border: 1px solid var(--dshgb-line);
  border-radius: 9px;
  background: var(--dshgb-surface);
  color: var(--dshgb-ink);
  font: inherit;
  font-size: 12.5px;
  outline: none;
  transition: border-color 0.18s var(--dshgb-ease), box-shadow 0.18s var(--dshgb-ease);
}
.dshgb-fb-input { height: 36px; }
.dshgb-fb-textarea { min-height: 150px; resize: vertical; line-height: 1.6; }
.dshgb-fb-input:focus, .dshgb-fb-textarea:focus {
  border-color: var(--dshgb-accent);
  box-shadow: 0 0 0 3px color-mix(in oklch, var(--dshgb-accent) 14%, transparent);
}
.dshgb-fb-hint { margin: 8px 0 0; color: var(--dshgb-muted); font-size: 11px; }
.dshgb-fb-warn {
  margin: 8px 0 0;
  padding: 8px 10px;
  border: 1px solid color-mix(in oklch, var(--dshgb-tone-amber) 35%, transparent);
  border-radius: 9px;
  background: color-mix(in oklch, var(--dshgb-tone-amber) 8%, transparent);
  color: var(--dshgb-tone-amber);
  font-size: 11px;
}
.dshgb-fb-switch { display: inline-flex; align-items: center; gap: 9px; cursor: pointer; flex: none; }
.dshgb-fb-switchlabel { font-size: 11.5px; color: var(--dshgb-muted); white-space: nowrap; }
.dshgb-fb-diag { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px; transition: opacity 0.2s var(--dshgb-ease); }
.dshgb-fb-diag[data-dim="true"] { opacity: 0.45; }
.dshgb-fb-diagrow {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;
  padding: 6px 10px;
  border: 1px solid var(--dshgb-line);
  border-radius: 8px;
  background: color-mix(in oklch, var(--dshgb-muted) 4%, transparent);
  min-width: 0;
}
.dshgb-fb-diaglabel { flex: none; color: var(--dshgb-muted); font-size: 10px; }
.dshgb-fb-diagvalue {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 10.5px;
  text-align: right;
}

.dshgb-fb-preview { padding: 0; }
.dshgb-fb-preview-head {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  border-bottom: 1px solid var(--dshgb-line);
  font-size: 12px;
  font-weight: 600;
}
.dshgb-fb-badge {
  margin-left: auto;
  padding: 2px 8px;
  border-radius: 999px;
  background: color-mix(in oklch, var(--dshgb-muted) 12%, transparent);
  color: var(--dshgb-muted);
  font-size: 10px;
  font-weight: 500;
}
.dshgb-fb-preview-body { padding: 12px 16px 4px; }
.dshgb-fb-preview-label { color: var(--dshgb-muted); font-size: 10px; }
.dshgb-fb-preview-title { margin-top: 3px; font-size: 12.5px; font-weight: 600; min-height: 18px; }
.dshgb-fb-placeholder { color: var(--dshgb-muted); font-weight: 400; }
.dshgb-fb-preview-subhead { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-top: 12px; }
.dshgb-fb-preview-text {
  width: 100%;
  min-height: 220px;
  margin-top: 6px;
  padding: 9px 10px;
  border: 1px solid var(--dshgb-line);
  border-radius: 9px;
  background: color-mix(in oklch, var(--dshgb-muted) 4%, transparent);
  color: var(--dshgb-ink);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 10.5px;
  line-height: 1.6;
  outline: none;
  resize: vertical;
}
.dshgb-fb-preview-text:focus { border-color: var(--dshgb-accent); }
.dshgb-fb-actions {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px 16px 14px;
  border-top: 1px solid var(--dshgb-line);
  background: color-mix(in oklch, var(--dshgb-muted) 4%, transparent);
}
.dshgb-fb-submit, .dshgb-fb-copy {
  height: 34px;
  border-radius: 9px;
  font: inherit;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.18s var(--dshgb-ease), border-color 0.18s var(--dshgb-ease), opacity 0.18s var(--dshgb-ease);
}
.dshgb-fb-submit {
  border: 1px solid var(--dshgb-accent);
  background: var(--dshgb-accent);
  color: #fff;
}
.dshgb-fb-submit:hover:not([disabled]) { background: color-mix(in oklch, var(--dshgb-accent) 88%, #000); }
.dshgb-fb-submit[disabled] { opacity: 0.55; cursor: default; }
.dshgb-fb-copy {
  border: 1px solid var(--dshgb-line);
  background: var(--dshgb-surface);
  color: var(--dshgb-ink);
}
.dshgb-fb-copy:hover { border-color: color-mix(in oklch, var(--dshgb-ink) 22%, transparent); }
.dshgb-fb-footnote { margin: 0; text-align: center; color: var(--dshgb-muted); font-size: 9.5px; line-height: 1.5; }
.dshgb-fb-status { margin: 0; font-size: 11px; text-align: center; }
.dshgb-fb-status[data-kind="ok"] { color: var(--dshgb-tone-teal); }
.dshgb-fb-status[data-kind="error"] { color: #c0392b; }

.dshgb-fb-safety { display: flex; align-items: flex-start; gap: 10px; }
.dshgb-fb-safety-mark {
  display: grid;
  place-items: center;
  flex: none;
  width: 26px;
  height: 26px;
  border-radius: 8px;
  background: color-mix(in oklch, var(--dshgb-tone-teal) 12%, transparent);
  color: var(--dshgb-tone-teal);
}
.dshgb-fb-safety-title { font-size: 12px; font-weight: 600; }
.dshgb-fb-safety p { margin: 4px 0 0; color: var(--dshgb-muted); font-size: 11px; line-height: 1.6; }

@media (max-width: 1080px) {
  .dshgb-fb-grid { grid-template-columns: 1fr; }
  .dshgb-fb-side { position: static; }
  .dshgb-fb-cats { grid-template-columns: 1fr; }
  .dshgb-fb-diag { grid-template-columns: 1fr; }
}

/* ---- Settings cards ----------------------------------------------------- */
.dshgb-set { width: 100%; }
.dshgb-set-grid { display: flex; flex-direction: column; gap: 16px; }
.dshgb-set-card {
  position: relative;
  padding: 18px 20px;
  border: 1px solid var(--dshgb-line);
  border-radius: 18px;
  background: var(--dshgb-surface);
  box-shadow: var(--dshgb-shadow-card);
  animation: dshgb-page-in 0.45s var(--dshgb-ease) both;
  animation-delay: calc(var(--i, 0) * 50ms);
  transition: transform 0.32s var(--dshgb-ease), box-shadow 0.32s var(--dshgb-ease), border-color 0.32s var(--dshgb-ease);
}
.dshgb-set-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--dshgb-shadow-lift);
  border-color: color-mix(in oklch, var(--dshgb-ink) 12%, transparent);
}
.dshgb-set-cardhead { margin-bottom: 14px; }
.dshgb-set-cardhead h3 { margin: 0; font-size: 14px; font-weight: 600; letter-spacing: -0.01em; }
.dshgb-set-cardhead p { margin: 4px 0 0; color: var(--dshgb-muted); font-size: 11.5px; }
.dshgb-set-cardbody { min-width: 0; }
.dshgb-set-input {
  position: absolute;
  width: 1px;
  height: 1px;
  opacity: 0;
  margin: 0;
  pointer-events: none;
}

.dshgb-set-master { display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap; }
.dshgb-set-mastertext h2 { margin: 0; font-size: 18px; font-weight: 600; letter-spacing: -0.02em; }
.dshgb-set-masterhint { margin: 5px 0 0; color: var(--dshgb-muted); font-size: 11.5px; }
.dshgb-set-masterswitch { position: relative; display: inline-flex; align-items: center; gap: 10px; cursor: pointer; }
.dshgb-set-masterlabel { font-size: 12.5px; font-weight: 600; }
.dshgb-set-masterswitches { display: flex; flex-direction: column; margin-top: 12px; padding-top: 2px; border-top: 1px solid var(--dshgb-line); }
.dshgb-set-masterswitches > .dshgb-gwfield { margin-top: 4px; border-top: 1px solid var(--dshgb-line); border-bottom: 0; padding-bottom: 0; }
.dshgb-set-switch {
  position: relative;
  flex: none;
  width: 36px;
  height: 20px;
  border-radius: 999px;
  background: color-mix(in oklch, var(--dshgb-muted) 30%, transparent);
  transition: background 0.2s var(--dshgb-ease);
}
.dshgb-set-switch-knob {
  position: absolute;
  top: 2px;
  left: 2px;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 1px 3px rgba(16, 24, 40, 0.25);
  transition: transform 0.2s var(--dshgb-ease);
}
.dshgb-set-input:checked + .dshgb-set-switch { background: var(--dshgb-accent); }
.dshgb-set-input:checked + .dshgb-set-switch .dshgb-set-switch-knob { transform: translateX(16px); }
.dshgb-set-input:focus-visible + .dshgb-set-switch { outline: 2px solid var(--dshgb-accent); outline-offset: 2px; }

.dshgb-set-switchrow { position: relative; display: flex; align-items: center; gap: 10px; cursor: pointer; padding: 6px 0; }
.dshgb-set-switchtext { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.dshgb-set-switchlabel { font-size: 12.5px; }
.dshgb-set-switchhint { color: var(--dshgb-muted); font-size: 11px; }

.dshgb-set-categories { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 8px; }
.dshgb-set-cat {
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 9px 11px;
  border: 1px solid var(--dshgb-line);
  border-radius: 11px;
  background: var(--dshgb-surface);
  cursor: pointer;
  font-size: 12.5px;
  transition: border-color 0.2s var(--dshgb-ease), background 0.2s var(--dshgb-ease), transform 0.2s var(--dshgb-ease);
}
.dshgb-set-cat:hover { border-color: color-mix(in oklch, var(--dshgb-accent) 40%, transparent); transform: translateY(-1px); }
.dshgb-set-cat-tick {
  display: grid;
  place-items: center;
  flex: none;
  width: 16px;
  height: 16px;
  border: 1.5px solid var(--dshgb-line-strong, color-mix(in oklch, var(--dshgb-ink) 22%, transparent));
  border-radius: 5px;
  color: transparent;
  transition: background 0.18s var(--dshgb-ease), border-color 0.18s var(--dshgb-ease), color 0.18s var(--dshgb-ease);
}
.dshgb-set-cat[data-on="true"] { background: var(--dshgb-tint); border-color: color-mix(in oklch, var(--dshgb-accent) 28%, transparent); }
.dshgb-set-cat[data-on="true"] .dshgb-set-cat-tick { background: var(--dshgb-accent); border-color: var(--dshgb-accent); color: #fff; }
.dshgb-set-input:focus-visible ~ .dshgb-set-cat-tick { outline: 2px solid var(--dshgb-accent); outline-offset: 2px; }
.dshgb-set-cat-label { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

.dshgb-set-styles { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; align-items: stretch; }
.dshgb-set-styles > .dshgb-set-switchrow { grid-column: 1 / -1; }
.dshgb-set-style {
  position: relative;
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 13px 14px;
  border: 1px solid var(--dshgb-line);
  border-radius: 13px;
  background: var(--dshgb-surface);
  cursor: pointer;
  transition: border-color 0.2s var(--dshgb-ease), background 0.2s var(--dshgb-ease), box-shadow 0.2s var(--dshgb-ease), transform 0.2s var(--dshgb-ease);
}
.dshgb-set-style:hover { transform: translateY(-1px); border-color: color-mix(in oklch, var(--dshgb-accent) 40%, transparent); }
.dshgb-set-style[data-on="true"] {
  border-color: color-mix(in oklch, var(--dshgb-accent) 55%, transparent);
  background: var(--dshgb-tint);
  box-shadow: 0 0 0 3px color-mix(in oklch, var(--dshgb-accent) 10%, transparent);
}
.dshgb-set-style-dot {
  flex: none;
  width: 16px;
  height: 16px;
  margin-top: 1px;
  border: 1.5px solid color-mix(in oklch, var(--dshgb-ink) 24%, transparent);
  border-radius: 50%;
  transition: border-color 0.18s var(--dshgb-ease), box-shadow 0.18s var(--dshgb-ease);
}
.dshgb-set-style[data-on="true"] .dshgb-set-style-dot {
  border-color: var(--dshgb-accent);
  box-shadow: inset 0 0 0 4px var(--dshgb-accent);
}
.dshgb-set-input:focus-visible ~ .dshgb-set-style-dot { outline: 2px solid var(--dshgb-accent); outline-offset: 2px; }
.dshgb-set-style-text { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.dshgb-set-style-title { font-size: 12.5px; font-weight: 600; }
.dshgb-set-style-desc { color: var(--dshgb-muted); font-size: 11px; }

.dshgb-set-preview {
  margin-top: 12px;
  padding: 12px 14px;
  border: 1px solid var(--dshgb-line);
  border-radius: 13px;
  background: color-mix(in oklch, var(--dshgb-muted) 5%, transparent);
}
.dshgb-set-preview-label { display: block; margin-bottom: 7px; color: var(--dshgb-muted); font-size: 10.5px; font-weight: 600; letter-spacing: 0.07em; text-transform: uppercase; }
.dshgb-set-preview-rows { display: flex; flex-direction: column; gap: 6px; }
.dshgb-set-preview-row { display: flex; align-items: baseline; gap: 10px; min-width: 0; }
.dshgb-set-preview-tag { flex: none; width: 52px; color: var(--dshgb-muted); font-size: 11px; }
.dshgb-set-preview-row code {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 12px;
  word-break: break-all;
}
.dshgb-set-preview-after code { color: var(--dshgb-accent-ink); font-weight: 600; }

.dshgb-set-fields { display: flex; flex-direction: column; gap: 2px; }
.dshgb-set-field { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 8px 0; font-size: 12.5px; border-bottom: 1px solid var(--dshgb-line); }
.dshgb-set-field-label { color: var(--dshgb-ink); }
.dshgb-set-select {
  min-width: 160px;
  height: 30px;
  padding: 0 8px;
  border: 1px solid var(--dshgb-line);
  border-radius: 8px;
  background: var(--dshgb-surface);
  color: var(--dshgb-ink);
  font: inherit;
  font-size: 12px;
}
.dshgb-set-clear { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; padding-top: 10px; }
.dshgb-set-clearbtn { border: 1px solid var(--dshgb-line); transition: border-color 0.2s var(--dshgb-ease), background 0.2s var(--dshgb-ease); }
.dshgb-set-clearbtn:hover:not([disabled]) { border-color: color-mix(in oklch, var(--dshgb-accent) 45%, transparent); }
.dshgb-set-language { display: flex; align-items: center; justify-content: space-between; gap: 10px; font-size: 12.5px; }
.dshgb-set-language-value { color: var(--dshgb-muted); font-size: 11.5px; }

/* The gateway's own rows, drawn inside the DSHG cards by the same hook the
   plugin page uses. The pgw row styles are global (loaded by the gateway half). */
.dshgb-set-gwrows { display: flex; flex-direction: column; margin-top: 6px; }
.dshgb-set-gwrows > .pgw-cfg__row { padding: 10px 0; border-bottom: 1px solid var(--dshgb-line); }
.dshgb-set-gwrows > .pgw-cfg__row:last-child { border-bottom: 0; padding-bottom: 0; }
.dshgb-set-gwrows-first { margin-top: 12px; padding-top: 2px; border-top: 1px solid var(--dshgb-line); }
.dshgb-set-note { margin: 6px 0 2px; color: var(--dshgb-muted); font-size: 11.5px; }
.dshgb-set-foot { margin: 0; color: var(--dshgb-muted); font-size: 11.5px; }

/* The dictionary card keeps its natural size. Its dropdown is portalled and
   opens upward when the room below is tight, so no reserved height is needed. */
/* ---- Select ------------------------------------------------------------- */
.dshgb-select { position: relative; display: inline-flex; min-width: 0; }
.dshgb-select-trigger {
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  min-width: 150px;
  height: 30px;
  padding: 0 10px;
  border: 1px solid var(--dshgb-line);
  border-radius: 8px;
  background: var(--dshgb-surface);
  color: var(--dshgb-ink);
  font: inherit;
  font-size: 12px;
  text-align: left;
  cursor: pointer;
  transition: border-color 0.18s var(--dshgb-ease), box-shadow 0.18s var(--dshgb-ease);
}
.dshgb-select-trigger:hover { border-color: color-mix(in oklch, var(--dshgb-ink) 22%, transparent); }
.dshgb-select-trigger:focus-visible {
  outline: none;
  border-color: var(--dshgb-accent);
  box-shadow: 0 0 0 3px color-mix(in oklch, var(--dshgb-accent) 16%, transparent);
}
.dshgb-select-trigger[aria-expanded="true"] {
  border-color: var(--dshgb-accent);
  box-shadow: 0 0 0 3px color-mix(in oklch, var(--dshgb-accent) 14%, transparent);
}
.dshgb-select-value { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dshgb-select-chevron { flex: none; color: var(--dshgb-muted); transition: transform 0.18s var(--dshgb-ease); }
.dshgb-select-trigger[aria-expanded="true"] .dshgb-select-chevron { transform: rotate(180deg); }
.dshgb-select-list {
  position: fixed;
  z-index: 2147483000;
  min-width: 150px;
  max-height: 260px;
  overflow-y: auto;
  padding: 5px;
  border: 1px solid var(--dshgb-line);
  border-radius: 11px;
  background: var(--dshgb-surface);
  box-shadow: 0 18px 40px -18px rgba(16, 24, 40, 0.28), 0 2px 6px rgba(16, 24, 40, 0.06);
  outline: none;
  animation: dshgb-select-in 0.14s var(--dshgb-ease);
}
body[data-ds-dark-theme] .dshgb-select-list {
  box-shadow: 0 18px 40px -18px rgba(0, 0, 0, 0.6), 0 2px 6px rgba(0, 0, 0, 0.35);
}
@keyframes dshgb-select-in {
  from { opacity: 0; transform: translateY(-4px); }
  to { opacity: 1; transform: none; }
}
.dshgb-select-option {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 7px 9px;
  border-radius: 7px;
  color: var(--dshgb-ink);
  font-size: 12px;
  white-space: nowrap;
  cursor: pointer;
  transition: background 0.12s var(--dshgb-ease), color 0.12s var(--dshgb-ease);
}
.dshgb-select-option[data-active="true"] {
  background: color-mix(in oklch, var(--dshgb-ink) 7%, transparent);
}
.dshgb-select-option[data-selected="true"] {
  color: var(--dshgb-accent-ink);
  font-weight: 600;
  background: var(--dshgb-tint);
}
.dshgb-select-option[data-selected="true"][data-active="true"] {
  background: color-mix(in oklch, var(--dshgb-accent) 16%, transparent);
}
.dshgb-select-tick { flex: none; color: var(--dshgb-accent); }

/* ---- Dictionary on the DSHG page ---------------------------------------- */
.dshgb-dict-head { display: flex; align-items: baseline; gap: 6px; margin-bottom: 4px; }
.dshgb-dict-count-num { font-size: 24px; font-weight: 650; letter-spacing: -0.03em; font-variant-numeric: tabular-nums; }
.dshgb-dict-count-max { color: var(--dshgb-muted); font-size: 11px; }
.dshgb-dict-count-label { color: var(--dshgb-muted); font-size: 11px; margin-left: 4px; }
.dshgb-dict-empty {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 14px;
  margin-bottom: 4px;
  border: 1px dashed color-mix(in oklch, var(--dshgb-ink) 18%, transparent);
  border-radius: 12px;
  color: var(--dshgb-muted);
  font-size: 12px;
}
.dshgb-dict-empty-mark { display: grid; place-items: center; flex: none; width: 32px; height: 32px; border-radius: 9px; background: var(--dshgb-tint); color: var(--dshgb-accent); }
.dshgb-dict-item { min-width: 0; }
.dshgb-dict-row {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 9px 10px;
  border-radius: 10px;
  transition: background 0.15s var(--dshgb-ease);
}
.dshgb-dict-row:hover { background: var(--dshgb-hover); }
.dshgb-dict-main { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: 4px; }
.dshgb-dict-line { display: flex; align-items: center; flex-wrap: wrap; gap: 6px; min-width: 0; }
.dshgb-dict-badge {
  flex: none;
  padding: 1px 8px;
  border-radius: 999px;
  background: var(--dshgb-tint);
  color: var(--dshgb-accent-ink);
  font-size: 10.5px;
  font-weight: 600;
}
.dshgb-dict-note { display: inline-flex; align-items: baseline; gap: 4px; min-width: 0; color: var(--dshgb-muted); font-size: 11px; overflow-wrap: anywhere; }
.dshgb-dict-meta-tag { flex: none; color: var(--dshgb-muted); font-size: 10px; letter-spacing: 0.02em; opacity: 0.8; }
.dshgb-dict-effect { display: flex; align-items: baseline; flex-wrap: wrap; gap: 4px; min-width: 0; color: var(--dshgb-muted); font-size: 11px; line-height: 1.45; }
.dshgb-dict-effect-value { min-width: 0; overflow-wrap: anywhere; color: color-mix(in oklch, var(--dshgb-ink) 72%, var(--dshgb-muted)); }
.dshgb-dict-effect-value[data-warn="true"] { color: var(--dshgb-accent-ink); }
.dshgb-dict-actions { display: flex; align-items: center; gap: 2px; flex: none; }
.dshgb-dict-action {
  height: 24px;
  padding: 0 7px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--dshgb-muted);
  font: inherit;
  font-size: 11px;
  cursor: pointer;
}
.dshgb-dict-action:hover { background: var(--dshgb-hover); color: var(--dshgb-ink); }
.dshgb-dict-action:focus-visible, .dshgb-dict-addtoggle:focus-visible { outline: 2px solid var(--dshgb-accent); outline-offset: 2px; }

/* The one form shared by adding a term and editing a row. */
.dshgb-dict-form {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 10px;
  padding: 14px;
  border: 1px solid var(--dshgb-line);
  border-radius: 12px;
  background: color-mix(in oklch, var(--dshgb-muted) 4%, transparent);
}
.dshgb-dict-item .dshgb-dict-form { margin-top: 0; }
.dshgb-dict-form-title { margin: 0; font-size: 12.5px; font-weight: 650; }
.dshgb-dict-form-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px 12px; }
.dshgb-dict-field { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.dshgb-dict-field-wide { grid-column: 1 / -1; }
.dshgb-dict-label { color: var(--dshgb-ink); font-size: 11.5px; font-weight: 600; }
.dshgb-dict-field-hint { color: var(--dshgb-muted); font-size: 10.5px; line-height: 1.45; }
.dshgb-dict-field-error { margin: 0; color: var(--dshgb-accent-ink); font-size: 11px; line-height: 1.45; }
.dshgb-dict-field .dshgb-select { display: flex; min-width: 0; }
.dshgb-dict-field .dshgb-select-trigger { height: 32px; width: 100%; min-width: 0; }
.dshgb-dict-form-foot { display: flex; flex-direction: column; gap: 8px; }
.dshgb-dict-form-actions { display: flex; justify-content: flex-end; gap: 6px; flex-wrap: wrap; }
.dshgb-dict-form .dshgb-settings-btn { height: 30px; padding: 0 12px; font-size: 11.5px; }
.dshgb-dict-primary { background: var(--dshgb-accent); border-color: var(--dshgb-accent); color: #fff; font-weight: 600; }
.dshgb-dict-primary:hover { background: color-mix(in oklch, var(--dshgb-accent) 88%, #000); color: #fff; }
.dshgb-dict-addtoggle {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  width: 100%;
  height: 34px;
  padding: 0 12px;
  border: 1px dashed color-mix(in oklch, var(--dshgb-ink) 20%, transparent);
  border-radius: 10px;
  background: transparent;
  color: var(--dshgb-accent-ink);
  font: inherit;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.15s var(--dshgb-ease), border-color 0.15s var(--dshgb-ease);
}
.dshgb-dict-addtoggle:hover { background: var(--dshgb-tint); border-color: color-mix(in oklch, var(--dshgb-accent) 45%, transparent); }
.dshgb-dict-plus { font-size: 14px; line-height: 1; }
.dshgb-dict-confirm {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 12px 14px;
  border: 1px solid color-mix(in oklch, var(--dshgb-accent) 30%, transparent);
  border-radius: 12px;
  background: color-mix(in oklch, var(--dshgb-accent) 6%, transparent);
}
.dshgb-dict-confirm-title { font-size: 12.5px; font-weight: 650; }
.dshgb-dict-confirm-text { margin: 0; font-size: 11.5px; line-height: 1.5; }
.dshgb-dict-confirm-note { margin: 0; color: var(--dshgb-muted); font-size: 11px; line-height: 1.45; }
.dshgb-dict-confirm-actions { display: flex; gap: 6px; flex-wrap: wrap; margin-top: 2px; }
.dshgb-dict-confirm-actions .dshgb-settings-btn { height: 28px; padding: 0 11px; font-size: 11.5px; }
.dshgb-dictionary-notice { margin: 0; color: var(--dshgb-accent-ink); font-size: 11.5px; line-height: 1.4; }
.dshgb-dictionary-io { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; margin-top: 2px; }
.dshgb-dictionary-io .dshgb-settings-btn { border: 1px solid var(--dshgb-line); border-radius: 8px; height: 30px; padding: 0 11px; font-size: 11.5px; transition: border-color 0.2s var(--dshgb-ease), background 0.2s var(--dshgb-ease); }
.dshgb-dictionary-io .dshgb-settings-btn:hover:not([disabled]) { border-color: color-mix(in oklch, var(--dshgb-accent) 45%, transparent); }
.dshgb-dict-clearbtn { color: var(--dshgb-muted); margin-left: auto; }

@media (prefers-reduced-motion: reduce) {
  .dshgb-page-card, .dshgb-page-stat, .dshgb-page-record, .dshgb-set-card { animation: none; }
  .dshgb-page-card:hover, .dshgb-page-stat:hover, .dshgb-page-quick-card:hover, .dshgb-set-card:hover, .dshgb-set-cat:hover, .dshgb-set-style:hover { transform: none; }
  .dshgb-page-card::after { display: none; }
  .dshgb-page-card, .dshgb-page-stat, .dshgb-set-card, .dshgb-page-quick-card, .dshgb-set-cat, .dshgb-set-style { transition: none; }
  .dshgb-dict-row, .dshgb-dict-addtoggle, .dshgb-dictionary-input { transition: none; }
}

@media (max-width: 980px) {
  .dshgb-page-stats { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .dshgb-page-grid { grid-template-columns: 1fr; }
  .dshgb-set-styles { grid-template-columns: 1fr; }
}
@media (max-width: 680px) {
  .dshgb-page-hero { grid-template-columns: 1fr; }
  .dshgb-page-stats, .dshgb-page-stats-3 { grid-template-columns: 1fr; }
  .dshgb-dict-form-grid { grid-template-columns: 1fr; }
}
`

/** Inject the stylesheet once; safe to call from every mount. */
export function ensureStyles(): void {
  if (typeof document === 'undefined') return
  if (document.querySelector(`style[${STYLE_ATTR}]`) !== null) return
  const style = document.createElement('style')
  style.setAttribute(STYLE_ATTR, '')
  style.textContent = GLASSBOX_CSS
  document.head.appendChild(style)
}

/** Remove the stylesheet (plugin unload). */
export function removeStyles(): void {
  if (typeof document === 'undefined') return
  for (const style of document.querySelectorAll(`style[${STYLE_ATTR}]`)) style.remove()
}
