"use client";

import React, { useState } from "react";
import { 
  Trophy, 
  CheckCircle2, 
  Calendar, 
  Clock, 
  Edit3, 
  MapPin, 
  ShieldCheck,
  Search
} from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { MOCK_MATCHES } from "@/lib/mock-data";
import { Match } from "@/types";
import { logAdminAction } from "@/lib/cms/audit-logger";

export default function MatchesAdminPage() {
  const [matches, setMatches] = useState<Match[]>(MOCK_MATCHES);
  const [editingMatch, setEditingMatch] = useState<Match | null>(null);
  const [scoreForm, setScoreForm] = useState({
    score: "",
    winnerName: "",
    reason: "",
  });

  const openEditor = (m: Match) => {
    setEditingMatch(m);
    setScoreForm({
      score: m.score,
      winnerName: m.winnerName,
      reason: "Verified official score sheet",
    });
  };

  const handleSaveScore = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingMatch) return;

    const updated = matches.map((m) =>
      m.id === editingMatch.id
        ? { ...m, score: scoreForm.score, winnerName: scoreForm.winnerName }
        : m
    );

    setMatches(updated);
    logAdminAction({
      action: `Corrected score for match ${editingMatch.team1.name} vs ${editingMatch.team2.name} to "${scoreForm.score}" (Winner: ${scoreForm.winnerName})`,
      entity: "Match History",
      previousValue: editingMatch.score,
      newValue: scoreForm.score,
    });

    setEditingMatch(null);
  };

  return (
    <AdminLayout>
      <div className="space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-lime font-bold text-xs uppercase tracking-widest mb-1">
              <Trophy className="w-3.5 h-3.5" />
              VERIFIED MATCH ARCHIVE & SCOREKEEPING
            </div>
            <h1 className="font-athletic text-3xl sm:text-5xl text-white tracking-tight">
              MATCH <span className="text-lime">RECORD CORRECTIONS</span>
            </h1>
            <p className="text-xs sm:text-sm text-neutral-400 max-w-xl">
              Inspect confirmed scorecards, correct score discrepancies, and ensure points flow correctly to the ladder.
            </p>
          </div>
        </div>

        {/* Matches List */}
        <div className="space-y-4">
          {matches.map((m) => (
            <div
              key={m.id}
              className="p-6 rounded-3xl bg-[#121212] border border-neutral-800 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-xl"
            >
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs">
                  <span className="font-bold text-lime uppercase bg-lime/10 px-2 py-0.5 rounded border border-lime/20">
                    {m.division}
                  </span>
                  <span className="text-emerald-400 font-bold uppercase">COMPLETED & AUDITED</span>
                  <span className="text-neutral-500">•</span>
                  <span className="text-neutral-400">{m.date} @ {m.time}</span>
                  <span className="text-neutral-500">•</span>
                  <span className="text-neutral-400">{m.court}</span>
                </div>

                <div className="flex items-center gap-4 pt-1">
                  <div className="text-white font-bold font-athletic text-xl">
                    {m.team1.name} <span className="text-neutral-500 text-sm font-normal">vs</span> {m.team2.name}
                  </div>
                  <div className="bg-neutral-900 border border-neutral-800 text-lime px-3 py-1 rounded-xl font-athletic text-xl font-black">
                    {m.score}
                  </div>
                </div>

                <div className="text-xs text-neutral-400">
                  Winner: <span className="text-white font-bold">{m.winnerName}</span> (+3 Points Awarded)
                </div>
              </div>

              <div className="flex items-center gap-2 w-full lg:w-auto justify-end">
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => openEditor(m)}
                  className="text-xs bg-neutral-900 border-neutral-800 hover:border-lime"
                >
                  <Edit3 className="w-3.5 h-3.5 mr-1 text-lime" /> Edit Score
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Edit Score Modal */}
        {editingMatch && (
          <Modal
            isOpen={!!editingMatch}
            onClose={() => setEditingMatch(null)}
            title="CORRECT MATCH SCORE"
            subtitle={`${editingMatch.team1.name} vs ${editingMatch.team2.name}`}
          >
            <form onSubmit={handleSaveScore} className="space-y-4 text-xs">
              <div>
                <label className="block text-neutral-300 font-semibold mb-1">Score Sets (e.g. 6-4, 4-6, 10-8)</label>
                <input
                  type="text"
                  required
                  value={scoreForm.score}
                  onChange={(e) => setScoreForm({ ...scoreForm, score: e.target.value })}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white font-athletic text-lg focus:border-lime"
                />
              </div>

              <div>
                <label className="block text-neutral-300 font-semibold mb-1">Declared Winner Name</label>
                <select
                  value={scoreForm.winnerName}
                  onChange={(e) => setScoreForm({ ...scoreForm, winnerName: e.target.value })}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime"
                >
                  <option value={editingMatch.team1.name}>{editingMatch.team1.name}</option>
                  <option value={editingMatch.team2.name}>{editingMatch.team2.name}</option>
                </select>
              </div>

              <div>
                <label className="block text-neutral-300 font-semibold mb-1">Reason for Score Modification *</label>
                <input
                  type="text"
                  required
                  value={scoreForm.reason}
                  onChange={(e) => setScoreForm({ ...scoreForm, reason: e.target.value })}
                  placeholder="e.g. Referee manual scorecard verification"
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime"
                />
              </div>

              <Button type="submit" className="w-full bg-lime text-black font-extrabold mt-4">
                CONFIRM & AUDIT LOG
              </Button>
            </form>
          </Modal>
        )}

      </div>
    </AdminLayout>
  );
}
