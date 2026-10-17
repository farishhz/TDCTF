'use client'

import React from 'react'
import type { LucideIcon } from 'lucide-react'
import { UserCard } from './UserCard'
import { cn } from '@/shared/lib/utils'
import {
  TYPO_CARD_TITLE_CLASS,
  TYPO_MUTED_CLASS
} from '@/shared/styles'

type UserSectionProps = {
  title?: string
  description?: string
  icon?: LucideIcon
  action?: React.ReactNode
  children: React.ReactNode
  className?: string
  contentClassName?: string
}

export function UserSection({
  title,
  description,
  icon: Icon,
  action,
  children,
  className,
  contentClassName,
}: UserSectionProps) {
  return (
    <UserCard className={className} hover={false}>
      {(title || action) && (
        <div className="flex flex-col gap-3 border-b border-gray-200/80 px-4 py-3 dark:border-gray-800 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            {Icon && (
              <div className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-xl bg-[#ffd282]/10 text-[#ffd282] border border-[#d8a856]/30 shadow-[0_0_10px_rgba(255,210,130,0.15)]">
                <Icon className="h-4 w-4" />
              </div>
            )}
            <div>
              {title && (
                <h2 className={cn(TYPO_CARD_TITLE_CLASS, "font-cinzel tracking-wider text-[#ffd282]")}>
                  {title}
                </h2>
              )}
              {description && (
                <p className={cn(TYPO_MUTED_CLASS, "mt-1")}>
                  {description}
                </p>
              )}
            </div>
          </div>
          {action}
        </div>
      )}
      <div className={cn("p-4 sm:p-5", contentClassName)}>
        {children}
      </div>
    </UserCard>
  )
}
