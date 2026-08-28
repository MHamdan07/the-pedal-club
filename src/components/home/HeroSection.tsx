"use client";

import React from "react";
import Link from "next/link";
import { 
  Play, 
  Trophy, 
  MapPin, 
  ShieldCheck, 
  Flame, 
  ArrowRight, 
  Sparkles, 
  Zap,
  Plus,
  Users
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/site-config";
import { MOCK_MATCHES } from "@/lib/mock-data";

export function HeroSection() {
  const featuredMatch = MOCK_MATCHES[0];

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-[#0B0B0B] border-b border-neutral-800/80">
      {/* Background Graphic & Luxury Court Image Overlay */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-35 scale-105 transition-transform duration-1000"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=1800&auto=format&fit=crop&q=80')`
          }}
        />
        {/* Radial Dark & Neon Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0B] via-[#0B0B0B]/80 to-transparent" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#CDFF04]/10 blur-[130px] rounded-full pointer-events-none" />
        <div className="absolute bottom-10 left-10 w-[400px] h-[400px] bg-[#CDFF04]/5 blur-[120px] rounded-full pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-20 lg:py-32 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Athletic Headline & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Top Location & Badge */}
            <div className="inline-flex items-center gap-2 bg-neutral-900/90 border border-lime/30 rounded-full px-3.5 py-1.5 backdrop-blur-md shadow-sm">
              <span className="w-2 h-2 rounded-full bg-lime animate-pulse" />
              <MapPin className="w-3.5 h-3.5 text-lime" />
              <span className="text-xs font-semibold text-neutral-200 tracking-wider">
                CANAL VILLAS RD · FAISALABAD
              </span>
            </div>

            {/* Main Athletic Headline */}
            <div className="space-y-1">
              <div className="flex items-center gap-3">
                <span className="text-lime font-athletic text-4xl sm:text-6xl lg:text-7xl xl:text-8xl tracking-tight leading-none drop-shadow-[0_0_25px_rgba(205,255,4,0.3)]">
                  CREATE.
                </span>
                <span className="text-white font-athletic text-4xl sm:text-6xl lg:text-7xl xl:text-8xl tracking-tight leading-none">
                  MATCH.
                </span>
              </div>
              <div className="text-white font-athletic text-5xl sm:text-7xl lg:text-8xl xl:text-9xl tracking-tight leading-none text-transparent bg-clip-text bg-gradient-to-r from-white via-neutral-100 to-lime">
                COMPETE.
              </div>
            </div>

            {/* Supporting Copy */}
            <p className="text-base sm:text-lg text-neutral-300 max-w-xl font-normal leading-relaxed">
              Faisalabad&apos;s premier padel community. Create custom matches, generate instant WhatsApp invite cards, join open slots, and earn monthly loyalty rewards.
            </p>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link href="/matches/create">
                <Button
                  size="lg"
                  className="bg-lime text-black shadow-neon text-base sm:text-lg px-8 py-4 font-black flex items-center gap-2"
                >
                  <Plus className="w-5 h-5 stroke-[3]" />
                  <span>CREATE A MATCH</span>
                </Button>
              </Link>

              <Link href="/matches">
                <Button
                  variant="secondary"
                  size="lg"
                  className="bg-neutral-900/90 text-white border border-neutral-700 hover:border-lime/60 text-base sm:text-lg px-7 py-4"
                >
                  <Users className="w-5 h-5 text-lime mr-2" /> OPEN MATCHES
                </Button>
              </Link>
            </div>

            {/* Social Proof / Club Highlights */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-neutral-800/80 max-w-lg">
              <div>
                <div className="font-athletic text-2xl sm:text-3xl text-white">4 PRO</div>
                <div className="text-[11px] text-neutral-400 font-medium">Panoramic Courts</div>
              </div>
              <div>
                <div className="font-athletic text-2xl sm:text-3xl text-lime">100%</div>
                <div className="text-[11px] text-neutral-400 font-medium">WhatsApp Share Cards</div>
              </div>
              <div>
                <div className="font-athletic text-2xl sm:text-3xl text-white">01:00 AM</div>
                <div className="text-[11px] text-neutral-400 font-medium">Daily Floodlit Play</div>
              </div>
            </div>

          </div>

          {/* Right Column: Dynamic Live Match Card Preview */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Live Open Match Invitation Card */}
            <div className="relative rounded-3xl bg-gradient-to-br from-[#181818] via-[#121212] to-[#0D0D0D] border border-lime/40 p-6 shadow-2xl space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-neutral-800">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-lime animate-pulse" />
                  <span className="text-xs font-athletic tracking-wider text-lime font-bold uppercase">
                    FEATURED OPEN MATCH
                  </span>
                </div>
                <span className="text-[10px] font-mono font-bold text-neutral-400 bg-neutral-900 px-2 py-0.5 rounded border border-neutral-800">
                  {featuredMatch.levelName}
                </span>
              </div>

              <div>
                <h3 className="font-athletic text-2xl text-white">
                  {featuredMatch.title}
                </h3>
                <div className="text-xs text-neutral-400 mt-1">
                  📅 {featuredMatch.date} · ⏰ {featuredMatch.startTime}–{featuredMatch.endTime} · 📍 {featuredMatch.courtName}
                </div>
              </div>

              {/* Slots Preview */}
              <div className="space-y-1.5 pt-1">
                <div className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider">
                  PLAYERS (2 / 4 CONFIRMED)
                </div>
                <div className="space-y-1 text-xs">
                  <div className="p-2 rounded-xl bg-neutral-900 border border-neutral-800 text-white flex items-center justify-between">
                    <span>1. ✅ Burak Kaya (1176)</span>
                    <span className="text-[10px] text-lime font-mono">Slot 1</span>
                  </div>
                  <div className="p-2 rounded-xl bg-neutral-950 border border-neutral-800 border-dashed text-neutral-500 flex items-center justify-between">
                    <span>2. ⚪ Available Slot</span>
                    <span className="text-[10px] text-neutral-500 font-bold">OPEN</span>
                  </div>
                  <div className="p-2 rounded-xl bg-neutral-900 border border-neutral-800 text-white flex items-center justify-between">
                    <span>3. ✅ Feyza Haşhaş (1190)</span>
                    <span className="text-[10px] text-lime font-mono">Slot 3</span>
                  </div>
                  <div className="p-2 rounded-xl bg-neutral-950 border border-neutral-800 border-dashed text-neutral-500 flex items-center justify-between">
                    <span>4. ⚪ Available Slot</span>
                    <span className="text-[10px] text-neutral-500 font-bold">OPEN</span>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between text-xs">
                <Link href={`/matches/${featuredMatch.publicCode}`} className="w-full">
                  <Button size="sm" className="w-full bg-lime text-black font-extrabold text-xs shadow-neon-sm">
                    JOIN THIS MATCH (2 SLOTS OPEN)
                  </Button>
                </Link>
              </div>
            </div>

            {/* Monthly Loyalty Teaser Strip */}
            <Link
              href="/dashboard/loyalty"
              className="block p-4 rounded-2xl bg-gradient-to-r from-lime/15 via-neutral-900 to-neutral-900 border border-lime/30 hover:border-lime transition-all group"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-lime text-black font-athletic text-xl flex items-center justify-center font-black">
                    🎁
                  </div>
                  <div>
                    <div className="text-xs text-lime font-bold tracking-widest uppercase">
                      MONTHLY LOYALTY REWARDS
                    </div>
                    <div className="text-xs font-bold text-white group-hover:text-lime transition-colors">
                      Play 10 Verified Games → Unlock 1 Free Hour
                    </div>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-lime" />
              </div>
            </Link>

          </div>

        </div>
      </div>
    </section>
  );
}
