"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Calendar, 
  Trophy, 
  Swords, 
  Users, 
  Sparkles, 
  ShoppingBag, 
  ArrowUpRight, 
  Plus, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  Globe, 
  AlertTriangle, 
  Send,
  Eye,
  Sliders,
  DollarSign
} from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { useCMSStore } from "@/lib/cms/cms-store";
import { MOCK_COURTS, MOCK_CHALLENGES, MOCK_INTERMEDIATE_TEAMS } from "@/lib/mock-data";
import { Button } from "@/components/ui/Button";
import { getAuditLogs } from "@/lib/cms/audit-logger";

export default function AdminDashboardPage() {
  const { pendingDraftsCount, featureFlags } = useCMSStore();
  const [challenges, setChallenges] = useState(MOCK_CHALLENGES);
  const auditLogs = getAuditLogs().slice(0, 5);

  return (
    <AdminLayout>
      <div className="space-y-8">
        
        {/* Welcome Header */}
        <div className="rounded-3xl bg-gradient-to-r from-[#141414] via-[#1a1a1a] to-[#121212] border border-neutral-800 p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-2xl">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-lime font-bold text-xs uppercase tracking-widest">
              <span className="w-2 h-2 rounded-full bg-lime animate-pulse" />
              CLUB OPERATIONS & PUBLISHING PORTAL
            </div>
            <h1 className="font-athletic text-3xl sm:text-5xl text-white tracking-tight">
              GOOD MORNING, <span className="text-lime">ADMIN</span>
            </h1>
            <p className="text-xs sm:text-sm text-neutral-400 max-w-xl">
              The Padel Range · Faisalabad, Pakistan · All 4 Championship Courts Active
            </p>
          </div>

          {/* Website Status & Quick Publish */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto">
            <div className="p-3 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center gap-3">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <div className="text-left">
                <div className="text-[10px] text-neutral-400 uppercase font-semibold">WEBSITE STATUS</div>
                <div className="text-xs font-bold text-white">● LIVE & RUNNING</div>
              </div>
            </div>

            <Link href="/admin/publish">
              <Button
                size="sm"
                className={`w-full text-xs font-black px-4 ${
                  pendingDraftsCount > 0
                    ? "bg-amber-400 text-black shadow-neon-sm"
                    : "bg-lime text-black shadow-neon-sm"
                }`}
              >
                <Send className="w-3.5 h-3.5 mr-1.5" />
                {pendingDraftsCount > 0 ? `${pendingDraftsCount} DRAFTS PENDING` : "PUBLISH CENTER"}
              </Button>
            </Link>
          </div>
        </div>

        {/* Top 6 KPI Metric Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          <div className="p-4 sm:p-5 rounded-2xl bg-[#121212] border border-neutral-800 space-y-1">
            <div className="text-[10px] sm:text-xs font-semibold text-neutral-400 uppercase">TODAY&apos;S BOOKINGS</div>
            <div className="font-athletic text-2xl sm:text-3xl text-white font-bold">18 SLOTS</div>
            <div className="text-[10px] text-emerald-400 font-medium">92% Court Utilization</div>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-[#121212] border border-neutral-800 space-y-1">
            <div className="text-[10px] sm:text-xs font-semibold text-neutral-400 uppercase">TODAY&apos;S MATCHES</div>
            <div className="font-athletic text-2xl sm:text-3xl text-lime font-black">7 CLASHES</div>
            <div className="text-[10px] text-neutral-500">Ladder & Friendlies</div>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-[#121212] border border-neutral-800 space-y-1">
            <div className="text-[10px] sm:text-xs font-semibold text-neutral-400 uppercase">ACTIVE CHALLENGES</div>
            <div className="font-athletic text-2xl sm:text-3xl text-amber-400 font-bold">3 PENDING</div>
            <div className="text-[10px] text-neutral-400">Needs staff approval</div>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-[#121212] border border-neutral-800 space-y-1">
            <div className="text-[10px] sm:text-xs font-semibold text-neutral-400 uppercase">ACTIVE PLAYERS</div>
            <div className="font-athletic text-2xl sm:text-3xl text-white font-bold">520+</div>
            <div className="text-[10px] text-lime font-medium">+14 this week</div>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-[#121212] border border-neutral-800 space-y-1">
            <div className="text-[10px] sm:text-xs font-semibold text-neutral-400 uppercase">UPCOMING EVENTS</div>
            <div className="font-athletic text-2xl sm:text-3xl text-white font-bold">2 ACTIVE</div>
            <div className="text-[10px] text-neutral-400">The Padel Range Cup</div>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-[#121212] border border-neutral-800 space-y-1">
            <div className="text-[10px] sm:text-xs font-semibold text-neutral-400 uppercase">MONTHLY REVENUE</div>
            <div className="font-athletic text-2xl sm:text-3xl text-lime font-black">PKR 1.8M</div>
            <div className="text-[10px] text-neutral-400">Courts, Shop & Coach</div>
          </div>
        </div>

        {/* Quick Action Buttons */}
        <div className="p-4 sm:p-6 rounded-2xl bg-[#121212] border border-neutral-800 space-y-3">
          <div className="text-xs font-bold text-neutral-400 uppercase tracking-wider">QUICK ACTIONS</div>
          <div className="flex flex-wrap gap-2.5">
            <Link href="/admin/bookings">
              <Button size="sm" variant="secondary" className="text-xs bg-neutral-900 border-neutral-800 hover:border-lime">
                <Plus className="w-3.5 h-3.5 mr-1 text-lime" /> Add Booking
              </Button>
            </Link>
            <Link href="/admin/events">
              <Button size="sm" variant="secondary" className="text-xs bg-neutral-900 border-neutral-800 hover:border-lime">
                <Plus className="w-3.5 h-3.5 mr-1 text-lime" /> Add Event
              </Button>
            </Link>
            <Link href="/admin/coaching">
              <Button size="sm" variant="secondary" className="text-xs bg-neutral-900 border-neutral-800 hover:border-lime">
                <Plus className="w-3.5 h-3.5 mr-1 text-lime" /> Add Coach / Package
              </Button>
            </Link>
            <Link href="/admin/news">
              <Button size="sm" variant="secondary" className="text-xs bg-neutral-900 border-neutral-800 hover:border-lime">
                <Plus className="w-3.5 h-3.5 mr-1 text-lime" /> Add News Post
              </Button>
            </Link>
            <Link href="/admin/shop">
              <Button size="sm" variant="secondary" className="text-xs bg-neutral-900 border-neutral-800 hover:border-lime">
                <Plus className="w-3.5 h-3.5 mr-1 text-lime" /> Add Product
              </Button>
            </Link>
            <Link href="/admin/announcements">
              <Button size="sm" variant="secondary" className="text-xs bg-neutral-900 border-neutral-800 hover:border-lime">
                <Plus className="w-3.5 h-3.5 mr-1 text-lime" /> Create Announcement
              </Button>
            </Link>
          </div>
        </div>

        {/* 2-Column Grid: Courts Status + Pending Challenges */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Courts Monitor (6 Cols) */}
          <div className="lg:col-span-6 p-6 rounded-3xl bg-[#121212] border border-neutral-800 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-athletic text-2xl text-white">COURTS STATUS MONITOR</h3>
                <p className="text-xs text-neutral-400">Real-time court availability & floodlighting</p>
              </div>
              <Link href="/admin/courts">
                <Button variant="ghost" size="sm" className="text-xs text-lime">
                  Manage Pricing →
                </Button>
              </Link>
            </div>

            <div className="space-y-3">
              {MOCK_COURTS.map((court) => (
                <div
                  key={court.id}
                  className="p-3.5 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-between text-xs"
                >
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-white font-athletic text-base">Court 0{court.number}</span>
                      <span className="text-[10px] text-neutral-400">({court.type})</span>
                    </div>
                    <div className="text-neutral-500 text-[11px]">
                      PKR {court.hourlyRate.toLocaleString()} / hr · 1000 Lux LED
                    </div>
                  </div>

                  <span
                    className={`font-bold px-2.5 py-1 rounded uppercase text-[10px] ${
                      court.status === "AVAILABLE"
                        ? "bg-lime/20 text-lime border border-lime/30"
                        : "bg-red-500/20 text-red-400 border border-red-500/30"
                    }`}
                  >
                    {court.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Pending Challenges & Approvals (6 Cols) */}
          <div className="lg:col-span-6 p-6 rounded-3xl bg-[#121212] border border-neutral-800 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-athletic text-2xl text-white">PENDING CHALLENGE APPROVALS</h3>
                <p className="text-xs text-neutral-400">Verify court slots & player eligibility</p>
              </div>
              <Link href="/admin/challenges">
                <Button variant="ghost" size="sm" className="text-xs text-lime">
                  All Challenges →
                </Button>
              </Link>
            </div>

            <div className="space-y-3">
              {challenges.map((ch) => (
                <div
                  key={ch.id}
                  className="p-3.5 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-between text-xs"
                >
                  <div>
                    <div className="font-bold text-white">
                      {ch.challengerTeamName} vs {ch.defenderTeamName}
                    </div>
                    <div className="text-neutral-400 text-[11px]">
                      {ch.division} Division · {ch.date} @ {ch.timeSlot}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => alert(`Approved challenge for ${ch.challengerTeamName}`)}
                      className="p-2 rounded-lg bg-lime/20 text-lime hover:bg-lime hover:text-black transition-colors"
                      title="Approve Challenge"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => alert(`Declined challenge`)}
                      className="p-2 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500 hover:text-white transition-colors"
                      title="Decline Challenge"
                    >
                      <XCircle className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Activity & Audit Logs Feed */}
        <div className="p-6 rounded-3xl bg-[#121212] border border-neutral-800 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-athletic text-2xl text-white">SYSTEM AUDIT LOGS & ACTIVITY</h3>
              <p className="text-xs text-neutral-400">Track of all staff updates, score corrections, and CMS publishes</p>
            </div>
            <Link href="/admin/audit-logs">
              <Button variant="ghost" size="sm" className="text-xs text-lime">
                Full Audit Trail →
              </Button>
            </Link>
          </div>

          <div className="divide-y divide-neutral-800 text-xs">
            {auditLogs.map((log) => (
              <div key={log.id} className="py-3 flex items-center justify-between">
                <div className="space-y-0.5">
                  <div className="text-white font-medium flex items-center gap-2">
                    <span className="font-bold text-lime">{log.userName}</span>
                    <span className="text-neutral-400">•</span>
                    <span>{log.action}</span>
                  </div>
                  <div className="text-[11px] text-neutral-500">Target: {log.entity}</div>
                </div>
                <div className="text-neutral-500 font-mono text-[11px]">{log.timestamp}</div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </AdminLayout>
  );
}
