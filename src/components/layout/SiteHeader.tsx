"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Menu, 
  X, 
  ShoppingBag, 
  ChevronDown, 
  Phone, 
  MapPin, 
  Calendar, 
  Trophy, 
  Sparkles, 
  User, 
  MessageCircle,
  ExternalLink,
  Plus,
  Users,
  Gift
} from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/site-config";
import { useCart } from "@/lib/store";
import { useCMSStore } from "@/lib/cms/cms-store";
import { useAuth } from "@/context/AuthContext";

export function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [playDropdownOpen, setPlayDropdownOpen] = useState(false);
  const [accountDropdownOpen, setAccountDropdownOpen] = useState(false);
  const pathname = usePathname();
  const { totalCount, setIsOpen: setCartOpen } = useCart();
  const { announcements, featureFlags } = useCMSStore();
  const { user, isAuthenticated, logout } = useAuth();

  const activeAnnouncement = announcements.find((a) => a.isEnabled);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setPlayDropdownOpen(false);
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <>
      {/* Top Dynamic Announcement Bar */}
      {activeAnnouncement ? (
        <div className="bg-lime text-black text-xs py-2 px-4 font-bold border-b border-lime/30 shadow-neon-sm">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 truncate">
              <span className="bg-black text-lime font-athletic text-[10px] px-2 py-0.5 rounded tracking-wider uppercase">
                {activeAnnouncement.badge}
              </span>
              <span className="truncate">{activeAnnouncement.title}</span>
            </div>
            <Link
              href={activeAnnouncement.linkUrl}
              className="text-black hover:underline uppercase text-[11px] font-black tracking-wider whitespace-nowrap flex items-center gap-1"
            >
              <span>{activeAnnouncement.linkText}</span>
              <ExternalLink className="w-3 h-3" />
            </Link>
          </div>
        </div>
      ) : (
        <div className="bg-[#050505] text-[11px] py-1.5 px-4 border-b border-neutral-800/80 text-neutral-400 font-medium">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5 text-white">
                <MapPin className="w-3.5 h-3.5 text-lime" />
                <span className="hidden sm:inline">{siteConfig.address}</span>
                <span className="sm:hidden">Canal Rd, Faisalabad</span>
              </span>
              <span className="hidden md:inline text-neutral-600">|</span>
              <span className="hidden md:flex items-center gap-1.5 text-lime font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                Championship Courts · Floodlit Daily Till 01:00 AM
              </span>
            </div>

            <div className="flex items-center gap-4">
              <a
                href={`tel:${siteConfig.phone}`}
                className="flex items-center gap-1 hover:text-lime transition-colors"
              >
                <Phone className="w-3 h-3 text-lime" />
                <span>{siteConfig.phoneDisplay}</span>
              </a>
              <a
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 text-lime hover:underline font-semibold"
              >
                <MessageCircle className="w-3 h-3" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Main Sticky Navbar */}
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          isScrolled
            ? "bg-[#0B0B0B]/95 backdrop-blur-md border-b border-neutral-800 shadow-2xl py-3"
            : "bg-[#0B0B0B] border-b border-neutral-800/50 py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          {/* Logo */}
          <Logo size="md" showTagline={true} />

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            <Link
              href="/"
              className={`px-3 py-1.5 text-xs xl:text-sm font-athletic tracking-wider uppercase transition-colors rounded-md ${
                isActive("/") && pathname === "/"
                  ? "text-lime bg-lime/10 font-bold"
                  : "text-neutral-300 hover:text-white hover:bg-neutral-800/50"
              }`}
            >
              Home
            </Link>

            {/* Play Dropdown */}
            {(featureFlags.createMatch || featureFlags.openMatches || featureFlags.ladder) && (
              <div
                className="relative"
                onMouseEnter={() => setPlayDropdownOpen(true)}
                onMouseLeave={() => setPlayDropdownOpen(false)}
              >
                <button
                  className={`px-3 py-1.5 text-xs xl:text-sm font-athletic tracking-wider uppercase transition-colors rounded-md flex items-center gap-1 ${
                    pathname.startsWith("/matches") ||
                    pathname.startsWith("/ladder") ||
                    pathname.startsWith("/rankings") ||
                    pathname.startsWith("/standings")
                      ? "text-lime bg-lime/10 font-bold"
                      : "text-neutral-300 hover:text-white hover:bg-neutral-800/50"
                  }`}
                >
                  Play <ChevronDown className="w-3.5 h-3.5 opacity-70" />
                </button>

                {/* Dropdown Menu */}
                {playDropdownOpen && (
                  <div className="absolute top-full left-0 w-64 pt-2 z-50">
                    <div className="bg-[#141414] border border-neutral-800 rounded-2xl shadow-2xl p-2 space-y-1">
                      {featureFlags.createMatch && (
                        <Link
                          href="/matches/create"
                          className="flex items-start gap-2.5 p-2.5 rounded-xl hover:bg-neutral-800/80 group transition-colors"
                        >
                          <div className="p-1.5 rounded-lg bg-lime/10 text-lime group-hover:bg-lime group-hover:text-black transition-colors">
                            <Plus className="w-4 h-4 stroke-[3]" />
                          </div>
                          <div>
                            <div className="text-xs font-bold text-white group-hover:text-lime">
                              CREATE A MATCH
                            </div>
                            <div className="text-[10px] text-neutral-400">
                              Generate instant WhatsApp card
                            </div>
                          </div>
                        </Link>
                      )}

                      {featureFlags.openMatches && (
                        <Link
                          href="/matches"
                          className="flex items-start gap-2.5 p-2.5 rounded-xl hover:bg-neutral-800/80 group transition-colors"
                        >
                          <div className="p-1.5 rounded-lg bg-lime/10 text-lime group-hover:bg-lime group-hover:text-black transition-colors">
                            <Users className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="text-xs font-bold text-white group-hover:text-lime">
                              OPEN MATCHES
                            </div>
                            <div className="text-[10px] text-neutral-400">
                              Browse & join available slots
                            </div>
                          </div>
                        </Link>
                      )}

                      {featureFlags.ladder && (
                        <Link
                          href="/ladder"
                          className="flex items-start gap-2.5 p-2.5 rounded-xl hover:bg-neutral-800/80 group transition-colors"
                        >
                          <div className="p-1.5 rounded-lg bg-lime/10 text-lime group-hover:bg-lime group-hover:text-black transition-colors">
                            <Trophy className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="text-xs font-bold text-white group-hover:text-lime">
                              PADEL LADDER
                            </div>
                            <div className="text-[10px] text-neutral-400">
                              Beginner & Intermediate leagues
                            </div>
                          </div>
                        </Link>
                      )}

                      {featureFlags.rankings && (
                        <Link
                          href="/rankings"
                          className="block px-3 py-2 text-xs font-semibold text-neutral-300 hover:text-lime hover:bg-neutral-800/50 rounded-lg"
                        >
                          Official Rankings
                        </Link>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}

            {featureFlags.coaching && (
              <Link
                href="/coaching"
                className={`px-3 py-1.5 text-xs xl:text-sm font-athletic tracking-wider uppercase transition-colors rounded-md ${
                  isActive("/coaching")
                    ? "text-lime bg-lime/10 font-bold"
                    : "text-neutral-300 hover:text-white hover:bg-neutral-800/50"
                }`}
              >
                Coaching
              </Link>
            )}

            {featureFlags.events && (
              <Link
                href="/events"
                className={`px-3 py-1.5 text-xs xl:text-sm font-athletic tracking-wider uppercase transition-colors rounded-md ${
                  isActive("/events")
                    ? "text-lime bg-lime/10 font-bold"
                    : "text-neutral-300 hover:text-white hover:bg-neutral-800/50"
                }`}
              >
                Events
              </Link>
            )}

            {featureFlags.tournaments && (
              <Link
                href="/events"
                className={`px-3 py-1.5 text-xs xl:text-sm font-athletic tracking-wider uppercase transition-colors rounded-md ${
                  isActive("/tournaments")
                    ? "text-lime bg-lime/10 font-bold"
                    : "text-neutral-300 hover:text-white hover:bg-neutral-800/50"
                }`}
              >
                Tournaments
              </Link>
            )}

            <Link
              href="/facilities"
              className={`px-3 py-1.5 text-xs xl:text-sm font-athletic tracking-wider uppercase transition-colors rounded-md ${
                isActive("/facilities")
                  ? "text-lime bg-lime/10 font-bold"
                  : "text-neutral-300 hover:text-white hover:bg-neutral-800/50"
              }`}
            >
              Facilities
            </Link>

            {featureFlags.membership && (
              <Link
                href="/membership"
                className={`px-3 py-1.5 text-xs xl:text-sm font-athletic tracking-wider uppercase transition-colors rounded-md ${
                  isActive("/membership")
                    ? "text-lime bg-lime/10 font-bold"
                    : "text-neutral-300 hover:text-white hover:bg-neutral-800/50"
                }`}
              >
                Membership
              </Link>
            )}

            <Link
              href="/about"
              className={`px-3 py-1.5 text-xs xl:text-sm font-athletic tracking-wider uppercase transition-colors rounded-md ${
                isActive("/about")
                  ? "text-lime bg-lime/10 font-bold"
                  : "text-neutral-300 hover:text-white hover:bg-neutral-800/50"
              }`}
            >
              About
            </Link>

            {featureFlags.shop && (
              <Link
                href="/shop"
                className={`px-3 py-1.5 text-xs xl:text-sm font-athletic tracking-wider uppercase transition-colors rounded-md ${
                  isActive("/shop")
                    ? "text-lime bg-lime/10 font-bold"
                    : "text-neutral-300 hover:text-white hover:bg-neutral-800/50"
                }`}
              >
                Shop
              </Link>
            )}
          </nav>

          {/* Action CTAs */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Cart Button */}
            {featureFlags.shop && (
              <button
                onClick={() => setCartOpen(true)}
                className="relative p-2.5 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-lime hover:border-lime/40 transition-colors"
                aria-label="Open Cart"
              >
                <ShoppingBag className="w-4 h-4" />
                {totalCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-lime text-black font-extrabold text-[10px] rounded-full flex items-center justify-center shadow-neon-sm">
                    {totalCount}
                  </span>
                )}
              </button>
            )}

            {/* Player Account Menu / Login */}
            {isAuthenticated && user ? (
              <div className="relative hidden sm:block">
                <button
                  onClick={() => setAccountDropdownOpen(!accountDropdownOpen)}
                  className="flex items-center gap-2 p-1.5 pr-3 rounded-xl bg-neutral-900 border border-neutral-800 hover:border-lime/50 transition-colors"
                >
                  <div className="w-7 h-7 rounded-lg bg-lime/20 text-lime font-athletic font-bold text-xs flex items-center justify-center border border-lime/40">
                    {user.avatarUrl && user.avatarUrl.length <= 4 ? user.avatarUrl : user.displayName.slice(0, 2).toUpperCase()}
                  </div>
                  <span className="text-xs font-bold text-white max-w-[90px] truncate">{user.displayName}</span>
                  <ChevronDown className="w-3.5 h-3.5 text-neutral-400" />
                </button>

                {accountDropdownOpen && (
                  <div 
                    className="absolute right-0 top-full mt-2 w-48 rounded-2xl bg-[#121212] border border-neutral-800 p-2 shadow-2xl z-50 space-y-1 font-athletic tracking-wider"
                    onMouseLeave={() => setAccountDropdownOpen(false)}
                  >
                    <Link
                      href="/dashboard"
                      onClick={() => setAccountDropdownOpen(false)}
                      className="block px-3 py-2 text-xs font-bold text-neutral-300 hover:text-lime hover:bg-neutral-800/60 rounded-xl"
                    >
                      PLAYER DASHBOARD
                    </Link>
                    <Link
                      href="/create-match"
                      onClick={() => setAccountDropdownOpen(false)}
                      className="block px-3 py-2 text-xs font-bold text-lime hover:bg-neutral-800/60 rounded-xl"
                    >
                      + CREATE MATCH
                    </Link>
                    <Link
                      href="/dashboard/matches"
                      onClick={() => setAccountDropdownOpen(false)}
                      className="block px-3 py-2 text-xs font-bold text-neutral-300 hover:text-lime hover:bg-neutral-800/60 rounded-xl"
                    >
                      MY MATCHES
                    </Link>
                    <Link
                      href="/dashboard/account"
                      onClick={() => setAccountDropdownOpen(false)}
                      className="block px-3 py-2 text-xs font-bold text-neutral-300 hover:text-lime hover:bg-neutral-800/60 rounded-xl"
                    >
                      MY ACCOUNT
                    </Link>
                    <button
                      onClick={() => {
                        setAccountDropdownOpen(false);
                        logout();
                      }}
                      className="w-full text-left px-3 py-2 text-xs font-bold text-red-400 hover:bg-red-950/40 rounded-xl border-t border-neutral-800 mt-1"
                    >
                      LOGOUT
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link href="/login" className="hidden sm:inline-block">
                <Button variant="ghost" size="sm" className="text-xs">
                  <User className="w-3.5 h-3.5 mr-1" /> LOGIN
                </Button>
              </Link>
            )}

            {/* Primary CTA: CREATE MATCH */}
            <Link href="/create-match">
              <Button
                variant="primary"
                size="sm"
                className="text-xs sm:text-sm px-4 sm:px-5 shadow-neon-sm font-extrabold flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5 stroke-[3]" /> CREATE MATCH
              </Button>
            </Link>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Slide Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden bg-[#0B0B0B]/98 backdrop-blur-xl flex flex-col pt-20 pb-8 px-6 overflow-y-auto">
          <div className="flex items-center justify-between pb-6 border-b border-neutral-800">
            <Logo size="md" />
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="flex-1 py-6 space-y-3 font-athletic text-xl">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-neutral-200 hover:text-lime border-b border-neutral-900"
            >
              Home
            </Link>

            <div className="py-2 border-b border-neutral-900 space-y-2">
              <div className="text-xs text-lime font-bold tracking-widest uppercase">PLAY & COMPETE</div>
              <div className="pl-3 space-y-2">
                <Link
                  href="/matches/create"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-white hover:text-lime text-lg font-bold"
                >
                  ⚡ Create a Match
                </Link>
                <Link
                  href="/matches"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-white hover:text-lime text-base"
                >
                  🎾 Open Matches
                </Link>
                <Link
                  href="/ladder"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-neutral-300 hover:text-lime text-base"
                >
                  🏆 Padel Ladder
                </Link>
                <Link
                  href="/rankings"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-neutral-400 hover:text-lime text-base"
                >
                  Official Rankings
                </Link>
              </div>
            </div>

            <Link
              href="/dashboard/loyalty"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-neutral-200 hover:text-lime border-b border-neutral-900"
            >
              🎁 Loyalty Rewards (Monthly)
            </Link>

            {featureFlags.coaching && (
              <Link
                href="/coaching"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 text-neutral-200 hover:text-lime border-b border-neutral-900"
              >
                Coaching & Coach Sajjad
              </Link>
            )}
            {featureFlags.events && (
              <Link
                href="/events"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 text-neutral-200 hover:text-lime border-b border-neutral-900"
              >
                Tournaments & Events
              </Link>
            )}
            <Link
              href="/facilities"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-neutral-200 hover:text-lime border-b border-neutral-900"
            >
              Courts & Facilities
            </Link>
            {featureFlags.membership && (
              <Link
                href="/membership"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 text-neutral-200 hover:text-lime border-b border-neutral-900"
              >
                Membership Plans
              </Link>
            )}
            {featureFlags.shop && (
              <Link
                href="/shop"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 text-neutral-200 hover:text-lime border-b border-neutral-900"
              >
                Pro Shop (SportEQ)
              </Link>
            )}
            <Link
              href="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-neutral-200 hover:text-lime border-b border-neutral-900"
            >
              About The Club
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-neutral-200 hover:text-lime border-b border-neutral-900"
            >
              Location & Contact
            </Link>
          </div>

          {/* Bottom Actions */}
          <div className="pt-4 border-t border-neutral-800 space-y-3">
            <Link href="/matches/create" onClick={() => setMobileMenuOpen(false)} className="block">
              <Button size="lg" className="w-full bg-lime text-black shadow-neon font-black font-athletic text-lg">
                CREATE A MATCH NOW
              </Button>
            </Link>
            <div className="grid grid-cols-2 gap-2">
              <Link href="/dashboard" onClick={() => setMobileMenuOpen(false)}>
                <Button variant="secondary" size="md" className="w-full text-xs">
                  PLAYER PORTAL
                </Button>
              </Link>
              <Link href="/admin" onClick={() => setMobileMenuOpen(false)}>
                <Button variant="ghost" size="md" className="w-full text-xs text-neutral-400">
                  ADMIN DASHBOARD
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
