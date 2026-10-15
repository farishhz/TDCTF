import React, { forwardRef } from 'react'
import type { LucideIcon } from 'lucide-react'
import { cn } from '@/shared/lib/utils'

interface AuthInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  icon: LucideIcon
  rightElement?: React.ReactNode
  error?: string
}

export const AuthInput = forwardRef<HTMLInputElement, AuthInputProps>(
  ({ icon: Icon, rightElement, error, className, ...props }, ref) => {
    return (
      <div className="space-y-1.5">
        <div className="group relative">
          <Icon className="pointer-events-none absolute left-3.5 top-1/2 z-10 h-4 w-4 -translate-y-1/2 text-[#d8a856]/60 transition-colors group-focus-within:text-[#ffd282]" />
          <input
            ref={ref}
            spellCheck={false}
            className={cn(
              'h-11 w-full rounded-xl border border-[#d8a856]/25 bg-[#0e0905]/80 px-10 text-sm text-[#efe6d8]',
              'placeholder:text-[#9e8f7a] caret-amber-400 outline-none',
              'transition-all duration-200',
              'hover:border-[#d8a856]/40 hover:bg-[#150d08]',
              'focus:border-[#ffd282] focus:bg-[#150d08] focus:ring-2 focus:ring-amber-500/20 focus:shadow-[0_0_15px_rgba(216,168,86,0.2)]',
              'disabled:cursor-not-allowed disabled:opacity-50',
              rightElement && 'pr-11',
              error && 'border-red-500/60 focus:border-red-500 focus:ring-red-500/20',
              className
            )}
            {...props}
          />
          {rightElement && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2">
              {rightElement}
            </div>
          )}
        </div>
        {error && (
          <p className="text-xs font-medium text-red-400 pl-1">{error}</p>
        )}
      </div>
    )
  }
)

AuthInput.displayName = 'AuthInput'
