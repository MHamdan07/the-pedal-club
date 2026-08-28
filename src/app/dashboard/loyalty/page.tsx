"use client";

import React from "react";
import Link from "next/link";
import { 
  Gift, 
  Trophy, 
  Sparkles, 
  Crown, 
  Calendar, 
  CheckCircle2, 
  Lock, 
  ChevronLeft, 
  Info,
  ArrowRight
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { LoyaltyCardVisual } from "@/components/loyalty/LoyaltyCardVisual";
import { calculateLoyaltyProgress, DEFAULT_LOYALTY_PROGRAM } from "@/lib/loyalty/loyalty-service";

export default function PlayerLoyaltyPage() {
  const loyalty = calculateLoyaltyProgress(8);

  return (
    <div className="min-h-screen bg-[#0B0B0B] py-10 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
        
        {/* Top Back Link */}
        <div className="flex items-center justify-between">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 text-xs text-neutral-400 hover:text-lime transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Back to Dashboard</span>
          </Link>

          <span className="text-xs font-mono font-bold text-lime bg-lime/10 px-3 py-1 rounded-full border border-lime/30 uppercase">
            MONTHLY LOYALTY REWARDS
          </span>
        </div>

        {/* Hero Title */}
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 text-lime font-bold text-xs uppercase tracking-widest">
            <Gift className="w-4 h-4 text-lime" />
            THE PADEL RANGE REWARDS PROGRAM
          </div>
          <h1 className="font-athletic text-4xl sm:text-6xl text-white tracking-tight">
            YOUR MONTHLY <span className="text-lime">LOYALTY STATUS</span>
          </h1>
          <p className="text-xs sm:text-base text-neutral-300 max-w-2xl leading-relaxed">
            Every verified match result you participate in adds +1 game to your monthly loyalty count. Reach milestone tiers every month to earn free court hours and club discounts.
          </p>
        </div>

        {/* Main Official Loyalty Card Visual */}
        <LoyaltyCardVisual
          program={DEFAULT_LOYALTY_PROGRAM}
          gamesPlayed={8}
          periodLabel="August 2026"
        />

        {/* How Verified Games Are Counted */}
        <div className="rounded-3xl bg-[#121212] border border-neutral-800 p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-lime/10 text-lime border border-lime/30">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-athletic text-xl text-white">
                HOW LOYALTY GAMES ARE COUNTED
              </h3>
              <p className="text-xs text-neutral-400">
                Fair play verified architecture prevents manual tampering.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 text-xs">
            <div className="p-4 rounded-2xl bg-neutral-900 border border-neutral-800 space-y-1.5">
              <div className="text-lime font-bold font-athletic text-base">1. CREATE OR JOIN</div>
              <p className="text-neutral-400">
                Play in any public or private match with verified registered players.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-neutral-900 border border-neutral-800 space-y-1.5">
              <div className="text-lime font-bold font-athletic text-base">2. SUBMIT SCORE</div>
              <p className="text-neutral-400">
                Submit your match set scores via your player dashboard after playing.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-neutral-900 border border-neutral-800 space-y-1.5">
              <div className="text-lime font-bold font-athletic text-base">3. +1 LOYALTY GAME</div>
              <p className="text-neutral-400">
                Once confirmed by opponents, +1 game is instantly credited to your monthly count.
              </p>
            </div>
          </div>
        </div>

        {/* Historical Monthly Archive */}
        <div className="rounded-3xl bg-[#121212] border border-neutral-800 p-6 sm:p-8 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-neutral-800">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-lime" />
              <h3 className="font-athletic text-xl text-white">PAST MONTHS HISTORY</h3>
            </div>
            <span className="text-xs text-neutral-400 font-mono">Monthly Reset Cycle</span>
          </div>

          <div className="space-y-3">
            {(loyalty.history || []).map((record, i) => (
              <div
                key={(record as any).periodKey || record.monthLabel || i}
                className="p-4 rounded-2xl bg-neutral-900 border border-neutral-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
              >
                <div>
                  <div className="font-athletic text-lg text-white font-bold">
                    {record.monthLabel}
                  </div>
                  <div className="text-neutral-400">
                    {record.gamesCount} Verified Matches Completed
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {record.rewardsUnlocked.map((rew, idx) => (
                    <span
                      key={idx}
                      className="bg-lime/15 text-lime font-bold text-[11px] px-3 py-1 rounded-lg border border-lime/30 font-mono"
                    >
                      ✓ {rew}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

function ShieldCheck(props: any) {
  return <CheckCircle2 {...props} />;
}
