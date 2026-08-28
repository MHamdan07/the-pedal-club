import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Calendar, Users, Trophy, Flame, ArrowRight, ShieldAlert } from "lucide-react";
import { MOCK_EVENTS } from "@/lib/mock-data";
import { Button } from "@/components/ui/Button";

export function EventShowcase() {
  return (
    <section className="py-20 bg-[#0B0B0B] border-b border-neutral-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-lime font-bold text-xs uppercase tracking-widest mb-2">
              <Flame className="w-4 h-4 text-lime" />
              UPCOMING TOURNAMENTS & SOCIALS
            </div>
            <h2 className="font-athletic text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight">
              EVENTS & <span className="text-lime">COMPETITIONS</span>
            </h2>
          </div>
          <Link href="/events">
            <Button variant="secondary" size="sm" className="text-xs">
              VIEW ALL EVENTS CALENDAR →
            </Button>
          </Link>
        </div>

        {/* Event Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MOCK_EVENTS.map((event) => (
            <div
              key={event.id}
              className="rounded-3xl bg-[#121212] border border-neutral-800 overflow-hidden flex flex-col justify-between group hover:border-lime/40 transition-all duration-300 shadow-xl"
            >
              {/* Image & Category Pill */}
              <div className="relative aspect-video bg-neutral-900 overflow-hidden">
                <Image
                  src={event.image}
                  alt={event.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-transparent" />
                
                <div className="absolute top-3 left-3">
                  <span className="bg-lime text-black font-athletic text-xs px-2.5 py-1 rounded-md font-bold shadow-neon-sm uppercase">
                    {event.category}
                  </span>
                </div>

                <div className="absolute bottom-3 right-3 text-right">
                  <span className="text-[11px] font-bold text-lime bg-neutral-900/90 px-2 py-0.5 rounded border border-neutral-700">
                    {event.registeredTeams}/{event.maxTeams} Teams
                  </span>
                </div>
              </div>

              {/* Content Body */}
              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs text-neutral-400 font-semibold">
                    <Calendar className="w-3.5 h-3.5 text-lime" />
                    <span>{event.date}</span>
                  </div>

                  <h3 className="font-athletic text-2xl text-white group-hover:text-lime transition-colors leading-tight">
                    {event.title}
                  </h3>

                  <p className="text-xs text-neutral-400 line-clamp-2">
                    {event.description}
                  </p>
                </div>

                {/* Prize & Registration Footer */}
                <div className="pt-4 border-t border-neutral-800/80 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-neutral-400">Prize Pool:</span>
                    <span className="font-bold text-lime">{event.prizePool}</span>
                  </div>

                  <Link href={`/events/${event.slug}`} className="block">
                    <Button
                      variant="secondary"
                      size="sm"
                      className="w-full text-xs hover:border-lime group-hover:bg-neutral-800"
                    >
                      REGISTER TEAM <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover:text-lime" />
                    </Button>
                  </Link>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
