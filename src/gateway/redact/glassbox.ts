/**
 * The glassbox detector as a finder for the gateway's Masker (the merge's
 * "one rule library").
 *
 * Where both libraries cover the same ground the gateway's own rules stay the
 * authority: they carry the exclusion work (a public key, a file name, a
 * short sample, an order id that merely looks like a phone number) that the
 * automatic layer needs and a review-first composer does not. Glassbox adds
 * only the categories the gateway has no rule for: wallet addresses, IP/MAC
 * addresses and other identity documents (its phone, e-mail, ID card, bank
 * card, API key, generic secret and PEM rules would only repeat what the
 * gateway already finds, less precisely). Connection strings stay the
 * gateway's own DSN rule's business: glassbox's matches a URL's
 * `user:pass@host` as a whole and would swallow the URL around it.
 *
 * Every rule-level hit of those categories is masked, not only the ones
 * glassbox would tick in its review bar: the gateway is the automatic layer,
 * so a wallet address or a private address is masked there even though the
 * composer leaves those findings unchecked. The entropy scanner is off — the
 * gateway keeps its own named rules and none of glassbox's low-confidence
 * guesses. Each value maps to a gateway kind, so placeholders, records, the
 * store and the restorer treat it like any other masked value.
 *
 * Two gates apply, as they do in the composer: identity documents follow
 * `personal`, the other two categories follow `secrets`.
 */
import { scanDraft } from '../../client/detector/engine.ts'
import type { Category } from '../../client/detector/types.ts'
import type { Found } from './ids.ts'

/** The gateway kind a glassbox category goes as. */
export const GLASSBOX_KIND: Readonly<Record<Category, string>> = {
  phone: 'PHONE',
  idcard: 'ID_CARD',
  bankcard: 'BANK_CARD',
  email: 'EMAIL',
  identity: 'IDENTITY',
  apikey: 'API_KEY',
  secret: 'SECRET',
  pem: 'PRIVATE_KEY',
  crypto: 'CRYPTO',
  network: 'NETWORK',
  dsn: 'DSN',
  suspicious: 'SUSPICIOUS',
  dictionary: 'TERM',
}

/** The glassbox categories the gateway has no rule of its own for. */
export const GLASSBOX_ONLY: readonly Category[] = ['crypto', 'network', 'identity']

/**
 * The spans glassbox finds in `s`, in `s`'s own coordinates, under the
 * masker's own switches. `personal` covers identity documents, `secrets`
 * covers wallet and network addresses.
 */
export function glassboxSpans(s: string, gate: { secrets: boolean; personal?: boolean }): Found[] {
  const personal = gate.personal === true
  if (!gate.secrets && !personal) return []
  const categories = {} as Record<Category, boolean>
  for (const c of GLASSBOX_ONLY) categories[c] = c === 'identity' ? personal : gate.secrets
  if (!glassboxEnabled(categories)) return []
  const hits = scanDraft(s, { categories, highEntropy: 'off' })
  return hits.map((hit) => ({ start: hit.start, end: hit.end, kind: GLASSBOX_KIND[hit.category], by: 'rule' as const }))
}

function glassboxEnabled(categories: Record<Category, boolean>): boolean {
  return GLASSBOX_ONLY.some((c) => categories[c] === true)
}
