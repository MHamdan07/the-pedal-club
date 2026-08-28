"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Gift, 
  Plus, 
  Edit2, 
  Trash2, 
  Crown, 
  Sparkles, 
  Sliders, 
  Save, 
  Check, 
  ShieldAlert,
  ArrowRight,
  Eye,
  Users
} from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/Button";
import { DEFAULT_LOYALTY_PROGRAM } from "@/lib/loyalty/loyalty-service";
import { LoyaltyProgram, LoyaltyTier } from "@/types";
import { LoyaltyCardVisual } from "@/components/loyalty/LoyaltyCardVisual";
import { MOCK_PLAYERS } from "@/lib/mock-data";

export default function AdminLoyaltyPage() {
  const [program, setProgram] = useState<LoyaltyProgram>(DEFAULT_LOYALTY_PROGRAM);
  const [isEditingTier, setIsEditingTier] = useState<LoyaltyTier | null>(null);
  const [isAddingTier, setIsAddingTier] = useState(false);

  // Form states for new tier
  const [gamesRequired, setGamesRequired] = useState(20);
  const [tierTitle, setTierTitle] = useState("TIER 4 — 20 GAMES");
  const [rewardSummary, setRewardSummary] = useState("1 FREE HOUR + 2 FREE DRINKS");
  const [badgeIcon, setBadgeIcon] = useState("Crown");

  const handleSaveTier = (e: React.FormEvent) => {
    e.preventDefault();
    if (isEditingTier) {
      setProgram((prev) => ({
        ...prev,
        tiers: prev.tiers.map((t) =>
          t.id === isEditingTier.id
            ? {
                ...t,
                gamesRequired: Number(gamesRequired),
                title: tierTitle,
                rewardSummary,
                badgeIcon,
              }
            : t
        ),
      }));
      setIsEditingTier(null);
    } else if (isAddingTier) {
      const newTier: LoyaltyTier = {
        id: `tier_${Date.now()}`,
        programId: program.id,
        gamesRequired: Number(gamesRequired),
        title: tierTitle,
        rewardSummary,
        badgeIcon,
        sortOrder: program.tiers.length + 1,
        isActive: true,
        rewards: [
          {
            id: `rew_${Date.now()}`,
            tierId: `tier_${Date.now()}`,
            rewardType: "CUSTOM",
            title: rewardSummary,
            description: "Custom monthly milestone reward.",
            valueText: "Club Reward",
            status: "ACTIVE",
          },
        ],
      };
      setProgram((prev) => ({
        ...prev,
        tiers: [...prev.tiers, newTier],
      }));
      setIsAddingTier(false);
    }
  };

  const handleDeleteTier = (id: string) => {
    if (confirm("Delete this loyalty tier milestone?")) {
      setProgram((prev) => ({
        ...prev,
        tiers: prev.tiers.filter((t) => t.id !== id),
      }));
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-neutral-800">
          <div>
            <div className="text-xs text-lime font-bold uppercase tracking-widest flex items-center gap-1.5">
              <Gift className="w-4 h-4 text-lime" />
              MONTHLY VERIFIED MATCH REWARDS
            </div>
            <h1 className="font-athletic text-3xl sm:text-4xl text-white">
              LOYALTY PROGRAM & TIERS
            </h1>
            <p className="text-xs text-neutral-400">
              Manage milestone game thresholds and unlimited reward tiers. Verified completed match results automatically increment player monthly counts.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Link href="/admin/loyalty/editor">
              <Button size="sm" className="bg-lime text-black font-extrabold text-xs shadow-neon-sm flex items-center gap-1">
                <Edit2 className="w-3.5 h-3.5" /> VISUAL CARD EDITOR
              </Button>
            </Link>
          </div>
        </div>

        {/* Add / Edit Tier Box */}
        {(isEditingTier || isAddingTier) && (
          <div className="rounded-3xl bg-[#121212] border border-lime/40 p-6 sm:p-8 shadow-2xl space-y-6">
            <h3 className="font-athletic text-xl text-white">
              {isEditingTier ? `EDIT TIER: ${isEditingTier.title}` : "ADD NEW LOYALTY TIER MILESTONE"}
            </h3>

            <form onSubmit={handleSaveTier} className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-neutral-300 uppercase">Games Required in Month</label>
                <input
                  type="number"
                  value={gamesRequired}
                  onChange={(e) => setGamesRequired(Number(e.target.value))}
                  required
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-3.5 py-2.5 text-white font-mono"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-neutral-300 uppercase">Tier Title</label>
                <input
                  type="text"
                  value={tierTitle}
                  onChange={(e) => setTierTitle(e.target.value)}
                  placeholder="e.g. TIER 4 — 20 GAMES"
                  required
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-3.5 py-2.5 text-white"
                />
              </div>

              <div className="sm:col-span-2 space-y-1">
                <label className="font-bold text-neutral-300 uppercase">Reward Summary Text</label>
                <input
                  type="text"
                  value={rewardSummary}
                  onChange={(e) => setRewardSummary(e.target.value)}
                  placeholder="e.g. 1 FREE HOUR + 50% OFF VOUCHER"
                  required
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-3.5 py-2.5 text-white"
                />
              </div>

              <div className="sm:col-span-2 pt-2 flex items-center justify-end gap-2">
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    setIsEditingTier(null);
                    setIsAddingTier(false);
                  }}
                >
                  Cancel
                </Button>
                <Button type="submit" size="sm" className="bg-lime text-black font-bold">
                  Save Tier
                </Button>
              </div>
            </form>
          </div>
        )}

        {/* Tiers List */}
        <div className="rounded-3xl bg-[#121212] border border-neutral-800 p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-athletic text-2xl text-white">ACTIVE LOYALTY TIERS</h3>
            <Button
              size="sm"
              variant="secondary"
              onClick={() => {
                setIsEditingTier(null);
                setGamesRequired(program.tiers.length * 5 + 5);
                setTierTitle(`TIER ${program.tiers.length + 1} MILESTONE`);
                setRewardSummary("1 FREE HOUR");
                setIsAddingTier(true);
              }}
              className="text-xs text-lime border-lime/30"
            >
              <Plus className="w-3.5 h-3.5 mr-1" /> Add Unlimited Tier
            </Button>
          </div>

          <div className="space-y-3">
            {program.tiers.map((tier) => (
              <div
                key={tier.id}
                className="p-4 rounded-2xl bg-neutral-900 border border-neutral-800 flex items-center justify-between text-xs"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-lime/10 border border-lime/30 text-lime flex items-center justify-center font-athletic text-lg font-black">
                    {tier.gamesRequired}
                  </div>
                  <div>
                    <div className="font-bold text-white text-sm font-athletic">{tier.title}</div>
                    <div className="text-lime font-medium mt-0.5">🎁 {tier.rewardSummary}</div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      setIsEditingTier(tier);
                      setGamesRequired(tier.gamesRequired);
                      setTierTitle(tier.title);
                      setRewardSummary(tier.rewardSummary);
                      setBadgeIcon(tier.badgeIcon);
                      setIsAddingTier(false);
                    }}
                    className="p-2 rounded-lg bg-neutral-950 text-lime hover:bg-neutral-800"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleDeleteTier(tier.id)}
                    className="p-2 rounded-lg bg-neutral-950 text-red-400 hover:bg-neutral-800"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Player Progress Oversight */}
        <div className="rounded-3xl bg-[#121212] border border-neutral-800 p-6 sm:p-8 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-neutral-800">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-lime" />
              <h3 className="font-athletic text-xl text-white">AUGUST 2026 PLAYER PROGRESS</h3>
            </div>
            <span className="text-xs text-neutral-400 font-mono">Live Roster</span>
          </div>

          <div className="divide-y divide-neutral-800 text-xs">
            {MOCK_PLAYERS.map((player, idx) => {
              const count = 8 + (idx % 8);
              return (
                <div key={player.id} className="py-3 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-neutral-800 flex items-center justify-center font-athletic font-bold text-lime">
                      {player.name.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <span className="font-bold text-white">{player.name}</span>
                      <span className="text-neutral-500 ml-2 font-mono">@{player.username}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="font-mono font-bold text-lime">{count} Games Played</span>
                    <span className="text-[10px] bg-lime/10 text-lime px-2.5 py-1 rounded-md border border-lime/20 font-bold">
                      {count >= 15 ? "Tier 3 Unlocked" : count >= 12 ? "Tier 2 Unlocked" : count >= 10 ? "Tier 1 Unlocked" : "In Progress"}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </AdminLayout>
  );
}
