'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { RealtimeChannel } from '@supabase/supabase-js'
import APP from '@/config'
import { isSupabaseConfigured, supabase } from '@/lib/supabase/client'
import { getMyTeam } from '@/features/teams/services/team.service'
import type { EventSelectorValue } from '../types'
import {
  aggregateWorkingPresenceState,
  type RawPresencePayload,
  type TeamWorkingMember,
} from '../lib/team-working-presence'

function getStorageKey(teamId: string, userId: string) {
  return `tdctf_working_on_${teamId}_${userId}`
}

function readStoredIds(teamId: string, userId: string): string[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(getStorageKey(teamId, userId))
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === 'string') : []
  } catch {
    return []
  }
}

function writeStoredIds(teamId: string, userId: string, ids: string[]) {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(getStorageKey(teamId, userId), JSON.stringify(ids))
  } catch {
    // ignore storage errors
  }
}

export function useTeamWorkingPresence(
  user: { id?: string; username?: string; picture?: string | null } | null | undefined,
  eventId: EventSelectorValue
) {
  const [team, setTeam] = useState<{ id: string; name: string } | null>(null)
  const [workingByChallenge, setWorkingByChallenge] = useState<Record<string, TeamWorkingMember[]>>({})
  const [myWorkingIds, setMyWorkingIds] = useState<string[]>([])
  const channelRef = useRef<RealtimeChannel | null>(null)
  const myWorkingIdsRef = useRef<string[]>([])

  useEffect(() => {
    myWorkingIdsRef.current = myWorkingIds
  }, [myWorkingIds])

  useEffect(() => {
    let active = true

    if (!APP.teams.enabled || !user?.id || !isSupabaseConfigured) {
      setTeam(null)
      setWorkingByChallenge({})
      setMyWorkingIds([])
      return
    }

    const p_event_id = eventId === 'all' || eventId === null ? null : String(eventId)
    const p_event_mode = eventId === 'all' ? 'any' : eventId === null ? 'main' : 'event'

    getMyTeam(p_event_id, p_event_mode)
      .then((res) => {
        if (!active) return
        if (res.team?.id) {
          setTeam({ id: res.team.id, name: res.team.name })
          const stored = readStoredIds(res.team.id, user.id!)
          myWorkingIdsRef.current = stored
          setMyWorkingIds(stored)
        } else {
          setTeam(null)
          setWorkingByChallenge({})
          setMyWorkingIds([])
        }
      })
      .catch(() => {
        if (!active) return
        setTeam(null)
      })

    return () => {
      active = false
    }
  }, [user?.id, eventId])

  useEffect(() => {
    if (!team?.id || !user?.id || !isSupabaseConfigured) return

    const channel = supabase.channel(`team-working-on:${team.id}`, {
      config: {
        presence: {
          key: user.id,
        },
      },
    })

    channelRef.current = channel

    const syncPresence = () => {
      try {
        const state = channel.presenceState<RawPresencePayload>()
        setWorkingByChallenge(aggregateWorkingPresenceState(state as unknown as Record<string, RawPresencePayload[]>))
      } catch {
        // ignore presence sync parse errors
      }
    }

    channel
      .on('presence', { event: 'sync' }, syncPresence)
      .subscribe(async (status) => {
        if (status === 'SUBSCRIBED') {
          try {
            await channel.track({
              user_id: user.id,
              username: user.username || 'Teammate',
              picture: user.picture ?? null,
              challenge_ids: myWorkingIdsRef.current,
              updated_at: new Date().toISOString(),
            })
          } catch {
            // ignore track error
          }
        }
      })

    return () => {
      channelRef.current = null
      void supabase.removeChannel(channel)
    }
  }, [team?.id, user?.id, user?.username, user?.picture])

  const toggleWorkingOn = useCallback(
    async (challengeId: string) => {
      if (!team?.id || !user?.id) return

      const exists = myWorkingIdsRef.current.includes(challengeId)
      const nextIds = exists
        ? myWorkingIdsRef.current.filter((id) => id !== challengeId)
        : [...myWorkingIdsRef.current, challengeId]

      myWorkingIdsRef.current = nextIds
      setMyWorkingIds(nextIds)
      writeStoredIds(team.id, user.id, nextIds)

      if (channelRef.current && typeof channelRef.current.track === 'function') {
        try {
          await channelRef.current.track({
            user_id: user.id,
            username: user.username || 'Teammate',
            picture: user.picture ?? null,
            challenge_ids: nextIds,
            updated_at: new Date().toISOString(),
          })
        } catch {
          // ignore track error
        }
      }
    },
    [team?.id, user?.id, user?.username, user?.picture]
  )

  const myWorkingSet = useMemo(() => new Set(myWorkingIds), [myWorkingIds])

  const isWorkingOn = useCallback(
    (challengeId: string) => myWorkingSet.has(challengeId),
    [myWorkingSet]
  )

  return {
    team,
    workingByChallenge,
    myWorkingSet,
    isWorkingOn,
    toggleWorkingOn,
  }
}
