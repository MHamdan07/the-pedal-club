import React from "react";
import { Zap, Trophy, Target, Users } from "lucide-react";

export function WhyPadelRange() {
  const pillars = [
    {
      num: "01",
      title: "PLAY",
      subtitle: "Premium Championship Courts",
      desc: "Four panoramic glass courts with Mondo Supercourt XN turf and 1000 Lux flicker-free LED floodlights for daytime & late night play.",
      icon: Zap,
    },
    {
      num: "02",
      title: "COMPETE",
      subtitle: "Dynamic Padel Ladder",
      desc: "Challenge rivals, play ranked fixtures, track point progressions, and climb from Beginner to Intermediate club championship tiers.",
      icon: Trophy,
    },
    {
      num: "03",
      title: "IMPROVE",
      subtitle: "Pro Coaching & Drills",
      desc: "Private 1-on-1 technique masterclasses with Coach Sajjad, high-repetition feeding drills, error shot correction, and match analysis.",
      icon: Target,
    },
    {
      num: "04",
      title: "CONNECT",
      subtitle: "Vibrant Padel Community",
      desc: "Join weekly Americano socials, double tournaments, weekend cups, and relax at our luxury clubhouse lounge on East Canal Road.",
      icon: Users,
    },
  ];

  return (
    <section className="py-20 bg-[#0B0B0B] border-b border-neutral-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-lime font-bold text-xs uppercase tracking-widest mb-2">
              <span className="w-2 h-2 rounded-full bg-lime" />
              THE PADEL RANGE EXPERIENCE
            </div>
            <h2 className="font-athletic text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight">
              PLAY MORE. <span className="text-lime">PLAY BETTER.</span>
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-neutral-400 max-w-md">
            Engineered specifically for the Faisalabad padel scene. Everything you need from casual games to competitive ladder matches in one world-class venue.
          </p>
        </div>

        {/* 4 Feature Blocks */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.num}
                className="relative rounded-2xl bg-[#121212] border border-neutral-800 p-7 hover:border-lime/40 transition-all duration-300 group hover:-translate-y-1 flex flex-col justify-between"
              >
                {/* Top Number & Icon */}
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-athletic text-4xl text-neutral-700 group-hover:text-lime transition-colors">
                      {p.num}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-center text-lime group-hover:bg-lime group-hover:text-black transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="font-athletic text-2xl text-white tracking-wide mb-1 group-hover:text-lime transition-colors">
                    {p.title}
                  </h3>
                  <div className="text-xs font-semibold text-lime/90 mb-3">
                    {p.subtitle}
                  </div>
                  <p className="text-xs text-neutral-400 leading-relaxed">
                    {p.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-neutral-800/80 text-[11px] font-bold text-neutral-500 uppercase tracking-wider group-hover:text-neutral-300">
                  EXPLORE FEATURE →
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
