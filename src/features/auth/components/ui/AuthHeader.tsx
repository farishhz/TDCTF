import React from 'react'
import APP from '@/config'
import { TDCTF } from '@/_vars/const'

interface AuthHeaderProps {
  badge?: string
  title: string
  subtitle?: string
}

export function AuthHeader({ badge, title, subtitle }: AuthHeaderProps) {
  return (
    <div className="mb-6 space-y-1">
      {badge && (
        <p className="text-xs font-cinzel font-bold uppercase tracking-widest text-[#d8a856]">
          {badge}
        </p>
      )}
      <h2 className="font-cinzel text-2xl font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-[#ffe6ad] via-[#ffd282] to-[#d8a856]">
        {title}
      </h2>
      {subtitle && (
        <p className="text-xs uppercase font-cinzel tracking-widest text-[#d8a856]/70">{subtitle}</p>
      )}
    </div>
  )
}
