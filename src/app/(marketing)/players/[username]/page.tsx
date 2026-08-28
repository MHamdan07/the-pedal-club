"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { 
  Trophy, 
  Award, 
  Calendar, 
  Flame, 
  TrendingUp, 
  ShieldCheck, 
  Gift, 
  Sparkles, 
  CheckCircle2, 
  XCircle,
  Share2,
  ChevronLeft,
  Crown
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { MOCK_PLAYERS, MOCK_MATCHES } from "@/lib/mock-data";
import { calculateLoyaltyProgress } from "@/lib/loyalty/loyalty-service";
import { getLevelProgress } from "@/lib/level/level-service";
import { MatchCard } from "@/components/matches/MatchCard";

export default function PlayerProfilePage() {
  const params = useParams();
  const username = params?.username as string;

  const player = MOCK_PLAYERS.find(
    (p) => p.username.toLowerCase() === username?.toLowerCase()
  ) || MOCK_PLAYERS[0];

  const [activeTab, setActiveTab] = useState<
    "OVERVIEW" | "MATCHES" | "RESULTS" | "STATISTICS" | "LADDER" | "LOYALTY"
  >("OVERVIEW");

  const playerMatches = MOCK_MATCHES.filter((m) =>
    m.players.some((p) => p.playerId === player.id)
  );

  const loyalty = calculateLoyaltyProgress(8);
  const levelProgress = getLevelProgress(player.rating);
  const winRate = player.matchesPlayed > 0 ? Math.round((player.wins / player.matchesPlayed) * 100) : 0;

  return (
    <div className="min-h-screen bg-[#0B0B0B] py-10 sm:py-14">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        
        {/* Navigation Back */}
        <div className="flex items-center justify-between">
          <Link
            href="/ladder"
            className="inline-flex items-center gap-1.5 text-xs text-neutral-400 hover:text-lime transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Back to Ladder</span>
          </Link>

          <span className="text-xs font-mono font-bold text-lime bg-lime/10 px-3 py-1 rounded-full border border-lime/30 uppercase">
            VERIFIED PLAYER PROFILE
          </span>
        </div>

        {/* Profile Hero Header Card */}
        <div className="rounded-3xl bg-gradient-to-r from-[#181818] via-[#141414] to-[#101010] border border-neutral-800 p-6 sm:p-10 shadow-2xl space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="flex items-center gap-5">
              <div className="relative">
                <img
                  src={player.avatar}
                  alt={player.name}
                  className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl object-cover border-2 border-lime shadow-neon-sm"
                />
                <div className="absolute -bottom-2 -right-2 bg-lime text-black font-athletic text-xs font-black px-2 py-0.5 rounded-full shadow-md">
                  #{player.rank}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-lime uppercase tracking-widest font-mono">
                    {player.levelName}
                  </span>
                  <span className="text-xs bg-neutral-800 text-neutral-300 px-2 py-0.5 rounded font-semibold uppercase">
                    {player.division}
                  </span>
                </div>

                <h1 className="font-athletic text-3xl sm:text-5xl text-white tracking-wide">
                  {player.name.toUpperCase()}
                </h1>

                <p className="text-xs text-neutral-400 font-mono">
                  @{player.username} · Member since {player.joinedDate}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Link href="/matches/create">
                <Button size="sm" className="bg-lime text-black font-extrabold text-xs shadow-neon-sm">
                  INVITE TO MATCH
                </Button>
              </Link>
            </div>
          </div>

          {/* Bio if available */}
          {player.bio && (
            <p className="text-xs sm:text-sm text-neutral-300 border-t border-neutral-800/80 pt-4 leading-relaxed">
              {player.bio}
            </p>
          )}

          {/* Quick 5-Stats Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-2">
            <div className="p-4 rounded-2xl bg-neutral-900/90 border border-neutral-800 space-y-1">
              <div className="text-[10px] text-neutral-400 font-bold uppercase">OFFICIAL RATING</div>
              <div className="font-athletic text-3xl text-lime font-black">{player.rating}</div>
              <div className="text-[10px] text-neutral-400 font-mono">
                {levelProgress.pointsToNext > 0
                  ? `${levelProgress.pointsToNext} pts to ${levelProgress.nextLevel?.name}`
                  : "Max Level Tier"}
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-neutral-900/90 border border-neutral-800 space-y-1">
              <div className="text-[10px] text-neutral-400 font-bold uppercase">LADDER RANK</div>
              <div className="font-athletic text-3xl text-white font-bold">#{player.rank}</div>
              <div className="text-[10px] text-neutral-400">Best Rank: #{player.bestRank}</div>
            </div>

            <div className="p-4 rounded-2xl bg-neutral-900/90 border border-neutral-800 space-y-1">
              <div className="text-[10px] text-neutral-400 font-bold uppercase">MATCH RECORD</div>
              <div className="font-athletic text-3xl text-white font-bold">
                {player.wins}W - {player.losses}L
              </div>
              <div className="text-[10px] text-neutral-400">{player.matchesPlayed} Total Played</div>
            </div>

            <div className="p-4 rounded-2xl bg-neutral-900/90 border border-neutral-800 space-y-1">
              <div className="text-[10px] text-neutral-400 font-bold uppercase">WIN RATE</div>
              <div className="font-athletic text-3xl text-emerald-400 font-bold">{winRate}%</div>
              <div className="text-[10px] text-neutral-400 font-medium">Ranked Fixtures</div>
            </div>

            <div className="p-4 rounded-2xl bg-neutral-900/90 border border-neutral-800 space-y-1 col-span-2 sm:col-span-1">
              <div className="text-[10px] text-neutral-400 font-bold uppercase">RECENT FORM</div>
              <div className="flex items-center gap-1 pt-1">
                {player.recentForm.map((res, i) => (
                  <span
                    key={i}
                    className={`w-6 h-6 rounded-md font-bold text-xs flex items-center justify-center font-athletic ${
                      res === "W"
                        ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                        : "bg-red-500/20 text-red-400 border border-red-500/30"
                    }`}
                  >
                    {res}
                  </span>
                ))}
              </div>
              <div className="text-[10px] text-neutral-400 mt-1">Last 5 Matches</div>
            </div>
          </div>
        </div>

        {/* Profile Tabs Navigation */}
        <div className="flex items-center gap-1 overflow-x-auto pb-2 border-b border-neutral-800 scrollbar-none">
          {(["OVERVIEW", "MATCHES", "RESULTS", "STATISTICS", "LADDER", "LOYALTY"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2.5 rounded-xl font-athletic text-xs tracking-wider transition-all whitespace-nowrap ${
                activeTab === tab
                  ? "bg-lime text-black font-black shadow-neon-sm"
                  : "text-neutral-400 hover:text-white hover:bg-neutral-900"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab 1: Overview */}
        {activeTab === "OVERVIEW" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-6">
              {/* Player Attributes */}
              <div className="p-6 rounded-3xl bg-[#121212] border border-neutral-800 space-y-4">
                <h3 className="font-athletic text-xl text-white tracking-wider">
                  PLAYING STYLE & EQUIPMENT
                </h3>
                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div className="p-3.5 rounded-xl bg-neutral-900 border border-neutral-800">
                    <span className="text-neutral-400 block text-[10px] font-bold uppercase">PREFERRED SIDE</span>
                    <strong className="text-white text-sm font-athletic">{player.preferredSide} Side</strong>
                  </div>
                  <div className="p-3.5 rounded-xl bg-neutral-900 border border-neutral-800">
                    <span className="text-neutral-400 block text-[10px] font-bold uppercase">DOMINANT HAND</span>
                    <strong className="text-white text-sm font-athletic">{player.handedness || "Right Handed"}</strong>
                  </div>
                  <div className="p-3.5 rounded-xl bg-neutral-900 border border-neutral-800 sm:col-span-2">
                    <span className="text-neutral-400 block text-[10px] font-bold uppercase">WEAPON OF CHOICE</span>
                    <strong className="text-lime text-sm font-athletic">{player.racket || "Bullpadel Vertex 03"}</strong>
                  </div>
                </div>
              </div>

              {/* Recent Match Logs */}
              <div className="p-6 rounded-3xl bg-[#121212] border border-neutral-800 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-athletic text-xl text-white tracking-wider">
                    RECENT MATCHES
                  </h3>
                  <Link href="/matches" className="text-xs text-lime font-bold hover:underline">
                    View All
                  </Link>
                </div>

                <div className="space-y-3">
                  {playerMatches.map((m) => (
                    <MatchCard key={m.id} match={m} />
                  ))}
                </div>
              </div>
            </div>

            {/* Right 5 Cols: Monthly Loyalty Progress */}
            <div className="lg:col-span-5 space-y-6">
              <div className="p-6 rounded-3xl bg-[#121212] border border-lime/30 space-y-4">
                <div className="flex items-center gap-2 text-lime font-athletic text-lg font-bold">
                  <Gift className="w-5 h-5" />
                  MONTHLY LOYALTY STATUS
                </div>

                <div className="p-4 rounded-2xl bg-neutral-950 border border-neutral-800 space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-neutral-400">August 2026</span>
                    <span className="text-lime font-bold font-mono">8 / 10 Games</span>
                  </div>

                  <div className="w-full h-3 rounded-full bg-neutral-900 overflow-hidden border border-neutral-800">
                    <div className="h-full bg-lime rounded-full" style={{ width: "80%" }} />
                  </div>

                  <div className="text-[11px] text-neutral-400 pt-1">
                    2 more verified games this month to unlock <strong>1 Free Court Hour</strong>.
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Matches */}
        {activeTab === "MATCHES" && (
          <div className="space-y-4">
            <h3 className="font-athletic text-2xl text-white">UPCOMING & OPEN MATCH FIXTURES</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {playerMatches.map((m) => (
                <MatchCard key={m.id} match={m} />
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Results */}
        {activeTab === "RESULTS" && (
          <div className="p-6 rounded-3xl bg-[#121212] border border-neutral-800 space-y-4">
            <h3 className="font-athletic text-2xl text-white">OFFICIAL VERIFIED SCORES</h3>
            <div className="space-y-3">
              {playerMatches.filter((m) => m.status === "COMPLETED").map((m) => (
                <div key={m.id} className="p-4 rounded-2xl bg-neutral-900 border border-neutral-800 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-athletic text-lg text-white">{m.title}</div>
                    <div className="text-neutral-400">{m.date} · {m.courtName}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-athletic text-2xl text-lime font-black">{m.result?.scoreString}</div>
                    <div className="text-[10px] text-emerald-400 font-bold">Winner: {m.result?.winnerTeam}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 4: Statistics */}
        {activeTab === "STATISTICS" && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-6 rounded-3xl bg-[#121212] border border-neutral-800 space-y-1">
              <span className="text-xs text-neutral-400 font-bold uppercase">TOTAL GAMES PLAYED</span>
              <div className="font-athletic text-4xl text-white">{player.matchesPlayed}</div>
            </div>
            <div className="p-6 rounded-3xl bg-[#121212] border border-neutral-800 space-y-1">
              <span className="text-xs text-neutral-400 font-bold uppercase">TOTAL WINS</span>
              <div className="font-athletic text-4xl text-emerald-400">{player.wins}</div>
            </div>
            <div className="p-6 rounded-3xl bg-[#121212] border border-neutral-800 space-y-1">
              <span className="text-xs text-neutral-400 font-bold uppercase">TOTAL LOSSES</span>
              <div className="font-athletic text-4xl text-red-400">{player.losses}</div>
            </div>
          </div>
        )}

        {/* Tab 5: Ladder */}
        {activeTab === "LADDER" && (
          <div className="p-6 rounded-3xl bg-[#121212] border border-neutral-800 space-y-3">
            <h3 className="font-athletic text-2xl text-white">LADDER DIVISION STATUS</h3>
            <p className="text-xs text-neutral-300">
              Current ranking in <strong>{player.division} Division</strong>: Position <strong>#{player.rank}</strong> with <strong>{player.points} ranking points</strong>.
            </p>
          </div>
        )}

        {/* Tab 6: Loyalty */}
        {activeTab === "LOYALTY" && (
          <div className="p-6 rounded-3xl bg-[#121212] border border-neutral-800 space-y-4">
            <h3 className="font-athletic text-2xl text-white">MONTHLY LOYALTY HISTORY</h3>
            <div className="space-y-2">
              {(loyalty.history || []).map((h, i) => (
                <div key={i} className="p-4 rounded-2xl bg-neutral-900 border border-neutral-800 flex items-center justify-between text-xs">
                  <div>
                    <strong className="text-white font-athletic text-base">{h.monthLabel}</strong>
                    <div className="text-neutral-400">{h.gamesCount} Verified Games Completed</div>
                  </div>
                  <div className="text-right text-lime font-bold">
                    {h.rewardsUnlocked.join(" · ")}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
