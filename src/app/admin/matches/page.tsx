"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  CheckCircle2, 
  Trophy, 
  Calendar, 
  Clock, 
  MapPin, 
  Users, 
  ShieldAlert, 
  Check, 
  X, 
  ExternalLink,
  Plus,
  Search,
  Filter
} from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/Button";
import { MOCK_MATCHES } from "@/lib/mock-data";
import { Match } from "@/types";

export default function AdminMatchesPage() {
  const [matches, setMatches] = useState<Match[]>(MOCK_MATCHES);
  const [activeFilter, setActiveFilter] = useState<string>("ALL");
  const [actionSuccess, setActionSuccess] = useState<string | null>(null);

  const filteredMatches = matches.filter((m) => {
    if (activeFilter === "OPEN") return m.status === "OPEN";
    if (activeFilter === "COMPLETED") return m.status === "COMPLETED";
    if (activeFilter === "DISPUTED") return m.status === "DISPUTED";
    return true;
  });

  const handleApproveResult = (id: string) => {
    setMatches((prev) =>
      prev.map((m) =>
        m.id === id ? { ...m, status: "COMPLETED" as const } : m
      )
    );
    setActionSuccess("Match result approved and verified into player rankings and loyalty!");
    setTimeout(() => setActionSuccess(null), 3000);
  };

  const handleCancelMatch = (id: string) => {
    if (confirm("Cancel this match listing?")) {
      setMatches((prev) =>
        prev.map((m) =>
          m.id === id ? { ...m, status: "CANCELLED" as const } : m
        )
      );
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-neutral-800">
          <div>
            <div className="text-xs text-lime font-bold uppercase tracking-widest flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-lime" />
              FIXTURE & RESULT GOVERNANCE
            </div>
            <h1 className="font-athletic text-3xl sm:text-4xl text-white">
              MATCHES & RESULT DISPUTES
            </h1>
            <p className="text-xs text-neutral-400">
              Manage club match listings, review pending result submissions, resolve opponent disputes, and approve official records.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Link href="/matches/create" target="_blank">
              <Button size="sm" className="bg-lime text-black font-extrabold text-xs shadow-neon-sm flex items-center gap-1">
                <Plus className="w-3.5 h-3.5 stroke-[3]" /> NEW MATCH
              </Button>
            </Link>
          </div>
        </div>

        {actionSuccess && (
          <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold flex items-center gap-2">
            <Check className="w-4 h-4" /> {actionSuccess}
          </div>
        )}

        {/* Filters */}
        <div className="flex rounded-2xl bg-neutral-900 p-1 border border-neutral-800 w-fit">
          {["ALL", "OPEN", "COMPLETED", "DISPUTED"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveFilter(tab)}
              className={`px-4 py-2 rounded-xl font-athletic text-xs tracking-wider transition-all ${
                activeFilter === tab
                  ? "bg-lime text-black font-black shadow-neon-sm"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Matches Table */}
        <div className="rounded-3xl bg-[#121212] border border-neutral-800 overflow-hidden shadow-xl">
          <table className="w-full text-left text-xs">
            <thead className="bg-neutral-900/80 text-neutral-400 font-bold uppercase tracking-wider border-b border-neutral-800">
              <tr>
                <th className="py-3.5 px-5">Match & Code</th>
                <th className="py-3.5 px-4">Date & Time</th>
                <th className="py-3.5 px-4">Court Venue</th>
                <th className="py-3.5 px-4">Level</th>
                <th className="py-3.5 px-4">Players</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-800/60">
              {filteredMatches.map((m) => {
                const confirmed = m.players.filter((p) => p.status === "CONFIRMED" && p.playerName).length;
                return (
                  <tr key={m.id} className="hover:bg-neutral-900/40 transition-colors">
                    <td className="py-4 px-5">
                      <div className="font-bold text-white text-sm font-athletic">
                        {m.title}
                      </div>
                      <div className="text-[10px] text-lime font-mono">
                        CODE: {m.publicCode}
                      </div>
                    </td>

                    <td className="py-4 px-4 text-neutral-300">
                      <div>{m.date}</div>
                      <div className="text-[10px] text-neutral-400 font-mono">{m.startTime}–{m.endTime}</div>
                    </td>

                    <td className="py-4 px-4 text-neutral-300 font-medium">
                      {m.courtName}
                    </td>

                    <td className="py-4 px-4">
                      <span className="font-mono text-lime font-bold">
                        {m.levelName}
                      </span>
                    </td>

                    <td className="py-4 px-4 text-neutral-300 font-mono">
                      {confirmed} / {m.maxPlayers}
                    </td>

                    <td className="py-4 px-4">
                      <span
                        className={`text-[9px] font-bold px-2 py-0.5 rounded uppercase ${
                          m.status === "COMPLETED"
                            ? "bg-emerald-500/20 text-emerald-400"
                            : m.status === "OPEN"
                            ? "bg-lime/20 text-lime"
                            : "bg-neutral-800 text-neutral-400"
                        }`}
                      >
                        {m.status}
                      </span>
                    </td>

                    <td className="py-4 px-4 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <Link href={`/matches/${m.publicCode}`} target="_blank">
                          <Button variant="ghost" size="sm" className="text-neutral-400 hover:text-white p-1.5">
                            <ExternalLink className="w-3.5 h-3.5" />
                          </Button>
                        </Link>

                        {m.status !== "COMPLETED" && (
                          <button
                            onClick={() => handleApproveResult(m.id)}
                            className="p-1.5 rounded-lg bg-lime/15 text-lime hover:bg-lime hover:text-black font-bold text-[10px] uppercase px-2"
                          >
                            Approve
                          </button>
                        )}

                        {m.status !== "CANCELLED" && (
                          <button
                            onClick={() => handleCancelMatch(m.id)}
                            className="p-1.5 rounded-lg bg-neutral-900 text-red-400 hover:bg-neutral-800"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

      </div>
    </AdminLayout>
  );
}
