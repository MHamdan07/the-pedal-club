import React from "react";
import type { Metadata } from "next";
import { CreateMatchForm } from "@/components/matches/CreateMatchForm";
import { Plus, Users, Share2, ShieldCheck, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "Create Match | The Padel Range",
  description: "Create and publish a padel match at The Padel Range. Instantly generate your WhatsApp invitation format and invite players.",
};

export default function CreateMatchPage() {
  return (
    <div className="min-h-screen bg-[#0B0B0B] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Header Banner */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-lime/10 border border-lime/30 text-lime text-xs font-athletic tracking-widest uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            MATCH ORGANIZER
          </div>
          <h1 className="font-athletic text-4xl sm:text-5xl text-white tracking-wider">
            CREATE & SHARE A MATCH
          </h1>
          <p className="text-sm sm:text-base text-neutral-400 max-w-2xl leading-relaxed">
            Organize a match with your preferred date, time, court venue, and level. We will generate a shareable WhatsApp card and public joining link instantly.
          </p>
        </div>

        {/* 3 Steps Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 rounded-2xl bg-[#121212] border border-neutral-800 space-y-1.5">
            <div className="text-lime font-athletic text-xs font-bold uppercase tracking-wider">STEP 1</div>
            <div className="text-white font-bold text-sm">Fill Match Details</div>
            <div className="text-xs text-neutral-400">Specify title, date, time, court, level & format.</div>
          </div>

          <div className="p-4 rounded-2xl bg-[#121212] border border-neutral-800 space-y-1.5">
            <div className="text-lime font-athletic text-xs font-bold uppercase tracking-wider">STEP 2</div>
            <div className="text-white font-bold text-sm">Generate Share Card</div>
            <div className="text-xs text-neutral-400">Get an instant, formatted WhatsApp card & URL.</div>
          </div>

          <div className="p-4 rounded-2xl bg-[#121212] border border-neutral-800 space-y-1.5">
            <div className="text-lime font-athletic text-xs font-bold uppercase tracking-wider">STEP 3</div>
            <div className="text-white font-bold text-sm">Players Join 1-Click</div>
            <div className="text-xs text-neutral-400">Friends open link, log in/register, and fill slots.</div>
          </div>
        </div>

        {/* Interactive Match Form */}
        <CreateMatchForm />
      </div>
    </div>
  );
}
