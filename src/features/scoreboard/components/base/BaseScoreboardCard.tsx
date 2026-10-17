import type { LucideIcon } from 'lucide-react'
import { CardContent, CardHeader, CardTitle } from '@/shared/ui/card'
import { SurfaceCard } from '@/shared/ui'
import { cn } from '@/shared/lib/utils'

type BaseScoreboardCardProps = {
  title?: string
  description?: React.ReactNode
  icon?: LucideIcon
  headerCenter?: React.ReactNode
  action?: React.ReactNode
  children: React.ReactNode
  className?: string
  headerClassName?: string
  titleClassName?: string
  contentClassName?: string
}

export default function BaseScoreboardCard({
  title,
  description,
  icon: Icon,
  headerCenter,
  action,
  children,
  className,
  headerClassName,
  titleClassName,
  contentClassName,
}: BaseScoreboardCardProps) {
  const hasHeader = title || headerCenter || action
  const headerLayoutClass = headerCenter
    ? 'grid grid-cols-1 gap-3 border-b border-gray-200/30 px-4 py-3.5 dark:border-gray-800/30 sm:grid-cols-[1fr_auto_1fr] sm:items-center sm:px-5'
    : 'flex flex-row items-center justify-between gap-3 border-b border-gray-200/30 px-4 py-3.5 dark:border-gray-800/30 sm:px-5'

  return (
    <SurfaceCard variant="interactive" className={cn('overflow-hidden relative bg-gradient-to-b from-[#18110b] via-[#100b07] to-[#080503] border border-[#d8a856]/25 shadow-[0_8px_32px_rgba(0,0,0,0.7)]', className)}>
      {/* Sacred Pinaka Wheel Watermark */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/assets/wheel-emblem-Ck8lZNVB.webp"
        alt=""
        className="absolute -right-10 -bottom-10 w-44 h-44 object-contain opacity-[0.03] pointer-events-none select-none filter invert"
      />
      {hasHeader && (
        <CardHeader
          className={cn(headerLayoutClass, 'border-b border-[#d8a856]/20', headerClassName)}
        >
          <div className="min-w-0">
            {title && (
              <div className="space-y-1">
                <CardTitle
                  className={cn(
                    'flex items-center gap-2 text-lg font-black tracking-tight text-neutral-100',
                    titleClassName
                  )}
                >
                  {Icon && <Icon size={18} className="text-amber-400" />}
                  {title}
                </CardTitle>
                {description && (
                  <p className="text-sm font-medium leading-5 text-gray-500 dark:text-gray-400">
                    {description}
                  </p>
                )}
              </div>
            )}
          </div>
          {headerCenter && (
            <div className="flex min-w-0 justify-start sm:justify-center">
              {headerCenter}
            </div>
          )}
          {action && (
            <div className="flex justify-start sm:justify-end">
              {action}
            </div>
          )}
        </CardHeader>
      )}
      <CardContent className={cn('p-4 sm:p-5', contentClassName)}>
        {children}
      </CardContent>
    </SurfaceCard>
  )
}
