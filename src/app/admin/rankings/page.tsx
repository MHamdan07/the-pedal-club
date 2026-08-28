"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Flame, 
  Trophy, 
  RotateCcw, 
  Search, 
  TrendingUp, 
  TrendingDown, 
  Minus,
  Sparkles,
  Lock
} from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/Button";
import { MOCK_INTERMEDIATE_TEAMS, MOCK_BEGINNER_TEAMS } from "@/lib/mock-data";
import { Division } from "@/types";
import { logAdminAction } from "@/lib/cms/audit-logger";

export default function RankingsAdminPage() {
  const [activeDivision, setActiveDivision] = useState<Division>("INTERMEDIATE");
  const [locked, setLocked] = useState(false);

  const teams = activeDivision === "INTERMEDIATE" ? MOCK_INTERMEDIATE_TEAMS : MOCK_BEGINNER_TEAMS;

  const toggleLock = () => {
    const next = !locked;
    setLocked(next);
    logAdminAction({
      action: `${next ? "Locked" : "Unlocked"} Ranking Standings for ${activeDivision}`,
      entity: "Rankings Governance",
    });
  };

  return (
    <AdminLayout>
      <div className="space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-lime font-bold text-xs uppercase tracking-widest mb-1">
              <Flame className="w-3.5 h-3.5" />
              OFFICIAL LEADERBOARDS & ELO
            </div>
            <h1 className="font-athletic text-3xl sm:text-5xl text-white tracking-tight">
              RANKING <span className="text-lime">STANDINGS</span>
            </h1>
            <p className="text-xs sm:text-sm text-neutral-400 max-w-xl">
              Live ranking algorithm verification, trend velocity, and season lock controls.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Button
              size="sm"
              variant={locked ? "primary" : "secondary"}
              onClick={toggleLock}
              className={`text-xs ${locked ? "bg-amber-400 text-black font-extrabold" : ""}`}
            >
              <Lock className="w-3.5 h-3.5 mr-1" /> {locked ? "LOCKED FOR SEASON" : "LOCK STANDINGS"}
            </Button>
          </div>
        </div>

        {/* Division Switcher */}
        <div className="flex items-center gap-2 bg-[#121212] p-2 rounded-2xl border border-neutral-800">
          <button
            onClick={() => setActiveDivision("INTERMEDIATE")}
            className={`px-4 py-2 rounded-xl font-athletic text-xs tracking-wider transition-all ${
              activeDivision === "INTERMEDIATE"
                ? "bg-lime text-black font-extrabold shadow-neon-sm"
                : "text-neutral-400 hover:text-white"
            }`}
          >
            INTERMEDIATE STANDINGS
          </button>
          <button
            onClick={() => setActiveDivision("BEGINNER")}
            className={`px-4 py-2 rounded-xl font-athletic text-xs tracking-wider transition-all ${
              activeDivision === "BEGINNER"
                ? "bg-lime text-black font-extrabold shadow-neon-sm"
                : "text-neutral-400 hover:text-white"
            }`}
          >
            BEGINNER STANDINGS
          </button>
        </div>

        {/* Leaderboard Table */}
        <div className="rounded-3xl bg-[#121212] border border-neutral-800 overflow-hidden shadow-2xl">
          <div className="grid grid-cols-12 px-6 py-4 bg-neutral-900/80 border-b border-neutral-800 text-xs font-bold text-neutral-400 uppercase tracking-wider">
            <div className="col-span-2 sm:col-span-1">RANK</div>
            <div className="col-span-5">TEAM & PLAYERS</div>
            <div className="col-span-2 text-center">TREND</div>
            <div className="col-span-2 text-center">MATCH RECORD</div>
            <div className="col-span-2 text-right">TOTAL POINTS</div>
          </div>

          <div className="divide-y divide-neutral-800/60 text-xs">
            {teams.map((t) => (
              <div
                key={t.id}
                className="grid grid-cols-12 px-6 py-4 items-center hover:bg-neutral-800/30 transition-colors"
              >
                <div className="col-span-2 sm:col-span-1">
                  <span className="w-8 h-8 rounded-lg bg-neutral-800 text-lime font-athletic text-lg font-bold flex items-center justify-center">
                    #{t.rank}
                  </span>
                </div>

                <div className="col-span-5 space-y-0.5">
                  <div className="font-bold text-white text-sm">{t.name}</div>
                  <div className="text-[11px] text-neutral-400">{t.players.map((p) => p.name).join(" & ")}</div>
                </div>

                <div className="col-span-2 text-center">
                  {t.trend > 0 ? (
                    <span className="text-emerald-400 font-bold inline-flex items-center">
                      <TrendingUp className="w-3.5 h-3.5 mr-0.5" /> +{t.trend}
                    </span>
                  ) : t.trend < 0 ? (
                    <span className="text-red-400 font-bold inline-flex items-center">
                      <TrendingDown className="w-3.5 h-3.5 mr-0.5" /> {t.trend}
                    </span>
                  ) : (
                    <span className="text-neutral-500 font-bold inline-flex items-center">
                      <Minus className="w-3.5 h-3.5 mr-0.5" /> 0
                    </span>
                  )}
                </div>

                <div className="col-span-2 text-center text-neutral-300">
                  <span className="font-bold">{t.wins}W - {t.losses}L</span>
                  <div className="text-[10px] text-neutral-500">{t.winRate}% win rate</div>
                </div>

                <div className="col-span-2 text-right">
                  <span className="font-athletic text-xl text-lime font-black">{t.points}</span>
                  <span className="text-[10px] text-neutral-500 ml-1">PTS</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </AdminLayout>
  );
}
