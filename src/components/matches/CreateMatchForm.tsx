"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { 
  Trophy, 
  Calendar, 
  Clock, 
  MapPin, 
  Users, 
  ShieldAlert, 
  Sparkles, 
  Share2, 
  Check, 
  ArrowRight,
  Info,
  Lock,
  UserCheck
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { MOCK_COURTS, MOCK_LEVELS, MOCK_MATCHES } from "@/lib/mock-data";
import { Match, MatchType, MatchPlayerSlot } from "@/types";
import { 
  generatePublicMatchCode, 
  checkCourtConflict, 
} from "@/lib/match/match-service";
import { MatchShareModal } from "./MatchShareModal";
import { useAuth } from "@/context/AuthContext";

interface CreateMatchFormProps {
  onSuccess?: (newMatch: Match) => void;
}

export function CreateMatchForm({ onSuccess }: CreateMatchFormProps) {
  const router = useRouter();
  const { user, isAuthenticated, isLoading } = useAuth();

  const [title, setTitle] = useState("Thursday Evening Padel");
  const [matchType, setMatchType] = useState<MatchType>("DOUBLES");
  const [date, setDate] = useState("Thursday, August 20");
  const [startTime, setStartTime] = useState("19:30");
  const [endTime, setEndTime] = useState("21:00");
  const [courtId, setCourtId] = useState("court-2");
  const [levelId, setLevelId] = useState("lvl_beginner_lower_int");
  const [maxPlayers, setMaxPlayers] = useState(4);
  const [description, setDescription] = useState("Friendly competitive match.");
  
  // Modal state
  const [createdMatch, setCreatedMatch] = useState<Match | null>(null);
  const [showShareModal, setShowShareModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const selectedCourt = MOCK_COURTS.find((c) => c.id === courtId) || MOCK_COURTS[0];
  const selectedLevel = MOCK_LEVELS.find((l) => l.id === levelId) || MOCK_LEVELS[1];

  // Conflict advisory
  const conflictCheck = checkCourtConflict(
    MOCK_MATCHES,
    courtId,
    date,
    startTime,
    endTime
  );

  const handleTypeChange = (type: MatchType) => {
    setMatchType(type);
    setMaxPlayers(type === "SINGLES" ? 2 : 4);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setIsSubmitting(true);

    const publicCode = generatePublicMatchCode();
    const matchId = `match_${Date.now()}`;

    // Slot 1 is the authenticated creator (Display Name only)
    const initialSlots: MatchPlayerSlot[] = [
      {
        id: `slot_${matchId}_1`,
        matchId,
        playerId: user.id,
        playerName: user.displayName,
        slotNumber: 1,
        teamNumber: 1,
        team: "A",
        joinedAt: new Date().toISOString(),
        status: "CONFIRMED",
      },
    ];

    for (let i = 2; i <= maxPlayers; i++) {
      initialSlots.push({
        id: `slot_${matchId}_${i}`,
        matchId,
        slotNumber: i,
        teamNumber: i <= 2 ? 1 : 2,
        team: i <= 2 ? "A" : "B",
        status: "EMPTY",
      });
    }

    const newMatch: Match = {
      id: matchId,
      publicCode,
      title: title.trim() || "Padel Match",
      matchType,
      date,
      startTime,
      endTime,
      courtId,
      courtName: selectedCourt.name,
      levelId,
      levelName: selectedLevel.name,
      createdByPlayerId: user.id,
      createdByName: user.displayName,
      maxPlayers,
      visibility: "PUBLIC",
      status: "OPEN",
      description: description.trim(),
      shareCount: 0,
      createdAt: new Date().toISOString(),
      players: initialSlots,
    };

    // Prepend to in-memory matches list
    MOCK_MATCHES.unshift(newMatch);

    setTimeout(() => {
      setIsSubmitting(false);
      setCreatedMatch(newMatch);
      setShowShareModal(true);
      if (onSuccess) onSuccess(newMatch);
    }, 300);
  };

  // If not authenticated, require login first
  if (!isLoading && !isAuthenticated) {
    return (
      <div className="rounded-3xl bg-[#121212] border border-neutral-800 p-8 sm:p-12 text-center max-w-xl mx-auto space-y-6 shadow-2xl">
        <div className="w-16 h-16 rounded-2xl bg-lime/10 border border-lime/30 text-lime flex items-center justify-center mx-auto">
          <Lock className="w-8 h-8" />
        </div>
        <div className="space-y-2">
          <h2 className="font-athletic text-3xl text-white">SIGN IN TO CREATE MATCH</h2>
          <p className="text-sm text-neutral-400">
            You must be signed in with a player account to create and organize matches at The Padel Range.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
          <Link href="/login?redirect=/create-match" className="flex-1">
            <Button variant="primary" size="lg" className="w-full font-extrabold text-sm shadow-neon">
              SIGN IN
            </Button>
          </Link>
          <Link href="/register?redirect=/create-match" className="flex-1">
            <Button variant="outline" size="lg" className="w-full text-sm font-bold border-neutral-700">
              CREATE ACCOUNT
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Step 1: Match Core Details */}
        <div className="rounded-3xl bg-[#121212] border border-neutral-800 p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-neutral-800">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-lime/10 border border-lime/30 text-lime flex items-center justify-center font-athletic text-lg font-black">
                01
              </div>
              <div>
                <h2 className="font-athletic text-2xl text-white tracking-wider">
                  MATCH INFORMATION
                </h2>
                <p className="text-xs text-neutral-400">
                  Specify your proposed match title, format, date, and schedule.
                </p>
              </div>
            </div>

            {user && (
              <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-neutral-900 border border-neutral-800 text-xs text-neutral-300">
                <UserCheck className="w-3.5 h-3.5 text-lime" />
                <span>Host: <strong className="text-white">{user.displayName}</strong></span>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Match Title */}
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-neutral-300 uppercase mb-2">
                Match Title *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Thursday Evening Padel"
                className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-lime"
              />
            </div>

            {/* Match Type */}
            <div>
              <label className="block text-xs font-semibold text-neutral-300 uppercase mb-2">
                Match Format *
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => handleTypeChange("DOUBLES")}
                  className={`p-3.5 rounded-xl border text-left transition-all ${
                    matchType === "DOUBLES"
                      ? "bg-lime/10 border-lime text-white shadow-neon-sm"
                      : "bg-neutral-900 border-neutral-800 text-neutral-400 hover:border-neutral-700"
                  }`}
                >
                  <div className="font-athletic text-base font-bold text-white flex items-center justify-between">
                    <span>DOUBLES</span>
                    <span className="text-xs text-lime">4 PLAYERS</span>
                  </div>
                  <div className="text-[11px] text-neutral-400 mt-1">
                    2 vs 2 Classic Padel
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleTypeChange("SINGLES")}
                  className={`p-3.5 rounded-xl border text-left transition-all ${
                    matchType === "SINGLES"
                      ? "bg-lime/10 border-lime text-white shadow-neon-sm"
                      : "bg-neutral-900 border-neutral-800 text-neutral-400 hover:border-neutral-700"
                  }`}
                >
                  <div className="font-athletic text-base font-bold text-white flex items-center justify-between">
                    <span>SINGLES</span>
                    <span className="text-xs text-lime">2 PLAYERS</span>
                  </div>
                  <div className="text-[11px] text-neutral-400 mt-1">
                    1 vs 1 Single Format
                  </div>
                </button>
              </div>
            </div>

            {/* Level Bracket */}
            <div>
              <label className="block text-xs font-semibold text-neutral-300 uppercase mb-2">
                Level Bracket *
              </label>
              <select
                value={levelId}
                onChange={(e) => setLevelId(e.target.value)}
                className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-lime"
              >
                {MOCK_LEVELS.map((lvl) => (
                  <option key={lvl.id} value={lvl.id}>
                    {lvl.name} ({lvl.shortName})
                  </option>
                ))}
              </select>
            </div>

            {/* Date */}
            <div>
              <label className="block text-xs font-semibold text-neutral-300 uppercase mb-2">
                Date *
              </label>
              <input
                type="text"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                placeholder="e.g. Thursday, August 20"
                className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-lime"
              />
            </div>

            {/* Time slot */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-neutral-300 uppercase mb-2">
                  Start Time *
                </label>
                <input
                  type="time"
                  required
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-3 py-3 text-sm text-white focus:outline-none focus:border-lime"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-300 uppercase mb-2">
                  End Time *
                </label>
                <input
                  type="time"
                  required
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-3 py-3 text-sm text-white focus:outline-none focus:border-lime"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Step 2: Court Selection (Informational Venue Only) */}
        <div className="rounded-3xl bg-[#121212] border border-neutral-800 p-6 sm:p-8 space-y-6">
          <div className="flex items-center gap-3 pb-4 border-b border-neutral-800">
            <div className="w-10 h-10 rounded-xl bg-lime/10 border border-lime/30 text-lime flex items-center justify-center font-athletic text-lg font-black">
              02
            </div>
            <div>
              <h2 className="font-athletic text-2xl text-white tracking-wider">
                COURT VENUE INFORMATION
              </h2>
              <p className="text-xs text-neutral-400">
                Choose the intended court for your match.
              </p>
            </div>
          </div>

          {/* Explicit Non-Booking Information Notice */}
          <div className="p-4 rounded-2xl bg-neutral-900/90 border border-neutral-800 flex items-start gap-3">
            <Info className="w-5 h-5 text-lime flex-shrink-0 mt-0.5" />
            <div className="text-xs text-neutral-300 space-y-1">
              <span className="font-bold text-white uppercase block tracking-wider">
                Court selection is informational only
              </span>
              <p className="text-neutral-400 leading-relaxed">
                This match states: &quot;This match is planned for {selectedCourt.name} at {startTime}–{endTime}.&quot; Selecting a court organizes your match details and does not create an online reservation, lock, or payment.
              </p>
            </div>
          </div>

          {/* Conflict Advisory Warning */}
          {conflictCheck.hasConflict && (
            <div className="p-4 rounded-2xl bg-yellow-950/40 border border-yellow-800/80 flex items-start gap-3 text-yellow-200">
              <ShieldAlert className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
              <div className="text-xs space-y-1">
                <span className="font-bold uppercase tracking-wider block">
                  Court Schedule Advisory
                </span>
                <p className="text-yellow-300/90 leading-relaxed">
                  {conflictCheck.message}
                </p>
              </div>
            </div>
          )}

          {/* Court selector grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {MOCK_COURTS.map((court) => {
              const isSelected = court.id === courtId;
              return (
                <button
                  key={court.id}
                  type="button"
                  onClick={() => setCourtId(court.id)}
                  className={`p-4 rounded-2xl border text-left transition-all relative overflow-hidden ${
                    isSelected
                      ? "bg-lime/15 border-lime shadow-neon-sm"
                      : "bg-neutral-900/80 border-neutral-800 hover:border-neutral-700"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-athletic text-lg font-bold text-white">
                      {court.name}
                    </span>
                    {isSelected && (
                      <span className="w-5 h-5 rounded-full bg-lime text-black flex items-center justify-center">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-neutral-400">{court.type}</div>
                  <div className="text-[11px] text-lime font-mono mt-2">
                    {court.surface}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 3: Description */}
        <div className="rounded-3xl bg-[#121212] border border-neutral-800 p-6 sm:p-8 space-y-6">
          <div className="flex items-center gap-3 pb-4 border-b border-neutral-800">
            <div className="w-10 h-10 rounded-xl bg-lime/10 border border-lime/30 text-lime flex items-center justify-center font-athletic text-lg font-black">
              03
            </div>
            <div>
              <h2 className="font-athletic text-2xl text-white tracking-wider">
                DESCRIPTION & NOTES
              </h2>
              <p className="text-xs text-neutral-400">
                Add any additional details or friendly notes for players joining your match.
              </p>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-neutral-300 uppercase mb-2">
              Match Description
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g. Friendly competitive match."
              className="w-full bg-neutral-900 border border-neutral-800 rounded-xl p-4 text-sm text-white focus:outline-none focus:border-lime"
            />
          </div>
        </div>

        {/* Submit & Publish CTA */}
        <div className="p-6 rounded-3xl bg-neutral-900 border border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="font-athletic text-xl text-white">READY TO INVITE PLAYERS?</h3>
            <p className="text-xs text-neutral-400">
              Creating the match will generate your instant WhatsApp invitation format and public link.
            </p>
          </div>

          <Button
            type="submit"
            size="lg"
            disabled={isSubmitting}
            className="w-full sm:w-auto bg-lime text-black font-extrabold text-sm px-8 shadow-neon flex items-center gap-2 whitespace-nowrap"
          >
            {isSubmitting ? "CREATING MATCH..." : "CREATE & GENERATE LINK"}
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </form>

      {/* Share Modal */}
      {createdMatch && (
        <MatchShareModal
          isOpen={showShareModal}
          onClose={() => setShowShareModal(false)}
          match={createdMatch}
        />
      )}
    </>
  );
}
