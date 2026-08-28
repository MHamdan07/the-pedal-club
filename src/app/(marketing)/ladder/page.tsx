"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Trophy, 
  Swords, 
  TrendingUp, 
  TrendingDown, 
  Minus, 
  ShieldCheck, 
  Calendar, 
  Award, 
  Users, 
  CheckCircle2, 
  HelpCircle,
  ArrowRight
} from "lucide-react";
import { MOCK_INTERMEDIATE_TEAMS, MOCK_BEGINNER_TEAMS } from "@/lib/mock-data";
import { Division, Team } from "@/types";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";

export default function LadderPage() {
  const [activeDivision, setActiveDivision] = useState<Division>("INTERMEDIATE");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTeam, setSelectedTeam] = useState<Team | null>(null);
  const [isChallengeModalOpen, setIsChallengeModalOpen] = useState(false);
  const [challengeTarget, setChallengeTarget] = useState<Team | null>(null);
  const [challengeSuccess, setChallengeSuccess] = useState(false);

  const teams = activeDivision === "INTERMEDIATE" ? MOCK_INTERMEDIATE_TEAMS : MOCK_BEGINNER_TEAMS;
  const filteredTeams = teams.filter(
    (t) =>
      t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.players.some((p) => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const handleChallengeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setChallengeSuccess(true);
  };

  return (
    <div className="min-h-screen bg-[#0B0B0B] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Page Hero Banner */}
        <div className="relative rounded-3xl bg-gradient-to-r from-[#141414] via-[#1a1a1a] to-[#121212] border border-neutral-800 p-8 sm:p-12 mb-10 overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-lime/10 blur-[130px] rounded-full pointer-events-none" />
          
          <div className="relative z-10 max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 bg-lime/10 border border-lime/30 text-lime px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
              <Trophy className="w-3.5 h-3.5" />
              OFFICIAL FAISALABAD PADEL LADDER
            </div>

            <h1 className="font-athletic text-4xl sm:text-6xl text-white tracking-tight">
              THE PADEL <span className="text-lime">LADDER</span>
            </h1>

            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
              Challenge rival pairs, record official set scores, earn ranking points, and climb the club leaderboard. Compete in Beginner or Intermediate divisions.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link href="/challenges">
                <Button className="bg-lime text-black font-extrabold text-sm shadow-neon-sm">
                  <Swords className="w-4 h-4 mr-1.5" /> VIEW OPEN CHALLENGES
                </Button>
              </Link>
              <Link href="/matches">
                <Button variant="secondary" className="text-sm">
                  RECENT MATCH RESULTS →
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Division Switcher & Search Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 bg-[#121212] border border-neutral-800 p-4 rounded-2xl">
          
          {/* Division Tabs */}
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={() => setActiveDivision("INTERMEDIATE")}
              className={`flex-1 sm:flex-initial px-6 py-2.5 rounded-xl font-athletic text-sm tracking-wider transition-all ${
                activeDivision === "INTERMEDIATE"
                  ? "bg-lime text-black font-extrabold shadow-neon-sm"
                  : "bg-neutral-900 text-neutral-400 hover:text-white"
              }`}
            >
              INTERMEDIATE LADDER ({MOCK_INTERMEDIATE_TEAMS.length} TEAMS)
            </button>
            <button
              onClick={() => setActiveDivision("BEGINNER")}
              className={`flex-1 sm:flex-initial px-6 py-2.5 rounded-xl font-athletic text-sm tracking-wider transition-all ${
                activeDivision === "BEGINNER"
                  ? "bg-lime text-black font-extrabold shadow-neon-sm"
                  : "bg-neutral-900 text-neutral-400 hover:text-white"
              }`}
            >
              BEGINNER LADDER ({MOCK_BEGINNER_TEAMS.length} TEAMS)
            </button>
          </div>

          {/* Search Box */}
          <div className="w-full sm:w-72">
            <input
              type="text"
              placeholder="Search team or player..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-4 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-lime"
            />
          </div>
        </div>

        {/* Leaderboard Table Container */}
        <div className="bg-[#121212] border border-neutral-800 rounded-3xl overflow-hidden shadow-2xl mb-12">
          
          {/* Table Header */}
          <div className="grid grid-cols-12 px-6 py-4 bg-neutral-900/90 border-b border-neutral-800 text-xs font-bold text-neutral-400 uppercase tracking-wider">
            <div className="col-span-2 sm:col-span-1">RANK</div>
            <div className="col-span-6 sm:col-span-4">TEAM / PLAYERS</div>
            <div className="hidden sm:block sm:col-span-2 text-center">MATCHES (W-L)</div>
            <div className="hidden md:block md:col-span-1 text-center">WIN %</div>
            <div className="col-span-2 text-center">PTS</div>
            <div className="col-span-2 sm:col-span-2 text-right">CHALLENGE</div>
          </div>

          {/* Table Rows */}
          <div className="divide-y divide-neutral-800/60">
            {filteredTeams.map((team) => {
              const isFirst = team.rank === 1;
              return (
                <div
                  key={team.id}
                  className={`grid grid-cols-12 px-6 py-4.5 items-center transition-colors ${
                    isFirst ? "bg-lime/[0.04] hover:bg-lime/[0.08]" : "hover:bg-neutral-800/40"
                  }`}
                >
                  {/* Rank & Trend */}
                  <div className="col-span-2 sm:col-span-1 flex items-center gap-2">
                    <span
                      className={`w-8 h-8 rounded-lg flex items-center justify-center font-athletic text-lg font-extrabold ${
                        isFirst
                          ? "bg-lime text-black shadow-neon-sm"
                          : "bg-neutral-800 text-neutral-200"
                      }`}
                    >
                      {team.rank}
                    </span>
                    <span className="hidden sm:inline-flex items-center text-[11px]">
                      {team.trend > 0 ? (
                        <span className="text-emerald-400 font-bold flex items-center">
                          <TrendingUp className="w-3 h-3 mr-0.5" />+{team.trend}
                        </span>
                      ) : team.trend < 0 ? (
                        <span className="text-red-400 font-bold flex items-center">
                          <TrendingDown className="w-3 h-3 mr-0.5" />
                          {team.trend}
                        </span>
                      ) : (
                        <span className="text-neutral-500">
                          <Minus className="w-3 h-3" />
                        </span>
                      )}
                    </span>
                  </div>

                  {/* Team Info */}
                  <div className="col-span-6 sm:col-span-4">
                    <button
                      onClick={() => setSelectedTeam(team)}
                      className="font-athletic text-lg sm:text-xl text-white hover:text-lime transition-colors text-left block"
                    >
                      {team.name}
                    </button>
                    <div className="text-xs text-neutral-400 truncate">
                      {team.players.map((p) => p.name).join(" & ")}
                    </div>
                  </div>

                  {/* Record */}
                  <div className="hidden sm:block sm:col-span-2 text-center">
                    <span className="text-xs font-semibold text-white">
                      {team.matchesPlayed} ({team.wins}W - {team.losses}L)
                    </span>
                  </div>

                  {/* Win Rate */}
                  <div className="hidden md:block md:col-span-1 text-center">
                    <span className="text-xs font-bold text-neutral-300">
                      {team.winRate}%
                    </span>
                  </div>

                  {/* Points */}
                  <div className="col-span-2 text-center">
                    <span className="font-athletic text-xl sm:text-2xl text-lime font-extrabold">
                      {team.points}
                    </span>
                    <div className="text-[9px] text-neutral-500">POINTS</div>
                  </div>

                  {/* Actions */}
                  <div className="col-span-2 sm:col-span-2 text-right">
                    <Button
                      variant={isFirst ? "primary" : "secondary"}
                      size="sm"
                      onClick={() => {
                        setChallengeTarget(team);
                        setChallengeSuccess(false);
                        setIsChallengeModalOpen(true);
                      }}
                      className="text-xs px-3 py-1.5"
                    >
                      <Swords className="w-3.5 h-3.5 mr-1" />
                      <span className="hidden sm:inline">CHALLENGE</span>
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

        {/* Ladder Rules & How It Works Accordion */}
        <div className="p-8 rounded-3xl bg-[#121212] border border-neutral-800 space-y-6">
          <div className="flex items-center gap-3 border-b border-neutral-800 pb-4">
            <HelpCircle className="w-5 h-5 text-lime" />
            <h3 className="font-athletic text-2xl text-white">HOW THE PADEL LADDER WORKS</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-neutral-300">
            <div className="p-4 rounded-xl bg-neutral-900 border border-neutral-800 space-y-2">
              <div className="font-athletic text-lg text-lime">1. ISSUING CHALLENGES</div>
              <p className="leading-relaxed">
                Teams can challenge any opponent ranked up to 3 spots ahead of them on the ladder. Challenges must be scheduled on The Padel Range courts.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-neutral-900 border border-neutral-800 space-y-2">
              <div className="font-athletic text-lg text-lime">2. MATCH FORMAT</div>
              <p className="leading-relaxed">
                Matches are played as Best of 3 Sets. In the event of 1-1 set tie, a 10-point Champions Super Tiebreak decides the winner.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-neutral-900 border border-neutral-800 space-y-2">
              <div className="font-athletic text-lg text-lime">3. SCORING & CLIMBING</div>
              <p className="leading-relaxed">
                If the challenger wins, they take the defender&apos;s rank, and the defender moves down 1 position. Winning team earns +3 rating points.
              </p>
            </div>
          </div>
        </div>

      </div>

      {/* Team Profile Modal */}
      {selectedTeam && (
        <Modal
          isOpen={!!selectedTeam}
          onClose={() => setSelectedTeam(null)}
          title={selectedTeam.name}
          subtitle={`Rank #${selectedTeam.rank} · ${selectedTeam.division} Division`}
        >
          <div className="space-y-6 py-2">
            <div className="grid grid-cols-3 gap-3 p-4 rounded-xl bg-neutral-900 border border-neutral-800 text-center">
              <div>
                <div className="font-athletic text-2xl text-lime font-bold">{selectedTeam.points}</div>
                <div className="text-[10px] text-neutral-400 uppercase">Points</div>
              </div>
              <div>
                <div className="font-athletic text-2xl text-white font-bold">{selectedTeam.wins} - {selectedTeam.losses}</div>
                <div className="text-[10px] text-neutral-400 uppercase">Record</div>
              </div>
              <div>
                <div className="font-athletic text-2xl text-white font-bold">{selectedTeam.winRate}%</div>
                <div className="text-[10px] text-neutral-400 uppercase">Win Rate</div>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold text-neutral-400 uppercase mb-3">ROSTER PLAYERS</h4>
              <div className="space-y-2">
                {selectedTeam.players.map((p) => (
                  <div key={p.id} className="flex items-center justify-between p-3 rounded-lg bg-neutral-900 border border-neutral-800">
                    <div>
                      <div className="text-sm font-bold text-white">{p.name}</div>
                      <div className="text-xs text-neutral-400">Position: {p.preferredSide} Side · Rating: {p.rating}</div>
                    </div>
                    <span className="text-xs text-lime font-mono">{p.racket || "Pro Racket"}</span>
                  </div>
                ))}
              </div>
            </div>

            <Button
              className="w-full bg-lime text-black font-extrabold"
              onClick={() => {
                setChallengeTarget(selectedTeam);
                setSelectedTeam(null);
                setChallengeSuccess(false);
                setIsChallengeModalOpen(true);
              }}
            >
              CHALLENGE THIS TEAM NOW
            </Button>
          </div>
        </Modal>
      )}

      {/* Challenge Issuance Modal */}
      <Modal
        isOpen={isChallengeModalOpen}
        onClose={() => setIsChallengeModalOpen(false)}
        title="ISSUE LADDER CHALLENGE"
        subtitle={challengeTarget ? `Opponent: ${challengeTarget.name} (Rank #${challengeTarget.rank})` : ""}
      >
        {challengeSuccess ? (
          <div className="py-6 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-lime/20 border border-lime text-lime flex items-center justify-center mx-auto shadow-neon">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="font-athletic text-2xl text-white">CHALLENGE ISSUED!</h4>
            <p className="text-xs text-neutral-300 max-w-sm mx-auto leading-relaxed">
              Your challenge has been sent to {challengeTarget?.name}. Both teams will receive match notifications once the date & court are confirmed.
            </p>
            <Button
              className="bg-lime text-black mt-4"
              onClick={() => setIsChallengeModalOpen(false)}
            >
              BACK TO LADDER
            </Button>
          </div>
        ) : (
          <form onSubmit={handleChallengeSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-neutral-300 uppercase mb-1">
                Your Team Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Apex Padel"
                className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-3.5 py-2 text-sm text-white focus:outline-none focus:border-lime"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-neutral-300 uppercase mb-1">
                  Proposed Date *
                </label>
                <input
                  type="date"
                  required
                  defaultValue="2026-08-28"
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-lime"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-300 uppercase mb-1">
                  Preferred Time Slot *
                </label>
                <select className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-lime">
                  <option>19:00 - 20:30</option>
                  <option>20:30 - 22:00</option>
                  <option>22:00 - 23:30</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-300 uppercase mb-1">
                Preferred Court
              </label>
              <select className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-lime">
                <option>Center Court 01 (Championship Panoramic)</option>
                <option>Court 02 (Pro Glass Arena)</option>
                <option>Court 03 (Outdoor Stadium)</option>
                <option>Court 04 (Indoor Pro)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-300 uppercase mb-1">
                Challenge Notes (Optional)
              </label>
              <input
                type="text"
                placeholder="e.g. Ready for the rank showdown!"
                className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-3.5 py-2 text-sm text-white focus:outline-none focus:border-lime"
              />
            </div>

            <Button type="submit" className="w-full bg-lime text-black font-extrabold mt-2">
              SEND OFFICIAL CHALLENGE
            </Button>
          </form>
        )}
      </Modal>
    </div>
  );
}
