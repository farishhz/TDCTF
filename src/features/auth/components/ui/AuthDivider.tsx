export function AuthDivider({ label = 'or' }: { label?: string }) {
  return (
    <div className="flex items-center gap-3 my-1">
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#d8a856]/30 to-[#d8a856]/10" />
      <span className="font-cinzel text-[10px] font-bold uppercase tracking-[0.25em] text-[#d8a856]/70">
        {label}
      </span>
      <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#d8a856]/30 to-[#d8a856]/10" />
    </div>
  )
}

