'use client'

// React Imports
import Link from 'next/link'
import dynamic from 'next/dynamic'
import { Compass, BookOpen, Code, Flag, Trophy, Shield, Users, Gavel, User, ChevronDown, Loader2, Menu, X, LogOut } from 'lucide-react';
import { useRouter, usePathname } from 'next/navigation'
import { useEffect, useLayoutEffect, useState, useRef, useCallback } from 'react'

// Shared Imports
import APP from '@/config'
import { TDCTF } from '@/_vars/const'
import ImageWithFallback from '@/shared/components/ImageWithFallback'
import BrandLogo from '@/shared/components/BrandLogo'
import { useAuth } from '@/shared/contexts/AuthContext'
import { useTheme } from '@/shared/contexts/ThemeContext'
import { usePresence } from '@/shared/contexts'
import {
  SURFACE_NAVBAR_CLASS,
  SURFACE_NAV_DROPDOWN_CLASS,
  SURFACE_NAV_DROPDOWN_ITEM_CLASS,
  SURFACE_NAV_LINK_ACTIVE_CLASS,
  SURFACE_NAV_LINK_BASE_CLASS,
  SURFACE_NAV_LINK_IDLE_CLASS,
} from '@/shared/styles'
import PinakaNavbar from '@/features/pinaka-home/PinakaNavbar'
import { useArenaTransition } from '@/shared/components/ArenaTransition'

// Internal Imports
const NavbarLogsButton = dynamic(() => import('./components/NavbarLogsButton'), {
  ssr: false,
})

const NavbarNotifications = dynamic(() => import('@/widgets/notifications/NavbarNotifications'), {
  ssr: false,
})

const DevConfig = dynamic(() => import('@/widgets/dev-config'), {
  ssr: false,
})

const DEFAULT_NAVBAR_LOGO_SRC = '/logo.svg'

function normalizeNavbarImageSrc(src?: string | null, fallback: string | null = null) {
  const value = String(src || '').trim()
  if (!value) return fallback
  if (/^(https?:\/\/|data:|blob:)/i.test(value) || value.startsWith('//')) return value
  if (value.startsWith('/')) return value

  const publicPath = value
    .replace(/^\.?\//, '')
    .replace(/^public\//, '')

  return publicPath ? `/${publicPath}` : fallback
}

// Nav mode type
type NavMode = 'capsule' | 'bar' | 'morphing-to-capsule' | 'morphing-to-bar'

export default function Navbar() {
  const router = useRouter()
  const { user, setUser, loading } = useAuth()
  const { onlineCount } = usePresence()
  const pathname = usePathname()
  const { transitionTo } = useArenaTransition()

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [adminStatus, setAdminStatus] = useState(false)
  const [globalAdminStatus, setGlobalAdminStatus] = useState(false)

  const [scoreboardOpen, setScoreboardOpen] = useState(false)
  const scoreboardMenuRef = useRef<HTMLDivElement | null>(null)

  const [docsOpen, setDocsOpen] = useState(false)
  const docsMenuRef = useRef<HTMLDivElement | null>(null)

  const [profileOpen, setProfileOpen] = useState(false)
  const profileMenuRef = useRef<HTMLDivElement | null>(null)

  // Capsule navbar state machine
  const isHome = pathname === '/'
  const [navMode, setNavMode] = useState<NavMode>(isHome ? 'capsule' : 'bar')
  const prevPathnameRef = useRef<string>(pathname)

  // Desktop detection: capsule is ONLY active on desktop (≥768px)
  // Mobile always uses the normal bar — never gets capsule classes
  const [isDesktop, setIsDesktop] = useState(false)
  useLayoutEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)')
    setIsDesktop(mq.matches)
    const handler = (e: MediaQueryListEvent) => setIsDesktop(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  const { theme, toggleTheme } = useTheme()
  const authReady = !loading
  const logoSrc = normalizeNavbarImageSrc(APP.image_logo, DEFAULT_NAVBAR_LOGO_SRC)
  const avatarSrc = normalizeNavbarImageSrc(user?.profile_picture_url || user?.picture || null, null)



  useEffect(() => {
    if (user) {
      let active = true

      import('@/features/admin/services/admin.service')
        .then(async ({ isAdmin, isGlobalAdmin }) => {
          const [admin, globalAdmin] = await Promise.all([
            isAdmin(),
            isGlobalAdmin(),
          ])

          if (!active) return
          setAdminStatus(admin)
          setGlobalAdminStatus(globalAdmin)
        })
        .catch(() => {
          if (!active) return
          setAdminStatus(false)
          setGlobalAdminStatus(false)
        })

      return () => {
        active = false
      }
    } else {
      setAdminStatus(false)
      setGlobalAdminStatus(false)
    }
  }, [user])

  // Navbar morph: watch pathname changes and trigger animation
  useEffect(() => {
    const prev = prevPathnameRef.current
    const next = pathname
    prevPathnameRef.current = next

    const wasHome = prev === '/'
    const nowHome = next === '/'

    if (wasHome === nowHome) return // same page type, no morph needed

    if (nowHome) {
      // Going to home: bar → capsule
      setNavMode('morphing-to-capsule')
    } else {
      // Leaving home: capsule → bar
      setNavMode('morphing-to-bar')
    }
  }, [pathname])

  const handleNavAnimationEnd = useCallback((e: React.AnimationEvent<HTMLElement>) => {
    // Guard: ignore events bubbled from children — only process our own morph animations
    if (e.target !== e.currentTarget) return
    if (!e.animationName.startsWith('morph-to-')) return
    setNavMode(isHome ? 'capsule' : 'bar')
  }, [isHome])

  const handleLogout = async () => {
    setMobileMenuOpen(false)
    const { AuthService } = await import('@/features/auth/services/auth.service')
    await AuthService.signOut()
    setUser(null)
    setAdminStatus(false)
    setGlobalAdminStatus(false)
    router.push('/login')
  }

  const showTeamScoreboard = APP.teams.enabled
  const showUserScoreboard = !showTeamScoreboard || !APP.teams.hideScoreboardIndividual
  const scoreboardOptionCount = Number(showUserScoreboard) + Number(showTeamScoreboard)
  const routeActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`)
  const scoreboardActive = routeActive('/scoreboard') || routeActive('/teams/scoreboard')
  const infoActive = routeActive('/info') || routeActive('/rules')
  const navLinkClass = (active = false) =>
    `${SURFACE_NAV_LINK_BASE_CLASS} ${active ? SURFACE_NAV_LINK_ACTIVE_CLASS : SURFACE_NAV_LINK_IDLE_CLASS}`

  useEffect(() => {
    if (!scoreboardOpen) return
    const handleClickOutside = (event: MouseEvent) => {
      if (!scoreboardMenuRef.current) return
      if (!scoreboardMenuRef.current.contains(event.target as Node)) {
        setScoreboardOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [scoreboardOpen])

  useEffect(() => {
    if (!docsOpen) return
    const handleClickOutside = (event: MouseEvent) => {
      if (!docsMenuRef.current) return
      if (!docsMenuRef.current.contains(event.target as Node)) {
        setDocsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [docsOpen])

  useEffect(() => {
    if (!profileOpen) return
    const handleClickOutside = (event: MouseEvent) => {
      if (!profileMenuRef.current) return
      if (!profileMenuRef.current.contains(event.target as Node)) {
        setProfileOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [profileOpen])

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileMenuOpen])

  if (isHome) {
    return <PinakaNavbar />
  }

  const isAuthPage =
    pathname === '/login' ||
    pathname === '/register' ||
    pathname === '/forgot-password' ||
    pathname?.startsWith('/login') ||
    pathname?.startsWith('/register')

  if (isAuthPage) {
    return null
  }

  const navClassName = [
    SURFACE_NAVBAR_CLASS,
    // Capsule is ONLY for desktop — mobile always stays as plain bar
    isDesktop && (navMode === 'capsule' || navMode === 'morphing-to-capsule') ? 'navbar-capsule' : '',
    isDesktop && (navMode === 'bar' || navMode === 'morphing-to-bar') ? 'navbar-bar' : '',
    isDesktop && navMode === 'morphing-to-capsule' ? 'navbar-animating-to-capsule' : '',
    isDesktop && navMode === 'morphing-to-bar' ? 'navbar-animating-to-bar' : '',
  ].filter(Boolean).join(' ')

  const isCapsuled = isDesktop && (navMode === 'capsule' || navMode === 'morphing-to-capsule')

  return (
    <>
      <nav
        className={navClassName}
        onAnimationEnd={handleNavAnimationEnd}
      >
        {/* Top Golden Sheen Hairline (matching PinakaNavbar) */}
        <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#ffd282]/40 to-transparent pointer-events-none z-10" />

        <div className="navbar-inner max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="flex justify-between h-14 items-center">
            {/* LEFT: TDCTF Logo Crest + Vertical Divider + Brand Wordmark */}
            <div className={`flex items-center ${isCapsuled ? 'space-x-4' : 'space-x-8'}`}>
              <Link
                href="/"
                onClick={(e) => {
                  if (pathname !== '/') {
                    e.preventDefault()
                    transitionTo('/')
                  }
                }}
                className="group flex items-center gap-2.5 caret-transparent focus-visible:outline-none"
                data-tour="navbar-logo"
              >
                {/* Clean Logo Crest - No Circular Border */}
                <div className="flex items-center" title={`${APP.shortName} - Arena Deck`}>
                  <ImageWithFallback
                    src={logoSrc}
                    alt={`${APP.shortName} logo`}
                    size={32}
                    className="h-7 sm:h-8 w-auto object-contain select-none transition-transform group-hover:scale-105 drop-shadow-[0_0_8px_rgba(216,168,86,0.35)]"
                  />
                </div>

                {/* Elegant Vertical Divider */}
                <div className="h-5 w-[1px] bg-gradient-to-b from-transparent via-[#d8a856]/60 to-transparent" />

                {/* Brand Wordmark (Consistent with PinakaNavbar) */}
                <div className="flex flex-col text-left justify-center">
                  <BrandLogo name={APP.shortName} className="text-base sm:text-lg font-cinzel font-bold tracking-[0.14em] text-[#ffd282] leading-none" />
                  <span className="text-[7.5px] font-cinzel font-semibold tracking-[0.28em] text-[#d8a856] uppercase mt-0.5 opacity-90 leading-none">
                    EST. 2026
                  </span>
                </div>
              </Link>

              {/* Desktop menu (Fluid, elegant navigation links matching PinakaNavbar) */}
              <div className="hidden md:flex items-center space-x-1 lg:space-x-2 font-cinzel text-xs tracking-[0.08em]">
                {authReady && user && (
                  <Link
                    href="/challenges"
                    onClick={(e) => {
                      if (pathname !== '/challenges') {
                        e.preventDefault()
                        transitionTo('/challenges')
                      }
                    }}
                    className={navLinkClass(routeActive('/challenges'))}
                    data-tour="navbar-challenges"
                  >
                    <Flag size={14} className="mr-1 text-[#d8a856]" /> Challenges
                  </Link>
                )}

                {authReady && user && scoreboardOptionCount > 0 && (
                  scoreboardOptionCount === 1 ? (
                    <Link
                      href={showTeamScoreboard ? '/teams/scoreboard' : '/scoreboard'}
                      className={navLinkClass(scoreboardActive)}
                      data-tour="navbar-scoreboard"
                    >
                      <Trophy size={14} className="mr-1 text-[#d8a856]" /> Scoreboard
                    </Link>
                  ) : (
                    <div ref={scoreboardMenuRef} className="relative">
                      <button
                        type="button"
                        data-tour="navbar-scoreboard"
                        onClick={() => setScoreboardOpen((v) => !v)}
                        className={navLinkClass(scoreboardActive)}
                      >
                        <Trophy size={14} className="mr-1 text-[#d8a856]" /> Scoreboard
                        <ChevronDown className={`ml-1 h-3 w-3 text-[#d8a856]/80 transition-transform ${scoreboardOpen ? 'rotate-180' : ''}`} aria-hidden />
                      </button>
                      {scoreboardOpen && (
                        <div className={SURFACE_NAV_DROPDOWN_CLASS}>
                          {showUserScoreboard && (
                            <Link
                              href="/scoreboard"
                              onClick={() => setScoreboardOpen(false)}
                              className={SURFACE_NAV_DROPDOWN_ITEM_CLASS}
                            >
                              <span className="flex items-center gap-2">
                                <User size={15} className="text-[#d8a856]" />
                                <span>User Scoreboard</span>
                              </span>
                              <span className="text-[9px] font-mono text-[#d8a856]/60 group-hover/item:text-[#ffd282] transition-colors">►</span>
                            </Link>
                          )}
                          {showTeamScoreboard && (
                            <Link
                              href="/teams/scoreboard"
                              onClick={() => setScoreboardOpen(false)}
                              className={SURFACE_NAV_DROPDOWN_ITEM_CLASS}
                            >
                              <span className="flex items-center gap-2">
                                <Users size={15} className="text-[#d8a856]" />
                                <span>Team Scoreboard</span>
                              </span>
                              <span className="text-[9px] font-mono text-[#d8a856]/60 group-hover/item:text-[#ffd282] transition-colors">►</span>
                            </Link>
                          )}
                        </div>
                      )}
                    </div>
                  )
                )}

                {authReady && user && APP.teams.enabled && (
                  <Link
                    href="/teams"
                    className={navLinkClass(routeActive('/teams') && !routeActive('/teams/scoreboard'))}
                  >
                    <Users size={14} className="mr-1 text-[#d8a856]" /> Teams
                  </Link>
                )}

                {/* Info Dropdown */}
                <div ref={docsMenuRef} className="relative">
                  <button
                    type="button"
                    data-tour="navbar-docs"
                    onClick={() => setDocsOpen((v) => !v)}
                    className={navLinkClass(infoActive)}
                  >
                    <Compass size={14} className="mr-1 text-[#d8a856]" /> Info
                    <ChevronDown className={`ml-1 h-3 w-3 text-[#d8a856]/80 transition-transform ${docsOpen ? 'rotate-180' : ''}`} aria-hidden />
                  </button>
                  {docsOpen && (
                    <div className={SURFACE_NAV_DROPDOWN_CLASS}>
                      <Link
                        href="/info"
                        onClick={() => setDocsOpen(false)}
                        className={SURFACE_NAV_DROPDOWN_ITEM_CLASS}
                        data-tour="navbar-info"
                      >
                        <span className="flex items-center gap-2">
                          <Compass size={15} className="text-[#d8a856]" />
                          <span>Info</span>
                        </span>
                        <span className="text-[9px] font-mono text-[#d8a856]/60 group-hover/item:text-[#ffd282] transition-colors">►</span>
                      </Link>
                      <Link
                        href="/rules"
                        onClick={() => setDocsOpen(false)}
                        className={SURFACE_NAV_DROPDOWN_ITEM_CLASS}
                        data-tour="navbar-rules"
                      >
                        <span className="flex items-center gap-2">
                          <Gavel size={15} className="text-[#d8a856]" />
                          <span>Rules</span>
                        </span>
                        <span className="text-[9px] font-mono text-[#d8a856]/60 group-hover/item:text-[#ffd282] transition-colors">►</span>
                      </Link>
                      <Link
                        href={TDCTF.tdctf_docs}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setDocsOpen(false)}
                        className={SURFACE_NAV_DROPDOWN_ITEM_CLASS}
                        data-tour="navbar-docs"
                      >
                        <span className="flex items-center gap-2">
                          <Code size={15} className="text-[#d8a856]" />
                          <span>Developer</span>
                        </span>
                        <span className="text-[9px] font-mono text-[#d8a856]/60 group-hover/item:text-[#ffd282] transition-colors">►</span>
                      </Link>
                    </div>
                  )}
                </div>

                {authReady && adminStatus && user && (
                  <Link
                    href={globalAdminStatus ? '/admin/overview' : '/admin/challenges'}
                    className={navLinkClass(routeActive('/admin'))}
                  >
                    <Shield size={14} className="mr-1 text-[#d8a856]" /> Admin
                  </Link>
                )}
              </div>
            </div>

            {/* RIGHT: Live radar, Notifications, Logs, DevConfig, Profile */}
            <div className={`flex items-center ${isCapsuled ? 'space-x-2.5' : 'space-x-3.5'}`}>
              {/* Live Status Counter (Admin only, subtle & clean) */}
              {authReady && user && adminStatus && (
                <Link
                  href="/admin/users"
                  className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0a160d] border border-emerald-500/30 text-emerald-300 hover:border-emerald-500/60 hover:text-emerald-200 transition-colors text-[11px] font-cinzel select-none cursor-pointer shadow-sm"
                  title={`${onlineCount} user(s) online (Click to view in Admin)`}
                >
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
                  </span>
                  <span>{onlineCount} Live</span>
                </Link>
              )}

              {/* Notifications */}
              {authReady && user && (
                <NavbarNotifications key="notifications" theme={theme} globalAdminStatus={globalAdminStatus} />
              )}

              {/* Logs Icon */}
              {authReady && user && (
                <NavbarLogsButton key="logs" theme={theme} pathname={pathname} />
              )}

              {/* Dev Config Widget */}
              <DevConfig key="dev-config" />

              {/* Profile / Auth actions */}
              <div className="hidden sm:flex items-center space-x-3">
                {!authReady ? null : user ? (
                  <div ref={profileMenuRef} className="relative flex items-center space-x-2 animate-in fade-in duration-300">
                    <button
                      type="button"
                      onClick={() => setProfileOpen((v) => !v)}
                      className="group flex items-center gap-2.5 px-2 py-1 rounded-full hover:bg-white/5 transition-all duration-150 focus-visible:outline-none"
                    >
                      <ImageWithFallback 
                        src={avatarSrc} 
                        alt={user.username} 
                        size={30} 
                        className="rounded-full border border-[#d8a856]/60 shadow-[0_0_8px_rgba(216,168,86,0.25)]" 
                      />
                      <span
                        className={`text-xs font-cinzel font-bold text-[#ffd282] tracking-wider transition-colors group-hover:text-amber-200 truncate whitespace-nowrap ${isCapsuled ? 'max-w-[80px]' : 'max-w-[100px] md:max-w-[150px]'} block`}
                        title={user.username}
                      >
                        {user.username}
                      </span>
                      <ChevronDown className={`h-3 w-3 text-[#d8a856]/80 transition-transform duration-150 ${profileOpen ? 'rotate-180' : ''}`} />
                    </button>
                    {profileOpen && (
                      <div className={`${SURFACE_NAV_DROPDOWN_CLASS} right-0 left-auto mt-2 w-52 shadow-[0_16px_40px_rgba(0,0,0,0.95)] absolute top-full`}>
                        <div className="px-4 py-2.5 border-b border-[#d8a856]/20 bg-[#120a04]">
                          <p className="text-[9px] font-cinzel font-bold text-[#d8a856] uppercase tracking-widest">Signed in as</p>
                          <p className="text-xs font-bold text-white truncate mt-0.5">{user.username}</p>
                        </div>
                        
                        <Link
                          href="/profile"
                          onClick={() => setProfileOpen(false)}
                          className={SURFACE_NAV_DROPDOWN_ITEM_CLASS}
                        >
                          <span className="flex items-center gap-2">
                            <User size={15} className="text-[#d8a856]" />
                            <span>My Profile</span>
                          </span>
                          <span className="text-[9px] font-mono text-[#d8a856]/60 group-hover/item:text-[#ffd282] transition-colors">►</span>
                        </Link>

                        <button
                          onClick={() => {
                            setProfileOpen(false)
                            void handleLogout()
                          }}
                          className="w-full text-left flex items-center justify-between px-4 py-2.5 text-xs font-cinzel font-bold uppercase tracking-wider text-rose-400 hover:text-rose-200 hover:bg-rose-950/40 border-l-2 border-transparent hover:border-rose-500 border-t border-[#d8a856]/15 transition-all duration-150"
                        >
                          <span className="flex items-center gap-2">
                            <LogOut size={15} />
                            <span>Logout</span>
                          </span>
                          <span className="text-[9px] font-mono text-rose-500/60">►</span>
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="flex items-center space-x-2.5 animate-in fade-in duration-300">
                    <a
                      href="/login"
                      onClick={(e) => {
                        e.preventDefault()
                        transitionTo('/login')
                      }}
                      role="button"
                      tabIndex={0}
                      className="relative flex px-4 py-1.5 items-center justify-center rounded-full bg-gradient-to-r from-[#d8a856] via-[#e7a83e] to-[#c68928] text-black text-xs font-cinzel font-bold uppercase tracking-wider shadow-[0_0_12px_rgba(216,168,86,0.35)] hover:brightness-110 active:scale-95 transition-all cursor-pointer"
                    >
                      Login
                    </a>
                    <a
                      href="/register"
                      onClick={(e) => {
                        e.preventDefault()
                        transitionTo('/register')
                      }}
                      role="button"
                      tabIndex={0}
                      className="relative flex px-4 py-1.5 items-center justify-center rounded-full border border-[#d8a856]/50 bg-white/5 text-[#ffd282] text-xs font-cinzel font-bold uppercase tracking-wider hover:bg-white/10 active:scale-95 transition-all cursor-pointer"
                    >
                      Register
                    </a>
                  </div>
                )}
              </div>

              {/* Mobile toggle */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 rounded-lg text-[#ffd282] hover:bg-[#d8a856]/10 transition-colors"
                aria-label="Toggle Mobile Menu"
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile menu (Consistent with Pinaka theme) */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[100] overflow-y-auto bg-[#060402]/98 backdrop-blur-3xl transition-all duration-200 text-white md:hidden">
          <div className="flex items-center justify-between border-b border-[#d8a856]/30 px-5 py-3.5 bg-[#0e0804]">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ffd282] animate-pulse" />
              <span className="text-xs font-cinzel font-bold uppercase tracking-[0.14em] text-[#ffd282]">
                TDCTF // MENU
              </span>
            </div>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-1.5 rounded-md border border-[#d8a856]/40 bg-[#140a04] text-[#ffd282] hover:bg-[#1f1006] transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="px-5 pt-4 pb-6 space-y-2.5 animate-fade-in font-cinzel">
            {/* Profile Pill in Mobile */}
            {authReady && user && (
              <div className="flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-[#d8a856]/30 bg-[#120a04] mb-3">
                <Link
                  href="/profile"
                  className="flex items-center space-x-3 min-w-0 flex-1"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <ImageWithFallback src={avatarSrc} alt={user.username} size={36} className="rounded-full border border-[#d8a856]/60 shadow-[0_0_8px_rgba(216,168,86,0.25)]" />
                  <div className="flex flex-col min-w-0">
                    <span className="text-xs font-cinzel font-bold text-[#ffd282] truncate max-w-[150px]">
                      {user.username}
                    </span>
                    <span className="text-[8px] font-cinzel tracking-widest text-[#d8a856] uppercase">
                      ONLINE OPERATOR
                    </span>
                  </div>
                </Link>
                {adminStatus && (
                  <Link
                    href="/admin/users"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0a160d] border border-emerald-500/30 text-emerald-300 text-[10px] font-cinzel select-none shrink-0"
                    title={`${onlineCount} user(s) online`}
                  >
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
                    </span>
                    <span>{onlineCount} Live</span>
                  </Link>
                )}
              </div>
            )}

            {/* Mobile Home link */}
            <Link
              href="/"
              className={`px-4 py-2.5 rounded-xl border flex items-center justify-between text-xs font-cinzel font-bold uppercase tracking-wider transition-all duration-150 ${
                pathname === '/'
                  ? 'bg-gradient-to-r from-[#d8a856]/25 via-[#e7a83e]/30 to-[#b3741e]/20 border-[#e7a83e] text-[#ffd282]'
                  : 'bg-[#100a05]/70 border-[#d8a856]/20 text-[#cfc2ad] hover:text-[#ffd282] hover:border-[#d8a856]/50'
              }`}
              onClick={(e) => {
                setMobileMenuOpen(false)
                if (pathname !== '/') {
                  e.preventDefault()
                  transitionTo('/')
                }
              }}
            >
              <span className="flex items-center gap-2">
                <Compass size={15} className="text-[#d8a856]" /> Home
              </span>
              <span className="text-[9px] font-mono text-[#d8a856]">►</span>
            </Link>

            {authReady && user && (
              <>
                <Link
                  href="/challenges"
                  className={`px-4 py-2.5 rounded-xl border flex items-center justify-between text-xs font-cinzel font-bold uppercase tracking-wider transition-all duration-150 ${
                    routeActive('/challenges')
                      ? 'bg-gradient-to-r from-[#d8a856]/25 via-[#e7a83e]/30 to-[#b3741e]/20 border-[#e7a83e] text-[#ffd282]'
                      : 'bg-[#100a05]/70 border-[#d8a856]/20 text-[#cfc2ad] hover:text-[#ffd282] hover:border-[#d8a856]/50'
                  }`}
                  onClick={(e) => {
                    setMobileMenuOpen(false)
                    if (pathname !== '/challenges') {
                      e.preventDefault()
                      transitionTo('/challenges')
                    }
                  }}
                >
                  <span className="flex items-center gap-2">
                    <Flag size={15} className="text-[#d8a856]" /> Challenges
                  </span>
                  <span className="text-[9px] font-mono text-[#d8a856]">►</span>
                </Link>

                {scoreboardOptionCount > 0 && (
                  scoreboardOptionCount === 1 ? (
                    <Link
                      href={showTeamScoreboard ? '/teams/scoreboard' : '/scoreboard'}
                      className={`px-4 py-2.5 rounded-xl border flex items-center justify-between text-xs font-cinzel font-bold uppercase tracking-wider transition-all duration-150 ${
                        scoreboardActive
                          ? 'bg-gradient-to-r from-[#d8a856]/25 via-[#e7a83e]/30 to-[#b3741e]/20 border-[#e7a83e] text-[#ffd282]'
                          : 'bg-[#100a05]/70 border-[#d8a856]/20 text-[#cfc2ad] hover:text-[#ffd282] hover:border-[#d8a856]/50'
                      }`}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <span className="flex items-center gap-2">
                        <Trophy size={15} className="text-[#d8a856]" /> Scoreboard
                      </span>
                      <span className="text-[9px] font-mono text-[#d8a856]">►</span>
                    </Link>
                  ) : (
                    <details className="rounded-xl border border-[#d8a856]/20 bg-[#100a05]/70 overflow-hidden">
                      <summary className="px-4 py-2.5 flex items-center justify-between text-xs font-cinzel font-bold uppercase tracking-wider text-[#cfc2ad] cursor-pointer hover:text-[#ffd282]">
                        <span className="flex items-center gap-2">
                          <Trophy size={15} className="text-[#d8a856]" /> Scoreboard
                        </span>
                        <ChevronDown size={14} className="text-[#d8a856]" />
                      </summary>
                      <div className="border-t border-[#d8a856]/15 pl-6 pr-4 py-2 flex flex-col gap-1.5 bg-[#140b05]">
                        {showUserScoreboard && (
                          <Link
                            href="/scoreboard"
                            className="py-1.5 text-xs text-[#cfc2ad] hover:text-[#ffd282] flex items-center gap-2"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            <User size={14} className="text-[#d8a856]" />
                            <span>User Scoreboard</span>
                          </Link>
                        )}
                        {showTeamScoreboard && (
                          <Link
                            href="/teams/scoreboard"
                            className="py-1.5 text-xs text-[#cfc2ad] hover:text-[#ffd282] flex items-center gap-2"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            <Users size={14} className="text-[#d8a856]" />
                            <span>Team Scoreboard</span>
                          </Link>
                        )}
                      </div>
                    </details>
                  )
                )}

                {APP.teams.enabled && (
                  <Link
                    href="/teams"
                    className={`px-4 py-2.5 rounded-xl border flex items-center justify-between text-xs font-cinzel font-bold uppercase tracking-wider transition-all duration-150 ${
                      (routeActive('/teams') && !routeActive('/teams/scoreboard'))
                        ? 'bg-gradient-to-r from-[#d8a856]/25 via-[#e7a83e]/30 to-[#b3741e]/20 border-[#e7a83e] text-[#ffd282]'
                        : 'bg-[#100a05]/70 border-[#d8a856]/20 text-[#cfc2ad] hover:text-[#ffd282] hover:border-[#d8a856]/50'
                    }`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <span className="flex items-center gap-2">
                      <Users size={15} className="text-[#d8a856]" /> Teams
                    </span>
                    <span className="text-[9px] font-mono text-[#d8a856]">►</span>
                  </Link>
                )}
              </>
            )}

            {/* Info Menu - Mobile */}
            <details className="rounded-xl border border-[#d8a856]/20 bg-[#100a05]/70 overflow-hidden">
              <summary className="px-4 py-2.5 flex items-center justify-between text-xs font-cinzel font-bold uppercase tracking-wider text-[#cfc2ad] cursor-pointer hover:text-[#ffd282]">
                <span className="flex items-center gap-2">
                  <Compass size={15} className="text-[#d8a856]" /> Info & Guide
                </span>
                <ChevronDown size={14} className="text-[#d8a856]" />
              </summary>
              <div className="border-t border-[#d8a856]/15 pl-6 pr-4 py-2 flex flex-col gap-1.5 bg-[#140b05]">
                <Link
                  href="/info"
                  className="py-1.5 text-xs text-[#cfc2ad] hover:text-[#ffd282] flex items-center gap-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Compass size={14} className="text-[#d8a856]" />
                  <span>Info</span>
                </Link>
                <Link
                  href="/rules"
                  className="py-1.5 text-xs text-[#cfc2ad] hover:text-[#ffd282] flex items-center gap-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Gavel size={14} className="text-[#d8a856]" />
                  <span>Rules</span>
                </Link>
                <Link
                  href={TDCTF.tdctf_docs}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-1.5 text-xs text-[#cfc2ad] hover:text-[#ffd282] flex items-center gap-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Code size={14} className="text-[#d8a856]" />
                  <span>Developer Docs</span>
                </Link>
              </div>
            </details>

            {authReady && user && (
              <>
                {adminStatus && (
                  <Link
                    href={globalAdminStatus ? '/admin/overview' : '/admin/challenges'}
                    className={`px-4 py-2.5 rounded-xl border flex items-center justify-between text-xs font-cinzel font-bold uppercase tracking-wider transition-all duration-150 ${
                      routeActive('/admin')
                        ? 'bg-gradient-to-r from-[#d8a856]/25 via-[#e7a83e]/30 to-[#b3741e]/20 border-[#e7a83e] text-[#ffd282]'
                        : 'bg-[#100a05]/70 border-[#d8a856]/20 text-[#cfc2ad] hover:text-[#ffd282] hover:border-[#d8a856]/50'
                    }`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <span className="flex items-center gap-2">
                      <Shield size={15} className="text-[#d8a856]" /> Admin
                    </span>
                    <span className="text-[9px] font-mono text-[#d8a856]">►</span>
                  </Link>
                )}
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center justify-between border border-rose-500/35 text-rose-300 hover:text-white hover:bg-rose-950/40 px-4 py-2.5 rounded-xl text-xs font-cinzel font-bold uppercase tracking-wider transition-colors mt-4"
                >
                  <span className="flex items-center gap-2">
                    <LogOut size={15} />
                    <span>Logout</span>
                  </span>
                  <span className="text-[9px] font-mono text-rose-500">►</span>
                </button>
              </>
            )}

            {authReady && !user && (
              <div className="pt-2 flex flex-col gap-2">
                <a
                  href="/login"
                  className="flex px-4 py-2.5 items-center justify-center rounded-xl bg-gradient-to-r from-[#d8a856] via-[#e7a83e] to-[#c68928] text-black text-xs font-cinzel font-bold uppercase tracking-wider shadow-[0_0_12px_rgba(216,168,86,0.35)] cursor-pointer"
                  onClick={(e) => {
                    setMobileMenuOpen(false)
                    e.preventDefault()
                    transitionTo('/login')
                  }}
                  role="button"
                  tabIndex={0}
                >
                  Login
                </a>
                <a
                  href="/register"
                  className="flex px-4 py-2.5 items-center justify-center rounded-xl border border-[#d8a856]/50 bg-white/5 text-[#ffd282] text-xs font-cinzel font-bold uppercase tracking-wider cursor-pointer"
                  onClick={(e) => {
                    setMobileMenuOpen(false)
                    e.preventDefault()
                    transitionTo('/register')
                  }}
                  role="button"
                  tabIndex={0}
                >
                  Register
                </a>
              </div>
            )}
          </div>
        </div>
      )}


    </>
  )
}
