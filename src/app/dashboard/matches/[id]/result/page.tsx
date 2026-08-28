"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { 
  Trophy, 
  ChevronLeft, 
  CheckCircle2, 
  ShieldAlert, 
  ArrowRight, 
  Users,
  Sparkles
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { MOCK_MATCHES, MOCK_PLAYERS } from "@/lib/mock-data";
import { MatchScoreSet } from "@/types";
import { calculateMatchRatingChange } from "@/lib/rating/rating-service";

export default function SubmitMatchResultPage() {
  const params = useParams();
  const router = useRouter();
  const matchId = params?.id as string;
  const match = MOCK_MATCHES.find((m) => m.id === matchId) || MOCK_MATCHES[0];

  // Set scores state
  const [set1A, setSet1A] = useState("6");
  const [set1B, setSet1B] = useState("4");
  const [set2A, setSet2A] = useState("4");
  const [set2B, setSet2B] = useState("6");
  const [set3A, setSet3A] = useState("10");
  const [set3B, setSet3B] = useState("8");
  const [winner, setWinner] = useState<"TEAM_A" | "TEAM_B">("TEAM_A");
  const [notes, setNotes] = useState("Exciting 3-set match. Final super tiebreak 10-8.");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const teamAPlayers = match.players.filter((p) => (p.teamNumber === 1 || p.team === "A") && p.playerName);
  const teamBPlayers = match.players.filter((p) => (p.teamNumber === 2 || p.team === "B") && p.playerName);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const sets: MatchScoreSet[] = [
      { setNumber: 1, teamAScore: Number(set1A), teamBScore: Number(set1B) },
      { setNumber: 2, teamAScore: Number(set2A), teamBScore: Number(set2B) },
      { setNumber: 3, teamAScore: Number(set3A), teamBScore: Number(set3B), tiebreakA: Number(set3A), tiebreakB: Number(set3B) },
    ];

    // Simulated submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-[#0B0B0B] py-10 sm:py-16">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 space-y-8">
        
        {/* Top Back Link */}
        <div className="flex items-center justify-between">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 text-xs text-neutral-400 hover:text-lime transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Back to Dashboard</span>
          </Link>

          <span className="text-xs font-mono font-bold text-lime bg-lime/10 px-3 py-1 rounded-full border border-lime/30 uppercase">
            MATCH RESULT SUBMISSION
          </span>
        </div>

        {isSubmitted ? (
          <div className="rounded-3xl bg-[#121212] border border-lime/40 p-8 sm:p-10 shadow-2xl text-center space-y-6">
            <div className="w-16 h-16 rounded-3xl bg-lime text-black flex items-center justify-center mx-auto text-3xl font-black shadow-neon">
              ✓
            </div>

            <div className="space-y-2">
              <div className="text-xs font-bold text-lime uppercase tracking-widest">
                RESULT SUBMITTED FOR OPPONENT CONFIRMATION
              </div>
              <h2 className="font-athletic text-3xl sm:text-4xl text-white">
                SCORE LOGGED SUCCESSFULLY
              </h2>
              <p className="text-xs sm:text-sm text-neutral-300 max-w-md mx-auto leading-relaxed">
                The opposing team has received a confirmation notification. Once verified, official player ratings (+24 pts), player levels, ladder standings, and loyalty counts (+1 game) will update automatically.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-neutral-950 border border-neutral-800 font-mono text-lime font-bold text-lg">
              {set1A}-{set1B}, {set2A}-{set2B}, {set3A}-{set3B} (Winner: {winner === "TEAM_A" ? "Team A" : "Team B"})
            </div>

            <div className="pt-2 flex items-center justify-center gap-3">
              <Link href="/dashboard">
                <Button size="md" className="bg-lime text-black font-extrabold text-xs">
                  RETURN TO DASHBOARD
                </Button>
              </Link>
              <Link href={`/matches/${match.publicCode}`}>
                <Button variant="secondary" size="md" className="text-xs">
                  VIEW MATCH PAGE
                </Button>
              </Link>
            </div>
          </div>
        ) : (
          <div className="rounded-3xl bg-[#121212] border border-neutral-800 p-6 sm:p-8 shadow-2xl space-y-6">
            
            {/* Header */}
            <div className="space-y-1 pb-4 border-b border-neutral-800">
              <div className="text-xs font-bold text-lime uppercase tracking-widest">
                STEP 1 OF 1 — RESULT LOGGING
              </div>
              <h1 className="font-athletic text-3xl sm:text-4xl text-white">
                SUBMIT OFFICIAL MATCH RESULT
              </h1>
              <p className="text-xs text-neutral-400">
                Match: <strong className="text-white">{match.title}</strong> · {match.date} · {match.courtName}
              </p>
            </div>

            {/* Anti-Fake Result Notice */}
            <div className="p-4 rounded-2xl bg-neutral-900 border border-neutral-800 flex items-start gap-3 text-xs text-neutral-300">
              <ShieldAlert className="w-5 h-5 text-lime flex-shrink-0 mt-0.5" />
              <div>
                <strong className="text-white font-athletic uppercase">Fair Play Verification:</strong>
                {" "}Results submitted are sent to opponents for confirmation before updating ratings and ladder positions.
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Teams Lineup */}
              <div className="grid grid-cols-2 gap-4 bg-neutral-950 p-4 rounded-2xl border border-neutral-800">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-lime uppercase">TEAM A</span>
                  <div className="text-xs font-bold text-white">
                    {teamAPlayers.map((p) => p.playerName).join(" & ") || "Burak Kaya & Player"}
                  </div>
                </div>
                <div className="space-y-1 text-right">
                  <span className="text-[10px] font-bold text-lime uppercase">TEAM B</span>
                  <div className="text-xs font-bold text-white">
                    {teamBPlayers.map((p) => p.playerName).join(" & ") || "Feyza Haşhaş & Player"}
                  </div>
                </div>
              </div>

              {/* Set Scores Table */}
              <div className="space-y-3">
                <label className="text-xs font-bold text-neutral-300 uppercase tracking-wider block">
                  Set Scores Breakdown
                </label>

                {/* Set 1 */}
                <div className="p-3.5 rounded-2xl bg-neutral-900 border border-neutral-800 flex items-center justify-between">
                  <span className="text-xs font-bold text-white uppercase font-athletic">SET 1</span>
                  <div className="flex items-center gap-3">
                    <input
                      type="number"
                      value={set1A}
                      onChange={(e) => setSet1A(e.target.value)}
                      min="0"
                      max="7"
                      className="w-14 bg-neutral-950 border border-neutral-700 rounded-xl py-2 text-center text-white font-mono font-bold text-lg focus:border-lime focus:outline-none"
                    />
                    <span className="text-neutral-500 font-bold">-</span>
                    <input
                      type="number"
                      value={set1B}
                      onChange={(e) => setSet1B(e.target.value)}
                      min="0"
                      max="7"
                      className="w-14 bg-neutral-950 border border-neutral-700 rounded-xl py-2 text-center text-white font-mono font-bold text-lg focus:border-lime focus:outline-none"
                    />
                  </div>
                </div>

                {/* Set 2 */}
                <div className="p-3.5 rounded-2xl bg-neutral-900 border border-neutral-800 flex items-center justify-between">
                  <span className="text-xs font-bold text-white uppercase font-athletic">SET 2</span>
                  <div className="flex items-center gap-3">
                    <input
                      type="number"
                      value={set2A}
                      onChange={(e) => setSet2A(e.target.value)}
                      min="0"
                      max="7"
                      className="w-14 bg-neutral-950 border border-neutral-700 rounded-xl py-2 text-center text-white font-mono font-bold text-lg focus:border-lime focus:outline-none"
                    />
                    <span className="text-neutral-500 font-bold">-</span>
                    <input
                      type="number"
                      value={set2B}
                      onChange={(e) => setSet2B(e.target.value)}
                      min="0"
                      max="7"
                      className="w-14 bg-neutral-950 border border-neutral-700 rounded-xl py-2 text-center text-white font-mono font-bold text-lg focus:border-lime focus:outline-none"
                    />
                  </div>
                </div>

                {/* Set 3 (Tiebreak) */}
                <div className="p-3.5 rounded-2xl bg-neutral-900 border border-neutral-800 flex items-center justify-between">
                  <span className="text-xs font-bold text-white uppercase font-athletic">SET 3 / TIEBREAK</span>
                  <div className="flex items-center gap-3">
                    <input
                      type="number"
                      value={set3A}
                      onChange={(e) => setSet3A(e.target.value)}
                      min="0"
                      max="30"
                      className="w-14 bg-neutral-950 border border-neutral-700 rounded-xl py-2 text-center text-white font-mono font-bold text-lg focus:border-lime focus:outline-none"
                    />
                    <span className="text-neutral-500 font-bold">-</span>
                    <input
                      type="number"
                      value={set3B}
                      onChange={(e) => setSet3B(e.target.value)}
                      min="0"
                      max="30"
                      className="w-14 bg-neutral-950 border border-neutral-700 rounded-xl py-2 text-center text-white font-mono font-bold text-lg focus:border-lime focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Match Winner Picker */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-neutral-300 uppercase tracking-wider">
                  Select Match Winner
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setWinner("TEAM_A")}
                    className={`p-3.5 rounded-2xl border text-center font-athletic text-base transition-all ${
                      winner === "TEAM_A"
                        ? "bg-lime/20 border-lime text-white font-black shadow-neon-sm"
                        : "bg-neutral-900 border-neutral-800 text-neutral-400"
                    }`}
                  >
                    TEAM A WINNER
                  </button>

                  <button
                    type="button"
                    onClick={() => setWinner("TEAM_B")}
                    className={`p-3.5 rounded-2xl border text-center font-athletic text-base transition-all ${
                      winner === "TEAM_B"
                        ? "bg-lime/20 border-lime text-white font-black shadow-neon-sm"
                        : "bg-neutral-900 border-neutral-800 text-neutral-400"
                    }`}
                  >
                    TEAM B WINNER
                  </button>
                </div>
              </div>

              {/* Match Notes */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-neutral-300 uppercase tracking-wider">
                  Match Notes & Highlights
                </label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={2}
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-xl p-3 text-white text-sm focus:border-lime focus:outline-none"
                />
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <Button
                  type="submit"
                  size="lg"
                  disabled={isSubmitting}
                  className="w-full bg-lime text-black font-athletic text-xl py-4 font-black tracking-wider shadow-neon hover:bg-lime/90 flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <span>SUBMITTING RESULT...</span>
                  ) : (
                    <>
                      <span>SUBMIT RESULT & NOTIFY OPPONENTS</span>
                      <ArrowRight className="w-5 h-5" />
                    </>
                  )}
                </Button>
              </div>

            </form>
          </div>
        )}

      </div>
    </div>
  );
}
