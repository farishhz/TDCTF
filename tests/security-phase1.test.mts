import test from 'node:test'
import assert from 'node:assert/strict'

import {
  isPrivateOrReservedIp,
  validateSafeDownloadUrl,
  safeFetchWithRedirects,
  SsrfValidationError,
} from '../src/lib/url-security.ts'
import { getSafeRedirectPath } from '../src/lib/redirect-utils.ts'
import { checkRateLimit, getClientIp } from '../src/lib/rate-limit.ts'
import { getBearerToken, requireAuthenticatedUser } from '../src/lib/tdctl-auth.ts'
import { verifyCronAuthorization } from '../src/lib/cron-auth.ts'

// ============================================================================
// 1. SSRF Protection Tests (url-security.ts)
// ============================================================================

test('isPrivateOrReservedIp blocks loopback, private, link-local, metadata, and IPv4-mapped IPv6', () => {
  const blocked = [
    '127.0.0.1',
    '127.1.2.3',
    '10.0.0.1',
    '172.16.0.1',
    '172.31.255.254',
    '192.168.1.1',
    '169.254.169.254',
    '100.64.0.1',
    '0.0.0.0',
    '::1',
    '::',
    'fe80::1',
    'fc00::1',
    'fd12:3456::1',
    '::ffff:127.0.0.1',
    '::ffff:169.254.169.254',
    '::ffff:10.0.0.5',
  ]
  for (const ip of blocked) {
    assert.equal(isPrivateOrReservedIp(ip), true, `Expected ${ip} to be blocked`)
  }

  const allowed = ['8.8.8.8', '1.1.1.1', '151.101.1.69', '2606:4700:4700::1111']
  for (const ip of allowed) {
    assert.equal(isPrivateOrReservedIp(ip), false, `Expected ${ip} to be allowed`)
  }
})

test('validateSafeDownloadUrl blocks non-HTTPS, credentials, custom ports, localhost, and private DNS', async () => {
  const publicDns = async () => [{ address: '185.199.108.133' }]
  const privateDns = async () => [{ address: '169.254.169.254' }]

  const badCases: Array<[string, typeof publicDns]> = [
    ['http://raw.githubusercontent.com/org/repo/main/file.zip', publicDns],
    ['file:///etc/passwd', publicDns],
    ['ftp://example.com/file.zip', publicDns],
    ['https://user:pass@example.com/file.zip', publicDns],
    ['https://example.com:8443/file.zip', publicDns],
    ['https://localhost/secret', publicDns],
    ['https://127.0.0.1/secret', publicDns],
    ['https://169.254.169.254/latest/meta-data/', publicDns],
    ['https://metadata.google.internal/computeMetadata/v1/', publicDns],
    ['https://internal.service.local/data', publicDns],
    ['https://evil-rebind.example.com/file', privateDns],
  ]

  for (const [url, lookup] of badCases) {
    const res = await validateSafeDownloadUrl(url, lookup)
    assert.equal(res.ok, false, `Expected ${url} to be rejected`)
  }

  const valid = await validateSafeDownloadUrl(
    'https://raw.githubusercontent.com/tenka-developer/chall/main/chall.zip',
    publicDns
  )
  assert.equal(valid.ok, true)
})

test('safeFetchWithRedirects blocks redirects to internal/metadata URLs and excessive hops', async () => {
  const publicDns = async (host: string) => {
    if (host === '169.254.169.254' || host === '127.0.0.1') {
      return [{ address: host }]
    }
    return [{ address: '93.184.216.34' }]
  }

  const redirectToMetadataFetch: typeof fetch = async () =>
    new Response(null, {
      status: 302,
      headers: { location: 'https://169.254.169.254/latest/meta-data/' },
    })

  await assert.rejects(
    () =>
      safeFetchWithRedirects('https://example.com/file.zip', {}, {
        lookupFn: publicDns,
        fetchFn: redirectToMetadataFetch,
      }),
    SsrfValidationError
  )

  const validRedirectFetch: typeof fetch = async (input) => {
    const u = String(input)
    if (u === 'https://example.com/start') {
      return new Response(null, {
        status: 302,
        headers: { location: 'https://cdn.example.com/final.zip' },
      })
    }
    return new Response('ok', { status: 200 })
  }

  const okRes = await safeFetchWithRedirects('https://example.com/start', {}, {
    lookupFn: publicDns,
    fetchFn: validRedirectFetch,
  })
  assert.equal(okRes.status, 200)
  assert.equal(await okRes.text(), 'ok')
})

// ============================================================================
// 2. Open Redirect Tests (redirect-utils.ts)
// ============================================================================

test('getSafeRedirectPath rejects external, protocol-relative, backslash, and scheme URLs', () => {
  const malicious = [
    'https://evil.com',
    'http://evil.com/login',
    '//evil.com',
    '///evil.com',
    '\\\\evil.com',
    '/\\evil.com',
    'javascript:alert(1)',
    'data:text/html,<script>alert(1)</script>',
    '/challenges\nLocation: https://evil.com',
    '',
    null,
    undefined,
  ]

  for (const input of malicious) {
    assert.equal(
      getSafeRedirectPath(input, '/challenges'),
      '/challenges',
      `Expected ${String(input)} to fall back to /challenges`
    )
  }

  assert.equal(getSafeRedirectPath('/challenges', '/challenges'), '/challenges')
  assert.equal(
    getSafeRedirectPath('/teams/alpha?tab=members#top', '/challenges'),
    '/teams/alpha?tab=members#top'
  )
})

// ============================================================================
// 3. TDCTL Authentication Tests (tdctl-auth.ts)
// ============================================================================

test('getBearerToken parses valid Bearer headers and rejects malformed ones', () => {
  assert.equal(getBearerToken(new Request('http://localhost/api/tdctl')), '')
  assert.equal(
    getBearerToken(
      new Request('http://localhost/api/tdctl', { headers: { Authorization: 'Basic abc' } })
    ),
    ''
  )
  assert.equal(
    getBearerToken(
      new Request('http://localhost/api/tdctl', { headers: { Authorization: 'Bearer   ' } })
    ),
    ''
  )
  assert.equal(
    getBearerToken(
      new Request('http://localhost/api/tdctl', { headers: { Authorization: 'Bearer tok_123' } })
    ),
    'tok_123'
  )
})

test('requireAuthenticatedUser rejects missing, invalid, and banned users, and allows valid users', async () => {
  // Missing token -> 401
  const missing = await requireAuthenticatedUser(new Request('http://localhost/api/tdctl'))
  assert.equal(missing.ok, false)
  if (!missing.ok) assert.equal(missing.status, 401)

  // Invalid token -> 401
  const invalidClient = {
    auth: {
      getUser: async () => ({ data: { user: null }, error: { message: 'invalid jwt' } }),
    },
    rpc: async () => ({ data: false, error: null }),
  } as any
  const invalid = await requireAuthenticatedUser(
    new Request('http://localhost/api/tdctl', { headers: { Authorization: 'Bearer bad' } }),
    () => invalidClient
  )
  assert.equal(invalid.ok, false)
  if (!invalid.ok) assert.equal(invalid.status, 401)

  // Banned user -> 403
  const bannedClient = {
    auth: {
      getUser: async () => ({ data: { user: { id: 'u1' } }, error: null }),
    },
    rpc: async (fn: string) =>
      fn === 'is_current_user_banned'
        ? { data: true, error: null }
        : { data: null, error: null },
  } as any
  const banned = await requireAuthenticatedUser(
    new Request('http://localhost/api/tdctl', { headers: { Authorization: 'Bearer good' } }),
    () => bannedClient
  )
  assert.equal(banned.ok, false)
  if (!banned.ok) assert.equal(banned.status, 403)

  // Valid non-banned user -> ok
  const validClient = {
    auth: {
      getUser: async () => ({ data: { user: { id: 'u2' } }, error: null }),
    },
    rpc: async () => ({ data: false, error: null }),
  } as any
  const ok = await requireAuthenticatedUser(
    new Request('http://localhost/api/tdctl', { headers: { Authorization: 'Bearer good' } }),
    () => validClient
  )
  assert.equal(ok.ok, true)
  if (ok.ok) assert.equal(ok.userId, 'u2')
})

// ============================================================================
// 4. Rate Limiter Tests (rate-limit.ts)
// ============================================================================

test('checkRateLimit enforces max requests per window and getClientIp prefers proxy headers', () => {
  const key = `test-key-${Date.now()}`
  assert.equal(checkRateLimit(key, 2, 60_000), true)
  assert.equal(checkRateLimit(key, 2, 60_000), true)
  assert.equal(checkRateLimit(key, 2, 60_000), false)

  const req = new Request('http://localhost', {
    headers: {
      'x-vercel-forwarded-for': '203.0.113.10, 10.0.0.1',
      'x-forwarded-for': '198.51.100.2',
    },
  })
  assert.equal(getClientIp(req), '203.0.113.10')
})

// ============================================================================
// 5. Keep-Alive CRON_SECRET Tests (cron-auth.ts)
// ============================================================================

test('verifyCronAuthorization fails closed when CRON_SECRET is missing and rejects invalid tokens', () => {
  const noSecret = verifyCronAuthorization(new Request('http://localhost/api/keep-alive'), '')
  assert.equal(noSecret.ok, false)
  if (!noSecret.ok) assert.equal(noSecret.status, 503)

  const missingHeader = verifyCronAuthorization(
    new Request('http://localhost/api/keep-alive'),
    'super-secret'
  )
  assert.equal(missingHeader.ok, false)
  if (!missingHeader.ok) assert.equal(missingHeader.status, 401)

  const wrongToken = verifyCronAuthorization(
    new Request('http://localhost/api/keep-alive', {
      headers: { Authorization: 'Bearer wrong-secret' },
    }),
    'super-secret'
  )
  assert.equal(wrongToken.ok, false)
  if (!wrongToken.ok) assert.equal(wrongToken.status, 401)

  const valid = verifyCronAuthorization(
    new Request('http://localhost/api/keep-alive', {
      headers: { Authorization: 'Bearer super-secret' },
    }),
    'super-secret'
  )
  assert.equal(valid.ok, true)
})
