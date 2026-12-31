# dsh-glassgate

**Sensitive-data protection for DeepSeek Harness** — visible, item-by-item redaction of the draft, plus automatic redaction before anything leaves the machine.

Two layers in one package, one Cordis entry, one install:

- **Composer layer (glassbox)**: identifies sensitive data in your draft locally, lists every hit, and replaces what you confirm with a placeholder or a mask; only masks are recorded.
- **Egress layer (gateway)**: automatically redacts the request before it leaves the machine and restores the placeholders it wrote in the reply; also outbound egress redaction and a tool guard.

Built on two upstream projects: [dsh-glassbox](https://github.com/Seramys/dsh-glassbox) and [dsh-privacy-gateway](https://github.com/xbzbing/dsh-privacy-gateway). Chinese documentation: [README.md](README.md).

## Install

```bash
dsh plugin --profile <profile> add dsh-glassgate
```

Restart DSH completely (on desktop, quit from the tray) after installing so the client bundle is loaded.

## Entry points

| Where | What |
|---|---|
| Sidebar **Glassgate** | Overview / Records / Data flow / Dictionary / Settings / Feedback |
| Session tab **Privacy** | This session's redaction actions and egress statistics |
| Composer detection bar | Lists each hit: view, ignore, redact selected (or one), undo, copy redacted draft |
| Plugin manager config page | Cordis configuration for the gateway |
| `/privacy` command | Same as the session Privacy tab |

## How the two layers work together

| | Composer layer (glassbox) | Egress layer (gateway) |
|---|---|---|
| Trigger | you tick items and press "Redact" | automatic |
| Scope | the current draft | final request body (`dispatcher`) or structured text before serialization (`stream`), outbound egress, tool guard |
| Placeholder | `【手机号】`, `【邮箱】`, `【API Key】`, `【自定义：备注】` … or a mask such as `138****8000` | `⟦DSH_REDACTED:KIND_hash⟧`; egress uses an `EGRESS_REDACTED` marker and keeps no value table |
| Restore | never (one-way) | from an in-memory value table, restored in replies |

Three rules:

1. Composer placeholders are not restorable — what you see is what is sent.
2. The gateway restores only placeholders it wrote itself.
3. Already-redacted text (placeholders, masks) is not redacted again and not restored.

The cross-layer behaviour is covered by `test/glassbox-interop.test.ts`.

## Detection

13 categories: phone, ID card, bank card, crypto address, custom terms, email, IP / MAC, other identity documents, API key, secret, PEM private key, connection string, suspected secret.

- **Composer layer**: 282 local deterministic rules (hand-written plus vendor signatures ported from gitleaks); every hit carries a rule name and confidence. See [docs/rules.md](docs/rules.md) for the rule library layout.
- **Egress layer**: the gateway's own rules are the backbone (phone, email, ID documents, bank card, API key, secret, PEM, connection string, with its exclusion logic) and it also uses the glassbox finders for crypto addresses, network addresses and other identity documents. The category switches are shared by both layers.
- **False-positive guards**: boundary checks, checksums and Luhn, digest/placeholder exclusion. High-entropy strings are only hinted by default (strict mode optional); a wrong hit can still be ignored for the current draft.
- No semantic detection (names, addresses, company names); add such fixed terms through the custom dictionary.

## Settings

The **Settings** page holds the general controls:

- **Sensitive-data protection**: enable pre-send redaction, enable egress redaction.
- **Categories**: 13 switches that gate both layers at once.
- **Replace style**: mask / placeholder with live preview; numbered placeholders for repeated categories.
- **Replace & restore**: same-shape fake values (`shape`), redact key names (`maskKeys`), restore in display/logs (`restoreLog`), tool guard (`toolGuard`).
- **Requests with images** (`images`): the egress layer scans text only and never reads image content; the default is Allow (mark as not scanned); switch it to Block to stop requests carrying images from being sent.
- **Advanced**: high-entropy detection (off / hint / strict), interception mode (`dispatcher` / `stream`), excluded providers, show session Privacy tab.
- **About**: current version, install kind, package name, check for updates; plus language.

The rest of the settings live at the bottom of the page they belong to:

- **Records**: record mode (off / this session only / persist), retention days (`keepDays`, default 30), record context (`recordContext`), vendor view (`vendorView`), clear records.
- **Data flow**: host-side observation (`hostObserve`, on by default); egress redaction `egressHosts` / `egressPersonal` (on by default) / `egressNonJson` (default `block`).
- **Dictionary**: the dictionary shared by both layers.

Configuration lives in Cordis config and is hot-editable.

## Records

- The composer layer writes to local `localStorage`; the egress layer writes daily JSONL on the host (HMAC). Only categories, time, rules and masked previews/placeholders are kept — never the original text.
- The **Records** page merges both layers into one timeline (source: All / Pre-send / Egress) with category and session-scope filters; the list loads in batches of 20 ("Show more").
- A request carrying images keeps a record with the `images` count, shown as "image(s) · not scanned"; an images-only request with no text replaced still gets one.
- Retention is shared: `keepDays` 30 days and `keepRecords` 500 entries; the gateway's on-disk total is also bounded by `keepMegabytes` (default 100).
- "Clear records" needs a second click and clears both layers.

## Data flow

- Shows, for every step observed on the host (your message, tool call, tool result, assistant reply, context, system prompt), which categories hit and how many; no original text.
- A summary at the top (how many items, in how many steps) is followed by per-turn cards, collapsed by default; filter by category, toggle all with "Expand all / Collapse all", and a "Quick collapse" button sticks to the bottom-right of the flow card while any card is open, so it stays inside the report and never covers the sidebar.
- Two views: by time and by category.

## Dictionary

- One dictionary shared by the composer layer and the egress layer, stored in `composer.dictionary`.
- Each entry: value, category, note, and replacement (inherit global / placeholder / mask / custom text).
- Import / export as JSON.

## Updates

The plugin checks npm for a newer version itself. When one exists, an "↑ Update" button appears at the top right of the Glassgate page; **Settings → About** also checks for updates and shows the current version, install kind and package name.

## Compatibility

- Node `>=24.22.3`
- DSH `>=0.2.2-rc.1`
- Runtime dependency: `undici@8.12.4`. React and Cordis are provided by the host.

## Known limits

- The two layers store records separately; the merge happens only in the read model and UI.
- The composer layer never replaces or blocks on its own; you press the button.
- No semantic detection; high-entropy strings are only hinted by default; very large drafts (>512KB) are not scanned automatically.
- Composer placeholders are one-way; gateway restore relies on an in-memory value table and is lost on restart.
- Images are only counted by structure (OpenAI Chat/Responses, Anthropic, Gemini image inputs and `llm/stream` image blocks): no pixels, no OCR, no EXIF stripping; remote URLs and `file_id` are unreachable, and image data inside block types the stream layer does not recognise cannot be seen.

## Development

```bash
npm ci
npm run test:box       # vitest: detection, replace, components, pages
npm run test:gateway   # node --test: gateway and cross-layer
npm test
npm run typecheck
npm run build          # lib/index.js (host) + lib/client.js (client)
```

Layout:

- `src/client/`: glassbox detectors, UI, store, the Glassgate page.
- `src/gateway/`: gateway engine, dispatcher / stream, egress redaction, tool guard, records.
- `src/gateway/redact/glassbox.ts`: the glassbox detector as a complementary finder inside the gateway.
- `src/shared/`: categories, dictionary and the records read model shared by both layers.
- `docs/rules.md`: rule library layout; `docs/gateway/adr/`: gateway architecture decisions.

## License

MIT. Includes upstream licenses: `LICENSE`, `LICENSE-privacy-gateway`, `THIRD-PARTY-NOTICES.md` (with the gitleaks rule attribution). Logos and brand assets belong to their original authors.
