// React Imports
import React, { memo } from "react";
import { Flame, AlertTriangle, Flag, CheckCircle2, ListChecks, Server, Variable, MapPin, Shield, Star } from 'lucide-react';
import * as LucideIcons from 'lucide-react';

// Shared Imports
import APP from '@/config';
import { useCategories } from '@/shared/contexts/CategoriesContext';
import { ChallengeWithSolve } from '@/shared/types'
import type { TeamWorkingMember } from '../lib/team-working-presence'
import { getCategoryDetails, getCategoryIcon, getDifficultyStyle, getChallengeFeatureType, getCategoryCardHoverStyles } from '../lib'

interface ChallengeCardProps {
  challenge: ChallengeWithSolve & {
    has_first_blood?: boolean;
    is_new?: boolean;
    has_questions?: boolean;
    is_team_solved?: boolean;
    is_maintenance?: boolean;
  };
  highlightTeamSolves?: boolean;
  workingMembers?: TeamWorkingMember[];
  onOpenChallenge: (challenge: ChallengeWithSolve) => void;
}

const ChallengeCard: React.FC<ChallengeCardProps> = ({ challenge, highlightTeamSolves = true, workingMembers = [], onOpenChallenge }) => {
  const isRecentlyCreated = challenge.is_new;
  const noFirstBlood = !challenge.has_first_blood;
  const isMaintenance = !!challenge.is_maintenance;
  const isTeamSolved = !!challenge.is_team_solved && highlightTeamSolves;

  const featureType = getChallengeFeatureType(challenge);
  const featureBadge = featureType === 'N' ? null : featureType;

  const isSolved = challenge.is_solved;
  const isAnySolved = isSolved || isTeamSolved;

  // Difficulty color mapping
  const rawDiff = (challenge.difficulty || '').toString().trim();
  const normalizedDiff = rawDiff === 'imposible' ? 'Impossible' : rawDiff.charAt(0).toUpperCase() + rawDiff.slice(1).toLowerCase();
  const colorName = (APP as any).difficultyStyles?.[normalizedDiff];
  const { dotClass, textClass: diffTextColor } = getDifficultyStyle(colorName);

  // Icon lookup for background decoration (UI-layer only)
  const { categories: dbCategories } = useCategories();
  const parentCategory = challenge.category ? challenge.category.split('/')[0] : '';
  const dbCat = dbCategories.find(c => c.name.toLowerCase() === parentCategory.toLowerCase());

  const categoryIconColor = dbCat ? `text-${dbCat.color}-500` : getCategoryDetails(challenge.category).color;
  const categoryBorderColor = dbCat ? `border-${dbCat.color}-500/30` : getCategoryDetails(challenge.category).borderColor;
  const categoryBadgeColor = dbCat ? `bg-${dbCat.color}-500/15 text-${dbCat.color}-500` : getCategoryDetails(challenge.category).badgeColor;
  const CategoryIcon = dbCat ? ((LucideIcons as any)[dbCat.icon] || Shield) : getCategoryIcon(challenge.category);
  const cardHover = getCategoryCardHoverStyles(categoryIconColor);

  const handleOpen = () => {
    if (!isMaintenance) onOpenChallenge(challenge);
  };

  const handleMouseEnter = () => {
    if (isMaintenance) return;
    const isBoss = normalizedDiff === 'Hard' || normalizedDiff === 'Impossible';
    const avatarSrc = isBoss
      ? '/assets/dialogchar/ravana_boss.webp'
      : isSolved
        ? '/assets/dialogchar/rama_impressed.webp'
        : '/assets/dialogchar/rama_focused.webp';
    const img = new Image();
    img.src = avatarSrc;
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (isMaintenance || (event.key !== 'Enter' && event.key !== ' ')) return;
    event.preventDefault();
    onOpenChallenge(challenge);
  };

  return (
    <div
      data-tour="challenge-card"
      key={challenge.id}
      role={isMaintenance ? undefined : 'button'}
      tabIndex={isMaintenance ? undefined : 0}
      className={`relative w-full h-full group ${isMaintenance ? 'cursor-not-allowed' : 'cursor-pointer hover:scale-[1.025] hover:z-30'} transition-transform duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060402] select-none transform-gpu will-change-transform [contain:layout_style]
        ${isAnySolved ? 'opacity-65 hover:opacity-90' : 'opacity-100'}`}
      style={{ transformOrigin: 'center' }}
      onClick={isMaintenance ? undefined : handleOpen}
      onMouseEnter={handleMouseEnter}
      onKeyDown={handleKeyDown}
    >
      {/* Hover Glow Overlay */}
      <div className={`absolute inset-0 rounded-2xl transition-all duration-300 pointer-events-none
        ${isSolved ? 'group-hover:bg-emerald-500/[0.08]' :
          isTeamSolved ? 'group-hover:bg-purple-500/[0.08]' :
            cardHover.glowHover || 'group-hover:bg-amber-500/[0.06]'}`} />

      {/* Top Accent Line — only for unsolved */}
      {!isAnySolved && !isMaintenance && (
        <div className={`absolute top-0 left-6 right-6 h-[2px] rounded-full bg-gradient-to-r from-transparent ${cardHover.accentLine || 'via-[#e7a83e]'} to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-[0_0_8px_rgba(231,168,62,0.8)]`} />
      )}

      <div className={`relative h-full flex flex-col p-4 md:p-5 rounded-2xl border transition-all duration-300 z-0 overflow-hidden
        ${isMaintenance
          ? 'bg-amber-950/20 border-amber-500/25 border-dashed shadow-none'
          : isSolved
            ? (challenge.is_practice_solved
                ? 'bg-gradient-to-b from-[#0a1518]/95 via-[#061012]/98 to-[#03080a] border-cyan-500/40 shadow-[0_4px_24px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(6,182,212,0.25)]'
                : 'bg-gradient-to-b from-[#0a1810]/95 via-[#06120b]/98 to-[#030a06] border-emerald-500/40 shadow-[0_4px_24px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(16,185,129,0.25)]')
            : isTeamSolved
              ? 'bg-gradient-to-b from-[#140a1c]/95 via-[#0e0714]/98 to-[#07030a] border-purple-500/40 shadow-[0_4px_24px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(168,85,247,0.25)]'
              : 'bg-gradient-to-b from-[#18110b]/95 via-[#100b07]/98 to-[#080503] border-[#d8a856]/25 shadow-[0_4px_24px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(216,168,86,0.15)] group-hover:border-[#e7a83e]/60 group-hover:shadow-[0_12px_36px_rgba(0,0,0,0.85),0_0_24px_rgba(231,168,62,0.18),inset_0_1px_1px_rgba(231,168,62,0.35)]'}`}
      >

        {/* Sacred Pinaka Wheel Emblem Background Watermark (Gently Rotates on Hover) */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/wheel-emblem-Ck8lZNVB.webp"
          alt=""
          loading="lazy"
          decoding="async"
          className={`absolute -right-6 -bottom-6 w-32 h-32 object-contain pointer-events-none select-none transition-transform duration-700 filter invert
            ${isAnySolved ? 'opacity-[0.02]' : 'opacity-[0.05] group-hover:opacity-[0.14] group-hover:rotate-45'}`}
        />

        {/* Subtle Background Category Icon */}
        <div className={`absolute right-1 bottom-1 pointer-events-none z-0 overflow-hidden transition-all duration-300 ${categoryIconColor}
          ${isAnySolved ? 'opacity-[0.04]' : 'opacity-[0.12] group-hover:opacity-[0.22] group-hover:scale-105'}`}>
          <CategoryIcon size={100} strokeWidth={1.2} />
        </div>

        {/* Solved Flag Badge — Practice Mode */}
        {isSolved && challenge.is_practice_solved && (
          <div className="absolute top-0 right-0 z-20 flex items-center justify-center px-2 py-1 rounded-bl-xl bg-gradient-to-bl from-cyan-500/30 to-cyan-700/20 border-b border-l border-cyan-400/50 shadow-[0_0_12px_rgba(6,182,212,0.4)]">
            <CheckCircle2 size={11} className="text-cyan-300" strokeWidth={2} />
            <span className="ml-1 text-[9px] font-black uppercase tracking-wider text-cyan-300">PRACTICE (0 PTS)</span>
          </div>
        )}

        {/* Solved Flag Badge — Persona Angled Ribbon, only user-solved */}
        {isSolved && !challenge.is_practice_solved && (
          <div className="absolute top-0 right-0 z-20 flex items-center justify-center px-2 py-1 rounded-bl-xl bg-gradient-to-bl from-emerald-500/30 to-emerald-700/20 border-b border-l border-emerald-400/50 shadow-[0_0_12px_rgba(16,185,129,0.4)]">
            <Flag size={11} className="text-emerald-300 fill-emerald-300" strokeWidth={2} />
            <span className="ml-1 text-[9px] font-black uppercase tracking-wider text-emerald-300">SOLVED</span>
          </div>
        )}

        {/* Team Solved Badge — top-right, only team solved (not personally) */}
        {isTeamSolved && !isSolved && (
          <div className="absolute top-0 right-0 z-20 flex items-center justify-center px-2 py-1 rounded-bl-xl bg-gradient-to-bl from-purple-500/30 to-purple-700/20 border-b border-l border-purple-400/50 shadow-[0_0_12px_rgba(168,85,247,0.4)]">
            <CheckCircle2 size={11} className="text-purple-300" strokeWidth={2} />
            <span className="ml-1 text-[9px] font-black uppercase tracking-wider text-purple-300">TEAM</span>
          </div>
        )}

        <div className="relative flex-1 flex flex-col z-10">
          {/* Maintenance Overlay Info */}
          {isMaintenance && (
            <div className="absolute inset-0 z-10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 bg-black/85 rounded-xl pointer-events-none">
              <p className="text-[10px] font-black text-center px-4 text-amber-400 leading-relaxed uppercase tracking-wider">
                This service is currently unavailable. Points remain awarded to those who solved it.
              </p>
            </div>
          )}

          {/* Header Area */}
          <div className="flex items-center justify-between gap-2 mb-3">

            {/* LEFT: Category Badge + Feature Badge */}
            <div className="min-w-0 flex flex-1 items-center gap-1.5 overflow-hidden pr-1">
              {(() => {
                const parts = (challenge.category || '').split('/');
                const parent = parts[0];
                const sub = parts.slice(1).join('/');
                return (
                  <div className="flex items-center gap-1 min-w-0">
                    <div
                      title={parent}
                      className={`min-w-0 truncate whitespace-nowrap text-[9px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full border border-white/10 backdrop-blur-sm transition-colors duration-200 ${categoryBadgeColor}
                      opacity-70 group-hover:opacity-100 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]`}
                    >
                      {parent}
                    </div>
                    {sub && (
                      <>
                        <span className="text-[9px] font-bold text-gray-500 dark:text-gray-600 select-none">
                          /
                        </span>
                        <div
                          title={sub}
                          className={`min-w-0 truncate whitespace-nowrap text-[9px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full border border-white/10 backdrop-blur-sm transition-colors duration-200 ${categoryBorderColor} ${categoryIconColor}
                          opacity-60 group-hover:opacity-100 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]`}
                        >
                          {sub}
                        </div>
                      </>
                    )}
                  </div>
                );
              })()}
            </div>

            {/* RIGHT: Points (Persona Angled Badge) */}
            <div className={`shrink-0 flex items-baseline gap-1 px-2 py-0.5 rounded-[3px] border transition-all duration-300 [transform:skewX(-10deg)] shadow-sm
                ${isSolved && challenge.is_practice_solved
                ? 'bg-cyan-500/15 border-cyan-500/40 text-cyan-300'
                : isSolved
                ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                : isTeamSolved
                  ? 'bg-purple-500/15 border-purple-500/40 text-purple-300'
                  : 'bg-gradient-to-r from-amber-500/15 via-amber-600/20 to-amber-700/25 border-[#e7a83e]/40 text-amber-100 group-hover:border-[#e7a83e]/80 group-hover:shadow-[0_0_12px_rgba(231,168,62,0.3)]'}`}>
              <span className="[transform:skewX(10deg)] text-sm md:text-base font-black tracking-tight leading-none">
                {challenge.is_practice_solved ? 0 : challenge.points}
              </span>
              <span className="[transform:skewX(10deg)] text-[9px] font-bold uppercase tracking-wider text-amber-300/80">
                pts
              </span>
            </div>
          </div>

          {/* Title */}
          <div className="mb-4 flex-1">
            <h3 className={`text-sm font-bold leading-5 line-clamp-1 md:text-base md:leading-6 transition-colors duration-300
              ${isAnySolved
                ? 'text-neutral-400 group-hover:text-neutral-200'
                : 'text-neutral-100 group-hover:text-amber-200'}`}>
              {challenge.title}
            </h3>
          </div>
        </div>

        {/* Team Working On Presence Indicator */}
        {!isAnySolved && !isMaintenance && workingMembers.length > 0 && (
          <div
            title={`Sedang dikerjakan: ${workingMembers.map((m) => m.username).join(', ')}`}
            className="relative z-10 mb-2.5 flex items-center gap-1.5"
          >
            <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-sky-500/15 border border-sky-400/35 text-sky-300 text-[10px] font-semibold max-w-full">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse shrink-0" />
              <div className="flex -space-x-1 shrink-0">
                {workingMembers.slice(0, 3).map((member) => (
                  <span
                    key={member.user_id}
                    className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-sky-900/90 border border-sky-400/50 text-[8px] font-black uppercase text-sky-200"
                  >
                    {member.username.slice(0, 2)}
                  </span>
                ))}
              </div>
              <span className="truncate">
                {workingMembers.length === 1
                  ? `${workingMembers[0].username} working`
                  : `${workingMembers.length} working`}
              </span>
            </div>
          </div>
        )}

        {/* Footer Area */}
        <div className={`flex items-center justify-between pt-3 border-t z-10 relative transition-colors duration-400 ${categoryBorderColor}`}>
          <div className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider">
            {isMaintenance ? (
              <span className="text-amber-500 flex items-center gap-1.5 font-black opacity-60 dark:opacity-50">
                <AlertTriangle size={12} />
                Maintenance
              </span>
            ) : (
              <div className="flex items-center gap-2 select-none">
                <span className={`text-[11px] font-bold tracking-wide transition-all duration-300 ${diffTextColor}
                  opacity-30 group-hover:opacity-100`}
                >
                  {normalizedDiff}
                </span>
                {featureType !== 'N' && (
                  <>
                    <span className="text-gray-600 dark:text-gray-500 select-none">•</span>
                    <div className="flex items-center gap-1.5">
                      {featureType.includes('T') && (
                        <span title="Tasks (Sub-challenges)">
                          <ListChecks
                            size={13}
                            className="text-gray-400 dark:text-gray-500 transition-colors duration-200 group-hover:text-blue-500 dark:group-hover:text-blue-400"
                          />
                        </span>
                      )}
                      {featureType.includes('S') && (
                        <span title="Active Service Container">
                          <Server
                            size={13}
                            className="text-gray-400 dark:text-gray-500 transition-colors duration-200 group-hover:text-emerald-500 dark:group-hover:text-emerald-400"
                          />
                        </span>
                      )}
                      {featureType.includes('F') && (
                        <span title="Dynamic / Custom Flag">
                          <Variable
                            size={13}
                            className="text-gray-400 dark:text-gray-500 transition-colors duration-200 group-hover:text-amber-500 dark:group-hover:text-amber-400"
                          />
                        </span>
                      )}
                      {featureType.includes('G') && (
                        <span title="Location-based (Geo Guess)">
                          <MapPin
                            size={13}
                            className="text-gray-400 dark:text-gray-500 transition-colors duration-200 group-hover:text-rose-500 dark:group-hover:text-rose-400"
                          />
                        </span>
                      )}
                    </div>
                  </>
                )}
              </div>
            )}
          </div>

          {!isMaintenance && (
            <div className="flex items-center gap-2">
              {typeof challenge.rating_avg === 'number' && challenge.rating_avg > 0 && (
                <div
                  title={`Rata-rata rating: ${challenge.rating_avg}/5 (${challenge.rating_count} ulasan)`}
                  className="flex items-center gap-1 text-[10px] font-bold text-amber-300 bg-amber-500/15 px-1.5 py-0.5 rounded border border-amber-500/30"
                >
                  <Star size={10} className="fill-amber-400 text-amber-400" />
                  <span>{challenge.rating_avg.toFixed(1)}</span>
                </div>
              )}
              {noFirstBlood ? (
                <span className="text-orange-400 flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider opacity-75 group-hover:opacity-100 transition-opacity duration-300">
                  <Flame size={11} className="fill-current text-orange-400" />
                  First Blood
                </span>
              ) : isRecentlyCreated ? (
                <div className="flex items-center gap-2">
                  <span className="text-amber-400 flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                    New
                  </span>
                  <div className="w-[1px] h-3 bg-neutral-800" />
                  <div className="text-[10px] font-mono text-neutral-400 group-hover:text-neutral-300 transition-colors">
                    {challenge.total_solves ?? 0} solves
                  </div>
                </div>
              ) : (
                <div className="text-[10px] font-mono text-neutral-400 group-hover:text-neutral-300 transition-colors">
                  {challenge.total_solves ?? 0} {challenge.total_solves === 1 ? 'solve' : 'solves'}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

    </div>
  );
};

export default memo(ChallengeCard);
