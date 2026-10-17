"use client";

import { useEffect, useMemo } from "react";
import { Flag, Target } from "lucide-react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { Loader } from '@/shared/components';
import PageBackground from '@/shared/components/PageBackground'
import { AppTabs } from '@/shared/ui'
import EventSelect from '@/features/events/components/EventSelect'
import { useAuth } from '@/shared/contexts'
import { useEventContext } from '@/features/events/contexts/EventContext'
import { useLogs } from '@/features/logs/contexts/LogsContext'
import LogsList from "@/features/logs/components/LogsList";
import { PAGE_MAIN_CONTAINER_4XL, THEME_PRIMARY_SELECTION_CLASS } from '@/shared/styles'

export default function LogsPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { user, loading: authLoading } = useAuth();
  const { markAllRead, refresh } = useLogs()
  const { startedEvents, selectedEvent, setSelectedEvent } = useEventContext()

  const tabType = useMemo(() => {
    const value = searchParams.get('tab');
    return value === 'challenges' ? 'challenges' : 'solves';
  }, [searchParams]);

  const setTabType = (tab: 'challenges' | 'solves') => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('tab', tab);
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/login");
    }
    if (!authLoading && user) {
      refresh()
    }
  }, [authLoading, user, router, refresh]);

  useEffect(() => {
    if (tabType === 'challenges' && user) {
      markAllRead(selectedEvent)
    }
  }, [tabType, user, markAllRead, selectedEvent]);

  if (authLoading) return <Loader fullscreen />;
  if (!user) return null;

  return (
    <PageBackground
      selectionClassName={THEME_PRIMARY_SELECTION_CLASS}
      contentClassName={`${PAGE_MAIN_CONTAINER_4XL} space-y-6 pt-4 pb-12`}
    >
      {/* Pinaka Celestial Header */}
      <div className="relative overflow-hidden rounded-2xl border border-[#d8a856]/30 bg-gradient-to-b from-[#180e07]/90 via-[#0e0704]/95 to-[#080402]/98 p-6 md:p-8 shadow-[0_12px_40px_rgba(0,0,0,0.85)]">
        <div
          className="absolute -right-10 -bottom-10 w-64 h-64 pointer-events-none opacity-[0.06] bg-contain bg-no-repeat bg-center select-none"
          style={{ backgroundImage: `url('/assets/wheel-emblem-Ck8lZNVB.webp')` }}
        />
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#ffd282]/50 to-transparent pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-[#ffd282]/10 border border-[#d8a856]/30 text-[10px] font-cinzel font-bold text-[#ffd282] uppercase tracking-widest">
              <span>⚔</span> Medan Penaklukan
            </div>
            <h1 className="text-2xl md:text-3xl font-cinzel font-bold tracking-wider text-[#ffd282] drop-shadow-[0_2px_12px_rgba(255,210,130,0.3)]">
              Riwayat & Warta Penaklukan
            </h1>
            <p className="text-xs md:text-sm text-[#cfc2ad] max-w-xl">
              Catatan langsung setiap bendera yang terpecahkan, pertumpahan darah pertama (First Blood), dan tantangan baru yang dilepaskan ke medan perang.
            </p>
          </div>

          {/* Event Filter & Tab Controls */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="min-w-[190px]">
              <EventSelect
                value={selectedEvent}
                onChange={setSelectedEvent}
                events={startedEvents as any}
                className="w-full bg-[#0d0704]/90 border-[#d8a856]/40 text-[#ffd282]"
                getEventLabel={(ev: any) => String(ev?.name ?? ev?.title ?? 'Semua Event')}
              />
            </div>
            <AppTabs
              items={[
                { value: 'solves', label: 'Penaklukan', icon: Target },
                { value: 'challenges', label: 'Tantangan Baru', icon: Flag },
              ]}
              value={tabType}
              onValueChange={setTabType}
              variant="panel"
              className="w-full sm:w-fit"
            />
          </div>
        </div>
      </div>

      <div key={`${tabType}-${selectedEvent}`}>
        <LogsList tabType={tabType} eventId={selectedEvent} />
      </div>
    </PageBackground>
  );
}
