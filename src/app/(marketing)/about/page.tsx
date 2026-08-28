import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Sparkles, Trophy, Users, ShieldCheck, Heart, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/site-config";

export default function AboutPage() {
  const stats = [
    { value: "4", label: "Championship Courts" },
    { value: "500+", label: "Active Players" },
    { value: "50+", label: "Ladder Teams" },
    { value: "01:00 AM", label: "Late Night Floodlit Play" },
  ];

  return (
    <div className="min-h-screen bg-[#0B0B0B] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-16">
        
        {/* Story Hero */}
        <div className="relative rounded-3xl bg-gradient-to-r from-[#141414] via-[#1a1a1a] to-[#121212] border border-neutral-800 p-8 sm:p-14 overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-lime/10 blur-[130px] rounded-full pointer-events-none" />

          <div className="relative z-10 max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 bg-lime/10 border border-lime/30 text-lime px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              THE PADEL RANGE STORY
            </div>

            <h1 className="font-athletic text-4xl sm:text-6xl lg:text-7xl text-white tracking-tight leading-none">
              FAISALABAD&apos;S HOME OF <br />
              <span className="text-lime">CHAMPIONSHIP PADEL.</span>
            </h1>

            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
              Founded on the belief that sport transforms communities, The Padel Range was built to bring world-class court infrastructure, structured ladder leagues, and elite coaching to players across Faisalabad.
            </p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((s) => (
            <div
              key={s.label}
              className="p-6 rounded-2xl bg-[#121212] border border-neutral-800 text-center space-y-1"
            >
              <div className="font-athletic text-4xl sm:text-5xl text-lime font-black">
                {s.value}
              </div>
              <div className="text-xs text-neutral-400 font-semibold uppercase">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Mission & Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 rounded-3xl bg-[#121212] border border-neutral-800 space-y-3">
            <div className="w-12 h-12 rounded-xl bg-lime/10 text-lime flex items-center justify-center font-athletic text-2xl">
              01
            </div>
            <h3 className="font-athletic text-2xl text-white">OUR MISSION</h3>
            <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
              To grow the fastest sport in the world right here in Faisalabad, fostering athletic excellence, healthy competitive spirit, and authentic community friendships.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-[#121212] border border-neutral-800 space-y-3">
            <div className="w-12 h-12 rounded-xl bg-lime/10 text-lime flex items-center justify-center font-athletic text-2xl">
              02
            </div>
            <h3 className="font-athletic text-2xl text-white">WORLD-CLASS STANDARDS</h3>
            <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
              From our Mondo Supercourt XN turf to 1000 Lux LED lighting and pro equipment rentals, we never compromise on safety, quality, or player comfort.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-[#121212] border border-neutral-800 space-y-3">
            <div className="w-12 h-12 rounded-xl bg-lime/10 text-lime flex items-center justify-center font-athletic text-2xl">
              03
            </div>
            <h3 className="font-athletic text-2xl text-white">THE COMMUNITY</h3>
            <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
              Whether you are holding a racket for the first time or competing for the top rank on our Intermediate ladder, you have a home at The Padel Range.
            </p>
          </div>
        </div>

        {/* Location & CTA */}
        <div className="rounded-3xl bg-gradient-to-r from-neutral-900 to-[#141414] border border-neutral-800 p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-athletic text-3xl text-white">COME VISIT THE CLUB</h3>
            <p className="text-xs text-neutral-400 mt-1">
              Canal Villas Rd, Gulshan e Iqbal Town, East Canal Road, Faisalabad
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link href="/booking">
              <Button size="lg" className="bg-lime text-black font-extrabold text-sm shadow-neon-sm">
                BOOK A COURT
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant="secondary" size="lg" className="text-sm">
                CONTACT DETAILS →
              </Button>
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
