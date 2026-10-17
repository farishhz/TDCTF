import React from 'react'
import { DialogFooterLayout } from './DialogFooterLayout'

export interface SolversFooterProps {
  solvesSortOrder: 'newest' | 'oldest'
  setSolvesSortOrder: (order: 'newest' | 'oldest') => void
}

export const SolversFooter: React.FC<SolversFooterProps> = ({
  solvesSortOrder,
  setSolvesSortOrder,
}) => {
  return (
    <DialogFooterLayout className="bg-gray-50/50 dark:bg-gray-900/50">
      <div className="flex items-center justify-between gap-4 w-full">
        <div className="flex items-center h-[38px] text-[11px] uppercase font-black text-gray-500 dark:text-gray-500 tracking-[0.2em] bg-gray-200/50 dark:bg-gray-800/50 px-4 rounded-xl border border-gray-200 dark:border-gray-800 sm:flex">
          Order by solve time
        </div>
        <div className="flex items-center h-[38px] text-[11px] uppercase font-black text-gray-500 dark:text-gray-500 tracking-[0.2em] sm:hidden">
          Sort
        </div>
        <div className="flex bg-gray-200/80 dark:bg-gray-800 p-1 rounded-xl border border-gray-300 dark:border-gray-700/50 shadow-sm h-[38px]">
          <button
            onClick={() => setSolvesSortOrder('oldest')}
            className={`flex items-center justify-center px-4 h-full text-[11px] font-black uppercase tracking-wider rounded-lg transition-all active:scale-95 ${
              solvesSortOrder === 'oldest'
                ? 'bg-gradient-to-r from-[#d8a856] via-[#e7a83e] to-[#b3741e] text-[#140b04] font-bold shadow-sm'
                : 'text-gray-400 hover:text-[#ffd282] hover:bg-white/5'
            }`}
          >
            Oldest
          </button>
          <button
            onClick={() => setSolvesSortOrder('newest')}
            className={`flex items-center justify-center px-4 h-full text-[11px] font-black uppercase tracking-wider rounded-lg transition-all active:scale-95 ${
              solvesSortOrder === 'newest'
                ? 'bg-gradient-to-r from-[#d8a856] via-[#e7a83e] to-[#b3741e] text-[#140b04] font-bold shadow-sm'
                : 'text-gray-400 hover:text-[#ffd282] hover:bg-white/5'
            }`}
          >
            Newest
          </button>
        </div>
      </div>
    </DialogFooterLayout>
  )
}
