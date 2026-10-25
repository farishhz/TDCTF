'use client'

import React, { useEffect, useState, useRef, useCallback } from 'react'
import { usePathname, useSearchParams } from 'next/navigation'
import { useAuth } from '@/shared/contexts'
import { getEvents, getAllMyEventMemberships } from '@/features/events/services/event.service'
import { getSelectedEventSetting } from '@/shared/lib/settings'
import type { Event } from '@/shared/types'
import CompetitionEndModal from './CompetitionEndModal'

export default function CompetitionEndNotifier() {
  const { user, loading: authLoading } = useAuth()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const [events, setEvents] = useState<Event[]>([])
  const [memberEventIds, setMemberEventIds] = useState<Set<string>>(new Set())
  const [modalEvent, setModalEvent] = useState<Event | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const activeTimersRef = useRef<Map<string, ReturnType<typeof setTimeout>>>(new Map())

  // Fetch events list
  const refreshEventsList = useCallback(async () => {
    try {
      const data = await getEvents()
      setEvents(data || [])
    } catch {
      setEvents([])
    }
  }, [])

  // Fetch memberships for logged in user
  const refreshMemberships = useCallback(async () => {
    if (!user) {
      setMemberEventIds(new Set())
      return
    }

    try {
      const memberships = await getAllMyEventMemberships()
      const approvedIds = new Set<string>()
      memberships.forEach((m) => {
        if (m.is_member) {
          approvedIds.add(String(m.event_id))
        }
      })
      setMemberEventIds(approvedIds)
    } catch {
      setMemberEventIds(new Set())
    }
  }, [user])

  useEffect(() => {
    void refreshEventsList()
  }, [refreshEventsList])

  useEffect(() => {
    if (!authLoading) {
      void refreshMemberships()
    }
  }, [authLoading, user, refreshMemberships])

  // Evaluator function: determine if an event's freeze/end modal should trigger
  const evaluateEvents = useCallback(() => {
    if (typeof window === 'undefined' || events.length === 0) return

    const now = Date.now()
    const isScoreboard = pathname === '/scoreboard' || pathname.startsWith('/scoreboard/')

    // Determine currently selected event on scoreboard if on scoreboard page
    let activeScoreboardEventId: string | null = null
    if (isScoreboard) {
      const paramEvent = searchParams.get('event')
      if (paramEvent && paramEvent !== 'all' && paramEvent !== 'main') {
        activeScoreboardEventId = String(paramEvent)
      } else {
        const stored = getSelectedEventSetting()
        if (stored && stored !== 'all' && stored !== 'main') {
          activeScoreboardEventId = String(stored)
        }
      }
    }

    // Clear existing scheduled timers before re-evaluating
    activeTimersRef.current.forEach((timer) => clearTimeout(timer))
    activeTimersRef.current.clear()

    // Check each competition event
    for (const evt of events) {
      // Must be a competition event with end_time
      if (evt.event_mode === 'practice' || !evt.end_time) continue

      const endMs = new Date(evt.end_time).getTime()
      if (isNaN(endMs)) continue

      const evtId = String(evt.id)
      const isMember = memberEventIds.has(evtId)
      const isViewingThisScoreboard = isScoreboard && (
        activeScoreboardEventId === evtId ||
        (!activeScoreboardEventId && !evt.is_team_event) // default single-event view fallback
      )

      // Strict user rule:
      // Participant -> notified on ANY page
      // Non-participant -> ONLY notified if currently viewing the scoreboard for this event
      if (!isMember && !isViewingThisScoreboard) {
        continue
      }

      const storageKey = `tdctf_event_ended_notified_${evtId}`
      const hasBeenNotified = localStorage.getItem(storageKey) === 'true'

      const diff = endMs - now

      if (diff <= 0) {
        // Event is already finished
        if (!hasBeenNotified) {
          // If within 7 days of ending, or user actively visited scoreboard of this event
          const endedRecently = (now - endMs) <= 7 * 24 * 60 * 60 * 1000
          if (endedRecently || isViewingThisScoreboard) {
            setModalEvent(evt)
            setIsModalOpen(true)
            localStorage.setItem(storageKey, 'true')

            // Dispatch global event so scoreboard components can update instantly
            window.dispatchEvent(new CustomEvent('tdctf:event-frozen', { detail: { eventId: evt.id } }))
            break // Show one modal at a time
          }
        }
      } else if (diff > 0 && diff <= 24 * 60 * 60 * 1000) {
        // Event ends in the future within the next 24 hours: set precision timer
        const timer = setTimeout(() => {
          const alreadyNotified = localStorage.getItem(storageKey) === 'true'
          if (!alreadyNotified) {
            setModalEvent(evt)
            setIsModalOpen(true)
            localStorage.setItem(storageKey, 'true')

            // Dispatch global freeze notification
            window.dispatchEvent(new CustomEvent('tdctf:event-frozen', { detail: { eventId: evt.id } }))
          }
        }, diff)

        activeTimersRef.current.set(evtId, timer)
      }
    }
  }, [events, memberEventIds, pathname, searchParams])

  // Run evaluation whenever events, memberships, or active page routes change
  useEffect(() => {
    evaluateEvents()
    const timers = activeTimersRef.current

    return () => {
      timers.forEach((timer) => clearTimeout(timer))
      timers.clear()
    }
  }, [evaluateEvents])

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false)
  }, [])

  return (
    <CompetitionEndModal
      event={modalEvent}
      isOpen={isModalOpen}
      onClose={handleCloseModal}
      autoCloseDuration={8000}
    />
  )
}
