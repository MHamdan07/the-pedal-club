"use client";

import React from "react";
import Link from "next/link";
import { Trophy, Calendar, Sparkles, ChevronLeft, ShieldCheck, Zap } from "lucide-react";
import { CreateMatchForm } from "@/components/matches/CreateMatchForm";
import { siteConfig } from "@/lib/site-config";

export default function CreateMatchPage() {
  return (
    <div className="min-h-screen bg-[#0B0B0B] py-10 sm:py-14">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
        
        {/* Back link & Category Badge */}
        <div className="flex items-center justify-between">
          <Link
            href="/matches"
            className="inline-flex items-center gap-1.5 text-xs text-neutral-400 hover:text-lime transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Back to Matches</span>
          </Link>

          <span className="text-[11px] font-bold text-lime bg-lime/10 border border-lime/30 px-3 py-1 rounded-full uppercase tracking-wider">
            ⚡ INSTANT WHATSAPP CARD GENERATION
          </span>
        </div>

        {/* Hero Header */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 text-lime font-bold text-xs uppercase tracking-widest">
            <Trophy className="w-4 h-4 text-lime" />
            THE PADEL RANGE MATCH CREATION
          </div>
          <h1 className="font-athletic text-4xl sm:text-6xl text-white tracking-tight leading-tight">
            CREATE A <span className="text-lime">PADEL MATCH</span>
          </h1>
          <p className="text-sm sm:text-base text-neutral-300 max-w-2xl leading-relaxed">
            Set your proposed match date, time, court, and target skill level. The system instantly generates a public join link and formatted WhatsApp card ready to share with your group chats.
          </p>
        </div>

        {/* Wizard Form Component */}
        <CreateMatchForm />

      </div>
    </div>
  );
}
