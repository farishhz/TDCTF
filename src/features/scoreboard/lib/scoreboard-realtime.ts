import { supabase, isSupabaseConfigured } from '@/lib/supabase/client'

/**
 * Subscribes to realtime events on the `solves` table via Supabase Realtime WebSocket.
 * Returns an unsubscribe cleanup function.
 */
export function subscribeToScoreboardUpdates(onSignal: () => void): () => void {
  if (!isSupabaseConfigured) {
    return () => {}
  }

  const channelName = `scoreboard-realtime-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
  const channel = supabase
    .channel(channelName)
    .on(
      'postgres_changes',
      { event: '*', schema: 'public', table: 'solves' },
      () => {
        onSignal()
      }
    )
    .subscribe()

  return () => {
    supabase.removeChannel(channel)
  }
}
