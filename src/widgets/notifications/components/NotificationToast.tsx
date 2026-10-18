import { X, Megaphone, Server, Flag, Skull, Lightbulb, ShieldAlert } from 'lucide-react'
import { cn } from '@/shared/lib/utils'
import ImageWithFallback from '@/shared/components/ImageWithFallback'

function getNotificationFrameConfig(level: string) {
  switch (level) {
    case 'hint':
      return {
        src: '/assets/notifikasi/hint.webp',
        alt: 'Hint Notification Frame',
        dropShadow: 'drop-shadow-[0_14px_36px_rgba(245,158,11,0.38)]',
        aura: 'bg-amber-500/10',
        Icon: Lightbulb,
        iconRing: 'bg-gradient-to-tr from-amber-400 via-yellow-500 to-amber-600 shadow-[0_0_12px_rgba(245,158,11,0.7)]',
        iconBg: 'bg-gradient-to-b from-amber-600 to-amber-950',
        badge: 'HINT',
        badgeClass: 'bg-gradient-to-r from-amber-600 via-yellow-600 to-amber-700 border border-amber-400/40 text-white shadow-[0_0_8px_rgba(245,158,11,0.6)]',
        progressBar: 'bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-600 shadow-[0_0_8px_rgba(245,158,11,0.9)]',
        trackBg: 'bg-amber-950/60',
      }
    case 'info_challenges':
      return {
        src: '/assets/notifikasi/info_challenges.webp',
        alt: 'Challenge Notification Frame',
        dropShadow: 'drop-shadow-[0_14px_36px_rgba(14,165,233,0.38)]',
        aura: 'bg-sky-500/10',
        Icon: Flag,
        iconRing: 'bg-gradient-to-tr from-sky-400 via-blue-500 to-cyan-400 shadow-[0_0_12px_rgba(14,165,233,0.7)]',
        iconBg: 'bg-gradient-to-b from-blue-600 to-slate-950',
        badge: 'CHALLENGE',
        badgeClass: 'bg-gradient-to-r from-sky-600 via-blue-600 to-cyan-600 border border-sky-400/40 text-white shadow-[0_0_8px_rgba(14,165,233,0.6)]',
        progressBar: 'bg-gradient-to-r from-sky-400 via-blue-500 to-cyan-400 shadow-[0_0_8px_rgba(14,165,233,0.9)]',
        trackBg: 'bg-sky-950/60',
      }
    case 'info_platform':
      return {
        src: '/assets/notifikasi/info_platform.webp',
        alt: 'Platform Notification Frame',
        dropShadow: 'drop-shadow-[0_14px_36px_rgba(168,85,247,0.38)]',
        aura: 'bg-purple-500/10',
        Icon: Server,
        iconRing: 'bg-gradient-to-tr from-purple-400 via-fuchsia-500 to-indigo-500 shadow-[0_0_12px_rgba(168,85,247,0.7)]',
        iconBg: 'bg-gradient-to-b from-purple-700 to-purple-950',
        badge: 'PLATFORM',
        badgeClass: 'bg-gradient-to-r from-purple-600 via-fuchsia-600 to-indigo-600 border border-purple-400/40 text-white shadow-[0_0_8px_rgba(168,85,247,0.6)]',
        progressBar: 'bg-gradient-to-r from-purple-400 via-fuchsia-500 to-indigo-400 shadow-[0_0_8px_rgba(168,85,247,0.9)]',
        trackBg: 'bg-purple-950/60',
      }
    case 'warning':
      return {
        src: '/assets/notifikasi/warning.webp',
        alt: 'Warning Notification Frame',
        dropShadow: 'drop-shadow-[0_14px_36px_rgba(225,29,72,0.42)]',
        aura: 'bg-rose-600/10',
        Icon: ShieldAlert,
        iconRing: 'bg-gradient-to-tr from-red-500 via-rose-600 to-amber-500 shadow-[0_0_12px_rgba(225,29,72,0.7)]',
        iconBg: 'bg-gradient-to-b from-red-700 to-red-950',
        badge: 'WARNING',
        badgeClass: 'bg-gradient-to-r from-red-600 via-rose-600 to-amber-600 border border-red-400/40 text-white shadow-[0_0_8px_rgba(225,29,72,0.6)]',
        progressBar: 'bg-gradient-to-r from-red-500 via-rose-600 to-amber-600 shadow-[0_0_8px_rgba(225,29,72,0.9)]',
        trackBg: 'bg-red-950/60',
      }
    case 'info':
    default:
      return {
        src: '/assets/notifikasi/info.webp',
        alt: 'Announcement Notification Frame',
        dropShadow: 'drop-shadow-[0_14px_36px_rgba(217,119,6,0.38)]',
        aura: 'bg-amber-600/10',
        Icon: Megaphone,
        iconRing: 'bg-gradient-to-tr from-amber-400 via-orange-500 to-amber-600 shadow-[0_0_12px_rgba(217,119,6,0.7)]',
        iconBg: 'bg-gradient-to-b from-amber-600 to-stone-950',
        badge: 'INFO',
        badgeClass: 'bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 border border-amber-400/40 text-white shadow-[0_0_8px_rgba(217,119,6,0.6)]',
        progressBar: 'bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 shadow-[0_0_8px_rgba(217,119,6,0.9)]',
        trackBg: 'bg-amber-950/60',
      }
  }
}

type NotificationToastProps = {
  solveToasts: Array<{ id: string; username: string; challenge: string; isFirstBlood?: boolean; picture?: string | null; points?: number; teamName?: string | null }>
  notifToasts: Array<{ id: string; title: string; message: string; level: string }>
  onDismissSolve: (id: string) => void
  onDismissToast: (id: string) => void
}

export default function NotificationToast({
  solveToasts,
  notifToasts,
  onDismissSolve,
  onDismissToast,
}: NotificationToastProps) {
  // Limit total visible toasts to 3
  const MAX_VISIBLE_TOASTS = 3
  const totalToasts = solveToasts.length + notifToasts.length
  const hasOverflow = totalToasts > MAX_VISIBLE_TOASTS

  // Prioritize showing newest toasts: solve toasts first, then notif toasts
  let remaining = MAX_VISIBLE_TOASTS
  const visibleSolveToasts = solveToasts.slice(0, remaining)
  remaining -= visibleSolveToasts.length
  const visibleNotifToasts = notifToasts.slice(0, Math.max(0, remaining))

  return (
    <div className="fixed top-4 right-4 z-[5000] flex flex-col gap-3 pointer-events-none items-end" style={{ width: '100%', maxWidth: 460 }}>
      {/* Solve notifications */}
      {visibleSolveToasts.map((toast) => (
        toast.isFirstBlood ? (
          <div
            key={toast.id}
            className="pointer-events-auto relative w-full max-w-[460px] aspect-[2043/770] select-none filter drop-shadow-[0_14px_36px_rgba(220,38,38,0.45)] animate-firstblood-slide transition-transform duration-200 hover:scale-[1.02]"
          >
            {/* The ornate fantasy frame background */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/notifikasi/notiffirstblood.png"
              alt="First Blood Frame"
              loading="eager"
              fetchPriority="high"
              decoding="sync"
              className="absolute inset-0 w-full h-full object-contain pointer-events-none z-0"
            />

            {/* Ambient red inner aura */}
            <div className="absolute inset-[15%] rounded-full bg-red-600/10 blur-xl pointer-events-none z-0" />

            {/* Content positioned in the central dark stone slab */}
            <div className="relative z-10 w-full h-full flex items-center justify-between pl-[17%] pr-[16%] pt-[3.5%] pb-[1.5%]">
              <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
                {/* Profile Image with Golden Ruby Skull Badge Overlay */}
                <div className="relative shrink-0">
                  <div className="rounded-full p-[2px] bg-gradient-to-tr from-amber-400 via-red-600 to-rose-500 shadow-[0_0_12px_rgba(239,68,68,0.7)]">
                    <ImageWithFallback
                      src={toast.picture}
                      alt={toast.username}
                      size={36}
                      rounded={true}
                      className="h-8 w-8 sm:h-9 sm:w-9 rounded-full object-cover"
                    />
                  </div>
                  <div className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full border border-amber-300/80 bg-gradient-to-b from-red-600 to-red-950 text-white shadow-[0_0_6px_rgba(239,68,68,0.9)]">
                    <Skull size={9} />
                  </div>
                </div>

                {/* Info Column */}
                <div className="flex-1 min-w-0 pr-1 flex flex-col justify-center">
                  <div className="flex items-center gap-1.5 leading-none">
                    <span className="truncate text-[12px] sm:text-[13px] font-black text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
                      {toast.username}
                    </span>
                    <span className="shrink-0 bg-gradient-to-r from-red-600 via-rose-600 to-amber-600 border border-amber-400/40 text-white font-black px-1.5 py-0.5 rounded text-[7.5px] sm:text-[8px] tracking-wider font-mono shadow-[0_0_8px_rgba(239,68,68,0.6)]">
                      FIRST BLOOD
                    </span>
                  </div>

                  {toast.teamName && (
                    <div className="truncate text-[9.5px] font-medium text-gray-300 mt-1 leading-none">
                      Team: <span className="text-amber-300 font-bold">{toast.teamName}</span>
                    </div>
                  )}

                  <div className={cn(
                    "flex items-center gap-1 text-[11px] sm:text-[11.5px] leading-tight text-gray-200 font-medium min-w-0",
                    toast.teamName ? "mt-1" : "mt-1.5"
                  )}>
                    <span className="shrink-0 text-gray-300">secured</span>
                    <span className="truncate font-extrabold text-amber-300 drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]">
                      {toast.challenge}
                    </span>
                    <span className="shrink-0 text-rose-400 font-extrabold font-mono text-[10.5px]">
                      (+{toast.points || 0} pts)
                    </span>
                  </div>
                </div>
              </div>

              {/* Close Button */}
              <button
                onClick={() => onDismissSolve(toast.id)}
                className="shrink-0 self-center -mr-1 rounded-full p-1 text-gray-400 transition-all hover:bg-white/10 hover:text-white active:scale-95"
                aria-label="Dismiss First Blood notification"
              >
                <X size={14} />
              </button>
            </div>

            {/* Subtle ruby progress bar along bottom of stone slab */}
            <div className="absolute bottom-[27%] left-[21%] right-[21%] h-[2px] bg-red-950/60 rounded-full overflow-hidden pointer-events-none">
              <div className="h-full bg-gradient-to-r from-amber-500 via-red-500 to-rose-600 animate-toast-progress-12s shadow-[0_0_8px_rgba(239,68,68,0.9)]" />
            </div>
          </div>
        ) : (
          <div
            key={toast.id}
            className="pointer-events-auto relative w-full max-w-[460px] aspect-[2043/770] select-none filter drop-shadow-[0_14px_36px_rgba(16,185,129,0.35)] animate-firstblood-slide transition-transform duration-200 hover:scale-[1.02]"
          >
            {/* The ornate fantasy frame background */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/notifikasi/notifsolvenormal.webp"
              alt="Normal Solve Frame"
              loading="eager"
              fetchPriority="high"
              decoding="sync"
              className="absolute inset-0 w-full h-full object-contain pointer-events-none z-0"
            />

            {/* Ambient emerald inner aura */}
            <div className="absolute inset-[15%] rounded-full bg-emerald-500/10 blur-xl pointer-events-none z-0" />

            {/* Content positioned in the central dark stone slab */}
            <div className="relative z-10 w-full h-full flex items-center justify-between pl-[17%] pr-[16%] pt-[3.5%] pb-[1.5%]">
              <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
                {/* Profile Image with Golden Emerald Flag Badge Overlay */}
                <div className="relative shrink-0">
                  <div className="rounded-full p-[2px] bg-gradient-to-tr from-amber-400 via-emerald-500 to-teal-400 shadow-[0_0_12px_rgba(16,185,129,0.7)]">
                    <ImageWithFallback
                      src={toast.picture}
                      alt={toast.username}
                      size={36}
                      rounded={true}
                      className="h-8 w-8 sm:h-9 sm:w-9 rounded-full object-cover"
                    />
                  </div>
                  <div className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full border border-amber-300/80 bg-gradient-to-b from-emerald-600 to-emerald-950 text-white shadow-[0_0_6px_rgba(16,185,129,0.9)]">
                    <Flag size={9} />
                  </div>
                </div>

                {/* Info Column */}
                <div className="flex-1 min-w-0 pr-1 flex flex-col justify-center">
                  <div className="flex items-center gap-1.5 leading-none">
                    <span className="truncate text-[12px] sm:text-[13px] font-black text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
                      {toast.username}
                    </span>
                    <span className="shrink-0 bg-gradient-to-r from-emerald-600 via-teal-600 to-amber-600 border border-amber-400/40 text-white font-black px-1.5 py-0.5 rounded text-[7.5px] sm:text-[8px] tracking-wider font-mono shadow-[0_0_8px_rgba(16,185,129,0.6)]">
                      SOLVED
                    </span>
                  </div>

                  {toast.teamName && (
                    <div className="truncate text-[9.5px] font-medium text-gray-300 mt-1 leading-none">
                      Team: <span className="text-emerald-300 font-bold">{toast.teamName}</span>
                    </div>
                  )}

                  <div className={cn(
                    "flex items-center gap-1 text-[11px] sm:text-[11.5px] leading-tight text-gray-200 font-medium min-w-0",
                    toast.teamName ? "mt-1" : "mt-1.5"
                  )}>
                    <span className="shrink-0 text-gray-300">solved</span>
                    <span className="truncate font-extrabold text-[#ffd282] drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]">
                      {toast.challenge}
                    </span>
                    <span className="shrink-0 text-emerald-400 font-extrabold font-mono text-[10.5px]">
                      (+{toast.points || 0} pts)
                    </span>
                  </div>
                </div>
              </div>

              {/* Close Button */}
              <button
                onClick={() => onDismissSolve(toast.id)}
                className="shrink-0 self-center -mr-1 rounded-full p-1 text-gray-400 transition-all hover:bg-white/10 hover:text-white active:scale-95"
                aria-label="Dismiss solve notification"
              >
                <X size={14} />
              </button>
            </div>

            {/* Subtle emerald progress bar along bottom of stone slab */}
            <div className="absolute bottom-[27%] left-[21%] right-[21%] h-[2px] bg-emerald-950/60 rounded-full overflow-hidden pointer-events-none">
              <div className="h-full bg-gradient-to-r from-amber-500 via-emerald-500 to-teal-400 animate-toast-progress-12s shadow-[0_0_8px_rgba(16,185,129,0.9)]" />
            </div>
          </div>
        )
      ))}

      {/* Stacked notification toasts using fantasy ornate frames */}
      {visibleNotifToasts.map((toast) => {
        const frame = getNotificationFrameConfig(toast.level)
        const Icon = frame.Icon

        return (
          <div
            key={toast.id}
            className={cn(
              "pointer-events-auto relative w-full max-w-[460px] aspect-[2043/770] select-none filter animate-firstblood-slide transition-transform duration-200 hover:scale-[1.02]",
              frame.dropShadow
            )}
          >
            {/* The ornate fantasy frame background */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={frame.src}
              alt={frame.alt}
              loading="eager"
              fetchPriority="high"
              decoding="sync"
              className="absolute inset-0 w-full h-full object-contain pointer-events-none z-0"
            />

            {/* Ambient glowing aura */}
            <div className={cn("absolute inset-[15%] rounded-full blur-xl pointer-events-none z-0", frame.aura)} />

            {/* Content positioned in the central dark stone slab */}
            <div className="relative z-10 w-full h-full flex items-center justify-between pl-[17%] pr-[16%] pt-[3.5%] pb-[1.5%]">
              <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
                {/* Jewel Badge Icon */}
                <div className="relative shrink-0">
                  <div className={cn("rounded-full p-[2px]", frame.iconRing)}>
                    <div className={cn("flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full text-white shadow-inner", frame.iconBg)}>
                      <Icon size={14} className="text-white" />
                    </div>
                  </div>
                </div>

                {/* Info Column */}
                <div className="flex-1 min-w-0 pr-1 flex flex-col justify-center">
                  <div className="flex items-center gap-1.5 leading-none">
                    <span className="truncate text-[12px] sm:text-[13px] font-black text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] max-w-[190px] sm:max-w-[210px]">
                      {toast.title}
                    </span>
                    <span className={cn("shrink-0 text-white font-black px-1.5 py-0.5 rounded text-[7.5px] sm:text-[8px] tracking-wider font-mono", frame.badgeClass)}>
                      {frame.badge}
                    </span>
                  </div>

                  {toast.message && (
                    <div className="text-[10px] sm:text-[10.5px] leading-tight text-gray-200 font-medium line-clamp-2 mt-1 drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
                      {toast.message}
                    </div>
                  )}
                </div>
              </div>

              {/* Close Button */}
              <button
                onClick={() => onDismissToast(toast.id)}
                className="shrink-0 self-center -mr-1 rounded-full p-1 text-gray-400 transition-all hover:bg-white/10 hover:text-white active:scale-95"
                aria-label="Dismiss notification"
              >
                <X size={14} />
              </button>
            </div>

            {/* Subtle progress bar along bottom of stone slab */}
            <div className={cn("absolute bottom-[27%] left-[21%] right-[21%] h-[2px] rounded-full overflow-hidden pointer-events-none", frame.trackBg)}>
              <div className={cn("h-full animate-toast-progress-15s", frame.progressBar)} />
            </div>
          </div>
        )
      })}

      {/* Overflow indicator */}
      {hasOverflow && (
        <div className="pointer-events-none text-center text-[10px] text-gray-500 font-medium tracking-wide">
          +{totalToasts - MAX_VISIBLE_TOASTS} more
        </div>
      )}
    </div>
  )
}

