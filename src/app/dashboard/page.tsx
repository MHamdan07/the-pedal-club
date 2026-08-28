"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  User, 
  Trophy, 
  Calendar, 
  Swords, 
  Award, 
  Clock, 
  Zap, 
  CheckCircle2, 
  ArrowRight, 
  Activity,
  CreditCard
} from "lucide-react";
import { MOCK_PLAYERS, MOCK_INTERMEDIATE_TEAMS, MOCK_CHALLENGES, MOCK_MATCHES } from "@/lib/mock-data";
import { Button } from "@/components/ui/Button";

export default function PlayerDashboard() {
  const player = MOCK_PLAYERS[0]; // Hamza Tariq
  const team = MOCK_INTERMEDIATE_TEAMS[0]; // Apex Padel

  return (
    <div className="min-h-screen bg-[#0B0B0B] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        
        {/* Welcome Header */}
        <div className="rounded-3xl bg-gradient-to-r from-[#181818] via-[#141414] to-[#101010] border border-neutral-800 p-8 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 rounded-2xl bg-lime/10 border-2 border-lime flex items-center justify-center text-lime font-athletic text-3xl font-black shadow-neon-sm">
              HT
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-lime uppercase tracking-widest">
                  PLAYER PORTAL
                </span>
                <span className="text-xs bg-neutral-800 text-neutral-300 px-2 py-0.5 rounded font-semibold uppercase">
                  Intermediate Division
                </span>
              </div>
              <h1 className="font-athletic text-3xl sm:text-4xl text-white">
                WELCOME BACK, {player.name.toUpperCase()}
              </h1>
              <p className="text-xs text-neutral-400">
                Team: <strong className="text-white">{team.name}</strong> · Registered with The Padel Range
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link href="/booking">
              <Button size="sm" className="bg-lime text-black font-extrabold text-xs shadow-neon-sm">
                <Zap className="w-3.5 h-3.5 fill-black mr-1" /> BOOK COURT
              </Button>
            </Link>
            <Link href="/challenges">
              <Button variant="secondary" size="sm" className="text-xs">
                <Swords className="w-3.5 h-3.5 mr-1 text-lime" /> NEW CHALLENGE
              </Button>
            </Link>
          </div>
        </div>

        {/* Player Stats 4-Card Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-6 rounded-2xl bg-[#121212] border border-neutral-800 space-y-1">
            <div className="text-xs font-semibold text-neutral-400 uppercase">CURRENT RANK</div>
            <div className="font-athletic text-4xl text-lime font-black"># {team.rank}</div>
            <div className="text-[11px] text-emerald-400 font-bold">Top of Intermediate Tier</div>
          </div>

          <div className="p-6 rounded-2xl bg-[#121212] border border-neutral-800 space-y-1">
            <div className="text-xs font-semibold text-neutral-400 uppercase">RANKING POINTS</div>
            <div className="font-athletic text-4xl text-white font-bold">{team.points} PTS</div>
            <div className="text-[11px] text-neutral-400">12 Wins / 2 Losses</div>
          </div>

          <div className="p-6 rounded-2xl bg-[#121212] border border-neutral-800 space-y-1">
            <div className="text-xs font-semibold text-neutral-400 uppercase">WIN RATE</div>
            <div className="font-athletic text-4xl text-emerald-400 font-bold">{team.winRate}%</div>
            <div className="text-[11px] text-neutral-400">{team.matchesPlayed} Ladder Fixtures</div>
          </div>

          <div className="p-6 rounded-2xl bg-[#121212] border border-neutral-800 space-y-1">
            <div className="text-xs font-semibold text-neutral-400 uppercase">MEMBERSHIP</div>
            <div className="font-athletic text-3xl text-white font-bold">RANGE PRO VIP</div>
            <div className="text-[11px] text-lime font-bold">Active & Verified</div>
          </div>
        </div>

        {/* 2-Column Dashboard Body */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left 7 Cols: Next Booking & Active Challenges */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Upcoming Court Reservation */}
            <div className="p-6 rounded-3xl bg-[#121212] border border-neutral-800 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-neutral-800">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-lime" />
                  <h3 className="font-athletic text-xl text-white">UPCOMING COURT RESERVATION</h3>
                </div>
                <span className="text-[10px] bg-lime/20 text-lime font-bold px-2 py-0.5 rounded uppercase">
                  CONFIRMED
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-neutral-900 border border-neutral-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-bold text-lime uppercase">
                    CENTER COURT 01 (CHAMPIONSHIP PANORAMIC)
                  </div>
                  <div className="font-athletic text-2xl text-white mt-0.5">
                    Tonight @ 19:30 - 21:00 (90 mins)
                  </div>
                  <div className="text-xs text-neutral-400 mt-1">
                    📍 The Padel Range · East Canal Road Faisalabad
                  </div>
                </div>

                <Link href="/booking">
                  <Button variant="secondary" size="sm" className="text-xs">
                    VIEW DETAILS
                  </Button>
                </Link>
              </div>
            </div>

            {/* Active Challenges */}
            <div className="p-6 rounded-3xl bg-[#121212] border border-neutral-800 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-neutral-800">
                <div className="flex items-center gap-2">
                  <Swords className="w-4 h-4 text-lime" />
                  <h3 className="font-athletic text-xl text-white">ACTIVE LADDER CHALLENGES</h3>
                </div>
                <Link href="/challenges" className="text-xs text-lime font-bold hover:underline">
                  View All
                </Link>
              </div>

              <div className="space-y-3">
                {MOCK_CHALLENGES.map((ch) => (
                  <div
                    key={ch.id}
                    className="p-4 rounded-2xl bg-neutral-900 border border-neutral-800 flex items-center justify-between text-xs"
                  >
                    <div>
                      <div className="font-bold text-white text-sm">
                        {ch.challengerTeamName} vs {ch.defenderTeamName}
                      </div>
                      <div className="text-neutral-400 mt-0.5">
                        {ch.date} · {ch.timeSlot} · {ch.court}
                      </div>
                    </div>
                    <span
                      className={`font-bold px-2 py-0.5 rounded uppercase text-[10px] ${
                        ch.status === "PENDING"
                          ? "bg-amber-500/20 text-amber-300"
                          : "bg-lime/20 text-lime"
                      }`}
                    >
                      {ch.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right 5 Cols: Recent Match Results & Quick Actions */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="p-6 rounded-3xl bg-[#121212] border border-neutral-800 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-neutral-800">
                <div className="flex items-center gap-2">
                  <Trophy className="w-4 h-4 text-lime" />
                  <h3 className="font-athletic text-xl text-white">RECENT MATCH LOGS</h3>
                </div>
                <Link href="/matches" className="text-xs text-lime font-bold hover:underline">
                  All Matches
                </Link>
              </div>

              <div className="space-y-3">
                {MOCK_MATCHES.map((m) => (
                  <div
                    key={m.id}
                    className="p-3.5 rounded-xl bg-neutral-900 border border-neutral-800 space-y-1.5"
                  >
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-bold text-white truncate max-w-[180px]">
                        {m.team1.name} vs {m.team2.name}
                      </span>
                      <span className="font-athletic text-lime text-base">{m.score}</span>
                    </div>
                    <div className="flex justify-between items-center text-[10px] text-neutral-400">
                      <span>{m.date}</span>
                      <span className="text-emerald-400 font-bold">Winner: {m.winnerName}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Coach Sajjad Quick Booking */}
            <div className="p-6 rounded-3xl bg-gradient-to-br from-lime/15 to-neutral-900 border border-lime/30 space-y-3">
              <div className="text-xs font-bold text-lime uppercase tracking-widest">
                PRIVATE TECHNIQUE COACHING
              </div>
              <h4 className="font-athletic text-2xl text-white">TRAIN WITH COACH SAJJAD</h4>
              <p className="text-xs text-neutral-300">
                Correct your error shots and build strong muscle memory. All-inclusive Rs. 5,000 package.
              </p>
              <Link href="/coaching" className="block pt-2">
                <Button size="sm" className="w-full bg-lime text-black font-extrabold text-xs">
                  BOOK COACHING SESSION
                </Button>
              </Link>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
