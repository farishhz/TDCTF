import dns from 'node:dns/promises'
import net from 'node:net'

const BLOCKED_HOSTNAMES = new Set([
  'localhost',
  'localhost.localdomain',
  'ip6-localhost',
  'ip6-loopback',
  'metadata.google.internal',
  'metadata.goog',
])

const MAX_REDIRECTS = 3

function ipv4ToInt(ip: string): number | null {
  const parts = ip.split('.')
  if (parts.length !== 4) return null
  let num = 0
  for (const part of parts) {
    if (!/^\d+$/.test(part)) return null
    const octet = Number(part)
    if (octet < 0 || octet > 255) return null
    num = (num << 8) | octet
  }
  return num >>> 0
}

function isPrivateOrReservedIPv4(ip: string): boolean {
  const n = ipv4ToInt(ip)
  if (n === null) return true

  const inRange = (cidrBase: string, prefixLen: number) => {
    const base = ipv4ToInt(cidrBase)
    if (base === null) return false
    const mask = prefixLen === 0 ? 0 : (~0 << (32 - prefixLen)) >>> 0
    return (n & mask) === (base & mask)
  }

  return (
    inRange('0.0.0.0', 8) ||       // "This" network
    inRange('10.0.0.0', 8) ||      // RFC1918 private
    inRange('100.64.0.0', 10) ||   // CGNAT (RFC6598)
    inRange('127.0.0.0', 8) ||     // Loopback
    inRange('169.254.0.0', 16) ||  // Link-local / Cloud metadata
    inRange('172.16.0.0', 12) ||   // RFC1918 private
    inRange('192.0.0.0', 24) ||    // IETF protocol assignments
    inRange('192.0.2.0', 24) ||    // TEST-NET-1
    inRange('192.168.0.0', 16) ||  // RFC1918 private
    inRange('198.18.0.0', 15) ||   // Benchmarking
    inRange('198.51.100.0', 24) || // TEST-NET-2
    inRange('203.0.113.0', 24) ||  // TEST-NET-3
    inRange('224.0.0.0', 4) ||     // Multicast
    inRange('240.0.0.0', 4)        // Reserved / broadcast
  )
}

export function isPrivateOrReservedIp(rawIp: string): boolean {
  const ip = rawIp.trim().toLowerCase().replace(/^\[|\]$/g, '').split('%')[0]
  const ipVersion = net.isIP(ip)
  if (ipVersion === 4) {
    return isPrivateOrReservedIPv4(ip)
  }
  if (ipVersion === 6) {
    if (ip === '::' || ip === '::1') return true
    if (ip.startsWith('::ffff:')) {
      const mapped = ip.slice('::ffff:'.length)
      if (net.isIP(mapped) === 4) {
        return isPrivateOrReservedIPv4(mapped)
      }
      return true
    }
    // fc00::/7 (Unique local), fe80::/10 (Link-local), ff00::/8 (Multicast)
    if (/^(fc|fd|fe[89ab]|ff)/i.test(ip)) return true
    return false
  }
  return true
}

export type SafeUrlValidationResult =
  | { ok: true; url: URL }
  | { ok: false; reason: string }

export type DnsLookupFn = (hostname: string) => Promise<Array<{ address: string }>>

const defaultDnsLookup: DnsLookupFn = async (hostname: string) => {
  return dns.lookup(hostname, { all: true })
}

export async function validateSafeDownloadUrl(
  rawUrl: string,
  lookupFn: DnsLookupFn = defaultDnsLookup
): Promise<SafeUrlValidationResult> {
  if (!rawUrl || typeof rawUrl !== 'string') {
    return { ok: false, reason: 'Empty URL' }
  }

  let parsed: URL
  try {
    parsed = new URL(rawUrl.trim())
  } catch {
    return { ok: false, reason: 'Invalid URL format' }
  }

  if (parsed.protocol !== 'https:') {
    return { ok: false, reason: 'Only HTTPS URLs are allowed' }
  }

  if (parsed.username || parsed.password) {
    return { ok: false, reason: 'Credentials in URL are not allowed' }
  }

  if (parsed.port && parsed.port !== '443') {
    return { ok: false, reason: 'Non-standard ports are not allowed' }
  }

  const hostname = parsed.hostname.toLowerCase().replace(/^\[|\]$/g, '')
  if (!hostname) {
    return { ok: false, reason: 'Missing hostname' }
  }

  if (
    BLOCKED_HOSTNAMES.has(hostname) ||
    hostname.endsWith('.localhost') ||
    hostname.endsWith('.local') ||
    hostname.endsWith('.internal') ||
    hostname.endsWith('.localdomain')
  ) {
    return { ok: false, reason: 'Blocked internal hostname' }
  }

  if (net.isIP(hostname) !== 0) {
    if (isPrivateOrReservedIp(hostname)) {
      return { ok: false, reason: 'Private or reserved IP address is not allowed' }
    }
    return { ok: true, url: parsed }
  }

  let records: Array<{ address: string }>
  try {
    records = await lookupFn(hostname)
  } catch {
    return { ok: false, reason: 'Failed to resolve hostname' }
  }

  if (!records || records.length === 0) {
    return { ok: false, reason: 'Hostname resolved to no addresses' }
  }

  for (const record of records) {
    if (isPrivateOrReservedIp(record.address)) {
      return { ok: false, reason: 'Hostname resolves to a private or reserved IP address' }
    }
  }

  return { ok: true, url: parsed }
}

export class SsrfValidationError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'SsrfValidationError'
  }
}

export async function safeFetchWithRedirects(
  rawUrl: string,
  init: RequestInit = {},
  options: {
    maxRedirects?: number
    lookupFn?: DnsLookupFn
    fetchFn?: typeof fetch
  } = {}
): Promise<Response> {
  const maxRedirects = options.maxRedirects ?? MAX_REDIRECTS
  const lookupFn = options.lookupFn ?? defaultDnsLookup
  const fetchFn = options.fetchFn ?? fetch

  let currentUrl = rawUrl

  for (let hop = 0; hop <= maxRedirects; hop++) {
    const check = await validateSafeDownloadUrl(currentUrl, lookupFn)
    if (!check.ok) {
      throw new SsrfValidationError(check.reason)
    }

    const response = await fetchFn(check.url.toString(), {
      ...init,
      redirect: 'manual',
    })

    if (response.status >= 300 && response.status < 400) {
      const location = response.headers.get('location')
      await response.body?.cancel().catch(() => {})
      if (!location) {
        throw new SsrfValidationError('Redirect response missing Location header')
      }
      if (hop === maxRedirects) {
        throw new SsrfValidationError('Too many redirects')
      }
      currentUrl = new URL(location, check.url).toString()
      continue
    }

    return response
  }

  throw new SsrfValidationError('Too many redirects')
}
