"use client";

import React, { useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Calendar, Clock, MapPin, Trophy, Users, CheckCircle2, ChevronLeft, ShieldCheck } from "lucide-react";
import { MOCK_EVENTS } from "@/lib/mock-data";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";

export default function EventDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;
  const event = MOCK_EVENTS.find((e) => e.slug === slug) || MOCK_EVENTS[0];

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [registered, setRegistered] = useState(false);

  return (
    <div className="min-h-screen bg-[#0B0B0B] py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-8">
        
        <Link
          href="/events"
          className="inline-flex items-center gap-1.5 text-xs text-neutral-400 hover:text-lime transition-colors"
        >
          <ChevronLeft className="w-4 h-4" /> Back to Events Calendar
        </Link>

        {/* Hero Event Banner */}
        <div className="relative rounded-3xl overflow-hidden bg-neutral-900 border border-neutral-800 shadow-2xl aspect-[21/9]">
          <Image
            src={event.image}
            alt={event.title}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

          <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="bg-lime text-black font-athletic text-xs px-3 py-1 rounded font-bold uppercase shadow-neon-sm">
                {event.category}
              </span>
              <h1 className="font-athletic text-3xl sm:text-5xl text-white tracking-tight">
                {event.title}
              </h1>
            </div>

            <Button
              size="lg"
              onClick={() => {
                setRegistered(false);
                setIsModalOpen(true);
              }}
              className="bg-lime text-black font-black text-sm shadow-neon"
            >
              REGISTER TEAM (PKR {event.entryFee.toLocaleString()})
            </Button>
          </div>
        </div>

        {/* 2-Col Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-6">
            <div className="p-8 rounded-3xl bg-[#121212] border border-neutral-800 space-y-4">
              <h2 className="font-athletic text-2xl text-white">EVENT DETAILS & SCHEDULE</h2>
              <p className="text-sm text-neutral-300 leading-relaxed">
                {event.description}
              </p>

              <div className="pt-4 border-t border-neutral-800 space-y-3">
                <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-wider">
                  TOURNAMENT RULES & REGULATIONS
                </h3>
                <div className="space-y-2">
                  {event.rules.map((r) => (
                    <div key={r} className="flex items-start gap-2.5 text-xs text-neutral-300">
                      <CheckCircle2 className="w-4 h-4 text-lime flex-shrink-0 mt-0.5" />
                      <span>{r}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-6">
            <div className="p-6 rounded-3xl bg-[#121212] border border-neutral-800 space-y-4 text-xs">
              <h3 className="font-athletic text-2xl text-white">KEY INFORMATION</h3>
              
              <div className="space-y-3 text-neutral-300">
                <div className="flex justify-between">
                  <span className="text-neutral-400">Date:</span>
                  <span className="font-semibold text-white">{event.date}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-400">Time:</span>
                  <span className="font-semibold text-white">{event.time}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-400">Venue:</span>
                  <span className="font-semibold text-white">The Padel Range Faisalabad</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-400">Prize Pool:</span>
                  <span className="font-bold text-lime">{event.prizePool}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-400">Registration:</span>
                  <span className="font-semibold text-white">{event.registeredTeams}/{event.maxTeams} Teams</span>
                </div>
              </div>

              <Button
                onClick={() => {
                  setRegistered(false);
                  setIsModalOpen(true);
                }}
                className="w-full bg-lime text-black font-extrabold text-xs py-3 mt-4"
              >
                REGISTER NOW
              </Button>
            </div>
          </div>
        </div>

      </div>

      {/* Registration Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={`REGISTER FOR ${event.title.toUpperCase()}`}
        subtitle={`Entry Fee: PKR ${event.entryFee.toLocaleString()}`}
      >
        {registered ? (
          <div className="py-6 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-lime/20 border border-lime text-lime flex items-center justify-center mx-auto shadow-neon">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="font-athletic text-2xl text-white">REGISTRATION CONFIRMED!</h4>
            <p className="text-xs text-neutral-300 max-w-sm mx-auto leading-relaxed">
              Your registration is locked. Tournament match timings will be messaged to your WhatsApp.
            </p>
            <Button className="bg-lime text-black mt-4" onClick={() => setIsModalOpen(false)}>
              DONE
            </Button>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setRegistered(true);
            }}
            className="space-y-4"
          >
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
                  Player 1 *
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
                  Player 2 *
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
                WhatsApp Phone *
              </label>
              <input
                type="tel"
                required
                defaultValue="+92 "
                className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-3.5 py-2 text-sm text-white focus:outline-none focus:border-lime"
              />
            </div>

            <Button type="submit" className="w-full bg-lime text-black font-extrabold mt-2">
              CONFIRM REGISTRATION (PKR {event.entryFee.toLocaleString()})
            </Button>
          </form>
        )}
      </Modal>
    </div>
  );
}
