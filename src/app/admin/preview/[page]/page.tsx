"use client";

import React, { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { 
  Eye, 
  Monitor, 
  Tablet, 
  Smartphone, 
  Send, 
  ChevronLeft, 
  Sparkles,
  ExternalLink
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useCMSStore } from "@/lib/cms/cms-store";

export default function DraftPreviewViewportPage() {
  const params = useParams();
  const pageSlug = params.page === "home" ? "" : params.page;
  const [device, setDevice] = useState<"desktop" | "tablet" | "mobile">("desktop");
  const { publishAllDrafts, pendingDraftsCount } = useCMSStore();

  const widthClasses = {
    desktop: "w-full",
    tablet: "w-[768px]",
    mobile: "w-[390px]",
  };

  return (
    <div className="min-h-screen bg-[#050505] flex flex-col">
      {/* Top Preview Control Bar */}
      <header className="sticky top-0 z-50 bg-[#121212] border-b border-neutral-800 p-3 sm:px-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link href="/admin/website/homepage">
            <Button size="sm" variant="ghost" className="text-xs text-neutral-400 hover:text-white px-2">
              <ChevronLeft className="w-4 h-4 mr-1" /> Exit Preview
            </Button>
          </Link>

          <div className="hidden sm:flex items-center gap-2 text-xs">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-white font-bold">DRAFT PREVIEW MODE</span>
            <span className="text-neutral-500">•</span>
            <span className="text-neutral-400 font-mono">/{pageSlug}</span>
          </div>
        </div>

        {/* Device Switcher */}
        <div className="flex items-center gap-1 bg-neutral-900 p-1 rounded-xl border border-neutral-800">
          <button
            onClick={() => setDevice("desktop")}
            className={`p-1.5 rounded-lg transition-colors ${
              device === "desktop" ? "bg-lime text-black font-bold" : "text-neutral-400 hover:text-white"
            }`}
            title="Desktop View"
          >
            <Monitor className="w-4 h-4" />
          </button>
          <button
            onClick={() => setDevice("tablet")}
            className={`p-1.5 rounded-lg transition-colors ${
              device === "tablet" ? "bg-lime text-black font-bold" : "text-neutral-400 hover:text-white"
            }`}
            title="Tablet View"
          >
            <Tablet className="w-4 h-4" />
          </button>
          <button
            onClick={() => setDevice("mobile")}
            className={`p-1.5 rounded-lg transition-colors ${
              device === "mobile" ? "bg-lime text-black font-bold" : "text-neutral-400 hover:text-white"
            }`}
            title="Mobile View"
          >
            <Smartphone className="w-4 h-4" />
          </button>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            onClick={() => {
              publishAllDrafts();
              alert("Published successfully!");
            }}
            className="bg-lime text-black font-black text-xs shadow-neon-sm"
          >
            <Send className="w-3.5 h-3.5 mr-1" /> Publish Live
          </Button>
        </div>
      </header>

      {/* Frame Viewport Container */}
      <div className="flex-1 p-4 sm:p-8 flex items-center justify-center overflow-auto bg-[#080808]">
        <div
          className={`${widthClasses[device]} transition-all duration-300 rounded-2xl overflow-hidden border-2 border-neutral-800 shadow-2xl bg-black min-h-[85vh] flex flex-col`}
        >
          {/* Mock Browser URL Bar */}
          <div className="bg-[#181818] p-2.5 px-4 border-b border-neutral-800 flex items-center gap-3 text-xs text-neutral-400 font-mono">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
            </div>
            <div className="flex-1 bg-neutral-900 px-3 py-1 rounded-lg border border-neutral-800 truncate text-neutral-300">
              https://thepadelrange.com/{pageSlug} <span className="text-lime font-bold">[DRAFT PREVIEW]</span>
            </div>
          </div>

          {/* Render Iframe of current route */}
          <iframe
            src={`/${pageSlug}`}
            className="w-full flex-1 min-h-[80vh] border-0"
            title="Draft Preview Frame"
          />
        </div>
      </div>
    </div>
  );
}
