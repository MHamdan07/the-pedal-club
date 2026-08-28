"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Edit3, 
  Eye, 
  Save, 
  Send, 
  Check, 
  ChevronLeft, 
  Sparkles,
  Sliders,
  Gift
} from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/Button";
import { DEFAULT_LOYALTY_PROGRAM } from "@/lib/loyalty/loyalty-service";
import { LoyaltyProgram } from "@/types";
import { LoyaltyCardVisual } from "@/components/loyalty/LoyaltyCardVisual";

export default function LoyaltyVisualEditorPage() {
  const [program, setProgram] = useState<LoyaltyProgram>(DEFAULT_LOYALTY_PROGRAM);
  const [title, setTitle] = useState(program.title);
  const [subtitle, setSubtitle] = useState(program.subtitle);
  const [description, setDescription] = useState(program.description);
  const [buttonText, setButtonText] = useState(program.buttonText);
  const [buttonUrl, setButtonUrl] = useState(program.buttonUrl);
  const [savedStatus, setSavedStatus] = useState<string | null>(null);

  const previewProgram: LoyaltyProgram = {
    ...program,
    title,
    subtitle,
    description,
    buttonText,
    buttonUrl,
  };

  const handlePublish = () => {
    setProgram(previewProgram);
    setSavedStatus("Loyalty Card changes published live!");
    setTimeout(() => setSavedStatus(null), 2500);
  };

  return (
    <AdminLayout>
      <div className="space-y-8">
        
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-neutral-800">
          <div className="flex items-center gap-3">
            <Link
              href="/admin/loyalty"
              className="p-2 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white"
            >
              <ChevronLeft className="w-5 h-5" />
            </Link>
            <div>
              <div className="text-xs text-lime font-bold uppercase tracking-widest flex items-center gap-1.5">
                <Edit3 className="w-4 h-4 text-lime" />
                CONTROLLED VISUAL BUILDER
              </div>
              <h1 className="font-athletic text-3xl sm:text-4xl text-white">
                LOYALTY CARD VISUAL EDITOR
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              size="sm"
              onClick={handlePublish}
              className="bg-lime text-black font-extrabold text-xs shadow-neon-sm flex items-center gap-1.5"
            >
              <Send className="w-3.5 h-3.5" /> PUBLISH CARD
            </Button>
          </div>
        </div>

        {savedStatus && (
          <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold flex items-center gap-2">
            <Check className="w-4 h-4" /> {savedStatus}
          </div>
        )}

        {/* 2-Column Split: Content Editor (Left) vs Live Preview (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left 5 Columns: Controlled Fields */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-[#121212] border border-neutral-800 p-6 space-y-4 text-xs">
              <div className="flex items-center justify-between pb-2 border-b border-neutral-800">
                <h3 className="font-athletic text-xl text-white">CARD CONTENT CONTROLS</h3>
                <span className="text-[10px] text-neutral-400 font-mono">Brand Locked</span>
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-neutral-300 uppercase">Card Program Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-3.5 py-2.5 text-white"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-neutral-300 uppercase">Subtitle Tagline</label>
                <input
                  type="text"
                  value={subtitle}
                  onChange={(e) => setSubtitle(e.target.value)}
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-3.5 py-2.5 text-white"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-neutral-300 uppercase">Description Text</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-xl p-3 text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="font-bold text-neutral-300 uppercase">Button Label</label>
                  <input
                    type="text"
                    value={buttonText}
                    onChange={(e) => setButtonText(e.target.value)}
                    className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-3 py-2 text-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold text-neutral-300 uppercase">Button Link</label>
                  <input
                    type="text"
                    value={buttonUrl}
                    onChange={(e) => setButtonUrl(e.target.value)}
                    className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-3 py-2 text-white"
                  />
                </div>
              </div>

            </div>
          </div>

          {/* Right 7 Columns: Live Preview */}
          <div className="lg:col-span-7 space-y-4 sticky top-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-lime font-bold text-xs uppercase tracking-widest">
                <Eye className="w-4 h-4" /> LIVE CARD PREVIEW
              </div>
              <span className="text-[10px] text-neutral-400">Renders as shown on player portal</span>
            </div>

            <LoyaltyCardVisual
              program={previewProgram}
              gamesPlayed={8}
              periodLabel="August 2026"
              isPreview={false}
            />
          </div>

        </div>

      </div>
    </AdminLayout>
  );
}
