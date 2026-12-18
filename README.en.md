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
- Gates follow the gateway's `secrets` / `personal`: `identity` follows `personal`, `crypto` / `network` follow `secrets`.
- Glassbox's phone / email / idcard / bankcard / apikey / secret / pem / dsn rules are not part of the gateway automatic layer (the gateway's own rules are more precise there; enabling them all broke 37 gateway exclusion tests). The composer layer still uses all 282 glassbox rules.

## Known gaps

- **M2 is not finished.** Glassbox settings (localStorage `dshgb.settings.v1`) and the gateway config (Cordis config) are still two stores; there is no migration between them. Records are still two models (glassbox localStorage masked records + gateway daily JSONL records) shown side by side. Only the UI entry points were unified (one sidebar page, one session tab).
- The glassbox layer never replaces or blocks on its own; you press the button.
- No semantic detection (names, addresses, company names).
- Windows: 7 gateway tests fail for upstream environment reasons (POSIX `chmod` permission bits, git newline handling), not regressions.

## Development

```bash
npm ci
npm run test:box       # vitest, 197
npm run test:gateway   # node --test, 721 + 5 interop
npm run typecheck
npm run build          # lib/index.js (host) + lib/client.js (client)
```

Requires Node `>=24.22.3` and DSH `>=0.2.2-rc.1`. Runtime dependency: `undici@8.12.4`.

## License

MIT. Upstream licenses: `LICENSE`, `LICENSE-privacy-gateway`, `THIRD-PARTY-NOTICES.md`.
