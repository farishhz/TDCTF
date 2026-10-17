"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Flag,
  Flame,
  Clock,
  ExternalLink,
  Shield,
} from "lucide-react";
import * as LucideIcons from 'lucide-react';
import { ElementType } from 'react'
import { useCategories } from '@/shared/contexts/CategoriesContext'
import { getCategoryIcon, getCategoryDetails } from '@/features/challenges/lib/challenge-utils'

import { PageLoader, EmptyState } from '@/shared/components';
import { formatRelativeDate } from '@/shared/lib'
import { useLogs } from '@/features/logs/contexts/LogsContext';
import {
  SURFACE_GLASS_CARD_COMPACT_CLASS,
  SURFACE_INTERACTIVE_HOVER_CLASS,
} from "@/shared/styles";

export type LogEntry = {
  log_type: "new_challenge" | "first_blood" | "solve";
  log_challenge_id: string;
  log_challenge_title: string;
  log_category: string;
  log_user_id?: string;
  log_username?: string;
  log_created_at: string;
};

export default function LogsList({
  tabType = 'challenges',
  eventId
}: {
  tabType?: 'challenges' | 'solves',
  eventId?: string | null | 'all'
}) {
  const [notifications, setNotifications] = useState<LogEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const { getFeed } = useLogs()

  const eventKey = eventId === undefined ? 'any' : (eventId === null ? 'main' : String(eventId))
  const cacheKey = `${tabType}:${eventKey}`

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const merged = await getFeed(tabType, eventId)
        setNotifications(merged);
      } catch (error) {
        console.error("Failed to fetch logs:", error);
      } finally {
        setLoading(false);
      }
    })();
  }, [cacheKey, getFeed, tabType, eventId]);

  if (loading) return <PageLoader />;

  if (notifications.length === 0) {
    return (
      <EmptyState
        icon={<Clock size={28} className="text-[#ffd282]" />}
        title="Keheningan di Medan Tempur"
        description="Belum ada aktivitas penaklukan yang tercatat dalam periode ini. Bersiaplah untuk sinyal selanjutnya."
        className="rounded-2xl border border-[#d8a856]/30 bg-[#080402]/90 backdrop-blur-xl p-12 text-center"
      />
    );
  }

  return (
    <div className="grid gap-2">
      {notifications.map((notif, index) => (
        <LogItem key={`${notif.log_challenge_id}-${notif.log_created_at}-${index}`} notif={notif} />
      ))}
    </div>
  );
}

import { persistSelectedChallenge } from '@/features/challenges/lib/challenge-persistence'

function LogItem({ notif }: { notif: LogEntry }) {
  const { categories: dbCategories } = useCategories()
  const parentCategory = notif.log_category ? notif.log_category.split('/')[0] : '';
  const dbCat = dbCategories.find(c => c.name.toLowerCase() === parentCategory.toLowerCase());

  const CategoryIcon = dbCat ? ((LucideIcons as any)[dbCat.icon] || Shield) : getCategoryIcon(notif.log_category) as ElementType
  const catColor = dbCat ? `text-${dbCat.color}-400` : getCategoryDetails(notif.log_category).color

  const isFirstBlood = notif.log_type === 'first_blood'
  const isNewChallenge = notif.log_type === 'new_challenge'

  return (
    <div
      className={`group relative flex items-center gap-3.5 px-4 py-3 rounded-xl border transition-all duration-200 overflow-hidden ${
        isFirstBlood
          ? 'border-red-500/40 bg-gradient-to-r from-red-950/35 via-[#0d0704]/90 to-[#080402]/95 shadow-[0_4px_20px_rgba(239,68,68,0.12)] hover:border-red-400/60'
          : isNewChallenge
          ? 'border-[#e7a83e]/30 bg-gradient-to-r from-[#211306]/60 via-[#0d0704]/90 to-[#080402]/95 hover:border-[#ffd282]/50'
          : 'border-[#d8a856]/20 bg-[#0a0503]/85 hover:border-[#ffd282]/40 hover:bg-[#120a05]'
      }`}
    >
      {/* Side Accent Line */}
      <div
        className={`absolute left-0 top-0 bottom-0 w-1 ${
          isFirstBlood
            ? 'bg-gradient-to-b from-red-500 to-amber-600 shadow-[0_0_8px_rgba(239,68,68,0.8)]'
            : isNewChallenge
            ? 'bg-gradient-to-b from-[#ffd282] to-[#e7a83e]'
            : 'bg-gradient-to-b from-[#d8a856]/60 to-transparent'
        }`}
      />

      {/* Category Icon Badge */}
      <div
        className={`p-2 rounded-lg shrink-0 border ${
          isFirstBlood
            ? 'bg-red-500/15 border-red-500/30 text-red-400 shadow-[0_0_10px_rgba(239,68,68,0.2)]'
            : isNewChallenge
            ? 'bg-[#ffd282]/10 border-[#d8a856]/30 text-[#ffd282]'
            : 'bg-[#180e07] border-[#d8a856]/20 text-[#d8a856]'
        }`}
      >
        <CategoryIcon size={15} />
      </div>

      {/* Main Content */}
      <div className="flex-1 min-w-0 text-sm">
        {isNewChallenge ? (
          <p className="text-[#cfc2ad] truncate">
            Tantangan baru kategori <span className="font-cinzel font-bold text-[#ffd282]">{notif.log_category}</span>:{' '}
            <span className="font-semibold text-white tracking-wide">&quot;{notif.log_challenge_title}&quot;</span> telah dirilis.
          </p>
        ) : isFirstBlood ? (
          <p className="text-[#f3e7cb] truncate">
            <Link
              href={`/user/${encodeURIComponent(notif.log_username || '')}`}
              className="font-bold text-[#ffd282] hover:text-white hover:underline transition-colors font-cinzel tracking-wider"
            >
              {notif.log_username}
            </Link>
            <span className="text-red-400 font-bold ml-1.5 uppercase text-[10px] tracking-widest px-2 py-0.5 rounded bg-red-500/15 border border-red-500/30">
              First Blood
            </span>
            <span className="text-[#a9927d] ml-1.5">menaklukkan</span>{' '}
            <span className="font-semibold text-white">&quot;{notif.log_challenge_title}&quot;</span>
            <Flame size={13} className="inline-block ml-1.5 -mt-0.5 text-red-400 fill-red-500 drop-shadow-[0_0_6px_rgba(239,68,68,0.8)]" />
          </p>
        ) : (
          <p className="text-[#cfc2ad] truncate">
            <Link
              href={`/user/${encodeURIComponent(notif.log_username || '')}`}
              className="font-bold text-[#ffd282] hover:text-white hover:underline transition-colors font-cinzel tracking-wide"
            >
              {notif.log_username}
            </Link>
            <span className="text-[#a9927d] ml-1.5">berhasil menyelesaikan</span>{' '}
            <span className="font-semibold text-white">&quot;{notif.log_challenge_title}&quot;</span>
            <Flag size={13} className="inline-block ml-1.5 -mt-0.5 text-emerald-400" />
          </p>
        )}
      </div>

      {/* Timestamp */}
      <span className="shrink-0 text-xs font-mono text-[#a9927d]/80">
        {formatRelativeDate(notif.log_created_at)}
      </span>

      {/* Action Button */}
      <Link
        href="/challenges"
        onClick={() => persistSelectedChallenge(notif.log_challenge_id)}
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#d8a856]/20 bg-[#120a05] text-[#cfc2ad] hover:text-[#ffd282] hover:bg-[#ffd282]/15 hover:border-[#ffd282]/50 transition-all shadow-[0_2px_8px_rgba(0,0,0,0.5)]"
        title="Lihat Tantangan"
      >
        <ExternalLink size={13} />
      </Link>
    </div>
  );
}
