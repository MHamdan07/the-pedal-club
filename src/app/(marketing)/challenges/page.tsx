"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Swords, CheckCircle2, Clock, Calendar, ShieldCheck, AlertCircle, Plus } from "lucide-react";
import { MOCK_CHALLENGES, MOCK_INTERMEDIATE_TEAMS, MOCK_BEGINNER_TEAMS } from "@/lib/mock-data";
import { Challenge } from "@/types";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";

export default function ChallengesPage() {
  const [challenges, setChallenges] = useState<Challenge[]>(MOCK_CHALLENGES);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [success, setSuccess] = useState(false);

  const [form, setForm] = useState({
    challengerName: "Apex Padel",
    opponentName: "Faisalabad Smashers",
    date: "2026-08-29",
    time: "20:00 - 21:30",
    court: "Center Court 01",
    notes: "",
  });

  const handleIssueChallenge = (e: React.FormEvent) => {
    e.preventDefault();
    const newChallenge: Challenge = {
      id: `ch-${Date.now()}`,
      challengerTeamId: "custom-1",
      challengerTeamName: form.challengerName,
      challengerRank: 3,
      defenderTeamId: "custom-2",
      defenderTeamName: form.opponentName,
      defenderRank: 1,
      division: "INTERMEDIATE",
      date: form.date,
      timeSlot: form.time,
      court: form.court,
      status: "PENDING",
      createdAt: new Date().toISOString(),
      notes: form.notes,
    };
    setChallenges([newChallenge, ...challenges]);
    setSuccess(true);
  };

  return (
    <div className="min-h-screen bg-[#0B0B0B] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-lime font-bold text-xs uppercase tracking-widest mb-2">
              <Swords className="w-4 h-4 text-lime" />
              LADDER CHALLENGES MARKETPLACE
            </div>
            <h1 className="font-athletic text-4xl sm:text-6xl text-white tracking-tight">
              ACTIVE <span className="text-lime">CHALLENGES</span>
            </h1>
            <p className="text-xs sm:text-base text-neutral-300 max-w-xl mt-1">
              Issue and accept ranked matches. Challenges must be played on The Padel Range courts.
            </p>
          </div>

          <Button
            size="lg"
            onClick={() => {
              setSuccess(false);
              setIsModalOpen(true);
            }}
            className="bg-lime text-black font-extrabold text-sm shadow-neon-sm"
          >
            <Plus className="w-4 h-4 mr-1.5" /> CREATE NEW CHALLENGE
          </Button>
        </div>

        {/* Challenges Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {challenges.map((ch) => (
            <div
              key={ch.id}
              className="rounded-3xl bg-[#121212] border border-neutral-800 p-6 flex flex-col justify-between hover:border-lime/40 transition-all shadow-xl"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-neutral-400 uppercase">
                    {ch.division} DIVISION
                  </span>
                  <span
                    className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase ${
                      ch.status === "PENDING"
                        ? "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                        : ch.status === "ACCEPTED"
                        ? "bg-lime/20 text-lime border border-lime/30"
                        : "bg-neutral-800 text-neutral-400"
                    }`}
                  >
                    {ch.status}
                  </span>
                </div>

                {/* Matchup */}
                <div className="p-4 rounded-2xl bg-neutral-900 border border-neutral-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xs text-neutral-400">CHALLENGER</div>
                      <div className="font-athletic text-xl text-white">{ch.challengerTeamName}</div>
                    </div>
                    <span className="font-athletic text-lg text-lime">#{ch.challengerRank}</span>
                  </div>

                  <div className="text-center text-[10px] font-bold text-neutral-500 tracking-widest uppercase">
                    VS
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xs text-neutral-400">DEFENDER</div>
                      <div className="font-athletic text-xl text-white">{ch.defenderTeamName}</div>
                    </div>
                    <span className="font-athletic text-lg text-neutral-400">#{ch.defenderRank}</span>
                  </div>
                </div>

                {/* Fixture Schedule */}
                <div className="space-y-1.5 text-xs text-neutral-300">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5 text-lime" />
                    <span>{ch.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-lime" />
                    <span>{ch.timeSlot}</span>
                  </div>
                  <div className="text-[11px] text-neutral-400">📍 {ch.court}</div>
                </div>

                {ch.notes && (
                  <p className="text-xs text-neutral-400 italic bg-neutral-950 p-2 rounded-lg border border-neutral-900">
                    &ldquo;{ch.notes}&rdquo;
                  </p>
                )}
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-neutral-800 mt-4 flex items-center gap-2">
                {ch.status === "PENDING" ? (
                  <Button
                    size="sm"
                    className="w-full bg-lime text-black font-extrabold text-xs"
                    onClick={() => {
                      setChallenges(
                        challenges.map((c) =>
                          c.id === ch.id ? { ...c, status: "ACCEPTED" } : c
                        )
                      );
                      alert(`Challenge #${ch.id} accepted! Court reserved.`);
                    }}
                  >
                    ACCEPT CHALLENGE
                  </Button>
                ) : (
                  <Link href="/booking" className="w-full">
                    <Button variant="secondary" size="sm" className="w-full text-xs">
                      VIEW COURT DETAILS
                    </Button>
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Create Challenge Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="ISSUE LADDER CHALLENGE"
        subtitle="Challenge an eligible opponent up to 3 spots above your rank"
      >
        {success ? (
          <div className="py-6 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-lime/20 border border-lime text-lime flex items-center justify-center mx-auto shadow-neon">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="font-athletic text-2xl text-white">CHALLENGE BROADCASTED!</h4>
            <p className="text-xs text-neutral-300 max-w-sm mx-auto leading-relaxed">
              Your challenge has been published to the active challenges board. Opponents will be notified immediately.
            </p>
            <Button className="bg-lime text-black mt-4" onClick={() => setIsModalOpen(false)}>
              DONE
            </Button>
          </div>
        ) : (
          <form onSubmit={handleIssueChallenge} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-neutral-300 uppercase mb-1">
                Your Team Name *
              </label>
              <input
                type="text"
                required
                value={form.challengerName}
                onChange={(e) => setForm({ ...form, challengerName: e.target.value })}
                className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-3.5 py-2 text-sm text-white focus:outline-none focus:border-lime"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-300 uppercase mb-1">
                Opponent Team to Challenge *
              </label>
              <select
                value={form.opponentName}
                onChange={(e) => setForm({ ...form, opponentName: e.target.value })}
                className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-lime"
              >
                <option>Apex Padel (Rank #1)</option>
                <option>Faisalabad Smashers (Rank #2)</option>
                <option>Range Titans (Rank #3)</option>
                <option>Canal Panthers (Rank #4)</option>
                <option>Vibora Kings (Rank #5)</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-neutral-300 uppercase mb-1">
                  Proposed Date
                </label>
                <input
                  type="date"
                  required
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-lime"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-300 uppercase mb-1">
                  Time Slot
                </label>
                <select
                  value={form.time}
                  onChange={(e) => setForm({ ...form, time: e.target.value })}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-lime"
                >
                  <option>19:00 - 20:30</option>
                  <option>20:30 - 22:00</option>
                  <option>22:00 - 23:30</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-300 uppercase mb-1">
                Court
              </label>
              <select
                value={form.court}
                onChange={(e) => setForm({ ...form, court: e.target.value })}
                className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-lime"
              >
                <option>Center Court 01 (Championship Panoramic)</option>
                <option>Court 02 (Pro Glass Arena)</option>
                <option>Court 03 (Outdoor Stadium)</option>
                <option>Court 04 (Indoor Pro)</option>
              </select>
            </div>

            <Button type="submit" className="w-full bg-lime text-black font-extrabold mt-2">
              SUBMIT CHALLENGE
            </Button>
          </form>
        )}
      </Modal>
    </div>
  );
}
