"use client"

import { useState } from 'react'
import { Settings2 } from 'lucide-react'
import DevConfigDialog from './components/DevConfigDialog'

export default function DevConfigWidget() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="p-1.5 sm:px-2 sm:py-1 rounded-lg border border-amber-500/30 bg-amber-500/10 hover:bg-amber-500/20 hover:border-amber-500/50 transition-all flex items-center gap-1 group active:scale-95 shadow-[0_0_12px_rgba(216,168,86,0.15)] cursor-pointer flex-shrink-0"
        title="Platform Setup, Orchestrator & OG Image (Dev / Localhost)"
      >
        <Settings2 size={15} className="text-amber-400 group-hover:text-amber-300 transition-colors" />
        <span className="hidden 2xl:inline font-mono text-[10px] font-medium text-amber-300/90 group-hover:text-amber-200 tracking-wider">
          DEV
        </span>
      </button>

      <DevConfigDialog open={open} onOpenChange={setOpen} />
    </>
  )
}
