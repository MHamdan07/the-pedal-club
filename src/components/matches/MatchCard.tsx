"use client";

import React from "react";
import Link from "next/link";
import { 
  Calendar, 
  Clock, 
  MapPin, 
  Users, 
  Trophy, 
  Sparkles, 
  ArrowRight, 
  Share2,
  CheckCircle2,
  Check
} from "lucide-react";
import { Match } from "@/types";
import { Button } from "@/components/ui/Button";

interface MatchCardProps {
  match: Match;
  onJoinClick?: (match: Match) => void;
  onShareClick?: (match: Match) => void;
}

export function MatchCard({ match, onJoinClick, onShareClick }: MatchCardProps) {
  const confirmedPlayers = match.players.filter((p) => p.status === "CONFIRMED" && p.playerName);
  const isFull = confirmedPlayers.length >= match.maxPlayers;
  const isCompleted = match.status === "COMPLETED";

  return (
    <div className="rounded-3xl bg-[#121212] border border-neutral-800 p-6 sm:p-7 shadow-xl hover:border-lime/40 transition-all flex flex-col justify-between gap-6 group">
      
      {/* Top Header info */}
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold text-lime uppercase bg-lime/10 px-2.5 py-1 rounded-md border border-lime/20 font-mono">
              {match.levelName}
            </span>
            <span className="text-[11px] font-bold text-neutral-400 bg-neutral-900 px-2 py-0.5 rounded uppercase">
              {match.matchType}
            </span>
          </div>

          <span
            className={`text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-md tracking-wider ${
              isCompleted
                ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                : isFull
                ? "bg-neutral-800 text-neutral-300 border border-neutral-700"
                : "bg-lime/20 text-lime border border-lime/30 shadow-neon-sm"
            }`}
          >
            {isCompleted ? "COMPLETED" : isFull ? "MATCH FULL" : "OPEN SLOTS"}
          </span>
        </div>

        <h3 className="font-athletic text-2xl text-white group-hover:text-lime transition-colors leading-tight">
          {match.title}
        </h3>

        {/* Date, Time, Court metadata */}
        <div className="space-y-1.5 text-xs text-neutral-400">
          <div className="flex items-center gap-2">
            <Calendar className="w-3.5 h-3.5 text-lime" />
            <span className="text-neutral-200 font-medium">{match.date}</span>
            <span className="text-neutral-600">·</span>
            <Clock className="w-3.5 h-3.5 text-lime" />
            <span className="text-neutral-200 font-mono">{match.startTime}–{match.endTime}</span>
          </div>

          <div className="flex items-center gap-2">
            <MapPin className="w-3.5 h-3.5 text-lime" />
            <span className="text-neutral-300">{match.courtName}</span>
          </div>
        </div>
      </div>

      {/* Player Slots Box */}
      <div className="space-y-2 pt-2 border-t border-neutral-800/80">
        <div className="flex items-center justify-between text-[11px] text-neutral-400">
          <span className="font-bold uppercase tracking-wider text-neutral-300 flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-lime" />
            PLAYERS ({confirmedPlayers.length} / {match.maxPlayers})
          </span>
          <span className="text-[10px] text-neutral-500 font-mono">CODE: {match.publicCode}</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {match.players.map((slot) => (
            <div
              key={slot.id}
              className={`p-2 rounded-xl flex items-center gap-2.5 text-xs border ${
                slot.status === "CONFIRMED" && slot.playerName
                  ? "bg-neutral-900/90 border-neutral-700/80 text-white"
                  : "bg-neutral-950/60 border-neutral-800/60 text-neutral-500 border-dashed"
              }`}
            >
              <div
                className={`w-6 h-6 rounded-lg flex items-center justify-center text-[10px] font-bold ${
                  slot.status === "CONFIRMED"
                    ? "bg-lime text-black"
                    : "bg-neutral-800 text-neutral-500"
                }`}
              >
                {slot.status === "CONFIRMED" ? <Check className="w-3.5 h-3.5 stroke-[3]" /> : slot.slotNumber}
              </div>

              <div className="truncate flex-1">
                {slot.status === "CONFIRMED" && slot.playerName ? (
                  <div className="truncate font-semibold text-neutral-200">
                    {slot.playerName}{" "}
                    {slot.playerRating && (
                      <span className="text-lime font-mono text-[10px]">({slot.playerRating})</span>
                    )}
                  </div>
                ) : (
                  <span className="italic text-neutral-500 text-[11px]">Available Slot</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Result box if completed */}
      {isCompleted && match.result && (
        <div className="p-3 rounded-2xl bg-neutral-950 border border-neutral-800 text-center space-y-1">
          <div className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest">
            OFFICIAL MATCH SCORE
          </div>
          <div className="font-athletic text-2xl text-lime font-black tracking-widest">
            {match.result.scoreString}
          </div>
          <div className="text-[11px] text-emerald-400 font-bold">
            Winner: {match.result.winnerTeam === "TEAM_A" ? "Team A" : "Team B"}
          </div>
        </div>
      )}

      {/* Action Footer */}
      <div className="flex items-center gap-2.5 pt-2">
        <Link href={`/matches/${match.publicCode}`} className="flex-1">
          <Button
            variant="secondary"
            size="sm"
            className="w-full text-xs bg-neutral-900 border border-neutral-700 hover:border-lime text-white"
          >
            VIEW MATCH
          </Button>
        </Link>

        {!isCompleted && !isFull && onJoinClick && (
          <Button
            size="sm"
            onClick={() => onJoinClick(match)}
            className="bg-lime text-black font-extrabold text-xs shadow-neon-sm hover:bg-lime/90"
          >
            JOIN MATCH
          </Button>
        )}

        {onShareClick && (
          <button
            onClick={() => onShareClick(match)}
            className="p-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-lime hover:border-lime transition-colors"
            aria-label="Share match"
          >
            <Share2 className="w-4 h-4" />
          </button>
        )}
      </div>

    </div>
  );
}
