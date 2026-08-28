"use client";

import React from "react";
import Link from "next/link";
import { 
  User, 
  Trophy, 
  Calendar, 
  Award, 
  Clock, 
  Zap, 
  CheckCircle2, 
  ArrowRight, 
  Activity,
  Gift,
  Plus,
  Share2,
  FileCheck,
  AlertCircle
} from "lucide-react";
import { MOCK_PLAYERS, MOCK_MATCHES } from "@/lib/mock-data";
import { Button } from "@/components/ui/Button";
import { calculateLoyaltyProgress } from "@/lib/loyalty/loyalty-service";
import { MatchCard } from "@/components/matches/MatchCard";

export default function PlayerDashboard() {
  const player = MOCK_PLAYERS[0]; // Burak Kaya
  const loyalty = calculateLoyaltyProgress(8);
  
  // Pending results requiring action
  const pendingMatches = MOCK_MATCHES.filter((m) => m.status === "OPEN" || m.status === "AWAITING_RESULT");
  const myMatches = MOCK_MATCHES.filter((m) => m.players.some((p) => p.playerId === player.id));

  return (
    <div className="min-h-screen bg-[#0B0B0B] py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        
        {/* Welcome Banner */}
        <div className="rounded-3xl bg-gradient-to-r from-[#181818] via-[#141414] to-[#101010] border border-neutral-800 p-6 sm:p-8 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="relative">
              <img
                src={player.avatar}
                alt={player.name}
                className="w-16 h-16 rounded-2xl object-cover border-2 border-lime shadow-neon-sm"
              />
              <div className="absolute -bottom-1 -right-1 bg-lime text-black font-athletic text-[10px] font-black px-1.5 py-0.2 rounded-full">
                #{player.rank}
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-lime uppercase tracking-widest font-mono">
                  {player.levelName}
                </span>
                <span className="text-xs bg-neutral-800 text-neutral-300 px-2 py-0.5 rounded font-semibold uppercase">
                  {player.division} Division
                </span>
              </div>
              <h1 className="font-athletic text-3xl sm:text-4xl text-white">
                WELCOME BACK, {player.name.toUpperCase()}
              </h1>
              <p className="text-xs text-neutral-400 font-mono">
                @{player.username} · Rating: <strong className="text-lime">{player.rating} PTS</strong>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link href="/matches/create">
              <Button size="sm" className="bg-lime text-black font-extrabold text-xs shadow-neon-sm flex items-center gap-1.5">
                <Plus className="w-4 h-4 stroke-[3]" /> CREATE MATCH
              </Button>
            </Link>
            <Link href="/dashboard/loyalty">
              <Button variant="secondary" size="sm" className="text-xs bg-neutral-900 border border-neutral-700 text-white">
                <Gift className="w-3.5 h-3.5 text-lime mr-1" /> LOYALTY (8/10)
              </Button>
            </Link>
          </div>
        </div>

        {/* 4-Stat Metric Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-6 rounded-2xl bg-[#121212] border border-neutral-800 space-y-1">
            <div className="text-xs font-semibold text-neutral-400 uppercase">CURRENT RATING</div>
            <div className="font-athletic text-4xl text-lime font-black">{player.rating} PTS</div>
            <div className="text-[11px] text-emerald-400 font-bold">Level: {player.levelName}</div>
          </div>

          <div className="p-6 rounded-2xl bg-[#121212] border border-neutral-800 space-y-1">
            <div className="text-xs font-semibold text-neutral-400 uppercase">LADDER RANK</div>
            <div className="font-athletic text-4xl text-white font-bold">#{player.rank}</div>
            <div className="text-[11px] text-neutral-400">{player.wins} Wins / {player.losses} Losses</div>
          </div>

          <div className="p-6 rounded-2xl bg-[#121212] border border-neutral-800 space-y-1">
            <div className="text-xs font-semibold text-neutral-400 uppercase">MONTHLY LOYALTY</div>
            <div className="font-athletic text-4xl text-white font-bold">8 / 10</div>
            <div className="text-[11px] text-lime font-bold">2 games to Free Hour</div>
          </div>

          <div className="p-6 rounded-2xl bg-[#121212] border border-neutral-800 space-y-1">
            <div className="text-xs font-semibold text-neutral-400 uppercase">RECENT FORM</div>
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
            <div className="text-[11px] text-neutral-400 mt-1">Win Rate: 58%</div>
          </div>
        </div>

        {/* 2-Column Dashboard Main Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left 7 Columns: Active Matches & Submit Results */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Action Card: Submit Match Result */}
            <div className="p-6 rounded-3xl bg-gradient-to-br from-lime/15 via-[#141414] to-[#101010] border border-lime/30 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-lime font-bold text-xs uppercase tracking-widest">
                  <FileCheck className="w-4 h-4" />
                  SUBMIT MATCH RESULTS
                </div>
                <span className="text-[10px] bg-lime/20 text-lime font-bold px-2 py-0.5 rounded uppercase">
                  ACTIVE FIXTURE
                </span>
              </div>

              <div>
                <h3 className="font-athletic text-2xl text-white">
                  PLAYED A MATCH RECENTLY?
                </h3>
                <p className="text-xs text-neutral-300 mt-1">
                  Enter your set scores (e.g. 6-4, 4-6, 10-8). Opponents will be notified to confirm, automatically updating player ratings, levels, and monthly loyalty counts.
                </p>
              </div>

              <Link href="/dashboard/matches/match-1/result" className="inline-block pt-1">
                <Button size="sm" className="bg-lime text-black font-extrabold text-xs shadow-neon-sm">
                  SUBMIT SET SCORES
                </Button>
              </Link>
            </div>

            {/* My Active & Upcoming Matches */}
            <div className="p-6 rounded-3xl bg-[#121212] border border-neutral-800 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-neutral-800">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-lime" />
                  <h3 className="font-athletic text-xl text-white">MY ACTIVE MATCHES</h3>
                </div>
                <Link href="/matches/create" className="text-xs text-lime font-bold hover:underline">
                  + Create New
                </Link>
              </div>

              <div className="space-y-3">
                {myMatches.map((match) => (
                  <MatchCard key={match.id} match={match} />
                ))}
              </div>
            </div>

          </div>

          {/* Right 5 Columns: Monthly Loyalty Progress & Quick Links */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Monthly Loyalty Card */}
            <div className="p-6 rounded-3xl bg-[#121212] border border-neutral-800 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-neutral-800">
                <div className="flex items-center gap-2">
                  <Gift className="w-4 h-4 text-lime" />
                  <h3 className="font-athletic text-xl text-white">AUGUST 2026 LOYALTY</h3>
                </div>
                <Link href="/dashboard/loyalty" className="text-xs text-lime font-bold hover:underline">
                  View Full Rewards
                </Link>
              </div>

              <div className="p-4 rounded-2xl bg-neutral-950 border border-neutral-800 space-y-3">
                <div className="flex justify-between text-xs">
                  <span className="text-neutral-400">Games Played This Month</span>
                  <span className="text-lime font-bold font-mono">8 / 10 Games</span>
                </div>

                <div className="w-full h-3 rounded-full bg-neutral-900 overflow-hidden border border-neutral-800">
                  <div className="h-full bg-lime rounded-full" style={{ width: "80%" }} />
                </div>

                <div className="text-xs text-neutral-300">
                  🎁 <strong>Next Reward:</strong> 1 Free Court Hour unlocked at 10 games (2 more games to go!).
                </div>
              </div>

              <div className="space-y-2 text-xs">
                <div className="p-3 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-between">
                  <span className="text-neutral-300">10 Games Milestone</span>
                  <span className="text-lime font-bold">1 Free Hour 🔒</span>
                </div>
                <div className="p-3 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-between">
                  <span className="text-neutral-300">12 Games Milestone</span>
                  <span className="text-neutral-400">1 Free Hour + 20% Off 🔒</span>
                </div>
                <div className="p-3 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-between">
                  <span className="text-neutral-300">15 Games Milestone</span>
                  <span className="text-neutral-400">1 Free Hour + 50% Off 🔒</span>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="p-6 rounded-3xl bg-[#121212] border border-neutral-800 space-y-3">
              <h4 className="font-athletic text-lg text-white">QUICK ACTIONS</h4>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <Link href={`/players/${player.username}`} className="p-3 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-white font-bold text-center">
                  My Public Profile
                </Link>
                <Link href="/ladder" className="p-3 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-white font-bold text-center">
                  Ladder Standings
                </Link>
                <Link href="/matches" className="p-3 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-white font-bold text-center">
                  Open Matches
                </Link>
                <Link href="/coaching" className="p-3 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-white font-bold text-center">
                  Coach Sajjad
                </Link>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
