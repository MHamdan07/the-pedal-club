"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Trophy, ArrowUpRight, TrendingUp, TrendingDown, Minus, Swords, ChevronRight } from "lucide-react";
import { MOCK_INTERMEDIATE_TEAMS, MOCK_BEGINNER_TEAMS } from "@/lib/mock-data";
import { Division } from "@/types";
import { Button } from "@/components/ui/Button";

export function LadderPreview() {
  const [activeDivision, setActiveDivision] = useState<Division>("INTERMEDIATE");

  const teams = activeDivision === "INTERMEDIATE" ? MOCK_INTERMEDIATE_TEAMS : MOCK_BEGINNER_TEAMS;
  const displayTeams = teams.slice(0, 4);

  return (
    <section className="py-20 bg-[#0B0B0B] border-b border-neutral-800/80 relative overflow-hidden">
      {/* Background Accent Grid */}
      <div className="absolute inset-0 bg-court-pattern opacity-20 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-lime font-bold text-xs uppercase tracking-widest mb-2">
              <Trophy className="w-4 h-4 text-lime" />
              OFFICIAL CLUB COMPETITION
            </div>
            <h2 className="font-athletic text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight">
              THE PADEL <span className="text-lime">LADDER</span>
            </h2>
            <p className="text-xs sm:text-sm text-neutral-400 mt-1">
              Play. Challenge. Win. Climb. Ranked divisions updated weekly.
            </p>
          </div>

          {/* Division Toggle Pills */}
          <div className="flex items-center gap-2 bg-neutral-900/90 p-1.5 rounded-xl border border-neutral-800">
            <button
              onClick={() => setActiveDivision("BEGINNER")}
              className={`px-5 py-2 rounded-lg font-athletic text-sm tracking-wider transition-all ${
                activeDivision === "BEGINNER"
                  ? "bg-lime text-black font-extrabold shadow-neon-sm"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              BEGINNER LADDER
            </button>
            <button
              onClick={() => setActiveDivision("INTERMEDIATE")}
              className={`px-5 py-2 rounded-lg font-athletic text-sm tracking-wider transition-all ${
                activeDivision === "INTERMEDIATE"
                  ? "bg-lime text-black font-extrabold shadow-neon-sm"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              INTERMEDIATE LADDER
            </button>
          </div>
        </div>

        {/* Leaderboard Table Container */}
        <div className="bg-[#121212] border border-neutral-800 rounded-3xl overflow-hidden shadow-2xl">
          
          {/* Table Header */}
          <div className="grid grid-cols-12 px-6 py-4 bg-neutral-900/80 border-b border-neutral-800 text-xs font-bold text-neutral-400 uppercase tracking-wider">
            <div className="col-span-2 sm:col-span-1">RANK</div>
            <div className="col-span-6 sm:col-span-5">TEAM & PLAYERS</div>
            <div className="hidden sm:block sm:col-span-2 text-center">RECORD (W-L)</div>
            <div className="col-span-2 text-center">PTS</div>
            <div className="col-span-2 sm:col-span-2 text-right">ACTION</div>
          </div>

          {/* Table Rows */}
          <div className="divide-y divide-neutral-800/60">
            {displayTeams.map((team, idx) => {
              const isFirst = team.rank === 1;
              return (
                <div
                  key={team.id}
                  className={`grid grid-cols-12 px-6 py-4.5 items-center transition-colors ${
                    isFirst ? "bg-lime/[0.04] hover:bg-lime/[0.08]" : "hover:bg-neutral-800/40"
                  }`}
                >
                  {/* Rank & Trend */}
                  <div className="col-span-2 sm:col-span-1 flex items-center gap-2">
                    <span
                      className={`w-8 h-8 rounded-lg flex items-center justify-center font-athletic text-lg font-extrabold ${
                        isFirst
                          ? "bg-lime text-black shadow-neon-sm"
                          : "bg-neutral-800 text-neutral-200"
                      }`}
                    >
                      {team.rank}
                    </span>
                    <span className="hidden sm:inline-flex items-center text-[11px]">
                      {team.trend > 0 ? (
                        <span className="text-emerald-400 font-bold flex items-center">
                          <TrendingUp className="w-3 h-3 mr-0.5" />+{team.trend}
                        </span>
                      ) : team.trend < 0 ? (
                        <span className="text-red-400 font-bold flex items-center">
                          <TrendingDown className="w-3 h-3 mr-0.5" />
                          {team.trend}
                        </span>
                      ) : (
                        <span className="text-neutral-500">
                          <Minus className="w-3 h-3" />
                        </span>
                      )}
                    </span>
                  </div>

                  {/* Team & Players */}
                  <div className="col-span-6 sm:col-span-5">
                    <Link
                      href={`/ladder/team/${team.slug}`}
                      className="font-athletic text-lg sm:text-xl text-white hover:text-lime transition-colors block"
                    >
                      {team.name}
                    </Link>
                    <div className="text-xs text-neutral-400 truncate">
                      {team.players.map((p) => p.name).join(" & ")}
                    </div>
                  </div>

                  {/* Record */}
                  <div className="hidden sm:block sm:col-span-2 text-center">
                    <span className="text-xs font-semibold text-neutral-300">
                      {team.wins}W - {team.losses}L
                    </span>
                    <div className="text-[10px] text-neutral-500">{team.winRate}% win rate</div>
                  </div>

                  {/* Points */}
                  <div className="col-span-2 text-center">
                    <span className="font-athletic text-xl sm:text-2xl text-lime font-extrabold">
                      {team.points}
                    </span>
                    <div className="text-[9px] text-neutral-500 uppercase tracking-wider">PTS</div>
                  </div>

                  {/* Action */}
                  <div className="col-span-2 sm:col-span-2 text-right">
                    <Link href={`/challenges?opponent=${team.id}`}>
                      <Button
                        variant={isFirst ? "primary" : "secondary"}
                        size="sm"
                        className="text-xs px-3 py-1.5"
                      >
                        <Swords className="w-3.5 h-3.5 mr-1" />
                        <span className="hidden sm:inline">CHALLENGE</span>
                      </Button>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Bar */}
          <div className="p-4 bg-neutral-950 border-t border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs text-neutral-400">
              Showing top 4 of {teams.length} teams in {activeDivision} tier.
            </div>

            <div className="flex items-center gap-3">
              <Link href="/ladder">
                <Button variant="primary" size="sm" className="bg-lime text-black font-extrabold text-xs">
                  VIEW FULL LADDER <ChevronRight className="w-3.5 h-3.5 ml-1" />
                </Button>
              </Link>
              <Link href="/ladder">
                <Button variant="ghost" size="sm" className="text-xs text-neutral-300">
                  LADDER RULES & REGISTRATION →
                </Button>
              </Link>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
