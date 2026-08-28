"use client";

import React from "react";
import Link from "next/link";
import { 
  Globe, 
  Layers, 
  FileText, 
  Compass, 
  Image as ImageIcon, 
  Megaphone, 
  Send, 
  Eye, 
  ArrowRight,
  Sparkles,
  ShieldCheck
} from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { useCMSStore } from "@/lib/cms/cms-store";
import { Button } from "@/components/ui/Button";

export default function WebsiteCMSOverviewPage() {
  const { pendingDraftsCount, pages, homepageSections, announcements } = useCMSStore();

  const hubs = [
    {
      title: "Homepage Editor",
      desc: "Customize Hero headlines, reorder 10 sections, toggle visibility, and update background media.",
      href: "/admin/website/homepage",
      icon: Layers,
      stats: `${homepageSections.length} Sections · ${pendingDraftsCount} Draft Changes`,
      badge: pendingDraftsCount > 0 ? "Changes Pending" : "Up to Date",
    },
    {
      title: "Page Manager",
      desc: "Manage content, SEO titles, metadata, and revision histories across all 13 club pages.",
      href: "/admin/pages",
      icon: FileText,
      stats: `${pages.length} Pages Managed`,
      badge: "All Live",
    },
    {
      title: "Navigation & Menus",
      desc: "Add header navigation items, build multi-level dropdowns, and configure footer links.",
      href: "/admin/navigation",
      icon: Compass,
      stats: "Header & Footer Trees",
      badge: "Active",
    },
    {
      title: "Media Library",
      desc: "Organize court photos, Coach Sajjad imagery, tournament assets, and logos into folders.",
      href: "/admin/media",
      icon: ImageIcon,
      stats: "8 Categorized Folders",
      badge: "Cloud Ready",
    },
    {
      title: "Announcement Banners",
      desc: "Schedule tournament banners, Ramadan hours alerts, and temporary maintenance notices.",
      href: "/admin/announcements",
      icon: Megaphone,
      stats: `${announcements.filter(a => a.isEnabled).length} Active Banners`,
      badge: "Live on Site",
    },
    {
      title: "Publish Center",
      desc: "Review side-by-side drafts vs. published content diffs before releasing to the live public site.",
      href: "/admin/publish",
      icon: Send,
      stats: `${pendingDraftsCount} Drafts Awaiting Publish`,
      badge: pendingDraftsCount > 0 ? "Review Required" : "Synced",
    },
  ];

  return (
    <AdminLayout>
      <div className="space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-lime font-bold text-xs uppercase tracking-widest mb-1">
              <Globe className="w-3.5 h-3.5" />
              WEBSITE CMS & CONTENT ENGINE
            </div>
            <h1 className="font-athletic text-3xl sm:text-5xl text-white tracking-tight">
              WEBSITE <span className="text-lime">MANAGEMENT HUB</span>
            </h1>
            <p className="text-xs sm:text-sm text-neutral-400 max-w-xl">
              Control the copy, photography, navigation, and layout across the entire public platform.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link href="/" target="_blank">
              <Button variant="secondary" size="sm" className="text-xs">
                <Eye className="w-3.5 h-3.5 mr-1 text-lime" /> View Live Site
              </Button>
            </Link>
          </div>
        </div>

        {/* CMS Modules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {hubs.map((hub) => {
            const Icon = hub.icon;
            return (
              <Link
                key={hub.title}
                href={hub.href}
                className="p-6 rounded-3xl bg-[#121212] border border-neutral-800 hover:border-lime/50 transition-all flex flex-col justify-between group shadow-xl"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-lime/10 border border-lime/20 text-lime flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider bg-neutral-900 border border-neutral-800 text-neutral-300">
                      {hub.badge}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-athletic text-2xl text-white group-hover:text-lime transition-colors">
                      {hub.title}
                    </h3>
                    <p className="text-xs text-neutral-400 mt-1 leading-relaxed">
                      {hub.desc}
                    </p>
                  </div>
                </div>

                <div className="pt-6 border-t border-neutral-800/80 mt-6 flex items-center justify-between text-xs">
                  <span className="text-neutral-500 font-medium">{hub.stats}</span>
                  <span className="text-lime font-bold group-hover:translate-x-1 transition-transform flex items-center gap-1">
                    Manage <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

      </div>
    </AdminLayout>
  );
}
