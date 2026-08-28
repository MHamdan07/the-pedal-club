"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Trophy, 
  Swords, 
  Plus, 
  Search, 
  RotateCcw, 
  Edit3, 
  Trash2, 
  CheckCircle2, 
  Sparkles,
  TrendingUp
} from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { MOCK_INTERMEDIATE_TEAMS, MOCK_BEGINNER_TEAMS } from "@/lib/mock-data";
import { Division, Team } from "@/types";
import { logAdminAction } from "@/lib/cms/audit-logger";

export default function LadderAdminPage() {
  const [activeDivision, setActiveDivision] = useState<Division>("INTERMEDIATE");
  const [intermediateTeams, setIntermediateTeams] = useState(MOCK_INTERMEDIATE_TEAMS);
  const [beginnerTeams, setBeginnerTeams] = useState(MOCK_BEGINNER_TEAMS);
  const [editingTeam, setEditingTeam] = useState<Team | null>(null);
  const [pointsOverride, setPointsOverride] = useState(0);
  const [reason, setReason] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const currentTeams = activeDivision === "INTERMEDIATE" ? intermediateTeams : beginnerTeams;

  const filteredTeams = currentTeams.filter(
    (t) =>
      t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.players.some((p) => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const openAdjustPoints = (team: Team) => {
    setEditingTeam(team);
    setPointsOverride(team.points);
    setReason("Official ladder score review");
  };

  const handleSavePoints = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTeam) return;

    const updater = (teams: Team[]) =>
      teams.map((t) =>
        t.id === editingTeam.id
          ? { ...t, points: pointsOverride }
          : t
      );

    if (activeDivision === "INTERMEDIATE") {
      setIntermediateTeams(updater(intermediateTeams));
    } else {
      setBeginnerTeams(updater(beginnerTeams));
    }

    logAdminAction({
      action: `Adjusted points for ${editingTeam.name} from ${editingTeam.points} to ${pointsOverride} PTS (Reason: ${reason})`,
      entity: "Ladder Rankings",
    });

    setEditingTeam(null);
  };

  const handleRecalculate = () => {
    logAdminAction({
      action: `Recalculated all ladder standings for ${activeDivision}`,
      entity: "Ladder Engine",
    });
    alert(`Standings recalculated based on verified match results.`);
  };

  return (
    <AdminLayout>
      <div className="space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-lime font-bold text-xs uppercase tracking-widest mb-1">
              <Trophy className="w-3.5 h-3.5" />
              OFFICIAL LADDER LEAGUES & DIVISIONS
            </div>
            <h1 className="font-athletic text-3xl sm:text-5xl text-white tracking-tight">
              PADEL <span className="text-lime">LADDER MANAGER</span>
            </h1>
            <p className="text-xs sm:text-sm text-neutral-400 max-w-xl">
              Manage Beginner & Intermediate divisions, adjust ladder points with audit trails, and recompute standings.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Button
              size="sm"
              variant="secondary"
              onClick={handleRecalculate}
              className="text-xs"
            >
              <RotateCcw className="w-3.5 h-3.5 mr-1" /> Recalculate Standings
            </Button>
          </div>
        </div>

        {/* Division Switcher & Search */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-[#121212] p-4 rounded-2xl border border-neutral-800">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveDivision("INTERMEDIATE")}
              className={`px-4 py-2 rounded-xl font-athletic text-xs tracking-wider transition-all ${
                activeDivision === "INTERMEDIATE"
                  ? "bg-lime text-black font-extrabold shadow-neon-sm"
                  : "text-neutral-400 hover:text-white bg-neutral-900"
              }`}
            >
              INTERMEDIATE DIVISION (10 TEAMS)
            </button>
            <button
              onClick={() => setActiveDivision("BEGINNER")}
              className={`px-4 py-2 rounded-xl font-athletic text-xs tracking-wider transition-all ${
                activeDivision === "BEGINNER"
                  ? "bg-lime text-black font-extrabold shadow-neon-sm"
                  : "text-neutral-400 hover:text-white bg-neutral-900"
              }`}
            >
              BEGINNER DIVISION (10 TEAMS)
            </button>
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search team or player..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-neutral-900 border border-neutral-800 rounded-xl pl-9 pr-3 py-1.5 text-xs text-white focus:border-lime focus:outline-none"
            />
          </div>
        </div>

        {/* Teams Table */}
        <div className="rounded-3xl bg-[#121212] border border-neutral-800 overflow-hidden shadow-2xl">
          <div className="grid grid-cols-12 px-6 py-4 bg-neutral-900/80 border-b border-neutral-800 text-xs font-bold text-neutral-400 uppercase tracking-wider">
            <div className="col-span-2 sm:col-span-1">RANK</div>
            <div className="col-span-5">TEAM & ROSTER</div>
            <div className="col-span-2 text-center">RECORD</div>
            <div className="col-span-2 text-center">POINTS</div>
            <div className="col-span-2 text-right">OVERRIDE</div>
          </div>

          <div className="divide-y divide-neutral-800/60 text-xs">
            {filteredTeams.map((team) => (
              <div
                key={team.id}
                className="grid grid-cols-12 px-6 py-4 items-center hover:bg-neutral-800/30 transition-colors"
              >
                {/* Rank */}
                <div className="col-span-2 sm:col-span-1">
                  <span className="font-athletic text-lg text-lime font-bold">#{team.rank}</span>
                </div>

                {/* Team */}
                <div className="col-span-5 space-y-0.5">
                  <div className="font-bold text-white text-sm">{team.name}</div>
                  <div className="text-[11px] text-neutral-400">
                    {team.players.map((p) => p.name).join(" & ")}
                  </div>
                </div>

                {/* Record */}
                <div className="col-span-2 text-center text-neutral-300">
                  <span className="font-semibold">{team.wins}W - {team.losses}L</span>
                  <div className="text-[10px] text-neutral-500">{team.winRate}% win rate</div>
                </div>

                {/* Points */}
                <div className="col-span-2 text-center">
                  <span className="font-athletic text-xl text-white font-extrabold">{team.points}</span>
                  <span className="text-[10px] text-neutral-500 ml-1">PTS</span>
                </div>

                {/* Actions */}
                <div className="col-span-2 flex items-center justify-end gap-2">
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => openAdjustPoints(team)}
                    className="text-xs bg-neutral-900 border-neutral-800 hover:border-lime"
                  >
                    <Edit3 className="w-3.5 h-3.5 mr-1 text-lime" /> Adjust
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Adjust Points Modal */}
        {editingTeam && (
          <Modal
            isOpen={!!editingTeam}
            onClose={() => setEditingTeam(null)}
            title={`ADJUST POINTS: ${editingTeam.name.toUpperCase()}`}
            subtitle="Any manual point modification will be logged in audit trail."
          >
            <form onSubmit={handleSavePoints} className="space-y-4 text-xs">
              <div>
                <label className="block text-neutral-300 font-semibold mb-1">New Total Points</label>
                <input
                  type="number"
                  required
                  value={pointsOverride}
                  onChange={(e) => setPointsOverride(parseInt(e.target.value) || 0)}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white font-athletic text-xl focus:border-lime"
                />
              </div>

              <div>
                <label className="block text-neutral-300 font-semibold mb-1">Reason for Override *</label>
                <input
                  type="text"
                  required
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="e.g. Tiebreak correction in match #M-88"
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime"
                />
              </div>

              <Button type="submit" className="w-full bg-lime text-black font-extrabold mt-4">
                SAVE & WRITE TO AUDIT LOG
              </Button>
            </form>
          </Modal>
        )}

      </div>
    </AdminLayout>
  );
}
