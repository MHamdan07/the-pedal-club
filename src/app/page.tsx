import React from "react";
import Link from "next/link";
import { Zap, Trophy, MessageCircle, ArrowRight, Sparkles, Plus, Users, Gift } from "lucide-react";
import { HeroSection } from "@/components/home/HeroSection";
import { QuickActions } from "@/components/home/QuickActions";
import { WhyPadelRange } from "@/components/home/WhyPadelRange";
import { MatchesOpenPreview } from "@/components/home/MatchesOpenPreview";
import { LoyaltyPreview } from "@/components/home/LoyaltyPreview";
import { LadderPreview } from "@/components/home/LadderPreview";
import { CoachShowcase } from "@/components/home/CoachShowcase";
import { EventShowcase } from "@/components/home/EventShowcase";
import { GallerySection } from "@/components/home/GallerySection";
import { LocationMapSection } from "@/components/home/LocationMapSection";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/site-config";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. Quick Club Action Bar */}
      <QuickActions />

      {/* 3. Why The Padel Range (Match Creation, Ladder, Loyalty, Coaching) */}
      <WhyPadelRange />

      {/* 4. Open Matches & Player Slots Preview */}
      <MatchesOpenPreview />

      {/* 5. Monthly Loyalty Program Preview */}
      <LoyaltyPreview />

      {/* 6. The Padel Ladder (Beginner & Intermediate Standings) */}
      <LadderPreview />

      {/* 7. Coach Sajjad Masterclass Showcase */}
      <CoachShowcase />

      {/* 8. Upcoming Events & Tournaments */}
      <EventShowcase />

      {/* 9. Club Gallery & Venue Atmosphere */}
      <GallerySection />

      {/* 10. Location, Amenities & Google Map */}
      <LocationMapSection />

      {/* 11. Final High-Impact Athletic Call to Action */}
      <section className="py-24 bg-[#0B0B0B] relative overflow-hidden text-center border-t border-neutral-800">
        <div className="absolute inset-0 bg-radial-lime opacity-30 pointer-events-none" />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10 space-y-6">
          <div className="inline-flex items-center gap-2 bg-lime/10 border border-lime/30 text-lime px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest">
            <Sparkles className="w-4 h-4" />
            READY TO ELEVATE YOUR GAME?
          </div>

          <h2 className="font-athletic text-5xl sm:text-7xl lg:text-8xl text-white tracking-tight leading-none">
            JOIN FAISALABAD&apos;S <br />
            <span className="text-lime">PADEL COMMUNITY</span> TODAY
          </h2>

          <p className="text-sm sm:text-base text-neutral-300 max-w-xl mx-auto">
            Create a match with custom date & court, invite friends via WhatsApp, compete on the official ladder, and unlock free court hours every month.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Link href="/matches/create">
              <Button
                size="lg"
                className="bg-lime text-black font-black px-9 py-4 text-base sm:text-lg shadow-neon flex items-center gap-2"
              >
                <Plus className="w-5 h-5 stroke-[3]" /> CREATE A MATCH
              </Button>
            </Link>

            <Link href="/matches">
              <Button
                variant="secondary"
                size="lg"
                className="bg-neutral-900 border border-neutral-700 text-white hover:border-lime text-base sm:text-lg px-8 py-4 flex items-center gap-2"
              >
                <Users className="w-5 h-5 text-lime" /> OPEN MATCHES
              </Button>
            </Link>

            <a
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noreferrer"
            >
              <Button
                variant="outline"
                size="lg"
                className="text-base sm:text-lg px-7 py-4 border-lime text-lime hover:bg-lime hover:text-black"
              >
                <MessageCircle className="w-5 h-5 mr-2" /> WHATSAPP US
              </Button>
            </a>
          </div>

          <div className="pt-8 text-xs text-neutral-500">
            📍 Canal Villas Rd, Gulshan e Iqbal Town, Faisalabad · Open Daily 06:00 AM – 01:00 AM
          </div>
        </div>
      </section>
    </div>
  );
}
