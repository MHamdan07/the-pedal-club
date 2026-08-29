"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { 
  Calendar, 
  Clock, 
  MapPin, 
  Users, 
  Share2, 
  Check, 
  MessageCircle, 
  Copy, 
  Sparkles, 
  ChevronLeft,
  Info,
  UserPlus,
  Trash2
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { MOCK_MATCHES } from "@/lib/mock-data";
import { Match } from "@/types";
import { generateMatchShareText, getWhatsAppShareUrl } from "@/lib/match/match-service";
import { JoinMatchModal } from "@/components/matches/JoinMatchModal";
import { MatchShareModal } from "@/components/matches/MatchShareModal";
import { useAuth } from "@/context/AuthContext";

export default function PublicMatchPage() {
  const params = useParams();
  const router = useRouter();
  const { user, isAuthenticated } = useAuth();
  const publicCode = params?.publicCode as string;

  // Find match or fallback to first match
  const initialMatch = MOCK_MATCHES.find((m) => m.publicCode.toLowerCase() === publicCode?.toLowerCase()) || MOCK_MATCHES[0];
  const [match, setMatch] = useState<Match>(initialMatch);
  const [showJoinModal, setShowJoinModal] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [copiedFormat, setCopiedFormat] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const confirmedPlayers = match.players.filter((p) => p.status === "CONFIRMED" && p.playerName);
  const isFull = confirmedPlayers.length >= match.maxPlayers;
  const isCancelled = match.status === "CANCELLED";
  const isCompleted = match.status === "COMPLETED";

  // Check if current logged-in user is the creator
  const isCreator = user && (match.createdByPlayerId === user.id || match.createdByName === user.displayName);
  const isUserJoined = user && match.players.some((p) => p.playerId === user.id && p.status === "CONFIRMED");

  const baseUrl = typeof window !== "undefined" ? window.location.origin : "https://thepadelrange.com";
  const publicUrl = `${baseUrl}/matches/${match.publicCode}`;
  const shareText = generateMatchShareText(match, undefined, baseUrl);
  const whatsappUrl = getWhatsAppShareUrl(match);

  const handleCopyFormat = () => {
    navigator.clipboard.writeText(shareText);
    setCopiedFormat(true);
    setTimeout(() => setCopiedFormat(false), 2000);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(publicUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleCancelMatch = () => {
    if (confirm("Are you sure you want to cancel this match?")) {
      const updated: Match = { ...match, status: "CANCELLED" };
      setMatch(updated);
      const idx = MOCK_MATCHES.findIndex((m) => m.id === match.id);
      if (idx > -1) MOCK_MATCHES[idx] = updated;
    }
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

        {/* Cancelled Banner if applicable */}
        {isCancelled && (
          <div className="p-4 rounded-2xl bg-red-950/60 border border-red-800 text-red-300 text-sm font-bold text-center">
            ⚠️ This match has been cancelled by the organizer.
          </div>
        )}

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

          {/* Player Roster Breakdown (Strict Privacy: Display Names Only) */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-athletic text-2xl text-white tracking-wider flex items-center gap-2">
                <Users className="w-5 h-5 text-lime" />
                PLAYERS ({confirmedPlayers.length} / {match.maxPlayers})
              </h2>

              <span className="text-xs text-neutral-400">
                Created by <strong className="text-white">{match.createdByName || "Player"}</strong>
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {match.players.map((slot, idx) => {
                const isConfirmed = slot.status === "CONFIRMED" && slot.playerName;
                return (
                  <div
                    key={slot.id || `slot_${slot.slotNumber || idx}`}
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
                          <div className="font-athletic text-lg text-white font-bold">
                            {slot.playerName}
                          </div>
                        ) : (
                          <div className="font-athletic text-lg text-neutral-500 italic">
                            OPEN
                          </div>
                        )}
                      </div>
                    </div>

                    <span className={`text-[11px] font-mono font-bold uppercase px-2.5 py-1 rounded-lg ${
                      isConfirmed ? "bg-lime/10 text-lime border border-lime/20" : "bg-neutral-900 text-neutral-600"
                    }`}>
                      {isConfirmed ? "CONFIRMED" : "AVAILABLE"}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Description */}
          {match.description && (
            <div className="p-4 rounded-2xl bg-neutral-900 border border-neutral-800 space-y-1.5 text-xs text-neutral-300">
              <span className="text-[10px] text-neutral-500 font-bold uppercase tracking-wider block">Description</span>
              <p>{match.description}</p>
            </div>
          )}

          {/* Primary Action Button */}
          {!isCompleted && !isCancelled && (
            <div className="pt-2 space-y-3">
              {isFull && !isUserJoined ? (
                <div className="p-4 rounded-2xl bg-neutral-900 border border-neutral-800 text-center">
                  <div className="font-athletic text-2xl text-neutral-400 font-black tracking-wider">
                    MATCH FULL
                  </div>
                  <p className="text-xs text-neutral-500 mt-1">
                    All {match.maxPlayers} player slots are currently filled.
                  </p>
                </div>
              ) : (
                <Button
                  size="lg"
                  onClick={() => setShowJoinModal(true)}
                  className={`w-full font-athletic text-2xl py-5 font-black tracking-wider shadow-neon ${
                    isUserJoined ? "bg-neutral-800 text-white hover:bg-neutral-700" : "bg-lime text-black hover:bg-lime/90"
                  }`}
                >
                  {isUserJoined ? "MANAGE MY MATCH SLOT" : "⚡ JOIN MATCH"}
                </Button>
              )}
            </div>
          )}

          {/* Match Creator Controls if logged in as creator */}
          {isCreator && !isCancelled && (
            <div className="p-4 rounded-2xl bg-neutral-950 border border-neutral-800 flex items-center justify-between gap-3">
              <div className="text-xs text-neutral-400">
                You are the <strong className="text-white">Match Creator</strong>.
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={handleCancelMatch}
                className="text-xs text-red-400 border-red-800 hover:bg-red-950 hover:text-white"
              >
                <Trash2 className="w-3.5 h-3.5 mr-1" /> CANCEL MATCH
              </Button>
            </div>
          )}

          {/* Share Actions Grid (COPY FORMAT, COPY LINK, WHATSAPP, SHARE) */}
          <div className="pt-4 border-t border-neutral-800 space-y-3">
            <div className="text-xs font-bold text-neutral-400 uppercase tracking-wider">
              Share Match with Friends
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {/* WhatsApp */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full"
              >
                <Button
                  size="sm"
                  className="w-full bg-[#25D366] text-black font-extrabold text-xs hover:bg-[#20bd5a] flex items-center justify-center gap-1.5"
                >
                  <MessageCircle className="w-3.5 h-3.5 fill-black" />
                  <span>WHATSAPP</span>
                </Button>
              </a>

              {/* Copy Format */}
              <Button
                size="sm"
                variant="secondary"
                onClick={handleCopyFormat}
                className="text-xs flex items-center justify-center gap-1.5 bg-neutral-900 border border-neutral-700 text-white hover:border-lime"
              >
                {copiedFormat ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-lime" />
                    <span className="text-lime">COPIED</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-neutral-400" />
                    <span>COPY FORMAT</span>
                  </>
                )}
              </Button>

              {/* Copy Link */}
              <Button
                size="sm"
                variant="secondary"
                onClick={handleCopyLink}
                className="text-xs flex items-center justify-center gap-1.5 bg-neutral-900 border border-neutral-700 text-white hover:border-lime"
              >
                {copiedLink ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-lime" />
                    <span className="text-lime">LINK COPIED</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-3.5 h-3.5 text-neutral-400" />
                    <span>COPY LINK</span>
                  </>
                )}
              </Button>

              {/* Native Share */}
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  if (typeof navigator !== "undefined" && navigator.share) {
                    navigator.share({
                      title: match.title,
                      text: shareText,
                      url: publicUrl,
                    }).catch(() => {});
                  } else {
                    handleCopyFormat();
                  }
                }}
                className="text-xs border-lime/40 text-lime hover:bg-lime hover:text-black flex items-center justify-center gap-1.5"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>SHARE</span>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      <JoinMatchModal
        isOpen={showJoinModal}
        onClose={() => setShowJoinModal(false)}
        match={match}
        onJoinSuccess={(updated) => setMatch(updated)}
      />

      <MatchShareModal
        isOpen={showShareModal}
        onClose={() => setShowShareModal(false)}
        match={match}
      />
    </div>
  );
}
