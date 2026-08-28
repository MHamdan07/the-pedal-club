"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Trophy, 
  Plus, 
  Crown, 
  CheckCircle2, 
  Sparkles, 
  ArrowRight,
  Edit3
} from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/Button";

export default function TournamentsAdminPage() {
  const [activeTab, setActiveTab] = useState<"BRACKET" | "PARTICIPANTS" | "MATCHES">("BRACKET");

  const bracketData = {
    quarterFinals: [
      { id: "QF-1", team1: "Apex Padel", team2: "Power Smash", score: "6-2, 6-4", winner: "Apex Padel" },
      { id: "QF-2", team1: "Canal Kings", team2: "Range Strikers", score: "7-5, 6-3", winner: "Canal Kings" },
      { id: "QF-3", team1: "Faisalabad Smashers", team2: "Viper Padel", score: "6-4, 4-6, 10-8", winner: "Faisalabad Smashers" },
      { id: "QF-4", team1: "Ace Masters", team2: "Spin Wizards", score: "6-3, 6-1", winner: "Ace Masters" },
    ],
    semiFinals: [
      { id: "SF-1", team1: "Apex Padel", team2: "Canal Kings", score: "6-3, 6-4", winner: "Apex Padel" },
      { id: "SF-2", team1: "Faisalabad Smashers", team2: "Ace Masters", score: "7-6, 4-6, 11-9", winner: "Faisalabad Smashers" },
    ],
    final: {
      id: "FN-1",
      team1: "Apex Padel",
      team2: "Faisalabad Smashers",
      score: "6-4, 3-6, 10-7",
      winner: "Apex Padel",
    },
  };

  return (
    <AdminLayout>
      <div className="space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-lime font-bold text-xs uppercase tracking-widest mb-1">
              <Trophy className="w-3.5 h-3.5" />
              KNOCKOUT BRACKET & DRAWS ENGINE
            </div>
            <h1 className="font-athletic text-3xl sm:text-5xl text-white tracking-tight">
              TOURNAMENT <span className="text-lime">BRACKET MANAGER</span>
            </h1>
            <p className="text-xs sm:text-sm text-neutral-400 max-w-xl">
              Manage live knockout draws, score inputs, bracket advancement, and crown champions.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Button size="sm" className="bg-lime text-black font-extrabold text-xs">
              <Sparkles className="w-3.5 h-3.5 mr-1" /> Generate 16-Team Bracket
            </Button>
          </div>
        </div>

        {/* Featured Tournament Card */}
        <div className="rounded-3xl bg-[#121212] border border-neutral-800 p-6 sm:p-8 space-y-6 shadow-2xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-lime text-black font-athletic text-xl font-bold flex items-center justify-center">
                🏆
              </div>
              <div>
                <h3 className="font-athletic text-2xl text-white">THE PADEL RANGE CUP 2026</h3>
                <div className="text-xs text-neutral-400">Intermediate Knockout Division · PKR 50,000 Prize Pool</div>
              </div>
            </div>

            <span className="text-[10px] bg-lime/20 text-lime font-bold px-3 py-1 rounded-full uppercase border border-lime/30">
              FINALS COMPLETED
            </span>
          </div>

          {/* Interactive Knockout Bracket Visual */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 items-center">
            
            {/* Quarterfinals */}
            <div className="space-y-4">
              <div className="text-xs font-bold text-neutral-400 uppercase tracking-wider text-center">
                QUARTERFINALS
              </div>
              {bracketData.quarterFinals.slice(0, 2).map((m) => (
                <div key={m.id} className="p-3.5 rounded-2xl bg-neutral-900 border border-neutral-800 space-y-1.5 text-xs">
                  <div className="flex justify-between font-bold text-white">
                    <span>{m.team1}</span>
                    <span className="text-lime">{m.winner === m.team1 ? "✓" : ""}</span>
                  </div>
                  <div className="flex justify-between font-bold text-neutral-400">
                    <span>{m.team2}</span>
                    <span className="text-lime">{m.winner === m.team2 ? "✓" : ""}</span>
                  </div>
                  <div className="text-[10px] text-neutral-500 pt-1 border-t border-neutral-800 font-mono">
                    Score: {m.score}
                  </div>
                </div>
              ))}
            </div>

            {/* Semifinals */}
            <div className="space-y-4">
              <div className="text-xs font-bold text-lime uppercase tracking-wider text-center">
                SEMIFINALS
              </div>
              {bracketData.semiFinals.map((m) => (
                <div key={m.id} className="p-4 rounded-2xl bg-neutral-900 border border-neutral-800 space-y-2 text-xs">
                  <div className="flex justify-between font-bold text-white text-sm">
                    <span>{m.team1}</span>
                    <span className="text-lime font-black">{m.winner === m.team1 ? "WIN" : ""}</span>
                  </div>
                  <div className="flex justify-between font-bold text-neutral-400 text-sm">
                    <span>{m.team2}</span>
                    <span className="text-lime font-black">{m.winner === m.team2 ? "WIN" : ""}</span>
                  </div>
                  <div className="text-[10px] text-neutral-400 pt-1 border-t border-neutral-800 font-mono">
                    Sets: {m.score}
                  </div>
                </div>
              ))}
            </div>

            {/* Grand Final & Champion */}
            <div className="space-y-4">
              <div className="text-xs font-bold text-amber-300 uppercase tracking-wider text-center flex items-center justify-center gap-1">
                <Crown className="w-3.5 h-3.5 text-amber-300" /> GRAND FINAL & CHAMPION
              </div>
              <div className="p-5 rounded-2xl bg-gradient-to-b from-amber-500/10 via-neutral-900 to-neutral-900 border border-amber-500/40 space-y-3 text-xs text-center">
                <div className="w-12 h-12 rounded-full bg-lime text-black flex items-center justify-center mx-auto shadow-neon">
                  <Crown className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-athletic text-2xl text-lime font-black">
                    {bracketData.final.winner}
                  </div>
                  <div className="text-[10px] text-amber-300 font-bold uppercase tracking-wider">
                    CHAMPIONS (PKR 50,000 + TROPHY)
                  </div>
                </div>
                <div className="p-2 bg-black rounded-lg border border-neutral-800 font-mono text-[11px] text-white font-bold">
                  Final Sets: {bracketData.final.score}
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </AdminLayout>
  );
}
