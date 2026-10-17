import React from 'react'
import { cn } from '@/shared/lib/utils'

export type AppTabsVariant = 'panel' | 'pill' | 'compact'
export type AppTabsSize = 'sm' | 'md' | 'lg'

export type AppTabItem<T extends string> = {
  value: T
  label: React.ReactNode
  icon?: React.ReactNode | React.ComponentType<{ className?: string }>
  disabled?: boolean
}

type AppTabsProps<T extends string> = {
  items: AppTabItem<T>[]
  value: T
  onValueChange: (value: T) => void
  className?: string
  itemClassName?: string
  variant?: AppTabsVariant
  size?: AppTabsSize
  stretch?: boolean
  hideActiveLabel?: boolean
  hideInactiveLabel?: boolean
  collapseActive?: boolean
  collapseInactive?: boolean
  ariaLabel?: string
}

const containerClasses: Record<AppTabsVariant, string> = {
  panel:
    'flex w-fit max-w-full flex-nowrap gap-1 overflow-x-auto rounded-full border border-white/20 bg-white/20 p-1 shadow-sm backdrop-blur-xl scroll-hidden dark:border-white/10 dark:bg-white/5',
  pill:
    'inline-flex max-w-full flex-nowrap overflow-x-auto rounded-full border border-white/20 bg-white/20 p-1 shadow-sm backdrop-blur-xl scroll-hidden dark:border-white/10 dark:bg-white/5',
  compact:
    'flex max-w-full flex-nowrap gap-1 overflow-x-auto rounded-full border border-white/20 bg-white/20 p-1 shadow-sm backdrop-blur-xl scroll-hidden dark:border-white/10 dark:bg-white/5',
}

const sizeClasses: Record<AppTabsSize, string> = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-3 py-2 text-sm sm:px-5',
  lg: 'px-5 py-2.5 text-sm sm:px-6',
}

const activeClasses: Record<AppTabsVariant, string> = {
  panel: 'bg-gradient-to-r from-[#d8a856]/35 via-[#e7a83e]/45 to-[#b3741e]/35 text-[#ffd282] border border-[#e7a83e]/70 backdrop-blur-xl shadow-[0_4px_20px_rgba(216,168,86,0.3),inset_0_1px_1px_rgba(255,255,255,0.25)] font-bold',
  pill: 'bg-gradient-to-r from-[#d8a856]/35 via-[#e7a83e]/45 to-[#b3741e]/35 text-[#ffd282] border border-[#e7a83e]/70 backdrop-blur-xl shadow-[0_4px_20px_rgba(216,168,86,0.3),inset_0_1px_1px_rgba(255,255,255,0.25)] font-bold',
  compact: 'bg-gradient-to-r from-[#d8a856]/35 via-[#e7a83e]/45 to-[#b3741e]/35 text-[#ffd282] border border-[#e7a83e]/70 backdrop-blur-xl shadow-[0_4px_20px_rgba(216,168,86,0.3),inset_0_1px_1px_rgba(255,255,255,0.25)] font-bold',
}

const inactiveClasses: Record<AppTabsVariant, string> = {
  panel: 'text-neutral-400 hover:text-[#ffd282] hover:bg-white/5 transition-colors',
  pill: 'text-neutral-400 hover:text-[#ffd282] hover:bg-white/5 transition-colors',
  compact: 'text-neutral-400 hover:text-[#ffd282] hover:bg-white/5 transition-colors',
}

function renderIcon(icon: AppTabItem<string>['icon'], isActive: boolean) {
  if (!icon) return null
  const iconClassName = cn('h-4 w-4 shrink-0', isActive ? 'text-[#ffd282]' : 'text-neutral-400')

  if (React.isValidElement<{ className?: string }>(icon)) {
    return React.cloneElement(icon, {
      className: cn(icon.props.className, iconClassName),
    })
  }

  const Icon = icon as React.ComponentType<{ className?: string }>
  return <Icon className={iconClassName} />
}

export function AppTabs<T extends string>({
  items,
  value,
  onValueChange,
  className,
  itemClassName,
  variant = 'panel',
  size = 'md',
  stretch = false,
  hideActiveLabel = false,
  hideInactiveLabel = false,
  collapseActive = false,
  collapseInactive = false,
  ariaLabel = 'Tabs',
}: AppTabsProps<T>) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={cn(containerClasses[variant], stretch && 'w-full', className)}
    >
      {items.map((item) => {
        const isActive = item.value === value
        const showLabel = isActive ? !hideActiveLabel : !hideInactiveLabel

        return (
          <button
            key={item.value}
            type="button"
            role="tab"
            aria-selected={isActive}
            disabled={item.disabled}
            onClick={() => onValueChange(item.value)}
            className={cn(
              'flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full font-bold caret-transparent transition-all duration-300 focus-visible:outline-none active:scale-[0.98]',
              sizeClasses[size],
              stretch && !collapseActive && !collapseInactive && 'flex-1 basis-0',
              stretch && collapseActive && (isActive ? 'w-10 flex-none px-0 sm:px-0' : 'flex-1 basis-0'),
              stretch && collapseInactive && (!isActive ? 'w-10 flex-none px-0 sm:px-0' : 'flex-1 basis-0'),
              isActive ? activeClasses[variant] : inactiveClasses[variant],
              itemClassName
            )}
          >
            {renderIcon(item.icon, isActive)}
            {showLabel && item.label}
          </button>
        )
      })}
    </div>
  )
}
