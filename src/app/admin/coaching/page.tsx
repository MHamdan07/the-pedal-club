"use client";

import React, { useState } from "react";
import Image from "next/image";
import { 
  Sparkles, 
  Edit3, 
  Plus, 
  DollarSign, 
  Clock, 
  CheckCircle2, 
  User, 
  Eye, 
  ShieldCheck 
} from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { MOCK_COACHES, MOCK_COACHING_PACKAGES } from "@/lib/mock-data";
import { logAdminAction } from "@/lib/cms/audit-logger";

export default function CoachingAdminPage() {
  const [coaches, setCoaches] = useState(MOCK_COACHES);
  const [sessions, setSessions] = useState(MOCK_COACHING_PACKAGES);
  const [editingCoach, setEditingCoach] = useState<any>(null);
  const [coachForm, setCoachForm] = useState({
    name: "",
    title: "",
    bio: "",
    pricePerSession: 5000,
    originalPrice: 8000,
  });

  const openEditor = (c: any) => {
    setEditingCoach(c);
    setCoachForm({
      name: c.name,
      title: c.title,
      bio: c.bio,
      pricePerSession: c.pricePerSession,
      originalPrice: c.packageDeal?.originalPrice || 8000,
    });
  };

  const handleSaveCoach = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCoach) return;

    const updated = coaches.map((c) =>
      c.id === editingCoach.id
        ? {
            ...c,
            name: coachForm.name,
            title: coachForm.title,
            bio: coachForm.bio,
            pricePerSession: coachForm.pricePerSession,
            packageDeal: c.packageDeal
              ? {
                  ...c.packageDeal,
                  originalPrice: coachForm.originalPrice,
                  discountPrice: coachForm.pricePerSession,
                }
              : {
                  originalPrice: coachForm.originalPrice,
                  discountPrice: coachForm.pricePerSession,
                  description: "1-Hour 1-on-1 Session • Unlimited Balls • Court Hire Included",
                },
          }
        : c
    );

    setCoaches(updated);
    logAdminAction({
      action: `Updated Coach Sajjad coaching rates to PKR ${coachForm.pricePerSession} (Original: PKR ${coachForm.originalPrice})`,
      entity: "Coaching CMS",
    });
    setEditingCoach(null);
  };

  return (
    <AdminLayout>
      <div className="space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-lime font-bold text-xs uppercase tracking-widest mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              PROFESSIONAL COACHING ACADEMY
            </div>
            <h1 className="font-athletic text-3xl sm:text-5xl text-white tracking-tight">
              COACHING & <span className="text-lime">PACKAGES</span>
            </h1>
            <p className="text-xs sm:text-sm text-neutral-400 max-w-xl">
              Configure Coach Sajjad masterclass pricing, package deals, and clinic session types.
            </p>
          </div>
        </div>

        {/* Coach Sajjad Profile Card */}
        <div className="rounded-3xl bg-[#121212] border border-neutral-800 p-6 sm:p-8 space-y-6 shadow-2xl">
          <div className="flex items-center justify-between">
            <h2 className="font-athletic text-2xl text-white">OFFICIAL CLUB COACHES</h2>
            <span className="text-xs font-bold text-lime uppercase bg-lime/10 px-3 py-1 rounded-full border border-lime/20">
              ACTIVE ON WEBSITE
            </span>
          </div>

          <div className="space-y-6">
            {coaches.map((c) => (
              <div
                key={c.id}
                className="p-6 rounded-2xl bg-neutral-900 border border-neutral-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
              >
                <div className="flex items-center gap-5">
                  <div className="relative w-20 h-20 rounded-2xl overflow-hidden bg-black border border-lime shadow-neon-sm flex-shrink-0">
                    <Image src={c.image} alt={c.name} fill className="object-cover" />
                  </div>

                  <div className="space-y-1 text-xs">
                    <div className="font-athletic text-2xl text-white font-bold">{c.name}</div>
                    <div className="text-lime font-semibold uppercase">{c.title}</div>
                    <p className="text-neutral-400 max-w-md line-clamp-2 mt-1">{c.bio}</p>
                    <div className="text-neutral-500 pt-1">
                      {c.experienceYears} Years Experience · 5.0 ⭐ Rating
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-end md:items-center gap-4 w-full md:w-auto justify-between md:justify-end">
                  <div className="text-right">
                    <div className="text-xs text-neutral-500 line-through">
                      PKR {c.packageDeal?.originalPrice?.toLocaleString()}
                    </div>
                    <div className="font-athletic text-2xl text-lime font-black">
                      PKR {c.pricePerSession.toLocaleString()} <span className="text-xs text-white font-normal">/ Session</span>
                    </div>
                    <div className="text-[10px] text-emerald-400 font-bold uppercase">Rs. 3,000 SAVING DEAL</div>
                  </div>

                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => openEditor(c)}
                    className="text-xs bg-neutral-950 border-neutral-800 hover:border-lime"
                  >
                    <Edit3 className="w-3.5 h-3.5 mr-1 text-lime" /> Edit Package & Price
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Available Session Types */}
        <div className="rounded-3xl bg-[#121212] border border-neutral-800 p-6 sm:p-8 space-y-4 shadow-2xl">
          <h2 className="font-athletic text-2xl text-white">COACHING SESSION PACKAGES</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            {sessions.map((s) => (
              <div
                key={s.id}
                className="p-5 rounded-2xl bg-neutral-900 border border-neutral-800 space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-athletic text-lg text-white font-bold">{s.sessionType}</span>
                    <span className="font-bold text-lime">PKR {s.price.toLocaleString()}</span>
                  </div>
                  <div className="text-neutral-400">{s.description}</div>
                  <div className="text-[11px] text-neutral-500 font-medium">Duration: {s.durationMinutes} Minutes</div>
                </div>

                <div className="space-y-1 pt-2 border-t border-neutral-800">
                  {s.includes.map((inc) => (
                    <div key={inc} className="flex items-center gap-1.5 text-neutral-300 text-[11px]">
                      <CheckCircle2 className="w-3 h-3 text-lime" />
                      <span>{inc}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Edit Coach Modal */}
        {editingCoach && (
          <Modal
            isOpen={!!editingCoach}
            onClose={() => setEditingCoach(null)}
            title={`EDIT COACH: ${editingCoach.name.toUpperCase()}`}
            subtitle="Configure promotional pricing and biography."
          >
            <form onSubmit={handleSaveCoach} className="space-y-4 text-xs">
              <div>
                <label className="block text-neutral-300 font-semibold mb-1">Coach Name</label>
                <input
                  type="text"
                  required
                  value={coachForm.name}
                  onChange={(e) => setCoachForm({ ...coachForm, name: e.target.value })}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime"
                />
              </div>

              <div>
                <label className="block text-neutral-300 font-semibold mb-1">Title / Designation</label>
                <input
                  type="text"
                  value={coachForm.title}
                  onChange={(e) => setCoachForm({ ...coachForm, title: e.target.value })}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-neutral-300 font-semibold mb-1">Original Price (PKR)</label>
                  <input
                    type="number"
                    step={500}
                    value={coachForm.originalPrice}
                    onChange={(e) => setCoachForm({ ...coachForm, originalPrice: parseInt(e.target.value) || 0 })}
                    className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime"
                  />
                </div>

                <div>
                  <label className="block text-neutral-300 font-semibold mb-1">Promo Rate (PKR) *</label>
                  <input
                    type="number"
                    step={500}
                    required
                    value={coachForm.pricePerSession}
                    onChange={(e) => setCoachForm({ ...coachForm, pricePerSession: parseInt(e.target.value) || 0 })}
                    className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white font-athletic text-base focus:border-lime text-lime font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-neutral-300 font-semibold mb-1">Biography & Focus Areas</label>
                <textarea
                  rows={3}
                  value={coachForm.bio}
                  onChange={(e) => setCoachForm({ ...coachForm, bio: e.target.value })}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime"
                />
              </div>

              <Button type="submit" className="w-full bg-lime text-black font-extrabold mt-4">
                SAVE COACHING RATES
              </Button>
            </form>
          </Modal>
        )}

      </div>
    </AdminLayout>
  );
}
