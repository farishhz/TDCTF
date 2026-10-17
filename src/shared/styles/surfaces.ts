export const SURFACE_GLASS_BASE_CLASS =
  "bg-gradient-to-b from-white/60 to-white/30 dark:from-[#111622]/80 dark:to-[#0d111a]/90 backdrop-blur-xl border border-white/30 dark:border-white/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.08),inset_0_1px_1px_rgba(255,255,255,0.4)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.35),inset_0_1px_1px_rgba(255,255,255,0.1)]"

export const SURFACE_GLASS_CARD_CLASS =
  `${SURFACE_GLASS_BASE_CLASS} rounded-2xl shadow-sm`

export const SURFACE_GLASS_CARD_COMPACT_CLASS =
  `${SURFACE_GLASS_BASE_CLASS} rounded-xl shadow-sm`

export const SURFACE_GLASS_CARD_INTERACTIVE_CLASS =
  `${SURFACE_GLASS_CARD_CLASS} transition-all duration-300 hover:-translate-y-0.5 hover:border-white/40 hover:shadow-[0_12px_36px_rgba(59,130,246,0.15),inset_0_1px_1px_rgba(255,255,255,0.5)] dark:hover:shadow-[0_12px_36px_rgba(59,130,246,0.12),inset_0_1px_1px_rgba(255,255,255,0.2)]`

export const SURFACE_GLASS_CARD_INTERACTIVE_BLUE_CLASS =
  `${SURFACE_GLASS_CARD_INTERACTIVE_CLASS}`

export const SURFACE_INTERACTIVE_HOVER_CLASS =
  "transition-all duration-300 hover:-translate-y-0.5 hover:border-white/40 hover:shadow-[0_12px_36px_rgba(59,130,246,0.15),inset_0_1px_1px_rgba(255,255,255,0.5)] dark:hover:shadow-[0_12px_36px_rgba(59,130,246,0.12),inset_0_1px_1px_rgba(255,255,255,0.2)]"

export const SURFACE_INTERACTIVE_FLAT_CLASS =
  "transition-all duration-200 hover:border-blue-500/40 hover:bg-white/85 dark:hover:bg-[#151b2a]"

export const SURFACE_NAVBAR_CLASS =
  "fixed top-0 left-0 z-50 w-full border-b border-[#d8a856]/30 bg-[#060402]/95 shadow-[0_12px_36px_rgba(0,0,0,0.8)] backdrop-blur-2xl"

export const SURFACE_NAV_LINK_BASE_CLASS =
  "relative inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.08em] font-cinzel select-none transition-all duration-200 focus-visible:outline-none"

export const SURFACE_NAV_LINK_IDLE_CLASS =
  "text-[#cfc2ad] hover:text-[#ffd282] transition-colors"

export const SURFACE_NAV_LINK_ACTIVE_CLASS =
  "text-[#ffd282] font-bold after:content-[''] after:absolute after:bottom-0 after:left-1 after:right-1 after:h-[2px] after:bg-gradient-to-r after:from-transparent after:via-[#ffd282] after:to-transparent drop-shadow-[0_0_8px_rgba(255,210,130,0.6)]"

export const SURFACE_NAV_DROPDOWN_CLASS =
  "absolute left-0 top-full z-50 mt-2 min-w-[210px] overflow-hidden rounded-xl border border-[#d8a856]/40 bg-[#080503]/98 text-[#cfc2ad] shadow-[0_16px_40px_rgba(0,0,0,0.9),inset_0_1px_1px_rgba(216,168,86,0.2)] backdrop-blur-2xl"

export const SURFACE_NAV_DROPDOWN_ITEM_CLASS =
  "flex items-center justify-between px-4 py-2.5 text-xs font-cinzel font-bold uppercase tracking-wider text-[#cfc2ad] transition-all duration-150 hover:bg-[#1a1106] hover:text-[#ffd282] border-l-2 border-transparent hover:border-[#ffd282] group/item"

export const SURFACE_GLASS_FIELD_CLASS =
  "w-full bg-white/70 dark:bg-[#111622]/80 backdrop-blur-md border border-gray-200/80 dark:border-gray-700/80 rounded-xl text-sm px-4 py-2 text-gray-900 dark:text-gray-100 placeholder:text-gray-500 shadow-sm transition-all hover:border-[#d8a856]/40 focus:outline-none focus:border-[#d8a856]/70 focus:ring-2 focus:ring-[#d8a856]/30 disabled:cursor-not-allowed disabled:opacity-60"

export const SURFACE_GLASS_FIELD_COMPACT_CLASS =
  "w-full bg-white/70 dark:bg-[#111622]/80 backdrop-blur-md border border-gray-200/80 dark:border-gray-700/80 rounded-xl text-sm px-3 py-2 text-gray-900 dark:text-gray-100 placeholder:text-gray-500 shadow-sm transition-all hover:border-[#d8a856]/40 focus:outline-none focus:border-[#d8a856]/70 focus:ring-2 focus:ring-[#d8a856]/30 disabled:cursor-not-allowed disabled:opacity-60"

export const SURFACE_GLASS_CONTROL_COMPACT_CLASS =
  "inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200/80 bg-white/70 px-3 py-2 text-sm text-gray-700 caret-transparent shadow-sm backdrop-blur-md transition-all hover:border-[#d8a856]/40 hover:bg-white focus-visible:outline-none focus-visible:border-[#d8a856]/70 focus-visible:ring-2 focus-visible:ring-[#d8a856]/40 focus-visible:ring-offset-0 dark:border-gray-700/80 dark:bg-[#111622]/80 dark:text-gray-200 dark:hover:bg-[#151b2a]"

export const SURFACE_FILTER_ITEM_CLASS =
  "bg-gradient-to-b from-[#181109]/90 to-[#0e0904]/95 border border-[#d8a856]/25 text-[#cfc2ad] caret-transparent shadow-[0_4px_16px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.05)] hover:border-[#d8a856]/50 hover:text-[#ffd282] rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d8a856]/40 transition-all duration-200 active:scale-[0.98]"

export const SURFACE_FILTER_ITEM_ACTIVE_CLASS =
  "bg-gradient-to-r from-[#d8a856]/35 via-[#e7a83e]/45 to-[#b3741e]/35 border border-[#e7a83e] text-[#ffd282] font-bold backdrop-blur-xl shadow-[0_0_16px_rgba(216,168,86,0.35),inset_0_1px_1px_rgba(255,255,255,0.25)] rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e7a83e]/40 transition-all duration-200 active:scale-[0.98]"

export const SURFACE_GLASS_INPUT_CLASS =
  "h-12 w-full rounded-xl border border-gray-200/80 bg-white/70 px-4 text-sm text-gray-900 caret-blue-500 shadow-sm backdrop-blur-md outline-none transition-all placeholder:text-gray-500 hover:border-blue-500/40 focus:border-blue-500/70 focus:ring-2 focus:ring-blue-500/30 disabled:cursor-not-allowed disabled:opacity-60 dark:border-gray-700/80 dark:bg-[#111622]/80 dark:text-gray-100"

export const SURFACE_GLASS_TEXTAREA_CLASS =
  "w-full rounded-xl border border-gray-200/80 bg-white/70 px-4 py-2.5 text-sm text-gray-900 caret-blue-500 shadow-sm backdrop-blur-md outline-none transition-all placeholder:text-gray-500 hover:border-blue-500/40 focus:border-blue-500/70 focus:ring-2 focus:ring-blue-500/30 disabled:cursor-not-allowed disabled:opacity-60 dark:border-gray-700/80 dark:bg-[#111622]/80 dark:text-gray-100"

export const SURFACE_GLASS_SOFT_BASE_CLASS =
  "bg-white/60 dark:bg-[#111622]/70"
