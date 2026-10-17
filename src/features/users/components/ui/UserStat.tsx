import type React from 'react'
import type { LucideIcon } from 'lucide-react'
import { cn } from '@/shared/lib/utils'

export type StatColorScheme = 'amber' | 'cyan' | 'emerald' | 'rose' | 'purple' | 'blue'

type UserStatProps = {
  icon: LucideIcon
  label: string
  value: React.ReactNode
  detail?: React.ReactNode
  onClick?: () => void
  className?: string
  colorScheme?: StatColorScheme
}

const COLOR_MAP: Record<StatColorScheme, {
  iconBg: string
  iconText: string
  ring: string
  hoverBorder: string
  hoverShadow: string
  valueAccent: string
}> = {
  amber: {
    iconBg: 'bg-amber-500/10 dark:bg-amber-500/15',
    iconText: 'text-amber-600 dark:text-amber-400',
    ring: 'ring-amber-500/25',
    hoverBorder: 'hover:border-amber-500/40',
    hoverShadow: 'hover:shadow-[0_0_20px_rgba(245,158,11,0.12)]',
    valueAccent: 'group-hover:text-amber-500 dark:group-hover:text-amber-400',
  },
  cyan: {
    iconBg: 'bg-cyan-500/10 dark:bg-cyan-500/15',
    iconText: 'text-cyan-600 dark:text-cyan-400',
    ring: 'ring-cyan-500/25',
    hoverBorder: 'hover:border-cyan-500/40',
    hoverShadow: 'hover:shadow-[0_0_20px_rgba(6,182,212,0.12)]',
    valueAccent: 'group-hover:text-cyan-500 dark:group-hover:text-cyan-400',
  },
  emerald: {
    iconBg: 'bg-emerald-500/10 dark:bg-emerald-500/15',
    iconText: 'text-emerald-600 dark:text-emerald-400',
    ring: 'ring-emerald-500/25',
    hoverBorder: 'hover:border-emerald-500/40',
    hoverShadow: 'hover:shadow-[0_0_20px_rgba(16,185,129,0.12)]',
    valueAccent: 'group-hover:text-emerald-500 dark:group-hover:text-emerald-400',
  },
  rose: {
    iconBg: 'bg-rose-500/10 dark:bg-rose-500/15',
    iconText: 'text-rose-600 dark:text-rose-400',
    ring: 'ring-rose-500/25',
    hoverBorder: 'hover:border-rose-500/40',
    hoverShadow: 'hover:shadow-[0_0_20px_rgba(244,63,94,0.12)]',
    valueAccent: 'group-hover:text-rose-500 dark:group-hover:text-rose-400',
  },
  purple: {
    iconBg: 'bg-purple-500/10 dark:bg-purple-500/15',
    iconText: 'text-purple-600 dark:text-purple-400',
    ring: 'ring-purple-500/25',
    hoverBorder: 'hover:border-purple-500/40',
    hoverShadow: 'hover:shadow-[0_0_20px_rgba(168,85,247,0.12)]',
    valueAccent: 'group-hover:text-purple-500 dark:group-hover:text-purple-400',
  },
  blue: {
    iconBg: 'bg-[#ffd282]/10',
    iconText: 'text-[#ffd282]',
    ring: 'ring-[#d8a856]/30',
    hoverBorder: 'hover:border-[#ffd282]/50',
    hoverShadow: 'hover:shadow-[0_0_20px_rgba(255,210,130,0.2)]',
    valueAccent: 'group-hover:text-[#ffd282]',
  },
}

export function UserStat({
  icon: Icon,
  label,
  value,
  detail,
  onClick,
  className,
  colorScheme = 'amber',
}: UserStatProps) {
  const Component = onClick ? 'button' : 'div'
  const colors = COLOR_MAP[colorScheme] || COLOR_MAP.amber

  return (
    <Component
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      className={cn(
        'group relative flex min-h-[76px] w-full items-center gap-3.5 p-3.5 text-left sm:min-h-[88px]',
        'rounded-xl border border-[#d8a856]/20 bg-[#0c0704]/85 backdrop-blur-md text-[#f3e7cb]',
        'shadow-[0_4px_16px_rgba(0,0,0,0.6)] transition-all duration-300',
        colors.hoverBorder,
        colors.hoverShadow,
        onClick && 'cursor-pointer hover:-translate-y-0.5 hover:bg-[#140c06]',
        className
      )}
    >
      <div className={cn(
        'flex h-10 w-10 flex-none items-center justify-center rounded-xl ring-1 transition-all duration-300 group-hover:scale-110 sm:h-11 sm:w-11',
        colors.iconBg,
        colors.iconText,
        colors.ring
      )}>
        <Icon className="h-5 w-5" />
      </div>

      <div className="min-w-0 flex-1">
        <div className={cn(
          'text-xl sm:text-2xl font-black font-mono tracking-tight text-[#ffd282] leading-none transition-colors duration-200',
          colors.valueAccent
        )}>
          {value}
        </div>
        <div className="mt-1 text-[11px] font-bold uppercase tracking-wider text-[#a9927d] font-cinzel">
          {label}
        </div>
        {detail && (
          <div className="mt-0.5 truncate text-xs font-semibold text-[#8c7865]">
            {detail}
          </div>
        )}
      </div>
    </Component>
  )
}
