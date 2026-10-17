'use client'

import React from 'react'
import { useArenaTransition } from '@/shared/components/ArenaTransition'

interface AuthFooterProps {
  text: string
  href: string
  linkText: string
}

export function AuthFooter({ text, href, linkText }: AuthFooterProps) {
  const { transitionTo } = useArenaTransition()

  return (
    <p className="mt-5 text-center text-xs text-[#9e8f7a]">
      {text}{' '}
      <a
        href={href}
        onClick={(e) => {
          e.preventDefault()
          transitionTo(href)
        }}
        role="button"
        tabIndex={0}
        className="font-cinzel font-bold text-[#d8a856] transition-colors hover:text-[#ffd282] cursor-pointer"
      >
        {linkText}
      </a>
    </p>
  )
}
