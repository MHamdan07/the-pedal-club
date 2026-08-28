"use client";

import React, { useState } from "react";
import Link from "next/link";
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
  Info
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { MOCK_COURTS, MOCK_LEVELS, MOCK_MATCHES, MOCK_PLAYERS } from "@/lib/mock-data";
import { Match, MatchType, MatchPlayerSlot } from "@/types";
import { 
  generatePublicMatchCode, 
  checkCourtConflict, 
  generateMatchShareText, 
  getWhatsAppShareUrl 
} from "@/lib/match/match-service";
import { MatchShareModal } from "./MatchShareModal";

interface CreateMatchFormProps {
  onSuccess?: (newMatch: Match) => void;
}

export function CreateMatchForm({ onSuccess }: CreateMatchFormProps) {
  const [title, setTitle] = useState("Evening Padel Match");
  const [matchType, setMatchType] = useState<MatchType>("DOUBLES");
  const [date, setDate] = useState("Thursday, August 28");
  const [startTime, setStartTime] = useState("19:30");
  const [endTime, setEndTime] = useState("21:00");
  const [courtId, setCourtId] = useState("court-2");
  const [levelId, setLevelId] = useState("lvl_beginner_lower_int");
  const [maxPlayers, setMaxPlayers] = useState(4);
  const [visibility, setVisibility] = useState<"PUBLIC" | "PRIVATE">("PUBLIC");
  const [description, setDescription] = useState("Fun competitive padel match on Court 02. Looking for players to join our session!");
  const [specialNotes, setSpecialNotes] = useState("Balls provided. Arrive 10 mins early for warmups. Payment is pay-at-venue.");
  
  // Modal state
  const [createdMatch, setCreatedMatch] = useState<Match | null>(null);
  const [showShareModal, setShowShareModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const selectedCourt = MOCK_COURTS.find((c) => c.id === courtId) || MOCK_COURTS[0];
  const selectedLevel = MOCK_LEVELS.find((l) => l.id === levelId) || MOCK_LEVELS[1];
  const currentUser = MOCK_PLAYERS[0]; // Burak Kaya

  // Conflict advisory
  const conflictCheck = checkCourtConflict(
    MOCK_MATCHES,
    courtId,
    date,
    startTime,
    endTime
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const publicCode = generatePublicMatchCode();
    const matchId = `match_${Date.now()}`;

    const initialSlots: MatchPlayerSlot[] = [
      {
        id: `slot_${matchId}_1`,
        matchId,
        playerId: currentUser.id,
        playerName: currentUser.name,
        playerUsername: currentUser.username,
        playerAvatar: currentUser.avatar,
        playerRating: currentUser.rating,
        playerLevel: currentUser.levelName,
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
      createdByPlayerId: currentUser.id,
      createdByName: currentUser.name,
      maxPlayers,
      visibility,
      status: "OPEN",
      description,
      specialNotes,
      shareCount: 0,
      createdAt: new Date().toISOString(),
      players: initialSlots,
    };

    setTimeout(() => {
      setIsSubmitting(false);
      setCreatedMatch(newMatch);
      setShowShareModal(true);
      if (onSuccess) onSuccess(newMatch);
    }, 400);
  };

  return (
    <>
      <form onSubmit={handleSubmit} className="space-y-8">
        
        {/* Step 1: Match Core Details */}
        <div className="rounded-3xl bg-[#121212] border border-neutral-800 p-6 sm:p-8 space-y-6">
          <div className="flex items-center gap-3 pb-4 border-b border-neutral-800">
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

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Match Title */}
            <div className="sm:col-span-2 space-y-1.5">
              <label className="text-xs font-bold text-neutral-300 uppercase tracking-wider">
                Match Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Evening Padel Match"
                required
                className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-4 py-3 text-white text-sm focus:border-lime focus:outline-none focus:ring-1 focus:ring-lime"
              />
            </div>

            {/* Match Type */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-neutral-300 uppercase tracking-wider">
                Match Format
              </label>
              <select
                value={matchType}
                onChange={(e) => setMatchType(e.target.value as MatchType)}
                className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-4 py-3 text-white text-sm focus:border-lime focus:outline-none"
              >
                <option value="DOUBLES">Doubles (4 Players)</option>
                <option value="SINGLES">Singles (2 Players)</option>
                <option value="FRIENDLY">Friendly Social</option>
                <option value="COMPETITIVE">Ranked Competitive</option>
              </select>
            </div>

            {/* Max Players */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-neutral-300 uppercase tracking-wider">
                Total Players Required
              </label>
              <select
                value={maxPlayers}
                onChange={(e) => setMaxPlayers(Number(e.target.value))}
                className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-4 py-3 text-white text-sm focus:border-lime focus:outline-none"
              >
                <option value={4}>4 Players (Standard Doubles)</option>
                <option value={2}>2 Players (Singles)</option>
              </select>
            </div>

            {/* Date */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-neutral-300 uppercase tracking-wider">
                Date
              </label>
              <input
                type="text"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                placeholder="e.g. Thursday, August 28"
                required
                className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-4 py-3 text-white text-sm focus:border-lime focus:outline-none"
              />
            </div>

            {/* Time Span */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-neutral-300 uppercase tracking-wider">
                  Start Time
                </label>
                <input
                  type="text"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  placeholder="19:30"
                  required
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-3 py-3 text-white text-sm text-center focus:border-lime focus:outline-none font-mono"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-neutral-300 uppercase tracking-wider">
                  End Time
                </label>
                <input
                  type="text"
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  placeholder="21:00"
                  required
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-3 py-3 text-white text-sm text-center focus:border-lime focus:outline-none font-mono"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Step 2: Court Venue Selection (Non-Booking) & Level */}
        <div className="rounded-3xl bg-[#121212] border border-neutral-800 p-6 sm:p-8 space-y-6">
          <div className="flex items-center gap-3 pb-4 border-b border-neutral-800">
            <div className="w-10 h-10 rounded-xl bg-lime/10 border border-lime/30 text-lime flex items-center justify-center font-athletic text-lg font-black">
              02
            </div>
            <div>
              <h2 className="font-athletic text-2xl text-white tracking-wider">
                VENUE COURT & SKILL LEVEL
              </h2>
              <p className="text-xs text-neutral-400">
                Select your intended court location and player rating category.
              </p>
            </div>
          </div>

          {/* Important Non-Booking Disclaimer Banner */}
          <div className="p-4 rounded-2xl bg-neutral-900/90 border border-neutral-800 flex items-start gap-3">
            <Info className="w-5 h-5 text-lime flex-shrink-0 mt-0.5" />
            <div className="text-xs text-neutral-300 leading-relaxed">
              <strong className="text-white uppercase font-athletic tracking-wide">Court Selection Notice:</strong>
              {" "}Selecting a court publishes your intended match venue to invite players. This organizes your game and is conducted manually with club reception without upfront checkout.
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Court Selector */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-neutral-300 uppercase tracking-wider">
                Intended Court
              </label>
              <div className="grid grid-cols-2 gap-2.5">
                {MOCK_COURTS.filter((c) => c.status === "ACTIVE").map((court) => (
                  <button
                    type="button"
                    key={court.id}
                    onClick={() => setCourtId(court.id)}
                    className={`p-3.5 rounded-xl border text-left transition-all ${
                      courtId === court.id
                        ? "bg-lime/15 border-lime text-white shadow-neon-sm"
                        : "bg-neutral-900 border-neutral-800 text-neutral-400 hover:border-neutral-700"
                    }`}
                  >
                    <div className="text-xs font-athletic font-black text-white">{court.name}</div>
                    <div className="text-[10px] text-neutral-400 truncate mt-0.5">{court.type}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Level Selector */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-neutral-300 uppercase tracking-wider">
                Target Match Level
              </label>
              <div className="space-y-2">
                {MOCK_LEVELS.filter((l) => l.isActive).map((lvl) => (
                  <button
                    type="button"
                    key={lvl.id}
                    onClick={() => setLevelId(lvl.id)}
                    className={`w-full p-2.5 rounded-xl border text-left flex items-center justify-between transition-all ${
                      levelId === lvl.id
                        ? "bg-lime/15 border-lime text-white"
                        : "bg-neutral-900 border-neutral-800 text-neutral-400 hover:border-neutral-700"
                    }`}
                  >
                    <div>
                      <div className="text-xs font-bold text-white">{lvl.name}</div>
                      <div className="text-[10px] text-neutral-400">{lvl.description}</div>
                    </div>
                    <span className="text-[10px] font-mono font-bold text-lime px-2 py-0.5 rounded bg-black/50 border border-neutral-800">
                      {lvl.shortName}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Real-time Conflict Warning Check */}
          {conflictCheck.hasConflict && (
            <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-3 text-amber-300 text-xs">
              <ShieldAlert className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="font-bold uppercase tracking-wider">Advisory Warning:</strong>{" "}
                {conflictCheck.message}
              </div>
            </div>
          )}
        </div>

        {/* Step 3: Additional Notes & Details */}
        <div className="rounded-3xl bg-[#121212] border border-neutral-800 p-6 sm:p-8 space-y-6">
          <div className="flex items-center gap-3 pb-4 border-b border-neutral-800">
            <div className="w-10 h-10 rounded-xl bg-lime/10 border border-lime/30 text-lime flex items-center justify-center font-athletic text-lg font-black">
              03
            </div>
            <div>
              <h2 className="font-athletic text-2xl text-white tracking-wider">
                ADDITIONAL NOTES & VISIBILITY
              </h2>
              <p className="text-xs text-neutral-400">
                Provide helpful notes for joining players (balls, warmups, play style).
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-neutral-300 uppercase tracking-wider">
                Match Description
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={2}
                className="w-full bg-neutral-900 border border-neutral-700 rounded-xl p-3 text-white text-sm focus:border-lime focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-neutral-300 uppercase tracking-wider">
                Special Notes / Venue Info
              </label>
              <input
                type="text"
                value={specialNotes}
                onChange={(e) => setSpecialNotes(e.target.value)}
                className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-4 py-3 text-white text-sm focus:border-lime focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Submit & Generate Button */}
        <div className="pt-2">
          <Button
            type="submit"
            size="lg"
            disabled={isSubmitting}
            className="w-full bg-lime text-black font-athletic text-lg sm:text-xl py-4 sm:py-5 font-black tracking-wider shadow-neon hover:bg-lime/90 flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <span>CREATING MATCH...</span>
            ) : (
              <>
                <span>CREATE MATCH & GENERATE SHARE CARD</span>
                <ArrowRight className="w-5 h-5" />
              </>
            )}
          </Button>
        </div>
      </form>

      {/* Auto-Generated Share Modal */}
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
