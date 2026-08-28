"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Trophy, TrendingUp, TrendingDown, Minus, Award, Swords, Search } from "lucide-react";
import { MOCK_INTERMEDIATE_TEAMS, MOCK_BEGINNER_TEAMS } from "@/lib/mock-data";
import { Division } from "@/types";
import { Button } from "@/components/ui/Button";

export default function RankingsPage() {
  const [activeDivision, setActiveDivision] = useState<Division>("INTERMEDIATE");
  const [activeSeason, setActiveSeason] = useState<string>("AUGUST 2026");
  const [search, setSearch] = useState<string>("");

  const teams = activeDivision === "INTERMEDIATE" ? MOCK_INTERMEDIATE_TEAMS : MOCK_BEGINNER_TEAMS;
  const filtered = teams.filter(
    (t) =>
      t.name.toLowerCase().includes(search.toLowerCase()) ||
      t.players.some((p) => p.name.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-[#0B0B0B] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="mb-10 text-left">
          <div className="inline-flex items-center gap-2 text-lime font-bold text-xs uppercase tracking-widest mb-2">
            <Award className="w-4 h-4 text-lime" />
            CLUB STANDINGS & LEADERBOARD
          </div>
          <h1 className="font-athletic text-4xl sm:text-6xl text-white tracking-tight">
            OFFICIAL <span className="text-lime">RANKINGS</span>
          </h1>
          <p className="text-xs sm:text-base text-neutral-300 max-w-2xl mt-1">
            Real-time points calculation and rank movement across all divisions.
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div className="bg-[#121212] border border-neutral-800 rounded-2xl p-4 mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            <button
              onClick={() => setActiveDivision("INTERMEDIATE")}
              className={`px-5 py-2 rounded-xl font-athletic text-sm tracking-wider transition-all ${
                activeDivision === "INTERMEDIATE"
                  ? "bg-lime text-black font-extrabold shadow-neon-sm"
                  : "bg-neutral-900 text-neutral-400 hover:text-white"
              }`}
            >
              INTERMEDIATE DIVISION
            </button>
            <button
              onClick={() => setActiveDivision("BEGINNER")}
              className={`px-5 py-2 rounded-xl font-athletic text-sm tracking-wider transition-all ${
                activeDivision === "BEGINNER"
                  ? "bg-lime text-black font-extrabold shadow-neon-sm"
                  : "bg-neutral-900 text-neutral-400 hover:text-white"
              }`}
            >
              BEGINNER DIVISION
            </button>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <select
              value={activeSeason}
              onChange={(e) => setActiveSeason(e.target.value)}
              className="bg-neutral-900 border border-neutral-800 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-lime"
            >
              <option>AUGUST 2026 SEASON</option>
              <option>JULY 2026 SEASON</option>
              <option>ALL TIME STANDINGS</option>
            </select>

            <div className="relative flex-1 md:w-60">
              <Search className="w-3.5 h-3.5 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search player or team..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-neutral-900 border border-neutral-800 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-lime"
              />
            </div>
          </div>
        </div>

        {/* Big Leaderboard Table */}
        <div className="bg-[#121212] border border-neutral-800 rounded-3xl overflow-hidden shadow-2xl">
          
          {/* Table Header */}
          <div className="grid grid-cols-12 px-6 py-4 bg-neutral-900/90 border-b border-neutral-800 text-xs font-bold text-neutral-400 uppercase tracking-wider">
            <div className="col-span-2 sm:col-span-1">RANK</div>
            <div className="col-span-5 sm:col-span-4">TEAM / PLAYERS</div>
            <div className="hidden sm:block sm:col-span-2 text-center">MATCHES (W-L)</div>
            <div className="hidden sm:block sm:col-span-2 text-center">WIN RATE</div>
            <div className="col-span-2 sm:col-span-1 text-center">POINTS</div>
            <div className="col-span-3 sm:col-span-2 text-right">TREND / ACTION</div>
          </div>

          {/* Table Rows */}
          <div className="divide-y divide-neutral-800/60">
            {filtered.map((team) => {
              const isFirst = team.rank === 1;
              return (
                <div
                  key={team.id}
                  className={`grid grid-cols-12 px-6 py-4 items-center transition-colors ${
                    isFirst ? "bg-lime/[0.04] hover:bg-lime/[0.08]" : "hover:bg-neutral-800/40"
                  }`}
                >
                  {/* Rank */}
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
                  </div>

                  {/* Team */}
                  <div className="col-span-5 sm:col-span-4">
                    <div className="font-athletic text-lg text-white">{team.name}</div>
                    <div className="text-xs text-neutral-400 truncate">
                      {team.players.map((p) => p.name).join(" & ")}
                    </div>
                  </div>

                  {/* Matches */}
                  <div className="hidden sm:block sm:col-span-2 text-center">
                    <span className="text-xs font-semibold text-white">
                      {team.matchesPlayed} ({team.wins}W - {team.losses}L)
                    </span>
                  </div>

                  {/* Win Rate */}
                  <div className="hidden sm:block sm:col-span-2 text-center">
                    <div className="text-xs font-bold text-neutral-300">{team.winRate}%</div>
                    <div className="w-16 h-1.5 bg-neutral-800 rounded-full mx-auto mt-1 overflow-hidden">
                      <div
                        className="h-full bg-lime rounded-full"
                        style={{ width: `${team.winRate}%` }}
                      />
                    </div>
                  </div>

                  {/* Points */}
                  <div className="col-span-2 sm:col-span-1 text-center">
                    <span className="font-athletic text-2xl text-lime font-black">
                      {team.points}
                    </span>
                  </div>

                  {/* Trend & Challenge Button */}
                  <div className="col-span-3 sm:col-span-2 flex items-center justify-end gap-3">
                    <span className="text-xs font-bold">
                      {team.trend > 0 ? (
                        <span className="text-emerald-400 flex items-center">
                          <TrendingUp className="w-3.5 h-3.5 mr-0.5" />+{team.trend}
                        </span>
                      ) : team.trend < 0 ? (
                        <span className="text-red-400 flex items-center">
                          <TrendingDown className="w-3.5 h-3.5 mr-0.5" />
                          {team.trend}
                        </span>
                      ) : (
                        <span className="text-neutral-500 flex items-center">
                          <Minus className="w-3.5 h-3.5 mr-0.5" /> 0
                        </span>
                      )}
                    </span>

                    <Link href={`/challenges?opponent=${team.id}`}>
                      <Button size="sm" variant="secondary" className="text-[11px] px-2.5 py-1">
                        <Swords className="w-3 h-3 mr-1" />
                        <span className="hidden sm:inline">CHALLENGE</span>
                      </Button>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </div>
  );
}
