"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Trophy, 
  Calendar, 
  Clock, 
  MapPin, 
  Plus, 
  Filter, 
  Sparkles, 
  Users, 
  Zap, 
  Search 
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { MOCK_MATCHES } from "@/lib/mock-data";
import { Match } from "@/types";
import { MatchCard } from "@/components/matches/MatchCard";
import { JoinMatchModal } from "@/components/matches/JoinMatchModal";
import { MatchShareModal } from "@/components/matches/MatchShareModal";

export default function MatchesHubPage() {
  const [matches, setMatches] = useState<Match[]>(MOCK_MATCHES);
  const [activeTab, setActiveTab] = useState<"OPEN" | "ALL" | "COMPLETED">("OPEN");
  const [filterLevel, setFilterLevel] = useState<string>("ALL");
  const [selectedMatchForJoin, setSelectedMatchForJoin] = useState<Match | null>(null);
  const [selectedMatchForShare, setSelectedMatchForShare] = useState<Match | null>(null);

  const filteredMatches = matches.filter((m) => {
    // Status filter
    if (activeTab === "OPEN" && m.status === "COMPLETED") return false;
    if (activeTab === "COMPLETED" && m.status !== "COMPLETED") return false;

    // Level filter
    if (filterLevel !== "ALL") {
      if (filterLevel === "BEGINNER" && !m.levelName.toLowerCase().includes("beginner")) return false;
      if (filterLevel === "INTERMEDIATE" && !m.levelName.toLowerCase().includes("intermediate")) return false;
    }

    return true;
  });

  const handleJoinSuccess = (updated: Match) => {
    setMatches((prev) => prev.map((m) => (m.id === updated.id ? updated : m)));
  };

  return (
    <div className="min-h-screen bg-[#0B0B0B] py-10 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
        
        {/* Top Hero Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-neutral-800">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 text-lime font-bold text-xs uppercase tracking-widest">
              <Zap className="w-4 h-4 text-lime" />
              MATCH CREATION & PLAYER DISCOVERY
            </div>
            <h1 className="font-athletic text-4xl sm:text-6xl text-white tracking-tight leading-none">
              PADEL MATCHES & <span className="text-lime">OPEN SLOTS</span>
            </h1>
            <p className="text-sm sm:text-base text-neutral-300 max-w-xl">
              Browse open fixtures with available player slots, join sessions at your rating level, or publish your own match in seconds.
            </p>
          </div>

          <Link href="/matches/create">
            <Button
              size="lg"
              className="bg-lime text-black font-athletic text-lg px-8 py-4 font-black shadow-neon hover:bg-lime/90 flex items-center gap-2"
            >
              <Plus className="w-5 h-5 stroke-[3]" />
              <span>CREATE A MATCH</span>
            </Button>
          </Link>
        </div>

        {/* Filters and Controls Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          
          {/* Status Tabs */}
          <div className="flex rounded-2xl bg-neutral-900 p-1 border border-neutral-800">
            {(["OPEN", "ALL", "COMPLETED"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2.5 rounded-xl font-athletic text-xs tracking-wider transition-all ${
                  activeTab === tab
                    ? "bg-lime text-black font-black shadow-neon-sm"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                {tab === "OPEN" ? "⚡ OPEN FIXTURES" : tab === "COMPLETED" ? "🏆 COMPLETED SCORES" : "ALL MATCHES"}
              </button>
            ))}
          </div>

          {/* Skill Level Filters */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-neutral-400 uppercase tracking-wider hidden sm:inline">
              Skill Level:
            </span>
            <div className="flex items-center gap-1.5 bg-neutral-900 p-1 rounded-xl border border-neutral-800">
              {["ALL", "BEGINNER", "INTERMEDIATE"].map((lvl) => (
                <button
                  key={lvl}
                  onClick={() => setFilterLevel(lvl)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    filterLevel === lvl
                      ? "bg-neutral-800 text-lime border border-neutral-700"
                      : "text-neutral-400 hover:text-white"
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Match Cards Grid */}
        {filteredMatches.length === 0 ? (
          <div className="p-12 text-center rounded-3xl bg-[#121212] border border-neutral-800 space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-neutral-900 text-neutral-600 flex items-center justify-center mx-auto text-2xl font-athletic">
              🎾
            </div>
            <h3 className="font-athletic text-2xl text-white">NO MATCHES FOUND</h3>
            <p className="text-xs text-neutral-400 max-w-sm mx-auto">
              No matches match your active filters. Be the first to create an open match on our courts!
            </p>
            <Link href="/matches/create" className="inline-block pt-2">
              <Button size="md" className="bg-lime text-black font-extrabold text-xs">
                CREATE NEW MATCH
              </Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMatches.map((match) => (
              <MatchCard
                key={match.id}
                match={match}
                onJoinClick={(m) => setSelectedMatchForJoin(m)}
                onShareClick={(m) => setSelectedMatchForShare(m)}
              />
            ))}
          </div>
        )}

      </div>

      {/* Join Match Modal */}
      {selectedMatchForJoin && (
        <JoinMatchModal
          isOpen={!!selectedMatchForJoin}
          onClose={() => setSelectedMatchForJoin(null)}
          match={selectedMatchForJoin}
          onJoinSuccess={handleJoinSuccess}
        />
      )}

      {/* Share Card Modal */}
      {selectedMatchForShare && (
        <MatchShareModal
          isOpen={!!selectedMatchForShare}
          onClose={() => setSelectedMatchForShare(null)}
          match={selectedMatchForShare}
        />
      )}
    </div>
  );
}
