import { supabase } from '@/lib/supabase/client'
import type { ClientAnnouncement } from '../types'

const client = supabase as any

let activeAnnouncementsPromise: Promise<ClientAnnouncement[]> | null = null

export async function fetchActiveAnnouncements(): Promise<ClientAnnouncement[]> {
  if (activeAnnouncementsPromise) {
    return activeAnnouncementsPromise
  }

  activeAnnouncementsPromise = (async () => {
    try {
      // Query published announcements directly (get_active_announcements RPC is not in schema)
      const { data, error } = await client
        .from('announcements')
        .select('*')
        .eq('status', 'published')
        .order('created_at', { ascending: false })

      if (error) {
        return []
      }

      const now = Date.now()
      return ((data || []) as ClientAnnouncement[]).filter((item) => {
        if (item.starts_at && new Date(item.starts_at).getTime() > now) return false
        if (item.ends_at && new Date(item.ends_at).getTime() < now) return false
        return true
      })
    } catch {
      return []
    } finally {
      activeAnnouncementsPromise = null
    }
  })()

  return activeAnnouncementsPromise
}

export async function recordInteraction(
  announcementId: string,
  action: 'view' | 'read' | 'dismiss'
): Promise<boolean> {
  const { data, error } = await client.rpc('record_announcement_interaction', {
    p_announcement_id: announcementId,
    p_action: action,
  })

  if (error) {
    console.warn('Error recording announcement interaction:', error)
    return false
  }

  return !!data
}

export function subscribeToRealtimeAnnouncements(onUpdate: () => void) {
  const channelName = `public:announcements:${Date.now()}_${Math.random().toString(36).substring(2, 7)}`
  const channel = supabase
    .channel(channelName)
    .on(
      'postgres_changes',
      { event: '*', schema: 'public', table: 'announcements' },
      () => {
        onUpdate()
      }
    )
    .subscribe()

  return () => {
    void supabase.removeChannel(channel)
  }
}
