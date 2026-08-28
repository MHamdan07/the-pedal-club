"use client";

import React, { useState } from "react";
import Image from "next/image";
import { 
  CheckCircle2, 
  Sparkles, 
  Phone, 
  MessageCircle, 
  Target, 
  Award, 
  Calendar, 
  Clock, 
  Zap, 
  Star 
} from "lucide-react";
import { MOCK_COACHES, MOCK_COACHING_PACKAGES } from "@/lib/mock-data";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { siteConfig } from "@/lib/site-config";

export default function CoachingPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState(MOCK_COACHING_PACKAGES[0]);
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="min-h-screen bg-[#0B0B0B] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Hero Header */}
        <div className="relative rounded-3xl bg-gradient-to-r from-[#141414] via-[#1a1a1a] to-[#121212] border border-neutral-800 p-8 sm:p-12 mb-12 overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-lime/10 blur-[130px] rounded-full pointer-events-none" />

          <div className="relative z-10 max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 bg-lime/10 border border-lime/30 text-lime px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              THE PADEL RANGE ACADEMY
            </div>

            <h1 className="font-athletic text-4xl sm:text-6xl lg:text-7xl text-white tracking-tight leading-none">
              LEVEL UP <br />
              <span className="text-lime">YOUR GAME.</span>
            </h1>

            <p className="text-sm sm:text-base text-neutral-300 max-w-xl leading-relaxed">
              Master the bandeja, vibora, and court positioning with certified coaches. Personalized technique correction, video analysis, and high-frequency ball feeding.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Button
                size="lg"
                onClick={() => {
                  setSelectedPackage(MOCK_COACHING_PACKAGES[0]);
                  setSubmitted(false);
                  setIsModalOpen(true);
                }}
                className="bg-lime text-black font-extrabold text-sm shadow-neon-sm"
              >
                BOOK COACH SAJJAD (RS. 5,000)
              </Button>
              <a href={siteConfig.whatsappUrl} target="_blank" rel="noreferrer">
                <Button variant="secondary" size="lg" className="text-sm">
                  <MessageCircle className="w-4 h-4 text-lime mr-2" /> CHAT WITH COACH
                </Button>
              </a>
            </div>
          </div>
        </div>

        {/* Featured Head Coach Card (Coach Sajjad) */}
        <div className="mb-16 bg-[#121212] border border-lime/40 rounded-3xl p-6 sm:p-10 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-lime shadow-neon" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4 relative aspect-[3/4] rounded-2xl overflow-hidden bg-neutral-900 border border-neutral-800">
              <Image
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&auto=format&fit=crop&q=80"
                alt="Coach Sajjad"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <div className="bg-lime text-black font-athletic text-xs px-2.5 py-0.5 rounded font-black inline-block mb-1">
                  HEAD COACH
                </div>
                <h3 className="font-athletic text-3xl text-white">COACH SAJJAD</h3>
                <p className="text-xs text-lime">7+ Years Elite Experience</p>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-6">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold text-lime uppercase tracking-wider mb-1">
                  FEATURED PRIVATE MASTERCLASS
                </div>
                <h2 className="font-athletic text-3xl sm:text-4xl text-white">
                  ONE-ON-ONE TECHNIQUE & MUSCLE MEMORY CLINIC
                </h2>
                <p className="text-xs sm:text-sm text-neutral-300 mt-2 leading-relaxed">
                  Correct your error shots, improve your technique and build strong muscle memory with personalised coaching. High-intensity feeding drills with zero ball limit and court fee included.
                </p>
              </div>

              {/* Special Pricing Box */}
              <div className="p-5 rounded-2xl bg-neutral-900 border border-neutral-800 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="text-[11px] text-neutral-400 font-semibold uppercase">SPECIAL PROMO DEAL</div>
                  <div className="flex items-baseline gap-3 mt-0.5">
                    <span className="text-xs line-through text-neutral-500 font-bold">Rs. 8,000</span>
                    <span className="font-athletic text-4xl text-lime font-black">Rs. 5,000</span>
                    <span className="text-xs text-neutral-300 font-semibold uppercase bg-lime/20 text-lime px-2 py-0.5 rounded">
                      ALL-INCLUSIVE
                    </span>
                  </div>
                </div>

                <Button
                  size="lg"
                  onClick={() => {
                    setSelectedPackage(MOCK_COACHING_PACKAGES[0]);
                    setSubmitted(false);
                    setIsModalOpen(true);
                  }}
                  className="bg-lime text-black font-black text-sm px-7 shadow-neon"
                >
                  BOOK 1-ON-1 SESSION
                </Button>
              </div>

              {/* Key Features */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-neutral-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-lime flex-shrink-0" />
                  <span>1-Hour Dedicated Private Session</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-lime flex-shrink-0" />
                  <span>No Limit on Balls — Unlimited Repetition</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-lime flex-shrink-0" />
                  <span>Championship Court Included</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-lime flex-shrink-0" />
                  <span>Wall Transition & Bandeja Analysis</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* All Coaching Packages Grid */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-athletic text-3xl text-white tracking-wide">
              TRAINING PACKAGES & CLINICS
            </h2>
            <span className="text-xs text-neutral-400">All skill levels welcome</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {MOCK_COACHING_PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className="rounded-3xl bg-[#121212] border border-neutral-800 p-6 flex flex-col justify-between group hover:border-lime/40 transition-all shadow-xl"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-lime uppercase tracking-wider">
                      {pkg.coachName}
                    </span>
                    <span className="text-[11px] font-semibold text-neutral-400 bg-neutral-900 px-2 py-0.5 rounded">
                      {pkg.durationMinutes} Mins
                    </span>
                  </div>

                  <h3 className="font-athletic text-2xl text-white group-hover:text-lime transition-colors">
                    {pkg.sessionType}
                  </h3>

                  <p className="text-xs text-neutral-400 leading-relaxed">
                    {pkg.description}
                  </p>

                  <div className="space-y-2 pt-2 border-t border-neutral-800/80">
                    {pkg.includes.map((inc) => (
                      <div key={inc} className="flex items-start gap-2 text-xs text-neutral-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-lime flex-shrink-0 mt-0.5" />
                        <span>{inc}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-neutral-800/80 mt-6 space-y-3">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs text-neutral-400">Package Fee:</span>
                    <span className="font-athletic text-2xl text-lime font-black">
                      PKR {pkg.price.toLocaleString()}
                    </span>
                  </div>

                  <Button
                    size="sm"
                    onClick={() => {
                      setSelectedPackage(pkg);
                      setSubmitted(false);
                      setIsModalOpen(true);
                    }}
                    className="w-full bg-lime text-black font-extrabold text-xs py-2.5"
                  >
                    SELECT & SCHEDULE
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Booking Session Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={`BOOK ${selectedPackage.sessionType.toUpperCase()}`}
        subtitle={`${selectedPackage.coachName} · PKR ${selectedPackage.price.toLocaleString()}`}
      >
        {submitted ? (
          <div className="py-6 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-lime/20 border border-lime text-lime flex items-center justify-center mx-auto shadow-neon">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="font-athletic text-2xl text-white">COACHING RESERVATION RECEIVED!</h4>
            <p className="text-xs text-neutral-300 max-w-sm mx-auto leading-relaxed">
              Coach {selectedPackage.coachName} has received your request. We will contact you on WhatsApp to confirm your court session.
            </p>
            <Button
              className="bg-lime text-black mt-4"
              onClick={() => setIsModalOpen(false)}
            >
              DONE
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
                Your Full Name *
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
                <select className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-lime">
                  <option>Tomorrow</option>
                  <option>Friday</option>
                  <option>Saturday</option>
                  <option>Sunday</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-300 uppercase mb-1">
                  Preferred Time
                </label>
                <select className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-lime">
                  <option>18:00 - 19:00</option>
                  <option>19:00 - 20:00</option>
                  <option>20:00 - 21:00</option>
                </select>
              </div>
            </div>

            <Button type="submit" className="w-full bg-lime text-black font-extrabold mt-2">
              CONFIRM COACHING BOOKING (PKR {selectedPackage.price.toLocaleString()})
            </Button>
          </form>
        )}
      </Modal>
    </div>
  );
}
