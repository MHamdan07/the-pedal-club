import React from "react";
import Link from "next/link";
import { Zap, Trophy, MessageCircle, ArrowRight, Sparkles } from "lucide-react";
import { HeroSection } from "@/components/home/HeroSection";
import { QuickActions } from "@/components/home/QuickActions";
import { WhyPadelRange } from "@/components/home/WhyPadelRange";
import { CourtBookingPreview } from "@/components/home/CourtBookingPreview";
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

      {/* 3. Why The Padel Range (4 Pillars: Play, Compete, Improve, Connect) */}
      <WhyPadelRange />

      {/* 4. Court Booking Engine Preview */}
      <CourtBookingPreview />

      {/* 5. The Padel Ladder (Beginner & Intermediate Standings) */}
      <LadderPreview />

      {/* 6. Coach Sajjad Masterclass Showcase */}
      <CoachShowcase />

      {/* 7. Upcoming Events & Tournaments */}
      <EventShowcase />

      {/* 8. Club Gallery & Venue Atmosphere */}
      <GallerySection />

      {/* 9. Location, Amenities & Google Map */}
      <LocationMapSection />

      {/* 10. Final High-Impact Athletic Call to Action */}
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
            Book a court with friends, register your pair on the official ladder, or schedule a technique session with Coach Sajjad.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Link href="/booking">
              <Button
                size="lg"
                className="bg-lime text-black font-black px-9 py-4 text-base sm:text-lg shadow-neon"
              >
                <Zap className="w-5 h-5 fill-black mr-2" /> BOOK A COURT NOW
              </Button>
            </Link>

            <Link href="/ladder">
              <Button
                variant="secondary"
                size="lg"
                className="bg-neutral-900 border border-neutral-700 text-white hover:border-lime text-base sm:text-lg px-8 py-4"
              >
                <Trophy className="w-5 h-5 text-lime mr-2" /> JOIN THE LADDER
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
