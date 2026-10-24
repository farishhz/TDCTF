import React from 'react'
import { Lightbulb } from 'lucide-react'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/shared/ui'
import { DIALOG_GLASS_CONTENT_MD_CLASS } from '@/shared/styles'
import { MarkdownRenderer } from '@/shared/markdown/MarkdownRenderer'
import type { ChallengeWithSolve } from '@/shared/types'
import { normalizeChallengeHints } from '../lib'

interface HintDialogProps {
  challenge: ChallengeWithSolve | null;
  hintIdx?: number;
  open: boolean;
  onClose: () => void;
  onRestoreWindowScroll?: () => void;
}

const HintDialog: React.FC<HintDialogProps> = ({
  challenge,
  hintIdx = 0,
  open,
  onClose,
  onRestoreWindowScroll,
}) => {
  React.useEffect(() => {
    if (!open) return
    onRestoreWindowScroll?.()
  }, [onRestoreWindowScroll, open])

  if (!challenge) return null

  const hints: string[] = normalizeChallengeHints(challenge.hint)
  const safeIdx = Math.max(0, Math.min(hintIdx, Math.max(0, hints.length - 1)))
  const hintText = hints[safeIdx]?.trim()

  return (
    <Dialog open={open} onOpenChange={(isOpen) => {
      if (isOpen) return
      onRestoreWindowScroll?.()
      onClose()
    }}>
      <DialogContent
        overlayClassName="z-[10020] bg-black/80 backdrop-blur-sm"
        className={`${DIALOG_GLASS_CONTENT_MD_CLASS} z-[10021] max-w-lg max-h-[85dvh] overflow-y-auto scroll-hidden p-5 sm:p-6 border border-amber-500/30 bg-[#0d0a06]/95 text-gray-100 shadow-[0_24px_64px_rgba(0,0,0,0.9),0_0_32px_rgba(245,158,11,0.2)]`}
        onOpenAutoFocus={(event) => {
          event.preventDefault()
          onRestoreWindowScroll?.()
        }}
        onCloseAutoFocus={(event) => {
          event.preventDefault()
          onRestoreWindowScroll?.()
        }}
      >
        <DialogHeader className="select-none space-y-0 pb-3 border-b border-amber-500/20">
          <div className="flex items-start justify-between gap-4">
            <DialogTitle className="flex min-w-0 items-center gap-3 text-lg font-bold tracking-tight text-white">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-500/30 bg-amber-500/15 text-amber-400 shadow-[0_0_12px_rgba(245,158,11,0.2)]">
                <Lightbulb className="h-5 w-5" />
              </span>
              <span className="truncate">Hint {hints.length > 1 ? safeIdx + 1 : ''}</span>
            </DialogTitle>
            <DialogDescription className="max-w-[48%] truncate pt-2 text-right text-xs font-semibold text-amber-400/80">
              {challenge.title}
            </DialogDescription>
          </div>
        </DialogHeader>

        <div className="mt-4 select-text text-sm leading-relaxed text-gray-200">
          {hintText ? (
            <MarkdownRenderer
              content={hintText}
              className="max-w-full select-text break-words text-gray-200 leading-relaxed [&_p:last-child]:mb-0 [&_ul:last-child]:mb-0 [&_ol:last-child]:mb-0 [&_blockquote:last-child]:my-0"
            />
          ) : (
            <p className="italic text-gray-400">No hint available.</p>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default HintDialog
