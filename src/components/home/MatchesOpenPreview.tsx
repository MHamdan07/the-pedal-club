"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Zap, 
  Trophy, 
  Calendar, 
  Clock, 
  MapPin, 
  Plus, 
  ArrowRight, 
  Users, 
  Sparkles,
  Share2,
  Check
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { MOCK_MATCHES } from "@/lib/mock-data";
import { MatchCard } from "@/components/matches/MatchCard";
import { JoinMatchModal } from "@/components/matches/JoinMatchModal";
import { MatchShareModal } from "@/components/matches/MatchShareModal";
import { Match } from "@/types";

export function MatchesOpenPreview() {
  const [matches, setMatches] = useState<Match[]>(MOCK_MATCHES);
  const [selectedMatchForJoin, setSelectedMatchForJoin] = useState<Match | null>(null);
  const [selectedMatchForShare, setSelectedMatchForShare] = useState<Match | null>(null);

  const openMatches = matches.filter((m) => m.status === "OPEN").slice(0, 2);

  const handleJoinSuccess = (updated: Match) => {
    setMatches((prev) => prev.map((m) => (m.id === updated.id ? updated : m)));
  };

  return (
    <section className="py-20 sm:py-28 bg-[#0E0E0E] relative overflow-hidden border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-lime font-bold text-xs uppercase tracking-widest mb-2">
              <Zap className="w-4 h-4 text-lime" />
              LIVE FIXTURES & OPEN SLOTS
            </div>
            <h2 className="font-athletic text-4xl sm:text-6xl text-white tracking-tight leading-none">
              JOIN OPEN <span className="text-lime">PADEL MATCHES</span>
            </h2>
            <p className="text-sm sm:text-base text-neutral-300 max-w-xl mt-2">
              Hop into available doubles slots across our championship courts, or publish your own match and invite your friends.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link href="/matches">
              <Button variant="secondary" size="md" className="text-xs bg-neutral-900 border border-neutral-700 text-white">
                VIEW ALL MATCHES
              </Button>
            </Link>
            <Link href="/matches/create">
              <Button size="md" className="bg-lime text-black font-athletic text-base px-6 py-2.5 font-black shadow-neon">
                <Plus className="w-4 h-4 mr-1 stroke-[3]" /> CREATE MATCH
              </Button>
            </Link>
          </div>
        </div>

        {/* 2-Col Open Matches Preview */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {openMatches.map((match) => (
            <MatchCard
              key={match.id}
              match={match}
              onJoinClick={(m) => setSelectedMatchForJoin(m)}
              onShareClick={(m) => setSelectedMatchForShare(m)}
            />
          ))}
        </div>

        {/* Feature Callout Strip: Create -> Share -> Join -> Level -> Loyalty */}
        <div className="rounded-3xl bg-[#141414] border border-neutral-800 p-6 sm:p-8 grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
          <div className="space-y-1">
            <div className="font-athletic text-2xl text-lime font-black">01. CREATE</div>
            <p className="text-xs text-neutral-400">Propose date, time, court venue, and skill level.</p>
          </div>
          <div className="space-y-1">
            <div className="font-athletic text-2xl text-lime font-black">02. SHARE</div>
            <p className="text-xs text-neutral-400">Auto-generate WhatsApp card and shareable link.</p>
          </div>
          <div className="space-y-1">
            <div className="font-athletic text-2xl text-lime font-black">03. JOIN</div>
            <p className="text-xs text-neutral-400">Players view slots and join without upfront friction.</p>
          </div>
          <div className="space-y-1">
            <div className="font-athletic text-2xl text-lime font-black">04. REWARD</div>
            <p className="text-xs text-neutral-400">Verified scores update ratings and monthly loyalty.</p>
          </div>
        </div>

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
    </section>
  );
}
