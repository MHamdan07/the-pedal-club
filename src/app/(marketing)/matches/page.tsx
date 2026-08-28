"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Trophy, Calendar, Clock, MapPin, CheckCircle2, Filter } from "lucide-react";
import { MOCK_MATCHES } from "@/lib/mock-data";
import { Division } from "@/types";
import { Button } from "@/components/ui/Button";

export default function MatchesPage() {
  const [filterDiv, setFilterDiv] = useState<string>("ALL");

  const filteredMatches =
    filterDiv === "ALL"
      ? MOCK_MATCHES
      : MOCK_MATCHES.filter((m) => m.division === filterDiv);

  return (
    <div className="min-h-screen bg-[#0B0B0B] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-lime font-bold text-xs uppercase tracking-widest mb-2">
              <Trophy className="w-4 h-4 text-lime" />
              RECORD OF COMPETITIVE PLAY
            </div>
            <h1 className="font-athletic text-4xl sm:text-6xl text-white tracking-tight">
              MATCH <span className="text-lime">RESULTS & SCORES</span>
            </h1>
            <p className="text-xs sm:text-base text-neutral-300 max-w-xl mt-1">
              Verified set scores, tiebreak drama, and head-to-head ladder match histories.
            </p>
          </div>

          {/* Division Filter */}
          <div className="flex items-center gap-2 bg-neutral-900 p-1.5 rounded-xl border border-neutral-800">
            {["ALL", "INTERMEDIATE", "BEGINNER"].map((div) => (
              <button
                key={div}
                onClick={() => setFilterDiv(div)}
                className={`px-4 py-2 rounded-lg font-athletic text-xs tracking-wider transition-all ${
                  filterDiv === div
                    ? "bg-lime text-black font-extrabold shadow-neon-sm"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                {div}
              </button>
            ))}
          </div>
        </div>

        {/* Match Cards List */}
        <div className="space-y-4">
          {filteredMatches.map((match) => (
            <div
              key={match.id}
              className="rounded-3xl bg-[#121212] border border-neutral-800 p-6 shadow-xl hover:border-lime/40 transition-all"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                
                {/* Meta info */}
                <div className="lg:col-span-3 space-y-1 text-xs text-neutral-400">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-lime uppercase bg-lime/10 px-2 py-0.5 rounded border border-lime/20">
                      {match.division}
                    </span>
                    <span className="text-emerald-400 font-bold uppercase">COMPLETED</span>
                  </div>
                  <div className="flex items-center gap-1.5 pt-1">
                    <Calendar className="w-3.5 h-3.5 text-neutral-500" />
                    <span>{match.date} @ {match.time}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-neutral-500" />
                    <span>{match.court}</span>
                  </div>
                </div>

                {/* Teams & Scorecard */}
                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-11 gap-4 items-center bg-neutral-900/90 p-4 rounded-2xl border border-neutral-800">
                  
                  {/* Team 1 */}
                  <div className="sm:col-span-4 text-left sm:text-right">
                    <div
                      className={`font-athletic text-xl ${
                        match.winnerId === match.team1.id
                          ? "text-lime font-black"
                          : "text-neutral-300"
                      }`}
                    >
                      {match.team1.name}
                    </div>
                    <div className="text-[11px] text-neutral-400 truncate">
                      {match.team1.players.map((p) => p.name).join(" & ")}
                    </div>
                  </div>

                  {/* Sets Score Box */}
                  <div className="sm:col-span-3 text-center py-2 px-3 bg-neutral-950 rounded-xl border border-neutral-800">
                    <div className="font-athletic text-2xl text-white tracking-widest font-extrabold">
                      {match.score}
                    </div>
                    <div className="text-[9px] text-neutral-500 uppercase tracking-widest mt-0.5">
                      FINAL SETS
                    </div>
                  </div>

                  {/* Team 2 */}
                  <div className="sm:col-span-4 text-left">
                    <div
                      className={`font-athletic text-xl ${
                        match.winnerId === match.team2.id
                          ? "text-lime font-black"
                          : "text-neutral-300"
                      }`}
                    >
                      {match.team2.name}
                    </div>
                    <div className="text-[11px] text-neutral-400 truncate">
                      {match.team2.players.map((p) => p.name).join(" & ")}
                    </div>
                  </div>

                </div>

                {/* Winner Callout */}
                <div className="lg:col-span-2 text-left lg:text-right space-y-1">
                  <div className="text-[10px] text-neutral-400 uppercase font-semibold">WINNER (+3 PTS)</div>
                  <div className="font-athletic text-lg text-lime font-bold">
                    {match.winnerName}
                  </div>
                  <div className="text-[11px] text-neutral-500">Duration: {match.durationMinutes} mins</div>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
