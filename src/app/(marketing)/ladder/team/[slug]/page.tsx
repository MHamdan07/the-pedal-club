"use client";

import React, { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { 
  Trophy, 
  TrendingUp, 
  Swords, 
  Calendar, 
  Clock, 
  Award, 
  User, 
  ChevronLeft,
  ShieldCheck 
} from "lucide-react";
import { MOCK_INTERMEDIATE_TEAMS, MOCK_BEGINNER_TEAMS, MOCK_MATCHES } from "@/lib/mock-data";
import { Button } from "@/components/ui/Button";

export default function TeamProfilePage() {
  const params = useParams();
  const slug = params?.slug as string;

  const allTeams = [...MOCK_INTERMEDIATE_TEAMS, ...MOCK_BEGINNER_TEAMS];
  const team = allTeams.find((t) => t.slug === slug) || allTeams[0];

  return (
    <div className="min-h-screen bg-[#0B0B0B] py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-8">
        
        {/* Back Link */}
        <Link
          href="/ladder"
          className="inline-flex items-center gap-1.5 text-xs text-neutral-400 hover:text-lime transition-colors"
        >
          <ChevronLeft className="w-4 h-4" /> Back to Padel Ladder
        </Link>

        {/* Team Profile Header Card */}
        <div className="relative rounded-3xl bg-gradient-to-r from-[#181818] via-[#121212] to-[#0E0E0E] border border-neutral-800 p-8 shadow-2xl overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-lime/10 blur-[100px] rounded-full pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="bg-lime text-black font-athletic text-xs px-2.5 py-0.5 rounded font-black">
                  RANK #{team.rank}
                </span>
                <span className="text-xs text-neutral-400 font-semibold uppercase">
                  {team.division} DIVISION
                </span>
              </div>

              <h1 className="font-athletic text-4xl sm:text-5xl text-white tracking-tight">
                {team.name}
              </h1>

              <p className="text-xs text-neutral-400">
                Official Registered Ladder Team · The Padel Range Faisalabad
              </p>
            </div>

            <div className="flex items-center gap-3">
              <Link href={`/challenges?opponent=${team.id}`}>
                <Button className="bg-lime text-black font-extrabold text-xs shadow-neon">
                  <Swords className="w-4 h-4 mr-1.5" /> CHALLENGE THIS PAIR
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Key Statistics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="p-6 rounded-2xl bg-[#121212] border border-neutral-800 text-center space-y-1">
            <div className="font-athletic text-3xl sm:text-4xl text-lime font-black">{team.points}</div>
            <div className="text-[11px] text-neutral-400 font-semibold uppercase">Total Points</div>
          </div>
          <div className="p-6 rounded-2xl bg-[#121212] border border-neutral-800 text-center space-y-1">
            <div className="font-athletic text-3xl sm:text-4xl text-white font-bold">{team.wins} - {team.losses}</div>
            <div className="text-[11px] text-neutral-400 font-semibold uppercase">Record (W-L)</div>
          </div>
          <div className="p-6 rounded-2xl bg-[#121212] border border-neutral-800 text-center space-y-1">
            <div className="font-athletic text-3xl sm:text-4xl text-emerald-400 font-bold">{team.winRate}%</div>
            <div className="text-[11px] text-neutral-400 font-semibold uppercase">Win Rate</div>
          </div>
          <div className="p-6 rounded-2xl bg-[#121212] border border-neutral-800 text-center space-y-1">
            <div className="font-athletic text-3xl sm:text-4xl text-white font-bold">#{team.rank}</div>
            <div className="text-[11px] text-neutral-400 font-semibold uppercase">Best Ranking</div>
          </div>
        </div>

        {/* Players Roster */}
        <div className="p-8 rounded-3xl bg-[#121212] border border-neutral-800 space-y-6">
          <h3 className="font-athletic text-2xl text-white">OFFICIAL ROSTER PLAYERS</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {team.players.map((player) => (
              <div
                key={player.id}
                className="p-5 rounded-2xl bg-neutral-900 border border-neutral-800 flex items-center justify-between"
              >
                <div className="space-y-1">
                  <div className="text-xs text-lime font-bold uppercase">
                    {player.preferredSide} Side Player
                  </div>
                  <div className="font-athletic text-2xl text-white">{player.name}</div>
                  <div className="text-xs text-neutral-400">
                    Skill Rating: {player.rating} · Form: {player.recentForm?.join(" - ")}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[10px] text-neutral-500 font-mono">Racket</div>
                  <div className="text-xs text-neutral-300 font-semibold">{player.racket || "Pro Racket"}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Matches */}
        <div className="p-8 rounded-3xl bg-[#121212] border border-neutral-800 space-y-6">
          <h3 className="font-athletic text-2xl text-white">RECENT MATCH HISTORY</h3>
          <div className="space-y-3">
            {MOCK_MATCHES.map((m) => (
              <div
                key={m.id}
                className="p-4 rounded-xl bg-neutral-900 border border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs"
              >
                <div>
                  <div className="font-semibold text-white">
                    {m.team1.name} vs {m.team2.name}
                  </div>
                  <div className="text-neutral-400 text-[11px] mt-0.5">
                    {m.date} · {m.court}
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-athletic text-xl text-lime">{m.score}</span>
                  <span className="bg-lime/20 text-lime px-2.5 py-0.5 rounded font-bold uppercase text-[10px]">
                    Winner: {m.winnerName}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
