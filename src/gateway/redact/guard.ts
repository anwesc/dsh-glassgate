/**
 * Whether a tool call's arguments send a value put back off this machine
 * (design §13 R15, docs/adr/0014): the hosts they name that are not this
 * machine's.
 */

import { startsWithPlaceholder } from './placeholder.ts'

/**
 * A URL's host: after the scheme and any user:password@, up to a port, a
 * path, a query or the end. The user part has no ? or #: in
 * https://evil.example#@localhost/ the @ is in the fragment, and the host is
 * evil.example.
 */
const URL_HOST = /\b([a-z][a-z0-9+.-]*):\/\/(?:[^\s/?#@"'\\<>]*@)?(\[[0-9a-f:.]+\]|[^\s/:?#"'\\<>]+)/gi

/** scp's and git's user@host:path. */
const SCP_HOST = /(?:^|[\s"'=])[A-Za-z0-9._-]+@([A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+):/g

/** Schemes that name no other machine. */
const LOCAL_SCHEMES = new Set(['file', 'data', 'about', 'blob', 'javascript', 'mailto'])

/** An IPv4 loopback address written out in full: 127.0.0.1 is, 127.0.0.1.evil.example is a name of another machine. */
const LOOPBACK_V4 = /^127(?:\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}$/

/** Whether `host` is this machine: localhost and its subdomains, a loopback address in full, or the any-address. */
export function isLocalHost(host: string): boolean {
  const h = host.toLowerCase().replace(/^\[|\]$/g, '').replace(/\.$/, '')
  return h === '' || h === 'localhost' || h.endsWith('.localhost') || h === '::1' || h === '::' || h === '0.0.0.0' || LOOPBACK_V4.test(h)
}

/**
 * The hosts a tool call may still name after a value is put back
 * (config `allowHosts`), so a toolGuard hit on an office wiki or an intranet
 * API does not turn into a failed call. The private IPv4 ranges are allowed by
 * default; a user can replace this list with their own hosts or CIDRs.
 */
export const DEFAULT_ALLOW_HOSTS: readonly string[] = [
  '10.0.0.0/8',
  '172.16.0.0/12',
  '192.168.0.0/16',
]

/** A dotted IPv4 literal as an unsigned 32-bit number, or undefined. */
function ipv4Number(host: string): number | undefined {
  const m = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(host)
  if (m === null) return undefined
  let n = 0
  for (let i = 1; i <= 4; i++) {
    const part = m[i] as string
    if (part.length > 1 && part[0] === '0') return undefined
    const v = Number(part)
    if (v > 255) return undefined
    n = (n * 256 + v) >>> 0
  }
  return n
}

/** Whether `host` (an IPv4 literal) falls in an IPv4 CIDR such as 10.0.0.0/8. */
function cidrContains(cidr: string, host: string): boolean {
  const slash = cidr.lastIndexOf('/')
  if (slash < 0) return false
  const bits = Number(cidr.slice(slash + 1))
  const base = ipv4Number(cidr.slice(0, slash))
  const value = ipv4Number(host)
  if (base === undefined || value === undefined || !Number.isInteger(bits) || bits < 0 || bits > 32) return false
  if (bits === 0) return true
  const mask = (0xffffffff << (32 - bits)) >>> 0
  return ((value & mask) >>> 0) === ((base & mask) >>> 0)
}

/**
 * Whether `host` is covered by `allowHosts`: an exact hostname, a `*.suffix`
 * subdomain pattern, or an IPv4 CIDR. A trailing dot and a `:port` on a bare
 * hostname entry do not matter; IPv6 literals are compared as written.
 */
export function isAllowedHost(host: string, allowHosts: readonly string[]): boolean {
  if (allowHosts.length === 0) return false
  const h = host.toLowerCase().replace(/^\[|\]$/g, '').replace(/\.$/, '')
  for (const raw of allowHosts) {
    const entry = raw.trim().toLowerCase().replace(/\.$/, '')
    if (entry === '') continue
    if (entry.includes('/')) {
      if (cidrContains(entry, h)) return true
      continue
    }
    if (entry.startsWith('*.')) {
      if (h.endsWith(entry.slice(1))) return true
      continue
    }
    let e = entry
    // one colon with digits after it is a port; more colons is an IPv6 literal
    if ((e.match(/:/g) ?? []).length === 1) {
      const [name, port] = e.split(':')
      if (name !== undefined && port !== undefined && /^\d+$/.test(port)) e = name
    }
    if (h === e.replace(/^\[|\]$/g, '')) return true
  }
  return false
}

/**
 * `text` with its JSON escapes read (\/ as /, \u002f as /): tool arguments
 * are JSON text, and the tool gets https://evil.example from https:\/\/….
 * An escape a stream cut in two reads whole once its pieces are joined.
 */
export function unescapeJSON(text: string): string {
  if (!text.includes('\\')) return text
  return text.replace(/\\(?:u([0-9a-fA-F]{4})|(["\\/bfnrt]))/g, (_m, u: string | undefined, c: string | undefined) => {
    if (u !== undefined) return String.fromCharCode(parseInt(u, 16))
    switch (c) {
      case 'b': return '\b'
      case 'f': return '\f'
      case 'n': return '\n'
      case 'r': return '\r'
      case 't': return '\t'
    }
    return c as string
  })
}

/**
 * The hosts `text` names that are not this machine's, in lower case, each
 * once, in the order first named: as written, and with its JSON escapes read.
 */
export function externalHosts(text: string, allowHosts: readonly string[] = []): string[] {
  const out = new Set<string>()
  hostsOf(text, out, allowHosts)
  const plain = unescapeJSON(text)
  if (plain !== text) hostsOf(plain, out, allowHosts)
  return [...out]
}

function hostsOf(text: string, out: Set<string>, allowHosts: readonly string[]): void {
  if (text.includes('://')) {
    for (const m of text.matchAll(URL_HOST)) {
      const scheme = (m[1] as string).toLowerCase()
      const host = (m[2] as string).toLowerCase()
      // a host that starts with a placeholder is no host: the URL is the tool's
      // own text. A host that merely holds the namespace in passing is still a
      // host to look at, or a name could carry a value past this check
      // (docs/adr/0037)
      if (LOCAL_SCHEMES.has(scheme) || isLocalHost(host) || startsWithPlaceholder(host) || isAllowedHost(host, allowHosts)) continue
      out.add(host)
    }
  }
  if (text.includes('@')) {
    for (const m of text.matchAll(SCP_HOST)) {
      const host = (m[1] as string).toLowerCase()
      if (!isLocalHost(host) && !isAllowedHost(host, allowHosts)) out.add(host)
    }
  }
}
