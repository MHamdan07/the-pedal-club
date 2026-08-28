"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  CheckCircle2, 
  Sparkles, 
  MessageCircle, 
  Phone, 
  Award, 
  Target, 
  Calendar, 
  Flame, 
  Clock, 
  Zap 
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { siteConfig } from "@/lib/site-config";

export function CoachShowcase() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDay, setSelectedDay] = useState("Tomorrow");
  const [selectedTime, setSelectedTime] = useState("18:00 - 19:00");
  const [submitted, setSubmitted] = useState(false);

  const benefits = [
    "1-Hour Focused Private Session",
    "NO Limit on Balls — Hit As Many As You Need!",
    "Head Coach: Coach Sajjad Direct Instruction",
    "Championship Court Fee Included",
    "Error Shot Correction & Bandeja Mastery",
    "Build High-Performance Muscle Memory",
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-[#0B0B0B] via-[#0F0F0F] to-[#0B0B0B] border-b border-neutral-800/80 relative overflow-hidden">
      {/* Neon Glow backdrop */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-lime/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-2">
          <div className="inline-flex items-center gap-2 bg-lime/10 border border-lime/30 text-lime px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            OFFICIAL PRIVATE COACHING PROGRAM
          </div>
          <h2 className="font-athletic text-4xl sm:text-6xl text-white tracking-tight">
            LEVEL UP WITH <span className="text-lime">COACH SAJJAD</span>
          </h2>
          <p className="text-xs sm:text-base text-neutral-300 max-w-xl mx-auto">
            Correct your error shots, elevate your technique, and build strong muscle memory through personalized 1-on-1 coaching.
          </p>
        </div>

        {/* Athletic Showcase Card (Fuses the uploaded Coach Sajjad poster info seamlessly into web design) */}
        <div className="relative rounded-3xl bg-[#121212] border border-neutral-800 p-6 sm:p-10 shadow-2xl overflow-hidden">
          {/* Top Neon Accent line */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-transparent via-lime to-transparent" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left 5 Cols: Coach Visual & Credibility */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden aspect-[3/4] bg-neutral-900 border border-neutral-800 group shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&auto=format&fit=crop&q=80"
                  alt="Coach Sajjad - The Padel Range"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                
                {/* Badge on Photo */}
                <div className="absolute top-4 left-4">
                  <div className="bg-lime text-black font-athletic text-sm px-3 py-1 rounded-lg font-black shadow-neon-sm">
                    HEAD PADEL COACH
                  </div>
                </div>

                {/* Coach Name Overlay */}
                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="font-athletic text-3xl sm:text-4xl text-white">
                    COACH SAJJAD
                  </h3>
                  <p className="text-xs text-lime font-semibold uppercase tracking-wider">
                    Technique & Muscle Memory Specialist
                  </p>
                </div>
              </div>

              {/* Float Experience Tag */}
              <div className="absolute -bottom-4 -right-4 bg-neutral-900 border border-lime/40 rounded-xl p-3 shadow-xl backdrop-blur-md hidden sm:flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-lime/20 text-lime flex items-center justify-center font-athletic text-xl font-bold">
                  7+
                </div>
                <div className="text-left">
                  <div className="text-[10px] text-neutral-400 font-semibold uppercase">EXPERIENCE</div>
                  <div className="text-xs font-bold text-white">Years Pro Training</div>
                </div>
              </div>
            </div>

            {/* Right 7 Cols: Price Deal & High Repetition Rule */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Exclusive Deal Banner */}
              <div className="p-5 rounded-2xl bg-gradient-to-r from-neutral-900 to-[#181818] border border-neutral-700/80 relative">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <div className="text-[11px] text-neutral-400 uppercase font-semibold">
                      ONE-ON-ONE PRIVATE SESSION OFFER
                    </div>
                    <div className="flex items-baseline gap-3 mt-1">
                      <span className="text-sm line-through text-neutral-500 font-bold">
                        Rs. 8,000
                      </span>
                      <span className="font-athletic text-4xl sm:text-5xl text-lime font-black">
                        Rs. 5,000
                      </span>
                      <span className="text-xs text-neutral-300 font-semibold uppercase bg-lime/20 text-lime px-2 py-0.5 rounded">
                        ALL-INCLUSIVE
                      </span>
                    </div>
                  </div>

                  <Button
                    size="lg"
                    onClick={() => {
                      setSubmitted(false);
                      setIsModalOpen(true);
                    }}
                    className="bg-lime text-black font-black px-6 shadow-neon text-sm sm:text-base"
                  >
                    BOOK SESSION NOW
                  </Button>
                </div>
              </div>

              {/* The "Simple Rule" Box from the poster */}
              <div className="p-5 rounded-2xl bg-neutral-900/90 border border-lime/30 space-y-2">
                <div className="flex items-center gap-2 text-lime font-athletic text-lg">
                  <Target className="w-5 h-5 text-lime" />
                  THE SIMPLE RULE: FOCUS & REPETITION
                </div>
                <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                  Build your muscle memory through focused repetition. <br />
                  <strong className="text-white">Take 1 session</strong> and feel the difference. <br />
                  <strong className="text-white">Take 2 sessions</strong> and see how much your game improves!
                </p>
                <div className="flex items-center gap-4 text-xs font-bold text-lime pt-1">
                  <span>✓ Fewer Errors</span>
                  <span>✓ Better Shots</span>
                  <span>✓ More Confidence</span>
                </div>
              </div>

              {/* Benefit Checklist */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {benefits.map((b) => (
                  <div key={b} className="flex items-center gap-2.5 text-xs text-neutral-300">
                    <CheckCircle2 className="w-4 h-4 text-lime flex-shrink-0" />
                    <span>{b}</span>
                  </div>
                ))}
              </div>

              {/* Contact Footer */}
              <div className="pt-4 border-t border-neutral-800 flex flex-wrap items-center justify-between gap-4 text-xs text-neutral-400">
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-lime" />
                  <span>Direct Hotline: <strong className="text-white">{siteConfig.phone}</strong></span>
                </div>
                <a
                  href={siteConfig.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-lime font-bold hover:underline flex items-center gap-1.5"
                >
                  <MessageCircle className="w-4 h-4" /> Message on WhatsApp
                </a>
              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Booking Session Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="BOOK PRIVATE SESSION WITH COACH SAJJAD"
        subtitle="1-Hour 1-on-1 · Court Included · Rs. 5,000"
      >
        {submitted ? (
          <div className="py-6 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-lime/20 border border-lime text-lime flex items-center justify-center mx-auto shadow-neon">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="font-athletic text-2xl text-white">SESSION REQUEST RECEIVED!</h4>
            <p className="text-xs text-neutral-300 max-w-sm mx-auto leading-relaxed">
              Coach Sajjad will confirm your session slot ({selectedDay} @ {selectedTime}) via WhatsApp at {siteConfig.phone}.
            </p>
            <Button
              className="bg-lime text-black mt-4"
              onClick={() => setIsModalOpen(false)}
            >
              GREAT, THANKS!
            </Button>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            className="space-y-4"
          >
            <div>
              <label className="block text-xs font-semibold text-neutral-300 uppercase mb-1">
                Your Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Zain Ali"
                className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-3.5 py-2 text-sm text-white focus:outline-none focus:border-lime"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-300 uppercase mb-1">
                WhatsApp Phone Number *
              </label>
              <input
                type="tel"
                required
                defaultValue="+92 "
                className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-3.5 py-2 text-sm text-white focus:outline-none focus:border-lime"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-neutral-300 uppercase mb-1">
                  Preferred Day
                </label>
                <select
                  value={selectedDay}
                  onChange={(e) => setSelectedDay(e.target.value)}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-lime"
                >
                  <option>Today</option>
                  <option>Tomorrow</option>
                  <option>Friday</option>
                  <option>Saturday</option>
                  <option>Sunday</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-300 uppercase mb-1">
                  Preferred Time Slot
                </label>
                <select
                  value={selectedTime}
                  onChange={(e) => setSelectedTime(e.target.value)}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-lime"
                >
                  <option>17:00 - 18:00</option>
                  <option>18:00 - 19:00</option>
                  <option>19:00 - 20:00</option>
                  <option>20:00 - 21:00</option>
                  <option>21:00 - 22:00</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-300 uppercase mb-1">
                Skill Level & Focus Area
              </label>
              <input
                type="text"
                placeholder="e.g. Beginner, want to fix my backhand & bandeja"
                className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-3.5 py-2 text-sm text-white focus:outline-none focus:border-lime"
              />
            </div>

            <Button type="submit" className="w-full bg-lime text-black font-black mt-2">
              CONFIRM COACHING REQUEST (Rs. 5,000)
            </Button>
          </form>
        )}
      </Modal>
    </section>
  );
}
