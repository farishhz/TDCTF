import { X, Megaphone, Server, Flag, Skull, Lightbulb, ShieldAlert } from 'lucide-react'
import { cn } from '@/shared/lib/utils'
import ImageWithFallback from '@/shared/components/ImageWithFallback'

function getToastIcon(level: string) {
  switch (level) {
    case 'info_challenges':
      return { Icon: Flag, bg: 'bg-emerald-500/10', ring: 'ring-emerald-500/20', text: 'text-emerald-400', progressColor: 'bg-emerald-500' }
    case 'info_platform':
      return { Icon: Server, bg: 'bg-indigo-500/10', ring: 'ring-indigo-500/20', text: 'text-indigo-400', progressColor: 'bg-indigo-500' }
    case 'info':
      return { Icon: Megaphone, bg: 'bg-orange-500/10', ring: 'ring-orange-500/20', text: 'text-orange-400', progressColor: 'bg-orange-500' }
    case 'hint':
      return { Icon: Lightbulb, bg: 'bg-amber-500/10', ring: 'ring-amber-500/20', text: 'text-amber-400', progressColor: 'bg-amber-500' }
    case 'warning':
      return { Icon: ShieldAlert, bg: 'bg-rose-500/10', ring: 'ring-rose-500/20', text: 'text-rose-400', progressColor: 'bg-rose-500' }
    default:
      return { Icon: Megaphone, bg: 'bg-blue-500/10', ring: 'ring-blue-500/20', text: 'text-blue-400', progressColor: 'bg-blue-500' }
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

      {/* Stacked notification toasts */}
      {visibleNotifToasts.map((toast) => {
        const { Icon, bg, ring, text, progressColor } = getToastIcon(toast.level)
        return (
          <div
            key={toast.id}
            className="pointer-events-auto relative overflow-hidden flex flex-col gap-2 rounded-xl border border-gray-800/80 bg-[#0d1117]/90 backdrop-blur-md px-4 py-3.5 shadow-[0_0_20px_rgba(0,0,0,0.3)] transition-all hover:border-gray-700 animate-toast-in w-full max-w-[380px]"
          >
            {/* Top Row: Icon, Title, Close */}
            <div className="flex items-center gap-2.5 relative z-10">
              <div className={cn("flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ring-1", bg, ring)}>
                <Icon size={14} className={text} />
              </div>
              <span className="truncate text-[13px] font-bold text-gray-100">{toast.title}</span>

              <button
                onClick={() => onDismissToast(toast.id)}
                className="ml-auto shrink-0 rounded p-1 text-gray-400 transition-all hover:bg-white/10 hover:text-gray-300"
                aria-label="Dismiss notification"
              >
                <X size={14} />
              </button>
            </div>

            {/* Bottom Row: Description - max 3 lines */}
            {toast.message && (
              <div className="text-[11px] leading-normal text-gray-400 line-clamp-3 whitespace-pre-line break-words relative z-10">
                {toast.message}
              </div>
            )}

            {/* Animated progress bar */}
            <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gray-950">
              <div className={cn("h-full", progressColor, "animate-toast-progress-15s")} />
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

