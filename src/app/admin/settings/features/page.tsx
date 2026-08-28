"use client";

import React, { useState } from "react";
import { 
  Sliders, 
  ShieldCheck, 
  AlertTriangle, 
  CheckCircle2, 
  Eye, 
  EyeOff, 
  Sparkles 
} from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { useCMSStore } from "@/lib/cms/cms-store";
import { FeatureFlagConfig } from "@/lib/cms/types";

export default function FeatureFlagsPage() {
  const { featureFlags, toggleFeature } = useCMSStore();
  const [successToast, setSuccessToast] = useState<string | null>(null);

  const handleToggle = (key: keyof FeatureFlagConfig) => {
    const nextVal = !featureFlags[key];
    toggleFeature(key, nextVal);
    setSuccessToast(`Feature "${key}" switched ${nextVal ? "ON" : "OFF"}. Public site updated.`);
    setTimeout(() => setSuccessToast(null), 3000);
  };

  const featureMetadata: { key: keyof FeatureFlagConfig; label: string; desc: string; category: string }[] = [
    { key: "createMatch", label: "Create a Match Wizard", desc: "Allows players to propose matches, select date/time/court, and generate shareable cards.", category: "Match Platform" },
    { key: "openMatches", label: "Open Matches Discovery", desc: "Public listing of matches with open player slots available for joining.", category: "Match Platform" },
    { key: "playerProfiles", label: "Player Profiles & Ratings", desc: "Individual verified player profiles, Elo rating calculation, and level badges.", category: "Match Platform" },
    { key: "ladder", label: "Padel Ladder & Standings", desc: "Official club ladder standings updated automatically from verified match results.", category: "Competition" },
    { key: "beginnerDivision", label: "Beginner Division", desc: "Controls visibility of the Beginner competitive ladder tier.", category: "Competition" },
    { key: "intermediateDivision", label: "Intermediate Division", desc: "Controls visibility of the Intermediate competitive ladder tier.", category: "Competition" },
    { key: "rankings", label: "Public Leaderboard", desc: "Public ranking tables, trend indicators, and point breakdowns.", category: "Competition" },
    { key: "loyaltyProgram", label: "Monthly Loyalty Rewards", desc: "Monthly game count tracking (+1 game per verified match) and milestone rewards.", category: "Rewards" },
    { key: "coaching", label: "Coaching Academy", desc: "Shows Coach Sajjad masterclass and clinic session packages.", category: "Training" },
    { key: "events", label: "Club Events", desc: "Public events calendar, social evenings, and exhibition matches.", category: "Events" },
    { key: "tournaments", label: "Tournament Registration & Brackets", desc: "Knockout cup registration, prize pools, and live tournament brackets.", category: "Events" },
    { key: "membership", label: "Membership Plans", desc: "Exposes membership tiers, monthly/annual pricing, and VIP benefits.", category: "Business" },
    { key: "shop", label: "SportEQ Pro Shop", desc: "Online merchandise catalogue, racket specs, and shopping cart.", category: "Business" },
    { key: "news", label: "Club News & Articles", desc: "Public blog, announcements, and tournament recaps.", category: "Content" },
    { key: "gallery", label: "Photo Gallery", desc: "High-resolution club atmosphere, court lighting, and match photo grid.", category: "Content" },
    { key: "maintenanceMode", label: "Global Maintenance Mode", desc: "When ON, shows maintenance splash screen on public website while keeping admin active.", category: "System" },
  ];

  return (
    <AdminLayout>
      <div className="space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-lime font-bold text-xs uppercase tracking-widest mb-1">
              <Sliders className="w-3.5 h-3.5" />
              SYSTEM FEATURE TOGGLES (PHASE 1 MATCH-FIRST)
            </div>
            <h1 className="font-athletic text-3xl sm:text-5xl text-white tracking-tight">
              FEATURE <span className="text-lime">FLAGS</span>
            </h1>
            <p className="text-xs sm:text-sm text-neutral-400 max-w-xl">
              Enable or disable platform modules instantly without deleting underlying match or player data.
            </p>
          </div>
        </div>

        {/* Toast */}
        {successToast && (
          <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 flex items-center gap-3 animate-in fade-in">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <span className="text-xs font-semibold">{successToast}</span>
          </div>
        )}

        {/* Maintenance Mode Callout */}
        <div
          className={`p-6 rounded-3xl border transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl ${
            featureFlags.maintenanceMode
              ? "bg-red-500/10 border-red-500/50"
              : "bg-[#121212] border-neutral-800"
          }`}
        >
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <AlertTriangle className={`w-5 h-5 ${featureFlags.maintenanceMode ? "text-red-400" : "text-amber-400"}`} />
              <h3 className="font-athletic text-2xl text-white">GLOBAL MAINTENANCE MODE</h3>
            </div>
            <p className="text-xs text-neutral-400 max-w-lg">
              When switched ON, visitors see a sleek maintenance banner while the admin portal remains fully operational.
            </p>
          </div>

          <button
            onClick={() => handleToggle("maintenanceMode")}
            className={`px-6 py-2.5 rounded-xl font-athletic text-xs font-black tracking-wider transition-all ${
              featureFlags.maintenanceMode
                ? "bg-red-500 text-white shadow-lg"
                : "bg-neutral-800 text-neutral-300 hover:text-white"
            }`}
          >
            {featureFlags.maintenanceMode ? "● MAINTENANCE ACTIVE" : "MAINTENANCE OFF"}
          </button>
        </div>

        {/* Feature Switches Grid */}
        <div className="rounded-3xl bg-[#121212] border border-neutral-800 p-6 sm:p-8 space-y-4 shadow-2xl">
          <h2 className="font-athletic text-2xl text-white">MODULAR FEATURE CONTROLS</h2>

          <div className="divide-y divide-neutral-800/80 text-xs">
            {featureMetadata
              .filter((f) => f.key !== "maintenanceMode")
              .map((feat) => {
                const isEnabled = featureFlags[feat.key];
                return (
                  <div
                    key={feat.key}
                    className="py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1 max-w-lg">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-white text-sm">{feat.label}</span>
                        <span className="text-[10px] bg-neutral-900 border border-neutral-800 text-neutral-400 px-2 py-0.5 rounded uppercase">
                          {feat.category}
                        </span>
                      </div>
                      <p className="text-neutral-400 text-xs leading-relaxed">{feat.desc}</p>
                    </div>

                    <button
                      onClick={() => handleToggle(feat.key)}
                      className={`px-5 py-2 rounded-xl font-athletic text-xs font-black tracking-wider transition-all flex items-center gap-2 ${
                        isEnabled
                          ? "bg-lime text-black shadow-neon-sm"
                          : "bg-neutral-800 text-neutral-400 hover:text-white"
                      }`}
                    >
                      <span
                        className={`w-2 h-2 rounded-full ${
                          isEnabled ? "bg-black" : "bg-neutral-500"
                        }`}
                      />
                      {isEnabled ? "FEATURE ON" : "FEATURE OFF"}
                    </button>
                  </div>
                );
              })}
          </div>
        </div>

      </div>
    </AdminLayout>
  );
}
