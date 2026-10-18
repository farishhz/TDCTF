'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import APP from '@/config'
import {
  getNotifications,
  createNotification,
  deleteNotification,
  subscribeToNotifications,
  subscribeToSolves,
} from '@/shared/lib/challenges'
import {
  getSolveSoundEnabledSetting,
  setSolveSoundEnabledSetting,
} from '@/shared/lib/settings'
import {
  getNotifSeenIds,
  addNotifSeenIds,
} from '@/lib/storage/user-state'
import { fetchActiveAnnouncements } from '@/features/announcements'
import { useAuth } from '@/shared/contexts/AuthContext'
import { useTheme } from '@/shared/contexts/ThemeContext'
import { triggerAudioDuck } from '@/shared/lib/sound'

export function useNotifications() {
  const { user } = useAuth()
  const { theme, toggleTheme } = useTheme()

  const [notifOpen, setNotifOpen] = useState(false)
  const [notifLoading, setNotifLoading] = useState(false)
  const [notifUnreadCount, setNotifUnreadCount] = useState(0)
  const [notifItems, setNotifItems] = useState<Array<{ id: string; title: string; message: string; level: string; created_at: string }>>([])
  const [notifSeenIds, setNotifSeenIds] = useState<Set<string>>(() => new Set())

  const [notifTitle, setNotifTitle] = useState('')
  const [notifMessage, setNotifMessage] = useState('')
  const [notifLevel, setNotifLevel] = useState<'info' | 'info_platform' | 'info_challenges'>('info_challenges')

  const [solveToasts, setSolveToasts] = useState<Array<{ id: string; username: string; challenge: string; isFirstBlood?: boolean; picture?: string | null; points?: number; teamName?: string | null }>>([])
  const [notifToasts, setNotifToasts] = useState<Array<{ id: string; title: string; message: string; level: string }>>([])

  const notifPanelRef = useRef<HTMLDivElement>(null)
  const notifButtonRef = useRef<HTMLButtonElement>(null)

  const [solveSoundEnabled, setSolveSoundEnabled] = useState(true)

  const mergeNotifications = useCallback((
    existing: Array<{ id: string; title: string; message: string; level: string; created_at: string }>,
    incoming: Array<{ id: string; title: string; message: string; level: string; created_at: string }>
  ) => {
    const byId = new Map<string, { id: string; title: string; message: string; level: string; created_at: string }>()
    for (const n of existing || []) byId.set(String(n.id), n)
    for (const n of incoming || []) byId.set(String(n.id), n)
    const merged = Array.from(byId.values())
    merged.sort((a, b) => {
      const ta = a.created_at ? Date.parse(a.created_at) : 0
      const tb = b.created_at ? Date.parse(b.created_at) : 0
      return tb - ta
    })
    return merged
  }, [])

  const getSeenNotifIds = useCallback(() => new Set<string>(getNotifSeenIds(user?.id || 'anon')), [user?.id])

  const markNotificationsSeen = useCallback((ids: string[]) => {
    const merged = addNotifSeenIds(user?.id || 'anon', ids)
    setNotifSeenIds(new Set(merged))
  }, [user?.id])

  useEffect(() => {
    setNotifSeenIds(getSeenNotifIds())
  }, [getSeenNotifIds])

  const markAllNotificationsRead = useCallback(async () => {
    const items = await getNotifications(50, 0)
    if (items && items.length > 0) {
      markNotificationsSeen(items.map((n: any) => n.id))
    }
    setNotifUnreadCount(0)
  }, [markNotificationsSeen])

  const markNotificationRead = useCallback((id: string) => {
    const notificationId = String(id || '').trim()
    if (!notificationId) return

    const seen = getSeenNotifIds()
    if (notifSeenIds.has(notificationId) || seen.has(notificationId)) return

    markNotificationsSeen([notificationId])
    setNotifUnreadCount((count) => Math.max(0, count - 1))
  }, [getSeenNotifIds, markNotificationsSeen, notifSeenIds])

  const openNotifPanel = useCallback(async () => {
    setNotifOpen((v) => !v)
    if (!notifOpen && user) {
      setNotifLoading(true)
      const [items, announcements] = await Promise.all([
        getNotifications(30, 0),
        fetchActiveAnnouncements().catch(() => []),
      ])

      const announcementNotifs = (announcements || [])
        .filter((a) => a.channels?.includes('notification'))
        .map((a) => ({
          id: a.id,
          title: `[${a.type.toUpperCase()}] ${a.title}`,
          message: a.short_description || a.content.slice(0, 150),
          level:
            a.type === 'maintenance' || a.type === 'warning'
              ? 'hint'
              : a.type === 'event'
              ? 'info_challenges'
              : 'info_platform',
          created_at: a.starts_at || a.created_at,
        }))

      const allItems = [...(items || []), ...announcementNotifs]
      setNotifItems((prev) => mergeNotifications(prev, allItems as any))
      setNotifLoading(false)
    }
  }, [notifOpen, user, mergeNotifications])

  const handleSendNotif = useCallback(async () => {
    if (!notifTitle.trim() || !notifMessage.trim()) return
    // Capture values before clearing
    const title = notifTitle.trim()
    const message = notifMessage.trim()
    const level = notifLevel
    try {
      const newId = await createNotification(title, message, level)
      setNotifTitle('')
      setNotifMessage('')
      // Optimistically add with the real database UUID
      if (newId) {
        setNotifItems(prev => [{
          id: String(newId),
          title,
          message,
          level,
          created_at: new Date().toISOString()
        }, ...prev])
      }
    } catch (err) {
      console.warn('Failed to create notification', err)
    }
  }, [notifTitle, notifMessage, notifLevel])

  const handleDeleteNotif = useCallback(async (id: string) => {
    try {
      await deleteNotification(id)
      setNotifItems(prev => prev.filter(n => n.id !== id))
      const seen = getSeenNotifIds()
      if (!seen.has(id)) {
        setNotifUnreadCount(prev => Math.max(0, prev - 1))
      }
    } catch (err) {
      console.warn('Failed to delete notification', err)
    }
  }, [getSeenNotifIds])

  const dismissSolveNotif = useCallback((toastId?: string) => {
    if (toastId) {
      setSolveToasts(prev => prev.filter(t => t.id !== toastId))
    } else {
      setSolveToasts([])
    }
  }, [])

  const dismissNotifToast = useCallback((toastId?: string) => {
    if (toastId) {
      setNotifToasts(prev => prev.filter(t => t.id !== toastId))
    } else {
      setNotifToasts([])
    }
  }, [])

  const isNotifRead = useCallback((id: string) => {
    if (notifSeenIds.has(id)) return true
    const seen = getSeenNotifIds()
    return seen.has(id)
  }, [getSeenNotifIds, notifSeenIds])

  const getLevelBadgeClass = (level: string) => {
    switch (level) {
      case 'info_platform':
        return 'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300'
      case 'info_challenges':
        return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300'
      case 'hint':
        return 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300'
      default:
        return 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300'
    }
  }

  // Effect for forcing dark mode (Temporary feature from previous edit)
  useEffect(() => {
    if (theme === 'light') {
      toggleTheme()
    }
  }, [theme, toggleTheme])

  // Load notification sound setting
  useEffect(() => {
    if (typeof window === 'undefined') return
    try {
      setSolveSoundEnabled(getSolveSoundEnabledSetting())
    } catch { }
  }, [])

  // Persist notification sound setting
  useEffect(() => {
    if (typeof window === 'undefined') return
    try {
      setSolveSoundEnabledSetting(solveSoundEnabled)
    } catch { }
  }, [solveSoundEnabled])

  // Real-time notifications subscription
  useEffect(() => {
    if (!user) return
    const unsubscribe = subscribeToNotifications(async (payload) => {
      const id = payload.id || `realtime-${payload.created_at}-${payload.title}`

      // Check if payload from Supabase Realtime is empty (RLS issue)
      const isEmptyPayload = !payload.message && payload.title === 'Notification'

      let notifData = {
        id,
        title: payload.title,
        message: payload.message,
        level: payload.level,
        created_at: payload.created_at,
      }

      // If payload was empty, re-fetch latest from database to get actual content
      if (isEmptyPayload) {
        try {
          const items = await getNotifications(1, 0)
          if (items && items.length > 0) {
            const latest = items[0] as any
            notifData = {
              id: latest.id || id,
              title: latest.title || 'Notification',
              message: latest.message || '',
              level: latest.level || 'info',
              created_at: latest.created_at || new Date().toISOString(),
            }
          }
        } catch {
          // If fetch fails, keep the fallback data
        }
      }

      // Dedup: skip if this notification ID already exists (from optimistic update)
      setNotifItems(prev => {
        if (prev.some(n => n.id === notifData.id)) return prev
        return [notifData, ...prev]
      })

      const toastId = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
      setNotifToasts(prev => [...prev, { id: toastId, title: notifData.title, message: notifData.message, level: notifData.level }])
      setTimeout(() => setNotifToasts(prev => prev.filter(t => t.id !== toastId)), 15000)

      try {
        triggerAudioDuck(2800)
        const audio = new Audio('/sounds/notif.mp3')
        audio.volume = 0.5
        audio.play()
      } catch { }

      const seen = getSeenNotifIds()
      if (!seen.has(notifData.id)) {
        setNotifUnreadCount(prev => prev + 1)
      }
    })
    return () => {
      unsubscribe()
    }
  }, [user, getSeenNotifIds])

  // Initial unread count fetch (including active announcement notifications)
  useEffect(() => {
    if (!user) {
      setNotifUnreadCount(0)
      return
    }
    ;(async () => {
      try {
        const [items, announcements] = await Promise.all([
          getNotifications(50, 0),
          fetchActiveAnnouncements().catch(() => []),
        ])

        const announcementNotifs = (announcements || [])
          .filter((a) => a.channels?.includes('notification'))
          .map((a) => ({
            id: a.id,
            title: `[${a.type.toUpperCase()}] ${a.title}`,
            message: a.short_description || a.content.slice(0, 150),
            level:
              a.type === 'maintenance' || a.type === 'warning'
                ? 'hint'
                : a.type === 'event'
                ? 'info_challenges'
                : 'info_platform',
            created_at: a.starts_at || a.created_at,
          }))

        const allItems = mergeNotifications(items || [], announcementNotifs as any)
        setNotifItems(allItems)
        const seen = getSeenNotifIds()
        const unread = allItems.filter((n: any) => !seen.has(n.id)).length
        setNotifUnreadCount(unread)
      } catch {}
    })()
  }, [user, getSeenNotifIds, mergeNotifications])

  // Real-time solves subscription
  useEffect(() => {
    if (!user || !APP.notifSolves) return;
    const unsubscribe = subscribeToSolves(({ username, challenge, isFirstBlood, picture, points, teamName }) => {
      const toastId = `solve-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
      setSolveToasts(prev => [...prev, { id: toastId, username, challenge, isFirstBlood, picture, points, teamName }])

      if (solveSoundEnabled && (isFirstBlood || username !== user.username)) {
        try {
          triggerAudioDuck(isFirstBlood ? 3800 : 2800)
          const soundFile = isFirstBlood ? '/sounds/first-blood.mp3' : '/sounds/notif_solves.mp3';
          const audio = new Audio(soundFile)
          audio.volume = isFirstBlood ? 0.6 : 0.5
          audio.play()
        } catch { }
      }

      setTimeout(() => {
        setSolveToasts(prev => prev.filter(t => t.id !== toastId))
      }, 12000)
    })
    return () => {
      unsubscribe()
    }
  }, [user, solveSoundEnabled])

  // Test solve notification listener for admin / development testing
  useEffect(() => {
    const handleTestSolve = (event: Event) => {
      const customEvent = event as CustomEvent<{
        username?: string
        challenge?: string
        isFirstBlood?: boolean
        picture?: string | null
        points?: number
        teamName?: string | null
        playSound?: boolean
      }>
      const detail = customEvent.detail || {}
      const toastId = `solve-test-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
      const isFirstBlood = Boolean(detail.isFirstBlood)
      const username = detail.username || (isFirstBlood ? 'ZeroDayHunter' : 'CyberPhantom')
      const challenge = detail.challenge || (isFirstBlood ? 'Kernel Memory Corruption' : 'Binary Exploitation 101')
      const points = detail.points ?? (isFirstBlood ? 500 : 250)
      const teamName = detail.teamName ?? (isFirstBlood ? 'BloodHounds' : 'GhostSec')
      const picture = detail.picture ?? null

      setSolveToasts(prev => [...prev, { id: toastId, username, challenge, isFirstBlood, picture, points, teamName }])

      if (detail.playSound !== false) {
        try {
          triggerAudioDuck(isFirstBlood ? 3800 : 2800)
          const soundFile = isFirstBlood ? '/sounds/first-blood.mp3' : '/sounds/notif_solves.mp3'
          const audio = new Audio(soundFile)
          audio.volume = isFirstBlood ? 0.65 : 0.55
          audio.play().catch(() => {})
        } catch {}
      }

      setTimeout(() => {
        setSolveToasts(prev => prev.filter(t => t.id !== toastId))
      }, 12000)
    }

    const handleTestGeneral = (e: Event) => {
      const detail = (e as CustomEvent<{
        title: string
        message: string
        level: string
        playSound?: boolean
      }>).detail
      if (!detail) return

      const toastId = `toast-test-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
      setNotifToasts(prev => [
        ...prev,
        {
          id: toastId,
          title: detail.title || 'Notification',
          message: detail.message || '',
          level: detail.level || 'info',
        },
      ])

      if (detail.playSound !== false) {
        try {
          triggerAudioDuck(2800)
          const soundFile = detail.level === 'warning' ? '/sounds/tasks_incorect.mp3' : '/sounds/notif.mp3'
          const audio = new Audio(soundFile)
          audio.volume = 0.5
          audio.play().catch(() => {
            const fallback = new Audio('/sounds/notif.mp3')
            fallback.volume = 0.5
            fallback.play().catch(() => {})
          })
        } catch {}
      }

      setTimeout(() => {
        setNotifToasts(prev => prev.filter(t => t.id !== toastId))
      }, 12000)
    }

    window.addEventListener('tdctf:test-solve-toast', handleTestSolve)
    window.addEventListener('tdctf:test-general-toast', handleTestGeneral)
    return () => {
      window.removeEventListener('tdctf:test-solve-toast', handleTestSolve)
      window.removeEventListener('tdctf:test-general-toast', handleTestGeneral)
    }
  }, [])


  return {
    notifOpen,
    setNotifOpen,
    notifLoading,
    notifUnreadCount,
    notifItems,
    notifTitle,
    setNotifTitle,
    notifMessage,
    setNotifMessage,
    notifLevel,
    setNotifLevel,
    solveToasts,
    notifToasts,
    solveSoundEnabled,
    setSolveSoundEnabled,
    notifPanelRef,
    notifButtonRef,
    markAllNotificationsRead,
    markNotificationRead,
    openNotifPanel,
    handleSendNotif,
    handleDeleteNotif,
    dismissSolveNotif,
    dismissNotifToast,
    isNotifRead,
    getLevelBadgeClass,
  }
}
