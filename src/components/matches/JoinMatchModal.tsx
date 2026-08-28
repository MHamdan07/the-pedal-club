"use client";

import React, { useState } from "react";
import { 
  X, 
  User, 
  Check, 
  Sparkles, 
  ShieldCheck, 
  Trophy, 
  Users, 
  ArrowRight,
  LogIn
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Match, Player } from "@/types";
import { MOCK_PLAYERS } from "@/lib/mock-data";

interface JoinMatchModalProps {
  isOpen: boolean;
  onClose: () => void;
  match: Match;
  onJoinSuccess: (updatedMatch: Match) => void;
}

export function JoinMatchModal({ isOpen, onClose, match, onJoinSuccess }: JoinMatchModalProps) {
  const [activeTab, setActiveTab] = useState<"SELECT_PROFILE" | "NEW_PROFILE">("SELECT_PROFILE");
  const [selectedPlayerId, setSelectedPlayerId] = useState(MOCK_PLAYERS[2].id); // Ahmed Khan default
  
  // New profile form state
  const [newFullName, setNewFullName] = useState("");
  const [newUsername, setNewUsername] = useState("");
  const [newPhone, setNewPhone] = useState("+92 3");
  const [newSide, setNewSide] = useState<"Right" | "Left">("Right");
  const [isJoining, setIsJoining] = useState(false);

  if (!isOpen) return null;

  const emptySlots = match.players.filter((s) => s.status === "EMPTY");
  const isFull = emptySlots.length === 0;

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    if (isFull) return;

    setIsJoining(true);

    let joiningPlayer: Partial<Player>;
    if (activeTab === "SELECT_PROFILE") {
      const p = MOCK_PLAYERS.find((pl) => pl.id === selectedPlayerId) || MOCK_PLAYERS[0];
      joiningPlayer = p;
    } else {
      joiningPlayer = {
        id: `ply_${Date.now()}`,
        name: newFullName.trim() || "Guest Player",
        username: newUsername.trim().toLowerCase().replace(/\s+/g, "_") || `player_${Date.now().toString().slice(-4)}`,
        rating: 1200,
        levelName: "Beginner - Lower Intermediate",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80",
      };
    }

    // Find first empty slot
    const targetSlot = emptySlots[0];
    const updatedPlayers = match.players.map((s) => {
      if (s.id === targetSlot.id) {
        return {
          ...s,
          playerId: joiningPlayer.id,
          playerName: joiningPlayer.name,
          playerUsername: joiningPlayer.username,
          playerRating: joiningPlayer.rating || 1200,
          playerLevel: joiningPlayer.levelName || "Beginner",
          playerAvatar: joiningPlayer.avatar,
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
    }, 400);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
      <div className="relative w-full max-w-xl bg-[#121212] border border-neutral-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
        
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-lime/10 border border-lime/30 text-lime flex items-center justify-center font-athletic text-2xl font-black shadow-neon-sm">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs font-bold text-lime uppercase tracking-widest">
                PLAYER JOINING CONFIRMATION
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

        {/* Tab Selection: Existing Member vs Quick Register */}
        <div className="flex rounded-xl bg-neutral-900 p-1 border border-neutral-800">
          <button
            type="button"
            onClick={() => setActiveTab("SELECT_PROFILE")}
            className={`flex-1 py-2 rounded-lg font-athletic text-xs tracking-wider transition-all flex items-center justify-center gap-1.5 ${
              activeTab === "SELECT_PROFILE"
                ? "bg-lime text-black font-black shadow-neon-sm"
                : "text-neutral-400 hover:text-white"
            }`}
          >
            <LogIn className="w-3.5 h-3.5" />
            <span>EXISTING PLAYER</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("NEW_PROFILE")}
            className={`flex-1 py-2 rounded-lg font-athletic text-xs tracking-wider transition-all flex items-center justify-center gap-1.5 ${
              activeTab === "NEW_PROFILE"
                ? "bg-lime text-black font-black shadow-neon-sm"
                : "text-neutral-400 hover:text-white"
            }`}
          >
            <User className="w-3.5 h-3.5" />
            <span>CREATE PROFILE & JOIN</span>
          </button>
        </div>

        <form onSubmit={handleJoin} className="space-y-4">
          {activeTab === "SELECT_PROFILE" ? (
            <div className="space-y-2">
              <label className="text-xs font-bold text-neutral-300 uppercase tracking-wider">
                Select Your Registered Player Profile
              </label>
              <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                {MOCK_PLAYERS.map((p) => (
                  <button
                    type="button"
                    key={p.id}
                    onClick={() => setSelectedPlayerId(p.id)}
                    className={`w-full p-3 rounded-xl border flex items-center justify-between text-left transition-all ${
                      selectedPlayerId === p.id
                        ? "bg-lime/15 border-lime text-white shadow-neon-sm"
                        : "bg-neutral-900 border-neutral-800 text-neutral-400 hover:border-neutral-700"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-neutral-800 flex items-center justify-center text-xs font-bold text-lime font-athletic">
                        {p.name.slice(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <div className="text-xs font-bold text-white">{p.name}</div>
                        <div className="text-[10px] text-neutral-400">
                          @{p.username} · {p.levelName}
                        </div>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="text-xs font-mono font-bold text-lime">
                        {p.rating} PTS
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="space-y-1">
                <label className="text-xs font-bold text-neutral-300 uppercase tracking-wider">
                  Full Name
                </label>
                <input
                  type="text"
                  value={newFullName}
                  onChange={(e) => setNewFullName(e.target.value)}
                  placeholder="e.g. Ali Raza"
                  required
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-3.5 py-2.5 text-white text-sm focus:border-lime focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-neutral-300 uppercase tracking-wider">
                    Username
                  </label>
                  <input
                    type="text"
                    value={newUsername}
                    onChange={(e) => setNewUsername(e.target.value)}
                    placeholder="ali_raza"
                    required
                    className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-3.5 py-2.5 text-white text-sm focus:border-lime focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-neutral-300 uppercase tracking-wider">
                    Preferred Side
                  </label>
                  <select
                    value={newSide}
                    onChange={(e) => setNewSide(e.target.value as any)}
                    className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-3.5 py-2.5 text-white text-sm focus:border-lime focus:outline-none"
                  >
                    <option value="Right">Right Side</option>
                    <option value="Left">Left Side</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          <div className="pt-3">
            <Button
              type="submit"
              size="lg"
              disabled={isJoining || isFull}
              className="w-full bg-lime text-black font-athletic text-lg py-4 font-black tracking-wider shadow-neon hover:bg-lime/90 flex items-center justify-center gap-2"
            >
              {isFull ? (
                <span>MATCH IS ALREADY FULL</span>
              ) : isJoining ? (
                <span>CONFIRMING SLOT...</span>
              ) : (
                <>
                  <span>CONFIRM & JOIN MATCH SLOT</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
