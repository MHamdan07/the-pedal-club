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
  Zap
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/site-config";

export function HeroSection() {
  return (
    <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-[#0B0B0B] border-b border-neutral-800/80">
      {/* Background Graphic & Luxury Floodlit Court Image Overlay */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40 scale-105 transition-transform duration-1000"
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
                  PLAY.
                </span>
                <span className="text-white font-athletic text-4xl sm:text-6xl lg:text-7xl xl:text-8xl tracking-tight leading-none">
                  COMPETE.
                </span>
              </div>
              <div className="text-white font-athletic text-5xl sm:text-7xl lg:text-8xl xl:text-9xl tracking-tight leading-none text-transparent bg-clip-text bg-gradient-to-r from-white via-neutral-100 to-lime">
                CLIMB.
              </div>
            </div>

            {/* Supporting Copy */}
            <p className="text-base sm:text-lg text-neutral-300 max-w-xl font-normal leading-relaxed">
              Faisalabad&apos;s premier padel community built for players who want to play more, improve faster with professional coaching, and climb the club ladder.
            </p>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link href="/booking">
                <Button
                  size="lg"
                  className="bg-lime text-black shadow-neon text-base sm:text-lg px-8 py-4 font-black"
                >
                  <Zap className="w-5 h-5 fill-black mr-2" /> BOOK A COURT
                </Button>
              </Link>

              <Link href="/ladder">
                <Button
                  variant="secondary"
                  size="lg"
                  className="bg-neutral-900/90 text-white border border-neutral-700 hover:border-lime/60 text-base sm:text-lg px-7 py-4"
                >
                  <Trophy className="w-5 h-5 text-lime mr-2" /> JOIN THE LADDER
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
                <div className="font-athletic text-2xl sm:text-3xl text-lime">50+</div>
                <div className="text-[11px] text-neutral-400 font-medium">Active Ladder Teams</div>
              </div>
              <div>
                <div className="font-athletic text-2xl sm:text-3xl text-white">01:00 AM</div>
                <div className="text-[11px] text-neutral-400 font-medium">Daily Floodlit Play</div>
              </div>
            </div>

          </div>

          {/* Right Column: Dynamic Live Match & Coach Sajjad Feature Preview */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Live Ladder Match Card */}
            <div className="relative rounded-2xl bg-gradient-to-br from-[#181818] via-[#121212] to-[#0D0D0D] border border-neutral-800 p-5 shadow-2xl hover:border-lime/40 transition-all group">
              <div className="flex items-center justify-between pb-3 border-b border-neutral-800/80">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-lime animate-ping" />
                  <span className="text-xs font-athletic tracking-wider text-lime">
                    FEATURED LADDER CLASH
                  </span>
                </div>
                <span className="text-[11px] font-bold text-neutral-400 uppercase bg-neutral-900 px-2 py-0.5 rounded border border-neutral-800">
                  Intermediate Div
                </span>
              </div>

              {/* Matchup */}
              <div className="py-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-lime/10 border border-lime text-lime flex items-center justify-center font-athletic text-sm">
                      #1
                    </div>
                    <div>
                      <div className="font-bold text-white text-sm">Apex Padel</div>
                      <div className="text-[10px] text-neutral-400">Hamza & Zain · 12W - 2L</div>
                    </div>
                  </div>
                  <div className="font-athletic text-lg text-lime font-bold">36 PTS</div>
                </div>

                <div className="relative flex items-center justify-center py-1">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-neutral-800" />
                  </div>
                  <span className="relative px-3 bg-[#121212] text-[10px] font-bold text-neutral-500 uppercase tracking-widest">
                    VS
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-neutral-800 border border-neutral-700 text-neutral-300 flex items-center justify-center font-athletic text-sm">
                      #2
                    </div>
                    <div>
                      <div className="font-bold text-white text-sm">Faisalabad Smashers</div>
                      <div className="text-[10px] text-neutral-400">Bilal & Usman · 10W - 3L</div>
                    </div>
                  </div>
                  <div className="font-athletic text-lg text-neutral-300 font-bold">30 PTS</div>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between text-xs">
                <span className="text-neutral-400">Tonight @ 08:30 PM · Center Court 01</span>
                <Link href="/ladder" className="text-lime font-bold hover:underline flex items-center gap-1">
                  View Ladder <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Coach Sajjad Quick Callout Pill */}
            <Link
              href="/coaching"
              className="block p-4 rounded-xl bg-gradient-to-r from-lime/15 via-neutral-900 to-neutral-900 border border-lime/30 hover:border-lime transition-all group"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-lime text-black font-athletic text-xl flex items-center justify-center font-black">
                    CS
                  </div>
                  <div>
                    <div className="text-xs text-lime font-bold tracking-widest uppercase">
                      COACH SAJJAD 1-ON-1
                    </div>
                    <div className="text-sm font-bold text-white group-hover:text-lime transition-colors">
                      Technique & Shot Correction Masterclass
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[11px] line-through text-neutral-500">Rs. 8,000</div>
                  <div className="text-sm font-athletic text-lime font-extrabold">Rs. 5,000</div>
                </div>
              </div>
            </Link>

          </div>

        </div>
      </div>
    </section>
  );
}
