import { createClient, type SupabaseClient } from '@supabase/supabase-js'

export type AuthCheckResult =
  | { ok: true; token: string; userId: string; client: SupabaseClient }
  | { ok: false; status: 401 | 403 | 503; error: string }

export function getBearerToken(request: Request): string {
  const authorization = request.headers.get('authorization') || ''
  const [scheme, token] = authorization.trim().split(/\s+/)
  if (scheme?.toLowerCase() !== 'bearer' || !token) return ''
  return token.trim()
}

export async function requireAuthenticatedUser(
  request: Request,
  clientFactory?: (token: string) => SupabaseClient
): Promise<AuthCheckResult> {
  const token = getBearerToken(request)
  if (!token) {
    return { ok: false, status: 401, error: 'Authentication required' }
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || ''

  if (!clientFactory && (!supabaseUrl || !supabaseAnonKey)) {
    return { ok: false, status: 503, error: 'Authentication service is not configured' }
  }

  const client = clientFactory
    ? clientFactory(token)
    : createClient(supabaseUrl, supabaseAnonKey, {
        auth: {
          autoRefreshToken: false,
          persistSession: false,
        },
        global: {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      })

  try {
    const { data, error } = await client.auth.getUser(token)
    if (error || !data?.user?.id) {
      return { ok: false, status: 401, error: 'Invalid or expired authentication token' }
    }

    const { data: banned } = await client.rpc('is_current_user_banned')
    if (banned) {
      return { ok: false, status: 403, error: 'Your account is temporarily banned' }
    }

    return { ok: true, token, userId: data.user.id, client }
  } catch {
    return { ok: false, status: 401, error: 'Authentication verification failed' }
  }
}

export async function getAdminScopeForClient(client: SupabaseClient): Promise<{
  is_global_admin: boolean
  event_ids: string[]
}> {
  try {
    const { data, error } = await client.rpc('get_admin_scope')
    if (error || !data) return { is_global_admin: false, event_ids: [] }

    const rawEventIds = (data as any).event_ids
    return {
      is_global_admin: !!(data as any).is_global_admin,
      event_ids: Array.isArray(rawEventIds) ? rawEventIds.map((id) => String(id)) : [],
    }
  } catch {
    return { is_global_admin: false, event_ids: [] }
  }
}
