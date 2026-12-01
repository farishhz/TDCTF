import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import APP from '@/config'
import { SUPABASE_URL, SUPABASE_ANON_KEY } from '@/_vars/const'
import { formatCtftimeStandings, resolveEventFromSlug } from '@/lib/ctftime'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

function getServerSupabase() {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) return null
  return createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: { autoRefreshToken: false, persistSession: false },
  })
}

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const supabase = getServerSupabase()
  if (!supabase) {
    return NextResponse.json({ error: 'Supabase is not configured' }, { status: 503 })
  }

  const { slug } = await context.params
  const url = new URL(request.url)
  const limitParam = Number(url.searchParams.get('limit') || '1000')
  const limit = Number.isFinite(limitParam) ? Math.max(1, Math.min(5000, Math.floor(limitParam))) : 1000
  const scoreMode = url.searchParams.get('score') === 'total' ? 'total_score' : 'unique_score'
  const scope = url.searchParams.get('scope') || 'auto'

  const lowerSlug = String(slug || '').trim().toLowerCase()
  let resolved = resolveEventFromSlug([], slug)

  if (!resolved) {
    const { data: events, error: eventsError } = await supabase
      .from('events')
      .select('id, name')

    if (eventsError) {
      return NextResponse.json({ error: 'Failed to load events' }, { status: 500 })
    }

    resolved = resolveEventFromSlug(events || [], slug)
  }

  if (!resolved) {
    return NextResponse.json({ error: `Event '${lowerSlug}' not found` }, { status: 404 })
  }

  const useTeamScope = scope === 'team' || (scope === 'auto' && APP.teams.enabled)

  if (useTeamScope) {
    const { data: teamRows, error: teamError } = await supabase.rpc('get_team_scoreboard', {
      limit_rows: limit,
      offset_rows: 0,
      p_event_id: resolved.eventId,
      p_event_mode: resolved.eventMode,
    } as any)

    if (!teamError && Array.isArray(teamRows) && (teamRows.length > 0 || scope === 'team')) {
      const payload = formatCtftimeStandings(
        teamRows.map((row: any) => ({
          name: row.team_name,
          score: Number(row[scoreMode] ?? row.unique_score ?? row.total_score ?? 0),
        })),
        limit
      )

      return NextResponse.json(payload, {
        headers: {
          'Cache-Control': 'public, max-age=30, s-maxage=30',
        },
      })
    }
  }

  const leaderboardEventMode =
    resolved.eventMode === 'any' ? 'any' : resolved.eventMode === 'main' ? 'is_null' : 'equals'

  const { data: userRows, error: userError } = await supabase.rpc('get_leaderboard', {
    limit_rows: limit,
    offset_rows: 0,
    p_event_id: resolved.eventId,
    p_event_mode: leaderboardEventMode,
  } as any)

  if (userError) {
    return NextResponse.json({ error: 'Failed to load scoreboard' }, { status: 500 })
  }

  const payload = formatCtftimeStandings(
    (Array.isArray(userRows) ? userRows : []).map((row: any) => ({
      name: row.username,
      score: Number(row.score ?? 0),
    })),
    limit
  )

  return NextResponse.json(payload, {
    headers: {
      'Cache-Control': 'public, max-age=30, s-maxage=30',
    },
  })
}
