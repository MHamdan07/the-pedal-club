"use client";

import React from "react";
import Link from "next/link";
import { 
  Trophy, 
  Gift, 
  Sparkles, 
  Crown, 
  CheckCircle2, 
  Lock, 
  ChevronRight,
  ArrowRight
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { LoyaltyProgram, LoyaltyTier } from "@/types";
import { DEFAULT_LOYALTY_PROGRAM } from "@/lib/loyalty/loyalty-service";

interface LoyaltyCardVisualProps {
  program?: LoyaltyProgram;
  gamesPlayed?: number;
  periodLabel?: string;
  isPreview?: boolean;
}

export function LoyaltyCardVisual({
  program = DEFAULT_LOYALTY_PROGRAM,
  gamesPlayed = 8,
  periodLabel = "August 2026",
  isPreview = false,
}: LoyaltyCardVisualProps) {
  const sortedTiers = [...program.tiers]
    .filter((t) => t.isActive)
    .sort((a, b) => a.gamesRequired - b.gamesRequired);

  const targetTier = sortedTiers.find((t) => gamesPlayed < t.gamesRequired) || sortedTiers[sortedTiers.length - 1];
  const targetGames = targetTier?.gamesRequired || 10;
  const progressPercent = Math.min(100, Math.round((gamesPlayed / (targetGames || 1)) * 100));

  const getTierIcon = (iconName: string) => {
    switch (iconName) {
      case "Crown":
        return <Crown className="w-5 h-5" />;
      case "Sparkles":
        return <Sparkles className="w-5 h-5" />;
      default:
        return <Gift className="w-5 h-5" />;
    }
  };

  return (
    <div className="relative rounded-3xl bg-gradient-to-br from-[#161616] via-[#121212] to-[#0A0A0A] border border-lime/30 p-6 sm:p-8 shadow-2xl space-y-6 overflow-hidden">
      
      {/* Background Decorative Radial */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-lime/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-800 pb-5">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-lime text-black flex items-center justify-center font-athletic text-2xl font-black shadow-neon-sm">
            🎾
          </div>
          <div>
            <div className="text-[10px] text-lime font-bold uppercase tracking-widest flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-lime animate-pulse" />
              MONTHLY MILESTONE REWARDS
            </div>
            <h3 className="font-athletic text-2xl sm:text-3xl text-white tracking-wider">
              {program.title.toUpperCase()}
            </h3>
            <p className="text-xs text-neutral-400 font-medium">
              {program.subtitle}
            </p>
          </div>
        </div>

        <div className="bg-neutral-900 border border-neutral-800 px-4 py-2 rounded-2xl text-center">
          <div className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider">ACTIVE CYCLE</div>
          <div className="font-athletic text-lg text-lime font-black">{periodLabel}</div>
        </div>
      </div>

      {/* Monthly Games Progress Bar */}
      <div className="rounded-2xl bg-neutral-950 p-5 border border-neutral-800 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-neutral-300 uppercase tracking-wider">
            Verified Matches Played This Month
          </span>
          <span className="font-athletic text-2xl text-lime font-black">
            {gamesPlayed} / {targetGames} GAMES
          </span>
        </div>

        {/* Progress Fill Bar */}
        <div className="w-full h-3.5 rounded-full bg-neutral-900 overflow-hidden border border-neutral-800 p-0.5">
          <div
            className="h-full rounded-full bg-gradient-to-r from-lime to-emerald-400 shadow-neon-sm transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <div className="flex items-center justify-between text-[11px] text-neutral-400 pt-0.5">
          <span>
            {gamesPlayed >= targetGames ? (
              <strong className="text-lime">🎉 Milestone Reached!</strong>
            ) : (
              `${targetGames - gamesPlayed} more games to unlock next tier reward`
            )}
          </span>
          <span className="font-mono font-bold text-neutral-300">{progressPercent}% Completed</span>
        </div>
      </div>

      {/* Tier Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        {sortedTiers.map((tier) => {
          const isUnlocked = gamesPlayed >= tier.gamesRequired;
          return (
            <div
              key={tier.id}
              className={`rounded-2xl p-4 border flex flex-col justify-between gap-3 transition-all ${
                isUnlocked
                  ? "bg-lime/10 border-lime/60 shadow-neon-sm"
                  : "bg-neutral-900/60 border-neutral-800 text-neutral-400"
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="p-2 rounded-xl bg-neutral-950 text-lime border border-neutral-800">
                  {getTierIcon(tier.badgeIcon)}
                </div>

                <span
                  className={`text-[9px] font-extrabold uppercase px-2 py-0.5 rounded ${
                    isUnlocked
                      ? "bg-lime text-black"
                      : "bg-neutral-800 text-neutral-400"
                  }`}
                >
                  {isUnlocked ? "✓ UNLOCKED" : "LOCKED"}
                </span>
              </div>

              <div>
                <div className="text-[11px] font-athletic tracking-wider font-bold text-white uppercase">
                  {tier.title}
                </div>
                <div className="text-xs font-athletic text-lime font-black mt-0.5">
                  🎁 {tier.rewardSummary}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer CTA Button */}
      {!isPreview && (
        <div className="pt-2 flex items-center justify-between">
          <p className="text-[11px] text-neutral-400 max-w-sm">
            Rewards are automatically recorded and can be redeemed directly with club reception.
          </p>

          <Link href={program.buttonUrl || "/dashboard/loyalty"}>
            <Button size="md" className="bg-lime text-black font-extrabold text-xs shadow-neon-sm">
              <span>{program.buttonText || "VIEW MY LOYALTY"}</span>
              <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </Link>
        </div>
      )}

    </div>
  );
}
