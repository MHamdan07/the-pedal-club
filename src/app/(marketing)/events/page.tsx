"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Calendar, Users, Trophy, Flame, CheckCircle2, ShieldCheck, ArrowRight } from "lucide-react";
import { MOCK_EVENTS } from "@/lib/mock-data";
import { EventItem } from "@/types";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";

export default function EventsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);
  const [registered, setRegistered] = useState(false);

  const categories = ["ALL", "TOURNAMENTS", "LADDER", "SOCIAL"];

  const filteredEvents =
    selectedCategory === "ALL"
      ? MOCK_EVENTS
      : MOCK_EVENTS.filter((e) => e.category === selectedCategory);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setRegistered(true);
  };

  return (
    <div className="min-h-screen bg-[#0B0B0B] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="mb-10 text-left">
          <div className="inline-flex items-center gap-2 text-lime font-bold text-xs uppercase tracking-widest mb-2">
            <Flame className="w-4 h-4 text-lime" />
            CLUB COMPETITIONS & SOCIALS
          </div>
          <h1 className="font-athletic text-4xl sm:text-6xl text-white tracking-tight">
            EVENTS & <span className="text-lime">TOURNAMENTS</span>
          </h1>
          <p className="text-xs sm:text-base text-neutral-300 max-w-2xl mt-1">
            Sign up for official open cups, ladder shootouts, and Friday night Americano socials in Faisalabad.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 mb-8 bg-[#121212] p-2 rounded-2xl border border-neutral-800 w-fit">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2 rounded-xl font-athletic text-xs tracking-wider transition-all ${
                selectedCategory === cat
                  ? "bg-lime text-black font-extrabold shadow-neon-sm"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredEvents.map((event) => (
            <div
              key={event.id}
              className="rounded-3xl bg-[#121212] border border-neutral-800 overflow-hidden flex flex-col justify-between group hover:border-lime/40 transition-all shadow-xl"
            >
              <div>
                <div className="relative aspect-[16/10] bg-neutral-900 overflow-hidden">
                  <Image
                    src={event.image}
                    alt={event.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-transparent" />
                  
                  <div className="absolute top-3 left-3">
                    <span className="bg-lime text-black font-athletic text-xs px-2.5 py-1 rounded font-bold shadow-neon-sm uppercase">
                      {event.category}
                    </span>
                  </div>

                  <div className="absolute top-3 right-3 bg-black/80 backdrop-blur-sm text-lime text-xs font-bold px-2.5 py-1 rounded border border-neutral-700">
                    {event.registeredTeams}/{event.maxTeams} Teams Registered
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 text-xs text-neutral-400 font-semibold">
                      <Calendar className="w-3.5 h-3.5 text-lime" />
                      <span>{event.date} @ {event.time}</span>
                    </div>

                    <h2 className="font-athletic text-2xl text-white group-hover:text-lime transition-colors">
                      {event.title}
                    </h2>

                    <p className="text-xs text-neutral-400 line-clamp-3 leading-relaxed">
                      {event.description}
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-neutral-900/90 border border-neutral-800 text-xs space-y-1">
                    <div className="flex justify-between">
                      <span className="text-neutral-400">Prize Pool:</span>
                      <span className="text-lime font-bold">{event.prizePool}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-neutral-400">Entry Fee:</span>
                      <span className="text-white font-semibold">PKR {event.entryFee.toLocaleString()} / Pair</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 pt-0">
                <Button
                  onClick={() => {
                    setSelectedEvent(event);
                    setRegistered(false);
                  }}
                  className="w-full bg-lime text-black font-extrabold text-xs py-3"
                >
                  REGISTER YOUR TEAM
                </Button>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Tournament Registration Modal */}
      {selectedEvent && (
        <Modal
          isOpen={!!selectedEvent}
          onClose={() => setSelectedEvent(null)}
          title={`REGISTER FOR ${selectedEvent.title.toUpperCase()}`}
          subtitle={`Entry Fee: PKR ${selectedEvent.entryFee.toLocaleString()} · ${selectedEvent.date}`}
        >
          {registered ? (
            <div className="py-6 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-lime/20 border border-lime text-lime flex items-center justify-center mx-auto shadow-neon">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="font-athletic text-2xl text-white">TEAM REGISTRATION SUBMITTED!</h4>
              <p className="text-xs text-neutral-300 max-w-sm mx-auto leading-relaxed">
                Your team has been placed on the registration list for {selectedEvent.title}. You will receive match scheduling details via WhatsApp.
              </p>
              <Button className="bg-lime text-black mt-4" onClick={() => setSelectedEvent(null)}>
                DONE
              </Button>
            </div>
          ) : (
            <form onSubmit={handleRegister} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-neutral-300 uppercase mb-1">
                  Team Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Apex Padel"
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-3.5 py-2 text-sm text-white focus:outline-none focus:border-lime"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-neutral-300 uppercase mb-1">
                    Player 1 Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Hamza Tariq"
                    className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-lime"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-300 uppercase mb-1">
                    Player 2 Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Zain Ali"
                    className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-lime"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-300 uppercase mb-1">
                  Captain WhatsApp Phone *
                </label>
                <input
                  type="tel"
                  required
                  defaultValue="+92 "
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-3.5 py-2 text-sm text-white focus:outline-none focus:border-lime"
                />
              </div>

              <Button type="submit" className="w-full bg-lime text-black font-extrabold mt-2">
                SUBMIT REGISTRATION (PKR {selectedEvent.entryFee.toLocaleString()})
              </Button>
            </form>
          )}
        </Modal>
      )}
    </div>
  );
}
