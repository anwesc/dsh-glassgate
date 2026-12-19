# dsh-glassgate

**A glass gateway for DSH** — visible at the composer, caught before the wire.

One package that merges two upstreams:

- **dsh-glassbox 0.3.13** — local detection in the draft, per-item confirm, one-click placeholders, undo, masked records only.
- **dsh-privacy-gateway 0.8.4** — automatic redaction before the request leaves the machine (dispatcher / stream), restorable placeholders from an in-memory value table, egress guards and a tool guard.

Upstreams: <https://github.com/Seramys/dsh-glassbox> and <https://github.com/xbzbing/dsh-privacy-gateway>.

Chinese documentation with the full configuration table: [README.md](README.md).

## Install

```bash
dsh plugin --profile <profile> add dsh-glassgate
# or a local tarball
dsh plugin --profile <profile> add ./dsh-glassgate-1.0.0.tgz
```

Restart DSH completely (on desktop, quit from the tray) after installing so the client bundle is loaded. `cordis.patch.yml` inserts one row with `id: dsh-glassgate`.

- Sidebar **DSHG**: overview / records / data flow / dictionary / settings.
- One session tab **Privacy**: the glassbox privacy view, with the gateway statistics card underneath.
- The plugin manager's **dsh-glassgate config** page: gateway configuration (Cordis config, hot-editable).
- `/privacy` command kept.

## How the two layers work together

| | Composer (glassbox) | Egress (gateway) |
|---|---|---|
| Trigger | you tick items and press "redact" | automatic |
| Scope | the current draft | final request body (dispatcher) / structured text before serialization (stream), egressHosts one-way egress, tool guard |
| Placeholder | `【手机号】`, `【手机号1】`, `【手机号：备注】` | `⟦DSH_REDACTED:KIND_hash⟧` |
| Restore | **never** (one-way) | in-memory value table; `restoreLog` is `true` in `cordis.patch.yml`, so gateway-masked values come back in replies |

Rules fixed with the user on 2026-12-18:

1. Composer placeholders are not restorable — what you see is what is sent.
2. The gateway's automatic layer is restorable — only placeholders the gateway itself wrote.
3. Already-redacted text is not redacted again (`【手机号】`, `138****8000`, `a***@example.com` pass through untouched and are not restored).

`test/glassbox-interop.test.ts` covers all three across the two layers.

## Unified rule set (M3)

- The gateway's own rules remain the backbone of the automatic layer (phone, email, ID card, bank card, API key, secret, PEM, connection strings — with all the gateway's exclusion logic).
- The glassbox detector is a complementary finder inside the gateway `Masker` (`src/gateway/redact/glassbox.ts`) for the categories the gateway has no own rule for: **crypto addresses**, **network addresses** (IPv4/IPv6/MAC), **other identity documents**. All rule-level hits of those categories take part, mapped to gateway kinds `CRYPTO` / `NETWORK` / `IDENTITY`, so placeholders, records, audit and restore share one value table and `KNOWN_KINDS`.
- The gate is the one shared 13-category grid (`composer.categories`). `src/shared/categories.ts` maps a gateway kind back to its category (`kindCategory`) and derives the legacy `secrets` / `personal` readouts (`sideEnabled`); `identity` is a personal-data category, `crypto` / `network` are secret categories.
- Glassbox's phone / email / idcard / bankcard / apikey / secret / pem / dsn rules are not part of the gateway automatic layer (the gateway's own rules are more precise there; enabling them all broke 37 gateway exclusion tests). The composer layer still uses all 282 glassbox rules.

## Known gaps

- Records are still written to two separate stores (composer: localStorage `dshgb.records.v1`; gateway: daily JSONL on the host). The one read model and timeline are the merged view; neither store rewrites the other. `keepDays` / `keepRecords` apply to both, and the gateway's on-disk total is also bounded by `keepMegabytes`.
- The glassbox layer never replaces or blocks on its own; you press the button.
- No semantic detection (names, addresses, company names).
- Windows: 7 gateway tests fail for upstream environment reasons (POSIX `chmod` permission bits, git newline handling), not regressions.

## Settings and records (M2)

- One Cordis config and one settings page (2026-12-19): DSHG → Settings draws only the general controls — the glassbox composer settings (enabled, 13 categories, style, numberPlaceholders, highEntropy) and the gateway's protection switches, replace & restore and advanced fields. The rest of the gateway's 15 page fields sits next to what it configures: the **Records** tab carries the shared record mode, `keepDays` / `recordContext` / `vendorView` and the clear button; the **Data flow** tab carries `hostObserve` and the egress controls (`egressHosts` / `egressPersonal` / `egressNonJson`); the **Dictionary** tab owns the one shared dictionary. It no longer embeds the gateway `ConfigSection`; every gateway control still uses the shared `useGatewayConfig` hook (settings mirror, write queue, risk confirmation) and the glassbox control styles. The 13-category grid is the only one: one toggle gates both the pre-send scan and the gateway's automatic masking. The old `allow` allowlist has been removed — there are no pass-through exceptions; `egressPersonal` now defaults to `true`. Legacy `secrets` / `personal` are read only from old configs that have no `categories`; they are no longer shown.
- The old localStorage snapshot (`dshgb.settings.v1`) is migrated into the config on first bind and removed; an existing `composer` section is never overwritten. Without a settings form the store falls back to localStorage.
- One dictionary for both layers: `composer.dictionary` (`[{ value, category, note, replacement?, replacementText? }]`, volatile, hot-editable, shared across browsers). **DSHG → Dictionary** edits write it directly, and the gateway host merges those words into its `words` list (deduplicated, TERM rule). Each entry may override the global replace style: `replacement: 'placeholder' | 'mask' | 'custom'`, with `replacementText` for `custom`. The old localStorage dictionary (`dshgb.dictionary.v1`) is migrated on first bind and removed (an existing config dictionary is never overwritten); the legacy `words` field is still read from Cordis config but hidden from the config page.
- Record mode is one three-way choice: persist writes `composer.records=persist` and `record=true`; this-session writes `session` + `record=false`; off writes `off` + `record=false`. If a hand-edited config has the two fields out of step, the page shows the more conservative level and says so. Turning gateway recording down goes through the gateway risk confirmation first; the composer setting is written only after it lands.
- Records: `src/shared/privacyRecord.ts` defines the one read model (`PrivacyRecord`) for both layers. DSHG → Records defaults to "All": composer and gateway records merged by time, newest first. "Composer" / "Gateway" show one layer alone (the gateway pane still carries the outbound inventory).
- Retention is one policy from Cordis config: `keepDays` (default 30) and `keepRecords` (default 500). Composer records in localStorage are pruned with the same values on every read/write (replacing the old 200 per-session / 30 sessions caps); the gateway deletes day files by `keepDays` and keeps `keepRecords` in memory.
- "Clear records" in Settings asks for a second click, then clears glassbox records and calls the gateway `reset` RPC; a failure is shown.

## Development

```bash
npm ci
npm run test:box       # vitest, 232
npm run test:gateway   # node --test, 727 (720 pass, 7 Windows-environment failures)
npm run typecheck
npm run build          # lib/index.js (host) + lib/client.js (client)
```

Requires Node `>=24.22.3` and DSH `>=0.2.2-rc.1`. Runtime dependency: `undici@8.12.4`.

## License

MIT. Upstream licenses: `LICENSE`, `LICENSE-privacy-gateway`, `THIRD-PARTY-NOTICES.md`.
