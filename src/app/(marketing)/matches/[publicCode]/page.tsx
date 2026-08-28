"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { 
  Trophy, 
  Calendar, 
  Clock, 
  MapPin, 
  Users, 
  Share2, 
  Check, 
  MessageCircle, 
  Copy, 
  Sparkles, 
  ShieldCheck, 
  ChevronLeft,
  Info
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { MOCK_MATCHES } from "@/lib/mock-data";
import { Match } from "@/types";
import { generateMatchShareText, getWhatsAppShareUrl } from "@/lib/match/match-service";
import { JoinMatchModal } from "@/components/matches/JoinMatchModal";
import { MatchShareModal } from "@/components/matches/MatchShareModal";
import { siteConfig } from "@/lib/site-config";

export default function PublicMatchPage() {
  const params = useParams();
  const publicCode = params?.publicCode as string;

  // Find match or fallback to mock match-1
  const initialMatch = MOCK_MATCHES.find((m) => m.publicCode.toLowerCase() === publicCode?.toLowerCase()) || MOCK_MATCHES[0];
  const [match, setMatch] = useState<Match>(initialMatch);
  const [showJoinModal, setShowJoinModal] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const confirmedPlayers = match.players.filter((p) => p.status === "CONFIRMED" && p.playerName);
  const isFull = confirmedPlayers.length >= match.maxPlayers;
  const isCompleted = match.status === "COMPLETED";

  const publicUrl = typeof window !== "undefined" ? window.location.href : `https://thepadelrange.com/matches/${match.publicCode}`;
  const whatsappUrl = getWhatsAppShareUrl(match);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(publicUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleJoinSuccess = (updatedMatch: Match) => {
    setMatch(updatedMatch);
  };

  return (
    <div className="min-h-screen bg-[#0B0B0B] py-10 sm:py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8">
        
        {/* Navigation Back */}
        <div className="flex items-center justify-between">
          <Link
            href="/matches"
            className="inline-flex items-center gap-1.5 text-xs text-neutral-400 hover:text-lime transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>All Open Matches</span>
          </Link>

          <span className="text-xs font-mono font-bold text-neutral-400">
            MATCH CODE: <span className="text-lime">{match.publicCode}</span>
          </span>
        </div>

        {/* Main Match Card */}
        <div className="rounded-3xl bg-[#121212] border border-neutral-800 p-6 sm:p-10 shadow-2xl space-y-8 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-transparent via-lime to-transparent" />

          {/* Club Header Callout */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-neutral-800">
            <div className="space-y-1">
              <div className="text-[11px] font-bold text-lime uppercase tracking-widest flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-lime animate-pulse" />
                THE PADEL RANGE · OFFICIAL MATCH
              </div>
              <h1 className="font-athletic text-3xl sm:text-5xl text-white tracking-wide">
                {match.title.toUpperCase()}
              </h1>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-lime bg-lime/10 border border-lime/30 px-3 py-1.5 rounded-xl font-mono uppercase">
                {match.levelName}
              </span>
              <span className="text-xs font-bold text-neutral-300 bg-neutral-900 px-3 py-1.5 rounded-xl uppercase">
                {match.matchType}
              </span>
            </div>
          </div>

          {/* Date, Time, Venue Box */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-neutral-950 p-5 rounded-2xl border border-neutral-800/80">
            <div className="space-y-1">
              <div className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider">DATE</div>
              <div className="font-athletic text-xl text-white flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-lime" />
                <span>{match.date}</span>
              </div>
            </div>

            <div className="space-y-1">
              <div className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider">TIME</div>
              <div className="font-athletic text-xl text-white flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-lime" />
                <span className="font-mono">{match.startTime}–{match.endTime}</span>
              </div>
            </div>

            <div className="space-y-1">
              <div className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider">COURT VENUE</div>
              <div className="font-athletic text-xl text-white flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-lime" />
                <span>{match.courtName}</span>
              </div>
            </div>
          </div>

          {/* Player Roster Breakdown (The Core Specification) */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-athletic text-2xl text-white tracking-wider flex items-center gap-2">
                <Users className="w-5 h-5 text-lime" />
                PLAYERS ({confirmedPlayers.length} / {match.maxPlayers})
              </h2>

              <span className="text-xs text-neutral-400">
                Created by <strong className="text-white">{match.creatorName}</strong>
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {match.players.map((slot) => {
                const isConfirmed = slot.status === "CONFIRMED" && slot.playerName;
                return (
                  <div
                    key={slot.id}
                    className={`p-4 rounded-2xl flex items-center justify-between border transition-all ${
                      isConfirmed
                        ? "bg-neutral-900 border-neutral-700/80 shadow-md"
                        : "bg-neutral-950 border-neutral-800/80 border-dashed text-neutral-500"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center font-athletic text-sm font-bold ${
                          isConfirmed
                            ? "bg-lime text-black shadow-neon-sm"
                            : "bg-neutral-800 text-neutral-500"
                        }`}
                      >
                        {isConfirmed ? <Check className="w-5 h-5 stroke-[3]" /> : slot.slotNumber}
                      </div>

                      <div>
                        {isConfirmed ? (
                          <div>
                            <div className="font-athletic text-lg text-white font-bold">
                              {slot.playerName}
                            </div>
                            <div className="text-xs text-neutral-400">
                              {slot.playerUsername && (
                                <Link
                                  href={`/players/${slot.playerUsername}`}
                                  className="text-lime hover:underline"
                                >
                                  @{slot.playerUsername}
                                </Link>
                              )}
                              {" "}· {slot.playerLevel || match.levelName}
                            </div>
                          </div>
                        ) : (
                          <div>
                            <div className="font-athletic text-lg text-neutral-500 italic">
                              Available Slot {slot.slotNumber}
                            </div>
                            <div className="text-[11px] text-neutral-600">Open to all eligible players</div>
                          </div>
                        )}
                      </div>
                    </div>

                    {isConfirmed && slot.playerRating && (
                      <div className="text-right font-mono text-xs font-extrabold text-lime bg-lime/10 px-2.5 py-1 rounded-lg border border-lime/20">
                        {slot.playerRating} PTS
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Description & Special Notes */}
          {(match.description || match.specialNotes) && (
            <div className="p-4 rounded-2xl bg-neutral-900 border border-neutral-800 space-y-2 text-xs text-neutral-300">
              {match.description && <p>{match.description}</p>}
              {match.specialNotes && (
                <p className="text-neutral-400 font-medium">
                  <strong>Notes:</strong> {match.specialNotes}
                </p>
              )}
            </div>
          )}

          {/* Completed Match Score if Applicable */}
          {isCompleted && match.result && (
            <div className="p-6 rounded-2xl bg-neutral-950 border border-lime/40 text-center space-y-2">
              <div className="text-xs text-lime font-bold uppercase tracking-widest">
                VERIFIED MATCH RESULT
              </div>
              <div className="font-athletic text-4xl text-white font-black tracking-widest">
                {match.result.scoreString}
              </div>
              <div className="text-xs text-emerald-400 font-bold">
                Winner: {match.result.winnerTeam === "TEAM_A" ? "Team A" : "Team B"}
              </div>
            </div>
          )}

          {/* Primary Call to Action Button */}
          {!isCompleted && (
            <div className="pt-2 space-y-3">
              {isFull ? (
                <div className="p-4 rounded-2xl bg-neutral-900 border border-neutral-800 text-center">
                  <div className="font-athletic text-2xl text-neutral-400 font-black tracking-wider">
                    THIS MATCH IS CURRENTLY FULL (4/4 PLAYERS)
                  </div>
                  <p className="text-xs text-neutral-500 mt-1">
                    If a player leaves their slot, joining will automatically open up again.
                  </p>
                </div>
              ) : (
                <Button
                  size="lg"
                  onClick={() => setShowJoinModal(true)}
                  className="w-full bg-lime text-black font-athletic text-2xl py-5 font-black tracking-wider shadow-neon hover:bg-lime/90"
                >
                  ⚡ JOIN THIS MATCH NOW
                </Button>
              )}
            </div>
          )}

          {/* Share Actions Footer */}
          <div className="pt-4 border-t border-neutral-800 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  size="sm"
                  className="bg-[#25D366] text-black font-bold text-xs hover:bg-[#20bd5a] flex items-center gap-1.5"
                >
                  <MessageCircle className="w-3.5 h-3.5 fill-black" />
                  <span>SHARE ON WHATSAPP</span>
                </Button>
              </a>

              <Button
                variant="secondary"
                size="sm"
                onClick={handleCopyLink}
                className="text-xs bg-neutral-900 border border-neutral-700 text-white"
              >
                {copiedLink ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-lime mr-1" />
                    <span className="text-lime">LINK COPIED</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 mr-1" />
                    <span>COPY LINK</span>
                  </>
                )}
              </Button>
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowShareModal(true)}
              className="text-xs border-lime/30 text-lime hover:bg-lime hover:text-black"
            >
              <Share2 className="w-3.5 h-3.5 mr-1" />
              <span>CUSTOMIZE SHARE CARD</span>
            </Button>
          </div>

        </div>

        {/* Informational Venue Note */}
        <div className="text-center text-xs text-neutral-500 space-y-1">
          <p>📍 {siteConfig.address}</p>
          <p>The Padel Range · Match play is organized manually at the club.</p>
        </div>

      </div>

      {/* Join Match Modal */}
      <JoinMatchModal
        isOpen={showJoinModal}
        onClose={() => setShowJoinModal(false)}
        match={match}
        onJoinSuccess={handleJoinSuccess}
      />

      {/* Share Card Modal */}
      <MatchShareModal
        isOpen={showShareModal}
        onClose={() => setShowShareModal(false)}
        match={match}
      />
    </div>
  );
}
