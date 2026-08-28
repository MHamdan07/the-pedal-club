"use client";

import React, { useState } from "react";
import { 
  Swords, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  Calendar, 
  ShieldCheck, 
  Filter,
  Search,
  RotateCcw
} from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/Button";
import { MOCK_CHALLENGES } from "@/lib/mock-data";
import { Challenge, ChallengeStatus } from "@/types";
import { logAdminAction } from "@/lib/cms/audit-logger";

export default function ChallengesAdminPage() {
  const [challenges, setChallenges] = useState<Challenge[]>(MOCK_CHALLENGES);
  const [statusFilter, setStatusFilter] = useState<string>("ALL");

  const handleUpdateStatus = (id: string, newStatus: ChallengeStatus) => {
    const updated = challenges.map((c) => (c.id === id ? { ...c, status: newStatus } : c));
    setChallenges(updated);
    logAdminAction({
      action: `Set Challenge #${id} status to ${newStatus}`,
      entity: "Ladder Challenges",
    });
  };

  const filtered = challenges.filter(
    (c) => statusFilter === "ALL" || c.status === statusFilter
  );

  return (
    <AdminLayout>
      <div className="space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-lime font-bold text-xs uppercase tracking-widest mb-1">
              <Swords className="w-3.5 h-3.5" />
              LADDER CHALLENGE MARKETPLACE
            </div>
            <h1 className="font-athletic text-3xl sm:text-5xl text-white tracking-tight">
              CHALLENGE <span className="text-lime">MODERATION</span>
            </h1>
            <p className="text-xs sm:text-sm text-neutral-400 max-w-xl">
              Approve, decline, reschedule, and moderate ranked match requests between ladder pairs.
            </p>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 bg-[#121212] p-2 rounded-2xl border border-neutral-800 text-xs overflow-x-auto scrollbar-none">
          {["ALL", "PENDING", "ACCEPTED", "DECLINED", "COMPLETED"].map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-4 py-2 rounded-xl font-athletic tracking-wider transition-all whitespace-nowrap ${
                statusFilter === s
                  ? "bg-lime text-black font-extrabold shadow-neon-sm"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              {s} CHALLENGES
            </button>
          ))}
        </div>

        {/* Challenges List */}
        <div className="space-y-4">
          {filtered.map((ch) => (
            <div
              key={ch.id}
              className="p-6 rounded-3xl bg-[#121212] border border-neutral-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xl"
            >
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-lime text-xs uppercase bg-lime/10 px-2.5 py-0.5 rounded border border-lime/20">
                    {ch.division}
                  </span>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                      ch.status === "PENDING"
                        ? "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                        : ch.status === "ACCEPTED"
                        ? "bg-emerald-500/20 text-emerald-300"
                        : "bg-neutral-800 text-neutral-400"
                    }`}
                  >
                    ● {ch.status}
                  </span>
                  <span className="text-neutral-500 text-xs">ID: {ch.id}</span>
                </div>

                {/* Matchup */}
                <div className="flex items-center gap-4 pt-1">
                  <div>
                    <span className="font-athletic text-lg text-lime font-bold">#{ch.challengerRank}</span>
                    <span className="font-bold text-white text-base ml-1.5">{ch.challengerTeamName}</span>
                  </div>
                  <span className="font-athletic text-xs text-neutral-500 font-bold uppercase">VS</span>
                  <div>
                    <span className="font-athletic text-lg text-neutral-400 font-bold">#{ch.defenderRank}</span>
                    <span className="font-bold text-white text-base ml-1.5">{ch.defenderTeamName}</span>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-xs text-neutral-400">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-neutral-500" /> {ch.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-neutral-500" /> {ch.timeSlot}
                  </span>
                  <span>Court: {ch.court}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 w-full md:w-auto justify-end">
                {ch.status === "PENDING" && (
                  <>
                    <Button
                      size="sm"
                      onClick={() => handleUpdateStatus(ch.id, "ACCEPTED")}
                      className="bg-lime text-black font-extrabold text-xs"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 mr-1" /> Approve & Confirm
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => handleUpdateStatus(ch.id, "DECLINED")}
                      className="text-xs text-red-400 hover:text-red-300"
                    >
                      <XCircle className="w-3.5 h-3.5 mr-1" /> Decline
                    </Button>
                  </>
                )}

                {ch.status === "ACCEPTED" && (
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => handleUpdateStatus(ch.id, "COMPLETED")}
                    className="text-xs text-emerald-400 border-emerald-500/40"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 mr-1" /> Mark Match Completed
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </AdminLayout>
  );
}
