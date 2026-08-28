import React from "react";
import Link from "next/link";
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Instagram, 
  Facebook, 
  MessageCircle, 
  ArrowUpRight, 
  ShieldCheck, 
  Award,
  Sparkles
} from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { siteConfig } from "@/lib/site-config";

export function SiteFooter() {
  return (
    <footer className="bg-[#070707] border-t border-neutral-800/80 text-neutral-400">
      {/* Top Banner with Brand Callout */}
      <div className="border-b border-neutral-800/60 bg-gradient-to-r from-[#0B0B0B] via-[#111111] to-[#0B0B0B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-lime/10 border border-lime/30 flex items-center justify-center text-lime font-athletic text-2xl">
              TPR
            </div>
            <div>
              <div className="font-athletic text-2xl text-white tracking-wider">
                THE PADEL RANGE · FAISALABAD
              </div>
              <p className="text-xs text-neutral-400">
                Championship panoramic courts · Competitive ladder · Private coaching
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-lime text-black font-athletic text-sm px-5 py-2.5 rounded-lg shadow-neon-sm hover:bg-[#d8ff33] transition-all"
            >
              <MessageCircle className="w-4 h-4" /> CHAT ON WHATSAPP
            </a>
            <Link
              href="/booking"
              className="inline-flex items-center gap-2 bg-neutral-900 border border-neutral-700 text-white font-athletic text-sm px-5 py-2.5 rounded-lg hover:border-lime/50 transition-all"
            >
              BOOK COURT <ArrowUpRight className="w-4 h-4 text-lime" />
            </Link>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Col 1: About & Info */}
          <div className="lg:col-span-2 space-y-4">
            <Logo size="lg" showTagline={true} />
            <p className="text-xs leading-relaxed text-neutral-400 max-w-sm">
              The Padel Range is Faisalabad&apos;s home of championship padel. Designed for players of every level to train, challenge opponents on the ladder, and experience the fastest growing sport in the world.
            </p>
            
            <div className="pt-2 space-y-2 text-xs">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-lime flex-shrink-0 mt-0.5" />
                <span>
                  {siteConfig.address} <br />
                  <span className="text-neutral-500">({siteConfig.landmark})</span>
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-lime flex-shrink-0" />
                <span>{siteConfig.openingHours}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-lime flex-shrink-0" />
                <a href={`tel:${siteConfig.phone}`} className="hover:text-lime transition-colors">
                  {siteConfig.phone} / {siteConfig.altPhone}
                </a>
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-300 hover:text-lime hover:border-lime/40 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-300 hover:text-lime hover:border-lime/40 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-300 hover:text-lime hover:border-lime/40 transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Play & Compete */}
          <div>
            <h4 className="font-athletic text-lg text-white tracking-wider mb-4 border-l-2 border-lime pl-2">
              PLAY & COMPETE
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/booking" className="hover:text-lime transition-colors">
                  Book a Championship Court
                </Link>
              </li>
              <li>
                <Link href="/ladder" className="hover:text-lime transition-colors flex items-center gap-1.5">
                  The Padel Ladder <span className="text-[10px] bg-lime/10 text-lime px-1.5 py-0.2 rounded font-bold">HOT</span>
                </Link>
              </li>
              <li>
                <Link href="/rankings" className="hover:text-lime transition-colors">
                  Leaderboards & Rankings
                </Link>
              </li>
              <li>
                <Link href="/challenges" className="hover:text-lime transition-colors">
                  Active Team Challenges
                </Link>
              </li>
              <li>
                <Link href="/matches" className="hover:text-lime transition-colors">
                  Match Scores & History
                </Link>
              </li>
              <li>
                <Link href="/events" className="hover:text-lime transition-colors">
                  Tournaments & Socials
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Club & Training */}
          <div>
            <h4 className="font-athletic text-lg text-white tracking-wider mb-4 border-l-2 border-lime pl-2">
              CLUB & TRAINING
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/coaching" className="hover:text-lime transition-colors">
                  Coach Sajjad Masterclass
                </Link>
              </li>
              <li>
                <Link href="/facilities" className="hover:text-lime transition-colors">
                  Panoramic Courts & Lounge
                </Link>
              </li>
              <li>
                <Link href="/membership" className="hover:text-lime transition-colors">
                  Membership & Perks
                </Link>
              </li>
              <li>
                <Link href="/shop" className="hover:text-lime transition-colors">
                  SportEQ Pro Shop
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-lime transition-colors">
                  Photo & Video Gallery
                </Link>
              </li>
              <li>
                <Link href="/news" className="hover:text-lime transition-colors">
                  Club News & Results
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Help & Directions */}
          <div>
            <h4 className="font-athletic text-lg text-white tracking-wider mb-4 border-l-2 border-lime pl-2">
              LOCATION & HELP
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <a
                  href={siteConfig.googleMapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-lime transition-colors flex items-center gap-1 text-lime font-semibold"
                >
                  Get Google Maps Directions <ArrowUpRight className="w-3 h-3" />
                </a>
              </li>
              <li>
                <Link href="/faq" className="hover:text-lime transition-colors">
                  Frequently Asked Questions
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-lime transition-colors">
                  Contact Club Concierge
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-lime transition-colors">
                  Player Portal Sign In
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-neutral-300 text-neutral-600 transition-colors">
                  Staff Admin Access
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Copyright & Guarantee */}
      <div className="border-t border-neutral-900 py-6 px-4 text-center text-xs text-neutral-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-[11px]">
            <Award className="w-4 h-4 text-lime" />
            <span>Official Home of Padel in Faisalabad · All Rights Reserved</span>
          </div>

          <div className="text-[11px]">
            © {new Date().getFullYear()} <span className="text-white font-bold">THE PADEL RANGE</span>. Powered by Next.js & Supabase.
          </div>
        </div>
      </div>
    </footer>
  );
}
