import { supabase } from '@/lib/supabase/client'
import type { ClientAnnouncement } from '../types'

const client = supabase as any

export async function fetchActiveAnnouncements(): Promise<ClientAnnouncement[]> {
  try {
    const { data, error } = await client.rpc('get_active_announcements')

    if (!error && data && Array.isArray(data)) {
      return data as unknown as ClientAnnouncement[]
    }
  } catch {
    // Fallback to table query if RPC is not present
  }

  try {
    // Correct column is 'status' = 'published' (table schema does not have boolean 'is_published')
    const { data, error } = await client
      .from('announcements')
      .select('*')
      .eq('status', 'published')
      .order('created_at', { ascending: false })

    if (error) {
      return []
    }

    const now = Date.now()
    const active = ((data || []) as ClientAnnouncement[]).filter((item) => {
      if (item.starts_at && new Date(item.starts_at).getTime() > now) return false
      if (item.ends_at && new Date(item.ends_at).getTime() < now) return false
      return true
    })

    return active
  } catch {
    return []
  }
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
