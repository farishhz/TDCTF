'use client'

import React from 'react'
import { Bell } from 'lucide-react'

type NotificationBellProps = {
  notifButtonRef: React.RefObject<HTMLButtonElement>
  notifOpen: boolean
  theme: string
  unreadCount: number
  onToggle: () => void
}

export default function NotificationBell({
  notifButtonRef,
  notifOpen,
  theme,
  unreadCount,
  onToggle,
}: NotificationBellProps) {
  return (
    <div className="relative mr-2" data-tour="navbar-notifications">
      <button
        ref={notifButtonRef}
        type="button"
        className={`rounded-full p-1.5 transition-colors duration-150 hover:bg-[#d8a856]/10 ${notifOpen ? 'bg-[#d8a856]/20' : ''}`}
        title="Notifications"
        aria-label="Notifications"
        onClick={(e) => {
          e.stopPropagation()
          onToggle()
        }}
      >
        <Bell size={20} className="text-[#ffd282] hover:text-[#ffe4a0] transition-colors drop-shadow-[0_0_6px_rgba(216,168,86,0.4)]" />
      </button>

      {unreadCount > 0 && (
        <span className="absolute -top-1 -right-1 inline-flex items-center justify-center w-5 h-5 rounded-full text-[10px] font-semibold bg-red-600 text-white pointer-events-none select-none">
          {unreadCount > 99 ? '99+' : String(unreadCount)}
        </span>
      )}
    </div>
  )
}
