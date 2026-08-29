"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { 
  User, 
  Calendar, 
  Plus, 
  Users, 
  LogOut, 
  Settings, 
  Share2, 
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Lock
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { MOCK_MATCHES } from "@/lib/mock-data";
import { MatchCard } from "@/components/matches/MatchCard";
import { useAuth } from "@/context/AuthContext";

export default function PlayerDashboard() {
  const router = useRouter();
  const { user, isAuthenticated, isLoading, logout } = useAuth();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push("/login?redirect=/dashboard");
    }
  }, [isLoading, isAuthenticated, router]);

  if (isLoading || !user) {
    return (
      <div className="min-h-screen bg-[#0B0B0B] flex items-center justify-center text-lime font-athletic text-2xl">
        LOADING DASHBOARD...
      </div>
    );
  }

  // Matches created by this player
  const myCreatedMatches = MOCK_MATCHES.filter(
    (m) => m.createdByPlayerId === user.id || m.createdByName === user.displayName
  );

  // Matches joined by this player
  const myJoinedMatches = MOCK_MATCHES.filter(
    (m) => m.players.some((p) => p.playerId === user.id && p.status === "CONFIRMED")
  );

  const activeMatches = MOCK_MATCHES.filter((m) => m.status === "OPEN" || m.status === "FULL");

  return (
    <div className="min-h-screen bg-[#0B0B0B] py-10 sm:py-14">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        
        {/* Top Header Card */}
        <div className="rounded-3xl bg-[#121212] border border-neutral-800 p-6 sm:p-8 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-lime to-transparent" />
          
          <div className="flex items-center gap-4 sm:gap-5">
            <div className="w-16 h-16 rounded-2xl bg-lime/20 border-2 border-lime text-lime flex items-center justify-center font-athletic text-2xl font-bold shadow-neon-sm flex-shrink-0">
              {user.avatarUrl && user.avatarUrl.length <= 4 ? user.avatarUrl : user.displayName.slice(0, 2).toUpperCase()}
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-bold text-lime uppercase tracking-widest bg-lime/10 px-2.5 py-0.5 rounded-full border border-lime/20">
                  PLAYER ACCOUNT
                </span>
              </div>
              <h1 className="font-athletic text-3xl sm:text-4xl text-white">
                WELCOME, {user.displayName.toUpperCase()}
              </h1>
              <p className="text-xs text-neutral-400">
                Organize matches, coordinate slots, and invite friends.
              </p>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/create-match">
              <Button size="md" className="bg-lime text-black font-extrabold text-xs sm:text-sm shadow-neon flex items-center gap-1.5 px-5">
                <Plus className="w-4 h-4 stroke-[3]" /> CREATE MATCH
              </Button>
            </Link>
            <Link href="/dashboard/matches">
              <Button variant="secondary" size="md" className="text-xs bg-neutral-900 border border-neutral-700 text-white hover:border-lime">
                <Calendar className="w-3.5 h-3.5 mr-1" /> MY MATCHES
              </Button>
            </Link>
            <Link href="/dashboard/account">
              <Button variant="ghost" size="md" className="text-xs text-neutral-300 hover:text-white">
                <Settings className="w-3.5 h-3.5 mr-1" /> MY ACCOUNT
              </Button>
            </Link>
            <Button 
              variant="outline" 
              size="md" 
              onClick={logout} 
              className="text-xs border-neutral-700 text-neutral-400 hover:text-red-400 hover:border-red-800"
            >
              <LogOut className="w-3.5 h-3.5 mr-1" /> LOGOUT
            </Button>
          </div>
        </div>

        {/* 3 Core Quick Navigation Tiles */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Link
            href="/create-match"
            className="p-6 rounded-3xl bg-[#121212] border border-neutral-800 hover:border-lime/50 transition-all group space-y-3 shadow-lg"
          >
            <div className="w-12 h-12 rounded-2xl bg-lime/10 border border-lime/30 text-lime flex items-center justify-center font-athletic text-2xl font-bold group-hover:scale-105 transition-transform">
              <Plus className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div>
              <h3 className="font-athletic text-2xl text-white group-hover:text-lime transition-colors">
                CREATE MATCH
              </h3>
              <p className="text-xs text-neutral-400 mt-1">
                Choose date, time, court venue, and format. Generate shareable WhatsApp cards in seconds.
              </p>
            </div>
            <div className="text-xs font-bold text-lime inline-flex items-center gap-1">
              Start Match <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          <Link
            href="/dashboard/matches"
            className="p-6 rounded-3xl bg-[#121212] border border-neutral-800 hover:border-lime/50 transition-all group space-y-3 shadow-lg"
          >
            <div className="w-12 h-12 rounded-2xl bg-neutral-900 border border-neutral-700 text-neutral-300 flex items-center justify-center font-athletic text-2xl font-bold group-hover:scale-105 transition-transform">
              <Calendar className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-athletic text-2xl text-white group-hover:text-lime transition-colors">
                MY MATCHES
              </h3>
              <p className="text-xs text-neutral-400 mt-1">
                View matches you created ({myCreatedMatches.length}) and matches you joined ({myJoinedMatches.length}).
              </p>
            </div>
            <div className="text-xs font-bold text-lime inline-flex items-center gap-1">
              View Schedule <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          <Link
            href="/dashboard/account"
            className="p-6 rounded-3xl bg-[#121212] border border-neutral-800 hover:border-lime/50 transition-all group space-y-3 shadow-lg"
          >
            <div className="w-12 h-12 rounded-2xl bg-neutral-900 border border-neutral-700 text-neutral-300 flex items-center justify-center font-athletic text-2xl font-bold group-hover:scale-105 transition-transform">
              <User className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-athletic text-2xl text-white group-hover:text-lime transition-colors">
                MY ACCOUNT
              </h3>
              <p className="text-xs text-neutral-400 mt-1">
                Update your Display Name, account email, password, and manage your session.
              </p>
            </div>
            <div className="text-xs font-bold text-lime inline-flex items-center gap-1">
              Account Settings <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        </div>

        {/* Active & Upcoming Matches Section */}
        <div className="space-y-6 pt-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-athletic text-3xl text-white tracking-wider">
                ACTIVE & OPEN MATCHES
              </h2>
              <p className="text-xs text-neutral-400">
                Join an open slot or share your existing fixtures.
              </p>
            </div>

            <Link href="/matches">
              <Button variant="ghost" size="sm" className="text-xs text-lime">
                VIEW ALL MATCHES <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {activeMatches.slice(0, 4).map((match) => (
              <MatchCard key={match.id} match={match} />
            ))}
          </div>
        </div>

        {/* Privacy Assurance Notice */}
        <div className="p-6 rounded-3xl bg-neutral-950 border border-neutral-800 flex items-start gap-4">
          <ShieldCheck className="w-6 h-6 text-lime flex-shrink-0 mt-1" />
          <div className="space-y-1 text-xs text-neutral-400 leading-relaxed">
            <span className="font-bold text-white uppercase tracking-wider block">
              Player Privacy Guarantee
            </span>
            <p>
              Your email, password, and private account data are never publicly visible. When you join or create a match, only your chosen Display Name (<strong className="text-white">{user.displayName}</strong>) is shown on match cards and share messages.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
