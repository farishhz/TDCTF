'use client'

import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { Bell, Check, Plus, Loader2, X, Megaphone, Settings2, Trash2, Calendar, Clock, CalendarClock } from 'lucide-react'
import { Switch, Button, Input, Textarea, Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/shared/ui'
import { cn, formatRelativeDate } from '@/shared/lib/utils'
import { createScheduledJob, getScheduledJobs, deleteScheduledJob } from '@/shared/lib'
import { formatJakartaDate } from '@/features/admin/audit-logs/lib/audit-log-utils'
import NotificationItem from './NotificationItem'

function formatNotificationText(content: string) {
  return content
    .replace(/```[\s\S]*?```/g, (match) => match.slice(3, -3))
    .replace(/`([^`]+)`/g, '$1')
    .replace(/!\[(.*?)\]\((.*?)\)/g, '$1')
    .replace(/\[(.*?)\]\((.*?)\)/g, '$1')
    .replace(/^\s{0,3}#{1,6}\s+/gm, '')
    .replace(/^\s{0,3}>\s?/gm, '')
    .replace(/^\s*[-*+]\s+/gm, '')
    .replace(/(\*\*|__)(.*?)\1/g, '$2')
    .replace(/(\*|_)(.*?)\1/g, '$2')
    .replace(/~~(.*?)~~/g, '$1')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

type NotificationPanelProps = {
  theme: string
  notifPanelRef: React.RefObject<HTMLDivElement>
  setNotifOpen: (open: boolean) => void
  markAllNotificationsRead: () => void
  markNotificationRead: (id: string) => void
  solveSoundEnabled: boolean
  setSolveSoundEnabled: (enabled: boolean) => void
  globalAdminStatus: boolean
  notifTitle: string
  setNotifTitle: (title: string) => void
  notifMessage: string
  setNotifMessage: (message: string) => void
  notifLevel: 'info' | 'info_platform' | 'info_challenges'
  setNotifLevel: (level: 'info' | 'info_platform' | 'info_challenges') => void
  handleSendNotif: () => void
  notifLoading: boolean
  notifItems: Array<{ id: string; title: string; message: string; level: string; created_at: string }>
  isNotifRead: (id: string) => boolean
  getLevelBadgeClass: (level: string) => string
  handleDeleteNotif: (id: string) => void
}

function toDatetimeLocalValue(date: Date): string {
  const offset = date.getTimezoneOffset()
  const local = new Date(date.getTime() - offset * 60000)
  return local.toISOString().slice(0, 16)
}

function oneHourLater(): string {
  const d = new Date()
  d.setHours(d.getHours() + 1)
  return toDatetimeLocalValue(d)
}

export default function NotificationPanel({
  theme,
  notifPanelRef,
  setNotifOpen,
  markAllNotificationsRead,
  markNotificationRead,
  solveSoundEnabled,
  setSolveSoundEnabled,
  globalAdminStatus,
  notifTitle,
  setNotifTitle,
  notifMessage,
  setNotifMessage,
  notifLevel,
  setNotifLevel,
  handleSendNotif,
  notifLoading,
  notifItems,
  isNotifRead,
  getLevelBadgeClass,
  handleDeleteNotif,
}: NotificationPanelProps) {
  const [activeTab, setActiveTab] = useState<'notifications' | 'admin'>(
    globalAdminStatus ? 'notifications' : 'notifications'
  )

  const [explicitExpanded, setExplicitExpanded] = useState<Record<string, boolean>>({})
  const [scheduleMode, setScheduleMode] = useState(false)
  const [scheduledAt, setScheduledAt] = useState(oneHourLater())
  const [scheduledItems, setScheduledItems] = useState<Array<{ id: string; scheduled_at: string; title: string; message: string; level: string; payload: any }>>([])
  const [scheduleLoading, setScheduleLoading] = useState(false)
  const [sending, setSending] = useState(false)

  useEffect(() => {
    if (activeTab !== 'admin' || !globalAdminStatus) return
    const loadScheduled = async () => {
      const all = await getScheduledJobs('pending', 100)
      const notifJobs = (all || []).filter((j: any) => j.job_type === 'notification')
      setScheduledItems(notifJobs.map((j: any) => ({
        id: j.id,
        scheduled_at: j.scheduled_at,
        title: j.payload?.title || '',
        message: j.payload?.message || '',
        level: j.payload?.level || 'info',
        payload: j.payload,
      })))
    }
    loadScheduled()
  }, [activeTab, globalAdminStatus])

  const isItemExpanded = (id: string, isRead: boolean) => {
    if (explicitExpanded[id] !== undefined) {
      return explicitExpanded[id]
    }
    return !isRead
  }

  const handleNotifClick = (id: string, isRead: boolean) => {
    markNotificationRead(id)
    const currentlyExpanded = isItemExpanded(id, isRead)
    setExplicitExpanded((prev) => ({
      ...prev,
      [id]: !currentlyExpanded,
    }))
  }

  const handleScheduleNotif = async () => {
    if (!notifTitle.trim() || !notifMessage.trim()) return
    if (!scheduledAt) return
    setSending(true)
    try {
      const title = notifTitle.trim()
      const message = notifMessage.trim()
      const level = notifLevel
      const jobId = await createScheduledJob(
        'notification',
        new Date(scheduledAt).toISOString(),
        null,
        { title, message, level }
      )
      if (jobId) {
        toast.success(`Notification scheduled for ${formatJakartaDate(scheduledAt)}`)
        setNotifTitle('')
        setNotifMessage('')
        setScheduleMode(false)
        // Refresh scheduled list
        const all = await getScheduledJobs('pending', 100)
        const notifJobs = (all || []).filter((j: any) => j.job_type === 'notification')
        setScheduledItems(notifJobs.map((j: any) => ({
          id: j.id,
          scheduled_at: j.scheduled_at,
          title: j.payload?.title || '',
          message: j.payload?.message || '',
          level: j.payload?.level || 'info',
          payload: j.payload,
        })))
      }
    } catch (err: any) {
      toast.error(err?.message || 'Failed to schedule notification')
    } finally {
      setSending(false)
    }
  }

  const handleDeleteScheduled = async (jobId: string) => {
    setScheduleLoading(true)
    try {
      const ok = await deleteScheduledJob(jobId)
      if (ok) {
        toast.success('Scheduled notification cancelled')
        setScheduledItems(prev => prev.filter(s => s.id !== jobId))
      }
    } catch {
      toast.error('Failed to delete scheduled notification')
    } finally {
      setScheduleLoading(false)
    }
  }

  const groupedNotifs = React.useMemo(() => {
    const now = new Date()
    const todayStr = now.toDateString()
    const yesterdayDate = new Date(now)
    yesterdayDate.setDate(yesterdayDate.getDate() - 1)
    const yesterdayStr = yesterdayDate.toDateString()

    const groups: Record<string, typeof notifItems> = {
      Today: [],
      Yesterday: [],
      Earlier: []
    }

    notifItems.forEach(n => {
      const d = new Date(n.created_at).toDateString()
      if (d === todayStr) groups.Today.push(n)
      else if (d === yesterdayStr) groups.Yesterday.push(n)
      else groups.Earlier.push(n)
    })

    return groups
  }, [notifItems])

  return (
    <>
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        onClick={() => setNotifOpen(false)}
        className="fixed inset-0 bg-black/30 backdrop-blur-[1px] z-[50]"
      />

      {/* Drawer */}
      <motion.div
        ref={notifPanelRef}
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        style={{ willChange: 'transform' }}
        className={`fixed right-0 top-0 h-full w-full sm:w-[420px] shadow-[-12px_0_45px_rgba(0,0,0,0.85)] border-l flex flex-col z-[51] relative overflow-hidden
          ${theme === 'dark' ? 'bg-[#080503]/98 border-[#d8a856]/25 text-[#f3e7cb]' : 'bg-[#120a05]/98 border-[#d8a856]/30 text-[#f3e7cb]'}
        `}
      >
        {/* Subtle Watermark Wheel Emblem in background */}
        <div
          className="absolute -bottom-16 -right-16 w-80 h-80 pointer-events-none opacity-[0.04] bg-contain bg-no-repeat bg-center select-none"
          style={{ backgroundImage: `url('/assets/wheel-emblem-Ck8lZNVB.webp')` }}
        />
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#ffd282]/50 to-transparent pointer-events-none z-10" />

        {/* Header Section */}
        <div className="pt-6 px-5 pb-3 border-b border-[#d8a856]/20 bg-[#080503]/60 relative z-10">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-lg bg-[#ffd282]/10 border border-[#d8a856]/30 text-[#ffd282] shadow-[0_0_12px_rgba(255,210,130,0.15)]">
                <Bell size={18} />
              </div>
              <div>
                <h2 className="text-base font-cinzel font-bold tracking-wider text-[#ffd282]">Notifikasi</h2>
                <p className="text-[10px] text-[#a9927d] tracking-widest uppercase">Warta Khayalan & Pengumuman</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={markAllNotificationsRead}
                className="text-[10px] font-bold uppercase tracking-wider text-[#ffd282] bg-[#ffd282]/10 hover:bg-[#ffd282]/20 border border-[#d8a856]/30 px-2.5 py-1.5 rounded transition-all shadow-[0_0_8px_rgba(255,210,130,0.1)]"
                title="Tandai semua telah dibaca"
              >
                Tandai dibaca
              </button>
              <button
                onClick={() => setNotifOpen(false)}
                className="p-1.5 rounded text-[#a9927d] hover:text-[#ffd282] hover:bg-[#ffd282]/10 transition-all border border-transparent hover:border-[#d8a856]/20"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Admin Tabs */}
          {globalAdminStatus && (
            <div className="flex items-center gap-6 px-1 border-b border-[#d8a856]/15">
              <button
                onClick={() => setActiveTab('notifications')}
                className={`pb-2 text-xs font-semibold tracking-wider uppercase transition-all relative font-cinzel
                  ${activeTab === 'notifications'
                    ? 'text-[#ffd282]'
                    : 'text-[#a9927d] hover:text-[#ffd282]/80'}
                `}
              >
                Pemberitahuan
                {activeTab === 'notifications' && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#ffd282] to-transparent rounded-full shadow-[0_0_8px_rgba(255,210,130,0.8)]" />
                )}
              </button>
              <button
                onClick={() => setActiveTab('admin')}
                className={`pb-2 text-xs font-semibold tracking-wider uppercase transition-all relative font-cinzel
                  ${activeTab === 'admin'
                    ? 'text-[#ffd282]'
                    : 'text-[#a9927d] hover:text-[#ffd282]/80'}
                `}
              >
                Admin Panel
                {activeTab === 'admin' && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#ffd282] to-transparent rounded-full shadow-[0_0_8px_rgba(255,210,130,0.8)]" />
                )}
              </button>
            </div>
          )}

          {!globalAdminStatus && (
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#a9927d]">Aktivitas Terkini</span>
            </div>
          )}
        </div>

        {/* Global Settings */}
        <div className="px-5 py-2.5 border-b border-[#d8a856]/15 flex items-center justify-between bg-[#140c06]/60 relative z-10">
          <div className="flex items-center gap-2">
            <Megaphone size={13} className="text-[#ffd282]" />
            <span className="text-xs font-medium text-[#e4d4ba]">Suara Penyelesaian</span>
          </div>
          <Switch
            checked={solveSoundEnabled}
            onCheckedChange={setSolveSoundEnabled}
            className="scale-75 origin-right"
          />
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto scrollbar-hide">
          {activeTab === 'notifications' ? (
            <div key="notifs" className="p-3 flex flex-col gap-1">
              {notifLoading ? (
                <div className="flex flex-col items-center justify-center py-20 gap-3 text-[#a9927d]">
                  <Loader2 size={24} className="animate-spin text-[#ffd282]" />
                  <span className="text-xs font-medium font-cinzel tracking-wider text-[#ffd282]/80">Memuat warta...</span>
                </div>
              ) : notifItems.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-24 gap-4 opacity-40 text-[#a9927d]">
                  <Bell size={40} strokeWidth={1} className="text-[#ffd282]" />
                  <p className="text-xs font-medium font-cinzel tracking-wider">Belum ada warta baru</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {(['Today', 'Yesterday', 'Earlier'] as const).map(group => {
                    if (groupedNotifs[group].length === 0) return null
                    const groupLabel = group === 'Today' ? 'Hari Ini' : group === 'Yesterday' ? 'Kemarin' : 'Sebelumnya'
                    return (
                      <div key={group} className="flex flex-col gap-1.5">
                        <h3 className="px-3 text-[10px] font-bold font-cinzel tracking-widest text-[#d8a856]/80 uppercase">
                          {groupLabel}
                        </h3>
                        {groupedNotifs[group].map((n) => {
                          const isRead = isNotifRead(n.id)
                          return (
                            <NotificationItem
                              key={n.id}
                              notification={n}
                              isRead={isRead}
                              theme={theme}
                              globalAdminStatus={globalAdminStatus}
                              getLevelBadgeClass={getLevelBadgeClass}
                              isExpanded={isItemExpanded(n.id, isRead)}
                              onClick={() => handleNotifClick(n.id, isRead)}
                            />
                          )
                        })}
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          ) : (
            <div key="admin" className="p-5 space-y-6">
              {/* Broadcast Form */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Plus size={14} className="text-[#ffd282]" />
                  <h3 className="text-[10px] font-bold uppercase tracking-widest text-[#ffd282] font-cinzel">Siarkan Warta Baru</h3>
                </div>
                <div className="space-y-2">
                  <Input
                    value={notifTitle}
                    onChange={(e) => setNotifTitle(e.target.value)}
                    placeholder="Judul Pengumuman"
                    className="h-10 text-sm bg-[#120a05] border-[#d8a856]/30 text-[#f3e7cb] placeholder:text-[#a9927d]/60 focus:border-[#ffd282]"
                  />
                  <Textarea
                    value={notifMessage}
                    onChange={(e) => setNotifMessage(e.target.value)}
                    placeholder="Isi pesan warta..."
                    className="min-h-[80px] resize-y text-sm bg-[#120a05] border-[#d8a856]/30 text-[#f3e7cb] placeholder:text-[#a9927d]/60 focus:border-[#ffd282]"
                    rows={2}
                  />
                  <div className="flex items-center justify-between gap-3 pt-1">
                    <Select
                      value={notifLevel}
                      onValueChange={(value) => setNotifLevel(value as any)}
                    >
                      <SelectTrigger className="h-9 w-36 text-xs px-3 bg-[#120a05] border-[#d8a856]/30 text-[#ffd282]">
                        <SelectValue placeholder="Broadcast Type" />
                      </SelectTrigger>
                      <SelectContent className="!z-[999] bg-[#0c0704] border-[#d8a856]/40 text-[#f3e7cb]">
                        <SelectItem value="info">Siaran Umum</SelectItem>
                        <SelectItem value="info_platform">Sistem</SelectItem>
                        <SelectItem value="info_challenges">Tantangan</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button
                      onClick={scheduleMode ? handleScheduleNotif : handleSendNotif}
                      size="sm"
                      className="px-5 font-bold uppercase tracking-wider text-[10px] bg-gradient-to-r from-[#ffd282] to-[#e7a83e] text-black hover:brightness-110 shadow-[0_0_12px_rgba(255,210,130,0.3)] border-none"
                      disabled={sending || (!notifTitle.trim() || !notifMessage.trim())}
                    >
                      {sending ? 'Menjadwalkan...' : scheduleMode ? 'Jadwalkan' : 'Kirim'}
                    </Button>
                  </div>

                  {/* Schedule Toggle */}
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-xs text-[#a9927d] flex items-center gap-1.5">
                      <Clock className="size-3 text-[#ffd282]" />
                      Kirim terjadwal
                    </span>
                    <Switch
                      checked={scheduleMode}
                      onCheckedChange={setScheduleMode}
                      className="scale-75 origin-right"
                    />
                  </div>

                  {scheduleMode && (
                    <div className="space-y-1.5 pt-1">
                      <div className="flex items-center gap-2">
                        <Calendar className="size-3 text-[#ffd282]" />
                        <span className="text-[10px] font-bold uppercase tracking-widest text-[#a9927d]">Waktu Siar</span>
                      </div>
                      <Input
                        type="datetime-local"
                        value={scheduledAt}
                        onChange={(e) => setScheduledAt(e.target.value)}
                        className="h-9 text-sm bg-[#120a05] border-[#d8a856]/30 text-[#f3e7cb]"
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* Scheduled Section */}
              {scheduledItems.length > 0 && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <CalendarClock size={14} className="text-[#ffd282]" />
                      <h3 className="text-[10px] font-bold uppercase tracking-widest text-[#ffd282] font-cinzel">Terjadwal</h3>
                    </div>
                    <span className="text-[9px] font-bold text-[#ffd282] bg-[#ffd282]/10 border border-[#d8a856]/30 px-2 py-0.5 rounded uppercase">
                      {scheduledItems.length} Menunggu
                    </span>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    {scheduledItems.map((s) => (
                      <div
                        key={s.id}
                        className="p-3 rounded border text-xs space-y-1 bg-[#120a05]/80 border-[#d8a856]/25 text-[#f3e7cb]"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0 flex-1">
                            <p className="font-semibold truncate text-[#ffd282]">{s.title}</p>
                            <p className="text-[#a9927d] line-clamp-1">{s.message}</p>
                            <p className="text-[10px] text-[#e7a83e] mt-1 flex items-center gap-1 font-mono">
                              <Calendar className="size-3" />
                              {formatJakartaDate(s.scheduled_at)}
                            </p>
                          </div>
                          <button
                            onClick={() => handleDeleteScheduled(s.id)}
                            disabled={scheduleLoading}
                            className="p-1 rounded text-[#a9927d] hover:text-red-400 hover:bg-red-500/10 transition-all shrink-0"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Recent History List */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Calendar size={14} className="text-[#d8a856]" />
                    <h3 className="text-[10px] font-bold uppercase tracking-widest text-[#a9927d] font-cinzel">Riwayat Siaran</h3>
                  </div>
                  <span className="text-[9px] font-bold text-[#ffd282] bg-[#ffd282]/10 border border-[#d8a856]/30 px-2 py-0.5 rounded uppercase">
                    {notifItems.length} Terkirim
                  </span>
                </div>

                <div className="flex flex-col gap-1.5">
                  {notifItems.map((n) => (
                    <NotificationItem
                      key={n.id}
                      notification={n}
                      isRead={true}
                      theme={theme}
                      globalAdminStatus={globalAdminStatus}
                      getLevelBadgeClass={getLevelBadgeClass}
                      onDelete={handleDeleteNotif}
                      isExpanded={explicitExpanded[n.id] === true}
                      onClick={() => setExplicitExpanded(prev => ({
                        ...prev,
                        [n.id]: !prev[n.id],
                      }))}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </motion.div>

      {/* Detail Modal removed in favor of inline accordion UX */}
    </>
  )
}
