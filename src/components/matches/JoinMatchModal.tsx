"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  X, 
  User, 
  Check, 
  Users, 
  ArrowRight,
  LogIn,
  AlertCircle,
  LogOut,
  ShieldCheck
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Match, MatchPlayerSlot } from "@/types";
import { useAuth } from "@/context/AuthContext";

interface JoinMatchModalProps {
  isOpen: boolean;
  onClose: () => void;
  match: Match;
  onJoinSuccess: (updatedMatch: Match) => void;
}

export function JoinMatchModal({ isOpen, onClose, match, onJoinSuccess }: JoinMatchModalProps) {
  const { user, isAuthenticated } = useAuth();
  const [isJoining, setIsJoining] = useState(false);
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const emptySlots = match.players.filter((s) => s.status === "EMPTY");
  const isFull = emptySlots.length === 0;

  // Check if current user is already in this match
  const existingSlot = user 
    ? match.players.find((s) => s.playerId === user.id && s.status === "CONFIRMED")
    : null;

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    if (isFull) {
      setError("This match is already full.");
      return;
    }
    if (existingSlot) {
      setError("You have already joined this match.");
      return;
    }

    setIsJoining(true);
    setError("");

    // Find first empty slot
    const targetSlot = emptySlots[0];
    const updatedPlayers: MatchPlayerSlot[] = match.players.map((s) => {
      if (s.id === targetSlot.id) {
        return {
          ...s,
          playerId: user.id,
          playerName: user.displayName,
          joinedAt: new Date().toISOString(),
          status: "CONFIRMED" as const,
        };
      }
      return s;
    });

    const confirmedCount = updatedPlayers.filter((p) => p.status === "CONFIRMED" && p.playerName).length;
    const updatedMatch: Match = {
      ...match,
      players: updatedPlayers,
      status: confirmedCount >= match.maxPlayers ? "FULL" : "OPEN",
    };

    setTimeout(() => {
      setIsJoining(false);
      onJoinSuccess(updatedMatch);
      onClose();
    }, 300);
  };

  const handleLeave = () => {
    if (!user || !existingSlot) return;
    setIsJoining(true);

    const updatedPlayers: MatchPlayerSlot[] = match.players.map((s) => {
      if (s.id === existingSlot.id) {
        return {
          ...s,
          playerId: undefined,
          playerName: undefined,
          joinedAt: undefined,
          status: "EMPTY" as const,
        };
      }
      return s;
    });

    const updatedMatch: Match = {
      ...match,
      players: updatedPlayers,
      status: "OPEN",
    };

    setTimeout(() => {
      setIsJoining(false);
      onJoinSuccess(updatedMatch);
      onClose();
    }, 300);
  };

  const returnUrl = `/matches/${match.publicCode}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
      <div className="relative w-full max-w-lg bg-[#121212] border border-neutral-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
        
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-lime/10 border border-lime/30 text-lime flex items-center justify-center font-athletic text-2xl font-black shadow-neon-sm">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs font-bold text-lime uppercase tracking-widest">
                PLAYER JOINING
              </div>
              <h3 className="font-athletic text-2xl sm:text-3xl text-white">
                JOIN THIS MATCH
              </h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Match Target Summary */}
        <div className="p-4 rounded-2xl bg-neutral-900/90 border border-neutral-800 space-y-1 text-xs">
          <div className="font-athletic text-lg text-white font-bold">{match.title}</div>
          <div className="text-neutral-400">
            {match.date} · {match.startTime}–{match.endTime} · {match.courtName}
          </div>
          <div className="text-lime font-mono pt-1">
            Available Slots: {emptySlots.length} of {match.maxPlayers}
          </div>
        </div>

        {error && (
          <div className="p-3.5 rounded-xl bg-red-950/60 border border-red-800/80 text-red-300 text-xs flex items-center gap-2 font-medium">
            <AlertCircle className="w-4 h-4 flex-shrink-0 text-red-400" />
            <span>{error}</span>
          </div>
        )}

        {/* Unauthenticated State */}
        {!isAuthenticated ? (
          <div className="p-6 rounded-2xl bg-neutral-950 border border-neutral-800 text-center space-y-4">
            <div className="w-12 h-12 rounded-xl bg-neutral-900 text-lime flex items-center justify-center mx-auto">
              <LogIn className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h4 className="font-athletic text-xl text-white">ACCOUNT REQUIRED TO JOIN</h4>
              <p className="text-xs text-neutral-400">
                Please sign in or create a player account with your display name to claim a slot in this match.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Link href={`/login?redirect=${encodeURIComponent(returnUrl)}`} className="flex-1">
                <Button variant="primary" size="md" className="w-full font-extrabold text-xs shadow-neon">
                  SIGN IN
                </Button>
              </Link>
              <Link href={`/register?redirect=${encodeURIComponent(returnUrl)}`} className="flex-1">
                <Button variant="outline" size="md" className="w-full text-xs font-bold border-neutral-700">
                  CREATE ACCOUNT
                </Button>
              </Link>
            </div>
          </div>
        ) : existingSlot ? (
          /* Already Joined State */
          <div className="p-6 rounded-2xl bg-lime/10 border border-lime/30 text-center space-y-4">
            <div className="w-12 h-12 rounded-xl bg-lime text-black flex items-center justify-center mx-auto">
              <Check className="w-6 h-6 stroke-[3]" />
            </div>
            <div className="space-y-1">
              <h4 className="font-athletic text-2xl text-white">YOU HAVE JOINED THIS MATCH</h4>
              <p className="text-xs text-neutral-300">
                You are confirmed in <strong>Slot {existingSlot.slotNumber}</strong> as <strong className="text-lime">{user?.displayName}</strong>.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Button
                variant="outline"
                size="md"
                onClick={handleLeave}
                disabled={isJoining}
                className="flex-1 text-xs border-red-800 text-red-400 hover:bg-red-950 hover:text-white"
              >
                <LogOut className="w-3.5 h-3.5 mr-1" />
                {isJoining ? "LEAVING..." : "LEAVE MATCH SLOT"}
              </Button>
              <Button
                variant="primary"
                size="md"
                onClick={onClose}
                className="flex-1 text-xs font-bold"
              >
                DONE
              </Button>
            </div>
          </div>
        ) : isFull ? (
          /* Match Full State */
          <div className="p-6 rounded-2xl bg-neutral-950 border border-neutral-800 text-center space-y-3">
            <h4 className="font-athletic text-2xl text-neutral-400">MATCH FULL</h4>
            <p className="text-xs text-neutral-500">
              All {match.maxPlayers} player slots for this match are currently filled.
            </p>
            <Button variant="outline" size="sm" onClick={onClose} className="mt-2 text-xs">
              CLOSE
            </Button>
          </div>
        ) : (
          /* Authenticated Ready to Join State */
          <form onSubmit={handleJoin} className="space-y-5">
            <div className="p-4 rounded-2xl bg-neutral-950 border border-neutral-800 space-y-2">
              <div className="text-[11px] text-neutral-400 uppercase tracking-wider font-bold">
                Joining as:
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-lime/20 border border-lime text-lime flex items-center justify-center font-athletic text-lg font-bold">
                  {user?.displayName?.slice(0, 2).toUpperCase() || "PL"}
                </div>
                <div>
                  <div className="font-athletic text-xl text-white font-bold">
                    {user?.displayName}
                  </div>
                  <div className="text-xs text-neutral-400 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-lime" />
                    <span>Only your Display Name will appear to other players.</span>
                  </div>
                </div>
              </div>
            </div>

            <Button
              type="submit"
              size="lg"
              disabled={isJoining}
              className="w-full bg-lime text-black font-extrabold text-sm shadow-neon py-4 flex items-center justify-center gap-2"
            >
              {isJoining ? "JOINING..." : `CONFIRM & CLAIM SLOT ${emptySlots[0]?.slotNumber || ""}`}
              <ArrowRight className="w-4 h-4" />
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}
