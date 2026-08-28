"use client";

import React from "react";
import Link from "next/link";
import { 
  Trophy, 
  CheckCircle2, 
  Clock, 
  Users, 
  Gift, 
  Plus, 
  ArrowRight, 
  Sparkles, 
  FileCheck, 
  ShieldAlert,
  Flame,
  Grid,
  Send,
  ExternalLink
} from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/Button";
import { MOCK_MATCHES, MOCK_PLAYERS, MOCK_COURTS } from "@/lib/mock-data";
import { useCMSStore } from "@/lib/cms/cms-store";

export default function AdminDashboardPage() {
  const { pendingDraftsCount } = useCMSStore();
  const openMatchesCount = MOCK_MATCHES.filter((m) => m.status === "OPEN").length;
  const completedMatchesCount = MOCK_MATCHES.filter((m) => m.status === "COMPLETED").length;

  return (
    <AdminLayout>
      <div className="space-y-8">
        
        {/* Top Welcome & Notification Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-neutral-800">
          <div>
            <div className="text-xs text-lime font-bold uppercase tracking-widest flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-lime animate-pulse" />
              MATCH PLATFORM & CLUB CMS
            </div>
            <h1 className="font-athletic text-3xl sm:text-4xl text-white">
              ADMIN CONTROL CENTER
            </h1>
            <p className="text-xs text-neutral-400">
              Real-time match operations, player ratings, verified results, and monthly loyalty rewards.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Link href="/matches/create" target="_blank">
              <Button size="sm" className="bg-lime text-black font-extrabold text-xs shadow-neon-sm flex items-center gap-1">
                <Plus className="w-3.5 h-3.5 stroke-[3]" /> NEW MATCH
              </Button>
            </Link>
            <Link href="/admin/publish">
              <Button variant="secondary" size="sm" className="text-xs bg-neutral-900 border border-neutral-700 text-white">
                <Send className="w-3.5 h-3.5 text-lime mr-1" />
                <span>PUBLISH CENTER</span>
                {pendingDraftsCount > 0 && (
                  <span className="ml-1.5 px-1.5 py-0.2 bg-lime text-black rounded text-[10px] font-bold">
                    {pendingDraftsCount}
                  </span>
                )}
              </Button>
            </Link>
          </div>
        </div>

        {/* 4 Core Operational Metric Cards (Section 41 Spec) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-6 rounded-3xl bg-[#121212] border border-neutral-800 space-y-1">
            <div className="text-[10px] font-bold text-neutral-400 uppercase">TODAY&apos;S MATCHES</div>
            <div className="font-athletic text-4xl text-white font-black">
              {MOCK_MATCHES.length} FIXTURES
            </div>
            <div className="text-[11px] text-lime font-bold">
              {openMatchesCount} Open / {completedMatchesCount} Completed
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-[#121212] border border-neutral-800 space-y-1">
            <div className="text-[10px] font-bold text-neutral-400 uppercase">RESULTS TO CONFIRM</div>
            <div className="font-athletic text-4xl text-amber-400 font-bold">3 PENDING</div>
            <div className="text-[11px] text-neutral-400">Awaiting opponent / admin sign-off</div>
          </div>

          <div className="p-6 rounded-3xl bg-[#121212] border border-neutral-800 space-y-1">
            <div className="text-[10px] font-bold text-neutral-400 uppercase">NEW PLAYERS THIS WEEK</div>
            <div className="font-athletic text-4xl text-white font-bold">{MOCK_PLAYERS.length} REGISTERED</div>
            <div className="text-[11px] text-emerald-400 font-bold">+8 Profiles Joined</div>
          </div>

          <div className="p-6 rounded-3xl bg-[#121212] border border-neutral-800 space-y-1">
            <div className="text-[10px] font-bold text-neutral-400 uppercase">LOYALTY REWARDS UNLOCKED</div>
            <div className="font-athletic text-4xl text-lime font-black">14 REWARDS</div>
            <div className="text-[11px] text-neutral-400">August 2026 Cycle</div>
          </div>
        </div>

        {/* 2-Column Admin Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left 7 Cols: Matches Requiring Action */}
          <div className="lg:col-span-7 space-y-6">
            <div className="p-6 rounded-3xl bg-[#121212] border border-neutral-800 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-neutral-800">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-lime" />
                  <h3 className="font-athletic text-xl text-white">ACTIVE CLUB MATCHES</h3>
                </div>
                <Link href="/admin/matches" className="text-xs text-lime font-bold hover:underline">
                  Manage All
                </Link>
              </div>

              <div className="space-y-3">
                {MOCK_MATCHES.map((m) => (
                  <div
                    key={m.id}
                    className="p-4 rounded-2xl bg-neutral-900 border border-neutral-800 flex items-center justify-between text-xs"
                  >
                    <div>
                      <div className="font-athletic text-base text-white">{m.title}</div>
                      <div className="text-neutral-400 text-[11px] mt-0.5">
                        {m.date} · {m.startTime}–{m.endTime} · {m.courtName} ({m.levelName})
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span
                        className={`text-[9px] font-bold px-2 py-0.5 rounded uppercase ${
                          m.status === "COMPLETED"
                            ? "bg-emerald-500/20 text-emerald-400"
                            : "bg-lime/20 text-lime"
                        }`}
                      >
                        {m.status}
                      </span>
                      <Link href={`/matches/${m.publicCode}`} target="_blank">
                        <Button variant="ghost" size="sm" className="text-neutral-400 hover:text-white p-1.5">
                          <ExternalLink className="w-3.5 h-3.5" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions Bar */}
            <div className="p-6 rounded-3xl bg-[#121212] border border-neutral-800 space-y-3">
              <h4 className="font-athletic text-lg text-white">QUICK CMS ACTIONS</h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                <Link href="/matches/create" target="_blank" className="p-3 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-white font-bold text-center">
                  + Create Match
                </Link>
                <Link href="/admin/courts" className="p-3 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-white font-bold text-center">
                  Manage Courts
                </Link>
                <Link href="/admin/match-levels" className="p-3 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-white font-bold text-center">
                  Rating Levels
                </Link>
                <Link href="/admin/loyalty/editor" className="p-3 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-white font-bold text-center">
                  Loyalty Editor
                </Link>
              </div>
            </div>
          </div>

          {/* Right 5 Cols: Courts Status & Loyalty Tiers */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Courts Quick Overview */}
            <div className="p-6 rounded-3xl bg-[#121212] border border-neutral-800 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-neutral-800">
                <div className="flex items-center gap-2">
                  <Grid className="w-4 h-4 text-lime" />
                  <h3 className="font-athletic text-xl text-white">COURTS STATUS (NO BOOKINGS)</h3>
                </div>
                <Link href="/admin/courts" className="text-xs text-lime font-bold hover:underline">
                  Edit Courts
                </Link>
              </div>

              <div className="space-y-2 text-xs">
                {MOCK_COURTS.map((court) => (
                  <div
                    key={court.id}
                    className="p-3 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-between"
                  >
                    <div>
                      <span className="font-bold text-white font-athletic text-sm">{court.name}</span>
                      <div className="text-[10px] text-neutral-400">{court.type}</div>
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-lime/20 text-lime uppercase font-mono">
                      {court.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Monthly Loyalty Overview */}
            <div className="p-6 rounded-3xl bg-gradient-to-br from-lime/10 to-neutral-900 border border-lime/30 space-y-3">
              <div className="text-xs font-bold text-lime uppercase tracking-widest flex items-center gap-1.5">
                <Gift className="w-4 h-4" />
                ACTIVE LOYALTY TIERS
              </div>
              <h4 className="font-athletic text-xl text-white">AUGUST 2026 PROGRAM</h4>
              <div className="space-y-1.5 text-xs text-neutral-300">
                <div className="flex justify-between border-b border-neutral-800 pb-1">
                  <span>10 Games:</span> <strong className="text-lime">1 Free Hour</strong>
                </div>
                <div className="flex justify-between border-b border-neutral-800 pb-1">
                  <span>12 Games:</span> <strong className="text-lime">1 Free Hour + 20% Voucher</strong>
                </div>
                <div className="flex justify-between pb-1">
                  <span>15 Games:</span> <strong className="text-lime">1 Free Hour + 50% Voucher</strong>
                </div>
              </div>
              <Link href="/admin/loyalty/editor" className="block pt-2">
                <Button size="sm" className="w-full bg-lime text-black font-bold text-xs">
                  OPEN LOYALTY CARD EDITOR
                </Button>
              </Link>
            </div>

          </div>

        </div>

      </div>
    </AdminLayout>
  );
}
