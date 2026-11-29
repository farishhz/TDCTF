import { NextResponse } from 'next/server'
import { TDCTL_API_ADMIN_SECRET, TDCTL_API_TOKEN, TDCTL_API_URL } from '@/_vars/secret'
import { checkRateLimit, getClientIp } from '@/lib/rate-limit'
import { getAdminScopeForClient, requireAuthenticatedUser } from '@/lib/tdctl-auth'

const apiUrl = TDCTL_API_URL.replace(/\/$/, '')
const CHALLENGE_KEY_HEADER = 'X-TDCTL-Challenge-Key'

type TDCTLAction = 'up' | 'down' | 'restart' | 'extend'

async function safeFetch(url: string, options?: RequestInit) {
  if (!apiUrl) {
    return {
      ok: false,
      status: 503,
      data: { error: 'TDCTL API URL is not configured' },
    }
  }

  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), 15_000)

  try {
    const res = await fetch(url, {
      ...options,
      signal: options?.signal ?? controller.signal,
    })
    const text = await res.text()

    let data
    try {
      data = JSON.parse(text)
    } catch {
      data = { raw: text || null }
    }

    return {
      ok: res.ok,
      status: res.status,
      data,
    }
  } catch (err: any) {
    if (err?.name === 'AbortError') {
      return {
        ok: false,
        status: 504,
        data: {
          error: 'TDCTL upstream request timed out',
        },
      }
    }
    return {
      ok: false,
      status: 500,
      data: {
        error: err.message || 'Unknown fetch error',
      },
    }
  } finally {
    clearTimeout(timeoutId)
  }
}

function buildTDCTLHeaders(challengeKey?: string | null, includeAdminSecret = false) {
  const headers: Record<string, string> = {}

  if (TDCTL_API_TOKEN) {
    headers.Authorization = `Bearer ${TDCTL_API_TOKEN}`
  }

  const key = String(challengeKey || '').trim()
  if (key) {
    headers[CHALLENGE_KEY_HEADER] = key
  }

  if (includeAdminSecret && TDCTL_API_ADMIN_SECRET) {
    headers['X-TDCTL-Admin-Secret'] = TDCTL_API_ADMIN_SECRET
  }

  return headers
}

function servicePath(name: string) {
  return encodeURIComponent(name)
}

function challengeKeyFromRequest(request: Request, fallback?: unknown) {
  return request.headers.get(CHALLENGE_KEY_HEADER) || String(fallback || '')
}

function parseStatusFilter(searchParams: URLSearchParams) {
  const names = [
    ...searchParams
      .getAll('filter')
      .flatMap((filter) => filter.split(',')),
    ...searchParams.getAll('name'),
  ]
    .map((name) => name.trim())
    .filter(Boolean)

  return Array.from(new Set(names))
}

function buildStatusUrl(targetNames: string[]) {
  if (targetNames.length === 0) return `${apiUrl}/status`

  const statusParams = new URLSearchParams()
  targetNames.forEach((name) => {
    statusParams.append('name', name)
  })

  return `${apiUrl}/status?${statusParams.toString()}`
}

function getTDCTLErrorCode(data: any): string {
  const values = [data?.detail, data?.error, data?.message, data]

  for (const value of values) {
    if (!value) continue
    if (typeof value === 'string') return value
    if (typeof value === 'object') {
      if (typeof value.error === 'string') return value.error
      if (typeof value.code === 'string') return value.code
    }
  }

  return ''
}

function isTargetedStatusAccessError(result: Awaited<ReturnType<typeof safeFetch>>) {
  return (
    result.status === 404 &&
    getTDCTLErrorCode(result.data) === 'challenge_not_found_or_not_authorized'
  )
}

async function fetchStatus(targetNames: string[], headers: Record<string, string>) {
  const result = await safeFetch(buildStatusUrl(targetNames), { headers })

  if (
    targetNames.length <= 1 ||
    result.ok ||
    !isTargetedStatusAccessError(result)
  ) {
    return result
  }

  const results = []
  for (const name of targetNames) {
    const item = await safeFetch(buildStatusUrl([name]), { headers })
    if (item.ok && Array.isArray(item.data)) {
      results.push(...item.data)
    }
  }

  if (results.length > 0) {
    return {
      ok: true,
      status: 200,
      data: results,
    }
  }

  return result
}

function jsonResponse(result: Awaited<ReturnType<typeof safeFetch>>) {
  return NextResponse.json(result.data, {
    status: result.status,
  })
}

function jsonError(message: string, status = 400) {
  return NextResponse.json({ error: message }, { status })
}

export async function GET(request: Request) {
  const ip = getClientIp(request)
  if (!checkRateLimit(`tdctl:ip:${ip}`, 300, 60_000)) {
    return jsonError('Too many requests. Please try again later.', 429)
  }

  const auth = await requireAuthenticatedUser(request)
  if (!auth.ok) {
    return jsonError(auth.error, auth.status)
  }

  if (!checkRateLimit(`tdctl:user:${auth.userId}:get`, 60, 60_000)) {
    return jsonError('Too many requests. Please try again later.', 429)
  }

  const { searchParams } = new URL(request.url)
  const action = searchParams.get('action')
  const challengeKey = challengeKeyFromRequest(request, searchParams.get('key'))

  if (action === 'admin-challenges') {
    const scope = await getAdminScopeForClient(auth.client)
    if (!scope.is_global_admin) return jsonError('Global admin access required', 403)

    const result = await safeFetch(`${apiUrl}/admin/challenges`, {
      headers: buildTDCTLHeaders(null, true),
    })

    return jsonResponse(result)
  }

  if (action === 'live-services') {
    const scope = await getAdminScopeForClient(auth.client)
    if (!scope.is_global_admin) return jsonError('Global admin access required', 403)

    const result = await fetchStatus(
      parseStatusFilter(searchParams),
      buildTDCTLHeaders(challengeKey, true)
    )

    return jsonResponse(result)
  }

  if (action === 'inspect') {
    const name = searchParams.get('name')

    if (!name) {
      return jsonError('Missing service name')
    }

    const result = await safeFetch(`${apiUrl}/inspect/${servicePath(name)}`, {
      headers: buildTDCTLHeaders(challengeKey),
    })

    return jsonResponse(result)
  }

  if (action !== 'status') {
    return jsonError('Invalid GET action')
  }

  const result = await fetchStatus(
    parseStatusFilter(searchParams),
    buildTDCTLHeaders(challengeKey)
  )

  return jsonResponse(result)
}

export async function POST(request: Request) {
  const ip = getClientIp(request)
  if (!checkRateLimit(`tdctl:ip:${ip}`, 300, 60_000)) {
    return jsonError('Too many requests. Please try again later.', 429)
  }

  const auth = await requireAuthenticatedUser(request)
  if (!auth.ok) {
    return jsonError(auth.error, auth.status)
  }

  if (!checkRateLimit(`tdctl:user:${auth.userId}:post`, 30, 60_000)) {
    return jsonError('Too many requests. Please try again later.', 429)
  }

  try {
    const body = await request.json()
    const action = body?.action as TDCTLAction | undefined
    const name = typeof body?.name === 'string' ? body.name : ''
    const all = body?.all === true
    const force = body?.force === true
    const challengeKey = challengeKeyFromRequest(request, body?.key)

    if (!action || !['up', 'down', 'restart', 'extend'].includes(action)) {
      return jsonError('Invalid action')
    }

    if (all) {
      if (!['up', 'down'].includes(action)) {
        return jsonError('Only up/down support all=true')
      }

      const scope = await getAdminScopeForClient(auth.client)
      if (!scope.is_global_admin) {
        return jsonError('Global admin access required', 403)
      }

      const adminPath = action === 'down' ? '/admin/down' : `/${action}?all=true`
      const result = await safeFetch(`${apiUrl}${adminPath}`, {
        method: 'POST',
        headers: buildTDCTLHeaders(null, true),
      })

      return jsonResponse(result)
    }

    if (!name) {
      return jsonError('Missing challenge name')
    }

    const isAdminAction = action === 'down' || (action === 'restart' && force)
    if (isAdminAction) {
      const scope = await getAdminScopeForClient(auth.client)
      if (!scope.is_global_admin) {
        return jsonError('Global admin access required', 403)
      }
    }

    const upstreamPath = action === 'down'
      ? `/admin/down/${servicePath(name)}`
      : action === 'restart' && force
        ? `/admin/restart/${servicePath(name)}?force=true`
        : `/${action}/${servicePath(name)}`
    const result = await safeFetch(`${apiUrl}${upstreamPath}`, {
      method: 'POST',
      headers: buildTDCTLHeaders(challengeKey, isAdminAction),
    })

    return jsonResponse(result)
  } catch (err: any) {
    return NextResponse.json(
      {
        error: err.message || 'Unknown server error',
      },
      {
        status: 500,
      }
    )
  }
}
