"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  Globe, 
  Layers, 
  FileText, 
  Compass, 
  Image as ImageIcon, 
  Megaphone, 
  Trophy, 
  Users, 
  Sparkles, 
  ShoppingBag, 
  Newspaper, 
  HelpCircle, 
  Search, 
  Sliders, 
  Send, 
  History, 
  Lock, 
  Menu, 
  X, 
  ExternalLink,
  Flame,
  CheckCircle2,
  Gift,
  ShieldCheck,
  Edit3,
  Calendar,
  Grid
} from "lucide-react";
import { useCMSStore } from "@/lib/cms/cms-store";

interface AdminLayoutProps {
  children: React.ReactNode;
}

export function AdminLayout({ children }: AdminLayoutProps) {
  const pathname = usePathname();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const { pendingDraftsCount, featureFlags } = useCMSStore();

  const navSections = [
    {
      group: "MAIN",
      items: [
        { title: "Dashboard", href: "/admin", icon: LayoutDashboard },
      ],
    },
    {
      group: "MATCHES & FIXTURES",
      items: [
        { title: "All Matches & Disputes", href: "/admin/matches", icon: CheckCircle2, badge: "3 Open" },
        { title: "Match Share Template", href: "/admin/match-template", icon: Edit3 },
        { title: "Courts Management", href: "/admin/courts", icon: Grid },
      ],
    },
    {
      group: "PLAYERS & RATINGS",
      items: [
        { title: "Players & Profiles", href: "/admin/players", icon: Users },
        { title: "Match Rating Levels", href: "/admin/match-levels", icon: Sliders },
        { title: "Padel Ladder", href: "/admin/ladder", icon: Trophy },
        { title: "Official Rankings", href: "/admin/rankings", icon: Flame },
      ],
    },
    {
      group: "LOYALTY PROGRAM",
      items: [
        { title: "Loyalty Overview & Tiers", href: "/admin/loyalty", icon: Gift },
        { title: "Visual Card Editor", href: "/admin/loyalty/editor", icon: Edit3 },
      ],
    },
    {
      group: "WEBSITE CMS",
      items: [
        { title: "Website Overview", href: "/admin/website", icon: Globe },
        { title: "Homepage Editor", href: "/admin/website/homepage", icon: Layers, badge: pendingDraftsCount > 0 ? `${pendingDraftsCount} Draft` : undefined },
        { title: "Page Manager", href: "/admin/pages", icon: FileText },
        { title: "Navigation Menu", href: "/admin/navigation", icon: Compass },
        { title: "Media Library", href: "/admin/media", icon: ImageIcon },
        { title: "Announcements", href: "/admin/announcements", icon: Megaphone },
        { title: "Publish Center", href: "/admin/publish", icon: Send, badge: pendingDraftsCount > 0 ? "Pending" : undefined },
      ],
    },
    {
      group: "COMMERCE & PROGRAMS",
      items: [
        { title: "Coaching Sessions", href: "/admin/coaching", icon: Sparkles },
        { title: "Events & Tourneys", href: "/admin/events", icon: Trophy },
        { title: "Membership Plans", href: "/admin/membership", icon: ShieldCheck },
        { title: "Pro Shop & Stock", href: "/admin/shop", icon: ShoppingBag },
        { title: "Club News & Blog", href: "/admin/news", icon: Newspaper },
        { title: "FAQ Manager", href: "/admin/faq", icon: HelpCircle },
      ],
    },
    {
      group: "GOVERNANCE & SYSTEM",
      items: [
        { title: "Global SEO", href: "/admin/seo", icon: Search },
        { title: "Users & RBAC", href: "/admin/users", icon: Lock },
        { title: "Audit Logs", href: "/admin/audit-logs", icon: History },
        { title: "Feature Flags", href: "/admin/settings/features", icon: Sliders, badge: featureFlags.maintenanceMode ? "MAINT" : undefined },
        { title: "Club Settings", href: "/admin/settings", icon: Sliders },
      ],
    },
  ];

  const isActive = (href: string) => {
    if (href === "/admin") return pathname === "/admin";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-[#0E0E0E] border-r border-neutral-800 text-offwhite select-none">
      {/* Brand Header */}
      <div className="p-5 border-b border-neutral-800/80 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-lime text-black font-athletic text-2xl font-black flex items-center justify-center shadow-neon-sm">
            TPR
          </div>
          <div>
            <div className="font-athletic text-lg text-white tracking-wider flex items-center gap-1.5">
              THE PADEL RANGE
            </div>
            <div className="text-[10px] text-lime font-bold uppercase tracking-widest flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-lime animate-pulse" />
              MATCH-FIRST CLUB PORTAL
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tree */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6 text-xs scrollbar-thin scrollbar-thumb-neutral-800">
        {navSections.map((sec) => (
          <div key={sec.group} className="space-y-1">
            <div className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider px-3 mb-1.5">
              {sec.group}
            </div>
            {sec.items.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileSidebarOpen(false)}
                  className={`flex items-center justify-between px-3 py-2 rounded-xl transition-all font-medium ${
                    active
                      ? "bg-lime text-black font-extrabold shadow-neon-sm"
                      : "text-neutral-300 hover:text-white hover:bg-neutral-900"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className={`w-4 h-4 ${active ? "text-black" : "text-neutral-400"}`} />
                    <span className="tracking-wide">{item.title}</span>
                  </div>
                  {item.badge && (
                    <span
                      className={`text-[9px] px-1.5 py-0.5 rounded font-bold uppercase tracking-wider ${
                        active
                          ? "bg-black text-lime"
                          : "bg-lime/20 text-lime border border-lime/30"
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        ))}
      </div>

      {/* Bottom Profile & Live View Bar */}
      <div className="p-4 border-t border-neutral-800/80 bg-neutral-950/60 space-y-2">
        <Link
          href="/"
          target="_blank"
          className="flex items-center justify-between p-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-lime hover:border-lime/40 transition-all text-xs"
        >
          <div className="flex items-center gap-2">
            <Globe className="w-3.5 h-3.5 text-lime" />
            <span>View Live Website</span>
          </div>
          <ExternalLink className="w-3.5 h-3.5 text-neutral-500" />
        </Link>

        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-lime text-black font-bold font-athletic flex items-center justify-center text-sm">
              MA
            </div>
            <div>
              <div className="text-xs font-bold text-white leading-none">Muhammad Ali</div>
              <div className="text-[10px] text-lime font-medium">Super Admin</div>
            </div>
          </div>
          <span className="text-[10px] bg-red-500/20 text-red-400 px-2 py-0.5 rounded font-bold uppercase">
            LIVE
          </span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#080808] flex">
      {/* Desktop Sticky Sidebar */}
      <aside className="hidden lg:block w-72 h-screen sticky top-0 flex-shrink-0">
        <SidebarContent />
      </aside>

      {/* Mobile Drawer */}
      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => setMobileSidebarOpen(false)}
          />
          <div className="relative z-10 w-80 max-w-[85vw] h-full shadow-2xl">
            <SidebarContent />
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-x-hidden">
        {/* Mobile Header Bar */}
        <header className="lg:hidden sticky top-0 z-40 bg-[#0E0E0E] border-b border-neutral-800 p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileSidebarOpen(true)}
              className="p-2 rounded-lg bg-neutral-900 text-white border border-neutral-800"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="font-athletic text-lg text-white">THE PADEL RANGE CMS</div>
          </div>
          <Link href="/" target="_blank" className="p-2 text-lime">
            <ExternalLink className="w-4 h-4" />
          </Link>
        </header>

        <main className="flex-1 p-4 sm:p-8 lg:p-10 max-w-7xl w-full mx-auto space-y-8">
          {children}
        </main>
      </div>
    </div>
  );
}
