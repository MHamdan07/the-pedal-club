"use client";

import React from "react";
import Link from "next/link";
import { Gift, Sparkles, ChevronRight, Crown, ShieldCheck, LogIn } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { LoyaltyCardVisual } from "@/components/loyalty/LoyaltyCardVisual";
import { DEFAULT_LOYALTY_PROGRAM, getPlayerCompletedMatchesCount } from "@/lib/loyalty/loyalty-service";
import { useAuth } from "@/context/AuthContext";
import { MOCK_MATCHES } from "@/lib/mock-data";

export function LoyaltyPreview() {
  const { user, isAuthenticated } = useAuth();

  // Dynamic calculation: 0 when logged out or for new accounts; dynamic as matches are completed
  const gamesPlayed = isAuthenticated && user 
    ? getPlayerCompletedMatchesCount(user, MOCK_MATCHES)
    : 0;

  return (
    <section className="py-20 sm:py-28 bg-[#0B0B0B] relative overflow-hidden border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-lime font-bold text-xs uppercase tracking-widest mb-2">
              <Gift className="w-4 h-4 text-lime" />
              MONTHLY MILESTONE REWARDS
            </div>
            <h2 className="font-athletic text-4xl sm:text-6xl text-white tracking-tight leading-none">
              THE PADEL RANGE <span className="text-lime">LOYALTY PROGRAM</span>
            </h2>
            <p className="text-sm sm:text-base text-neutral-300 max-w-xl mt-2">
              Every verified match you complete each month counts toward your progress. Unlock free court hours, merchandise vouchers, and VIP perks.
            </p>
          </div>

          {isAuthenticated ? (
            <Link href="/dashboard/loyalty">
              <Button
                size="md"
                className="bg-lime text-black font-athletic text-base px-6 py-2.5 font-black shadow-neon"
              >
                <span>VIEW MY LOYALTY</span>
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          ) : (
            <Link href="/login?redirect=/dashboard/loyalty">
              <Button
                size="md"
                className="bg-lime text-black font-athletic text-base px-6 py-2.5 font-black shadow-neon flex items-center gap-1.5"
              >
                <LogIn className="w-4 h-4" />
                <span>SIGN IN TO TRACK</span>
              </Button>
            </Link>
          )}
        </div>

        {/* Official Loyalty Visual Card */}
        <div className="max-w-4xl mx-auto">
          <LoyaltyCardVisual
            program={DEFAULT_LOYALTY_PROGRAM}
            gamesPlayed={gamesPlayed}
            periodLabel="August 2026"
            isPreview={false}
            isLoggedIn={isAuthenticated}
            userName={user?.displayName}
          />
        </div>

      </div>
    </section>
  );
}
