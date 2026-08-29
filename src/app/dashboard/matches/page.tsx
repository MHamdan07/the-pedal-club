"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { 
  Calendar, 
  Clock, 
  MapPin, 
  Users, 
  Plus, 
  Share2, 
  ArrowLeft, 
  ExternalLink,
  Trash2,
  CheckCircle2,
  Sparkles
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { MOCK_MATCHES } from "@/lib/mock-data";
import { Match } from "@/types";
import { MatchShareModal } from "@/components/matches/MatchShareModal";
import { useAuth } from "@/context/AuthContext";

type MatchTab = "ALL" | "CREATED" | "JOINED" | "UPCOMING" | "PAST" | "CANCELLED";

export default function MyMatchesPage() {
  const router = useRouter();
  const { user, isAuthenticated, isLoading } = useAuth();
  const [activeTab, setActiveTab] = useState<MatchTab>("ALL");
  const [selectedShareMatch, setSelectedShareMatch] = useState<Match | null>(null);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push("/login?redirect=/dashboard/matches");
    }
  }, [isAuthenticated, isLoading, router]);

  if (isLoading || !user) {
    return (
      <div className="min-h-screen bg-[#0B0B0B] flex items-center justify-center text-lime font-athletic text-2xl">
        LOADING MATCHES...
      </div>
    );
  }

  // Filter matches for current player
  const myCreatedMatches = MOCK_MATCHES.filter(
    (m) => m.createdByPlayerId === user.id || m.createdByName === user.displayName
  );

  const myJoinedMatches = MOCK_MATCHES.filter(
    (m) => m.players.some((p) => p.playerId === user.id && p.status === "CONFIRMED")
  );

  // Combine unique player matches
  const allMyMatches = Array.from(
    new Map([...myCreatedMatches, ...myJoinedMatches].map((m) => [m.id, m])).values()
  );

  // Tab Filtering
  let displayedMatches: Match[] = [];
  if (activeTab === "ALL") {
    displayedMatches = allMyMatches;
  } else if (activeTab === "CREATED") {
    displayedMatches = myCreatedMatches;
  } else if (activeTab === "JOINED") {
    displayedMatches = myJoinedMatches.filter(
      (m) => m.createdByPlayerId !== user.id && m.createdByName !== user.displayName
    );
  } else if (activeTab === "UPCOMING") {
    displayedMatches = allMyMatches.filter((m) => m.status === "OPEN" || m.status === "FULL");
  } else if (activeTab === "PAST") {
    displayedMatches = allMyMatches.filter((m) => m.status === "COMPLETED");
  } else if (activeTab === "CANCELLED") {
    displayedMatches = allMyMatches.filter((m) => m.status === "CANCELLED");
  }

  return (
    <div className="min-h-screen bg-[#0B0B0B] py-10 sm:py-14">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-8">
        
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-1.5 text-xs text-neutral-400 hover:text-lime transition-colors mb-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Dashboard</span>
            </Link>
            <h1 className="font-athletic text-3xl sm:text-4xl text-white tracking-wide">
              MY MATCHES
            </h1>
            <p className="text-xs sm:text-sm text-neutral-400">
              Manage your created matches and joined fixtures.
            </p>
          </div>

          <Link href="/create-match">
            <Button size="md" className="bg-lime text-black font-extrabold text-xs sm:text-sm shadow-neon flex items-center gap-1.5">
              <Plus className="w-4 h-4 stroke-[3]" /> CREATE NEW MATCH
            </Button>
          </Link>
        </div>

        {/* Tab Filters */}
        <div className="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-neutral-900 border border-neutral-800">
          {(
            [
              { id: "ALL", label: `ALL (${allMyMatches.length})` },
              { id: "CREATED", label: `MY CREATED (${myCreatedMatches.length})` },
              { id: "JOINED", label: `MY JOINED (${myJoinedMatches.length})` },
              { id: "UPCOMING", label: "UPCOMING" },
              { id: "PAST", label: "PAST" },
              { id: "CANCELLED", label: "CANCELLED" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-xl text-xs font-athletic tracking-wider transition-all ${
                activeTab === tab.id
                  ? "bg-lime text-black font-black shadow-neon-sm"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Matches List */}
        {displayedMatches.length === 0 ? (
          <div className="p-12 rounded-3xl bg-[#121212] border border-neutral-800 text-center space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-neutral-900 text-neutral-500 flex items-center justify-center mx-auto">
              <Calendar className="w-6 h-6" />
            </div>
            <h3 className="font-athletic text-2xl text-white">NO MATCHES FOUND</h3>
            <p className="text-xs text-neutral-400 max-w-sm mx-auto">
              You don&apos;t have any matches in this category yet. Create one now to invite players!
            </p>
            <Link href="/create-match" className="inline-block pt-2">
              <Button size="sm" variant="primary" className="text-xs font-bold">
                CREATE A MATCH
              </Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {displayedMatches.map((match) => {
              const confirmedCount = match.players.filter((p) => p.status === "CONFIRMED" && p.playerName).length;
              const isCreator = match.createdByPlayerId === user.id || match.createdByName === user.displayName;

              return (
                <div
                  key={match.id}
                  className="p-6 rounded-3xl bg-[#121212] border border-neutral-800 hover:border-neutral-700 transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-lg"
                >
                  <div className="space-y-3 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[10px] font-bold text-lime uppercase bg-lime/10 px-2.5 py-0.5 rounded border border-lime/20 font-mono">
                        {match.levelName}
                      </span>
                      <span className="text-[10px] font-bold text-neutral-400 bg-neutral-900 px-2 py-0.5 rounded uppercase">
                        {match.matchType}
                      </span>
                      {isCreator && (
                        <span className="text-[10px] font-bold text-black bg-lime px-2 py-0.5 rounded uppercase font-athletic">
                          ORGANIZER
                        </span>
                      )}
                      <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                        match.status === "COMPLETED"
                          ? "bg-emerald-950 text-emerald-300"
                          : match.status === "CANCELLED"
                          ? "bg-red-950 text-red-300"
                          : match.status === "FULL"
                          ? "bg-neutral-800 text-neutral-300"
                          : "bg-lime/20 text-lime"
                      }`}>
                        {match.status}
                      </span>
                    </div>

                    <h3 className="font-athletic text-2xl text-white">
                      {match.title}
                    </h3>

                    <div className="flex flex-wrap items-center gap-4 text-xs text-neutral-400">
                      <span className="flex items-center gap-1.5 text-neutral-200">
                        <Calendar className="w-3.5 h-3.5 text-lime" />
                        {match.date}
                      </span>
                      <span className="flex items-center gap-1.5 font-mono text-neutral-200">
                        <Clock className="w-3.5 h-3.5 text-lime" />
                        {match.startTime}–{match.endTime}
                      </span>
                      <span className="flex items-center gap-1.5 text-neutral-300">
                        <MapPin className="w-3.5 h-3.5 text-lime" />
                        {match.courtName}
                      </span>
                      <span className="flex items-center gap-1.5 text-neutral-300 font-medium">
                        <Users className="w-3.5 h-3.5 text-lime" />
                        {confirmedCount} / {match.maxPlayers} Players
                      </span>
                    </div>

                    {/* Participant Display Names */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {match.players.map((slot) => (
                        <span
                          key={slot.id}
                          className={`text-[11px] px-2.5 py-0.5 rounded-lg border ${
                            slot.status === "CONFIRMED" && slot.playerName
                              ? slot.playerId === user.id
                                ? "bg-lime/15 border-lime/40 text-lime font-bold"
                                : "bg-neutral-900 border-neutral-800 text-neutral-300"
                              : "bg-neutral-950 border-neutral-800/80 text-neutral-600 border-dashed"
                          }`}
                        >
                          {slot.slotNumber}. {slot.playerName || "OPEN"}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions Column */}
                  <div className="flex items-center gap-2.5 w-full md:w-auto justify-end pt-2 md:pt-0 border-t md:border-t-0 border-neutral-800">
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() => setSelectedShareMatch(match)}
                      className="text-xs bg-neutral-900 border border-neutral-700 text-neutral-300 hover:text-lime flex items-center gap-1"
                    >
                      <Share2 className="w-3.5 h-3.5" /> SHARE
                    </Button>

                    <Link href={`/matches/${match.publicCode}`}>
                      <Button size="sm" variant="primary" className="text-xs font-bold flex items-center gap-1">
                        VIEW <ExternalLink className="w-3.5 h-3.5 ml-0.5" />
                      </Button>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Share Modal */}
      {selectedShareMatch && (
        <MatchShareModal
          isOpen={!!selectedShareMatch}
          onClose={() => setSelectedShareMatch(null)}
          match={selectedShareMatch}
        />
      )}
    </div>
  );
}
