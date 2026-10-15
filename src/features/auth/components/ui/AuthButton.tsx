import React from 'react'
import { Loader2 } from 'lucide-react'
import { cn } from '@/shared/lib/utils'

interface AuthButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode
  loading?: boolean
}

export function AuthButton({ children, loading, className = '', disabled, ...props }: AuthButtonProps) {
  return (
    <button
      {...props}
      disabled={disabled || loading}
      className={cn(
        'relative flex h-11 w-full items-center justify-center overflow-hidden rounded-xl',
        'bg-gradient-to-r from-[#d8a856] via-[#ffd282] to-[#d8a856] text-[#060402]',
        'font-cinzel text-xs font-bold tracking-[0.16em] uppercase',
        'border border-[#ffe6ad]/60',
        'shadow-[0_4px_20px_rgba(216,168,86,0.35)]',
        'transition-all duration-300',
        'hover:brightness-110 hover:shadow-[0_6px_28px_rgba(255,200,90,0.55)] hover:scale-[1.01]',
        'active:scale-[0.98]',
        'disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none',
        className
      )}
    >
      <span className="flex items-center gap-2">
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin text-[#060402]" />
            PROCESSING...
          </>
        ) : (
          children
        )}
      </span>
    </button>
  )
}
