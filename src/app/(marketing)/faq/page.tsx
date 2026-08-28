"use client";

import React, { useState } from "react";
import Link from "next/link";
import { HelpCircle, ChevronDown, MessageCircle, Phone } from "lucide-react";
import { MOCK_FAQS } from "@/lib/mock-data";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/site-config";

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [activeCategory, setActiveCategory] = useState<string>("ALL");

  const categories = ["ALL", "Matches", "Ladder", "Loyalty", "Coaching", "Equipment", "Club Info"];

  const filtered =
    activeCategory === "ALL"
      ? MOCK_FAQS
      : MOCK_FAQS.filter((f) => f.category === activeCategory);

  return (
    <div className="min-h-screen bg-[#0B0B0B] py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="text-center mb-12 space-y-2">
          <div className="inline-flex items-center gap-2 text-lime font-bold text-xs uppercase tracking-widest">
            <HelpCircle className="w-4 h-4 text-lime" />
            FREQUENTLY ASKED QUESTIONS
          </div>
          <h1 className="font-athletic text-4xl sm:text-6xl text-white tracking-tight">
            HOW CAN WE <span className="text-lime">HELP YOU?</span>
          </h1>
          <p className="text-xs sm:text-base text-neutral-300 max-w-xl mx-auto">
            Everything you need to know about court bookings, ladder regulations, coaching packages, and club amenities.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10 bg-[#121212] p-2 rounded-2xl border border-neutral-800">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl font-athletic text-xs tracking-wider transition-all ${
                activeCategory === cat
                  ? "bg-lime text-black font-extrabold shadow-neon-sm"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              {cat.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Accordion List */}
        <div className="space-y-4 mb-16">
          {filtered.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.question}
                className="rounded-2xl bg-[#121212] border border-neutral-800 overflow-hidden transition-colors"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 hover:bg-neutral-800/40"
                >
                  <span className="font-athletic text-xl text-white tracking-wide">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-lime transition-transform duration-300 flex-shrink-0 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 text-xs sm:text-sm text-neutral-300 leading-relaxed border-t border-neutral-800/80 pt-4">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Support Callout */}
        <div className="rounded-3xl bg-[#141414] border border-neutral-800 p-8 text-center space-y-4">
          <h3 className="font-athletic text-2xl text-white">STILL HAVE QUESTIONS?</h3>
          <p className="text-xs text-neutral-400 max-w-sm mx-auto">
            Our concierge desk is available 7 days a week from 06:00 AM to 01:00 AM on WhatsApp or phone.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a href={siteConfig.whatsappUrl} target="_blank" rel="noreferrer">
              <Button className="bg-lime text-black font-extrabold text-xs">
                <MessageCircle className="w-4 h-4 mr-1.5" /> CHAT ON WHATSAPP
              </Button>
            </a>
            <a href={`tel:${siteConfig.phone}`}>
              <Button variant="secondary" className="text-xs">
                <Phone className="w-4 h-4 text-lime mr-1.5" /> CALL {siteConfig.phone}
              </Button>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
