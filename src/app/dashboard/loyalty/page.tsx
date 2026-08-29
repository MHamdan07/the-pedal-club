"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { 
  Gift, 
  Trophy, 
  Sparkles, 
  Crown, 
  Calendar, 
  CheckCircle2, 
  Lock, 
  ChevronLeft, 
  ShieldCheck,
  Plus,
  ArrowRight
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { LoyaltyCardVisual } from "@/components/loyalty/LoyaltyCardVisual";
import { 
  calculateLoyaltyProgress, 
  DEFAULT_LOYALTY_PROGRAM, 
  getPlayerCompletedMatchesCount 
} from "@/lib/loyalty/loyalty-service";
import { useAuth } from "@/context/AuthContext";
import { MOCK_MATCHES } from "@/lib/mock-data";

export default function PlayerLoyaltyPage() {
  const router = useRouter();
  const { user, isAuthenticated, isLoading } = useAuth();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push("/login?redirect=/dashboard/loyalty");
    }
  }, [isLoading, isAuthenticated, router]);

  if (isLoading || !user) {
    return (
      <div className="min-h-screen bg-[#0B0B0B] flex items-center justify-center text-lime font-athletic text-2xl">
        LOADING LOYALTY STATUS...
      </div>
    );
  }

  // Real verified completed games count for the logged-in user
  const gamesPlayed = getPlayerCompletedMatchesCount(user, MOCK_MATCHES);
  const loyalty = calculateLoyaltyProgress(gamesPlayed, DEFAULT_LOYALTY_PROGRAM, user);

  // Player's completed matches list
  const playerCompletedMatches = MOCK_MATCHES.filter(
    (m) =>
      m.status === "COMPLETED" &&
      m.players.some(
        (p) =>
          (p.playerId && p.playerId === user.id) ||
          (p.playerName && p.playerName.toLowerCase() === user.displayName.toLowerCase())
      )
  );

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
            {user.displayName.toUpperCase()}&apos;S <span className="text-lime">LOYALTY STATUS</span>
          </h1>
          <p className="text-xs sm:text-base text-neutral-300 max-w-2xl leading-relaxed">
            Every verified match you complete this month adds +1 game to your monthly loyalty count. Reach milestone tiers every month to earn free court hours and club discounts.
          </p>
        </div>

        {/* Main Official Loyalty Card Visual */}
        <LoyaltyCardVisual
          program={DEFAULT_LOYALTY_PROGRAM}
          gamesPlayed={gamesPlayed}
          periodLabel="August 2026"
          isLoggedIn={true}
          userName={user.displayName}
        />

        {/* Verified Match Count Explanation */}
        <div className="rounded-3xl bg-[#121212] border border-neutral-800 p-6 sm:p-8 space-y-6 shadow-xl">
          <div className="flex items-center justify-between pb-4 border-b border-neutral-800">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-lime/10 border border-lime/30 text-lime flex items-center justify-center font-athletic text-lg font-black">
                🎾
              </div>
              <div>
                <h3 className="font-athletic text-2xl text-white">
                  VERIFIED MATCH HISTORY THIS MONTH ({playerCompletedMatches.length})
                </h3>
                <p className="text-xs text-neutral-400">
                  Each completed and confirmed match credits +1 game to your loyalty tier.
                </p>
              </div>
            </div>

            <Link href="/create-match">
              <Button size="sm" className="bg-lime text-black font-extrabold text-xs shadow-neon flex items-center gap-1">
                <Plus className="w-3.5 h-3.5 stroke-[3]" /> PLAY A MATCH
              </Button>
            </Link>
          </div>

          {playerCompletedMatches.length === 0 ? (
            <div className="p-8 rounded-2xl bg-neutral-950 border border-neutral-800 text-center space-y-2">
              <div className="font-athletic text-xl text-white">NO COMPLETED MATCHES YET THIS MONTH</div>
              <p className="text-xs text-neutral-400 max-w-md mx-auto">
                Create or join a match, submit your score after playing, and watch your monthly milestone progress advance!
              </p>
              <Link href="/create-match" className="inline-block pt-2">
                <Button size="sm" variant="primary" className="text-xs font-bold">
                  CREATE YOUR FIRST MATCH
                </Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {playerCompletedMatches.map((m) => (
                <div
                  key={m.id}
                  className="p-4 rounded-2xl bg-neutral-900 border border-neutral-800 flex items-center justify-between text-xs"
                >
                  <div className="space-y-1">
                    <div className="font-athletic text-base text-white font-bold">{m.title}</div>
                    <div className="text-neutral-400">
                      {m.date} · {m.courtName} · {m.matchType}
                    </div>
                  </div>
                  <span className="font-mono text-lime font-bold bg-lime/10 px-2.5 py-1 rounded-lg border border-lime/20">
                    +1 LOYALTY GAME
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* How Verified Games Are Counted */}
        <div className="rounded-3xl bg-[#121212] border border-neutral-800 p-6 sm:p-8 space-y-4 shadow-xl">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-lime/10 text-lime border border-lime/30">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-athletic text-xl text-white">
                HOW LOYALTY GAMES WORK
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
                Play in any public match with registered players.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-neutral-900 border border-neutral-800 space-y-1.5">
              <div className="text-lime font-bold font-athletic text-base">2. SUBMIT SCORE</div>
              <p className="text-neutral-400">
                Submit match results via your player dashboard after playing.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-neutral-900 border border-neutral-800 space-y-1.5">
              <div className="text-lime font-bold font-athletic text-base">3. +1 LOYALTY GAME</div>
              <p className="text-neutral-400">
                +1 game is instantly credited to your monthly milestone counter.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
