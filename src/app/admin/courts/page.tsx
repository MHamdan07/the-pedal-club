"use client";

import React, { useState } from "react";
import Image from "next/image";
import { 
  Sliders, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle, 
  Edit3, 
  Clock, 
  DollarSign,
  ShieldCheck
} from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { MOCK_COURTS } from "@/lib/mock-data";
import { logAdminAction } from "@/lib/cms/audit-logger";

import { Court } from "@/types";

export default function CourtsAdminPage() {
  const [courts, setCourts] = useState<Court[]>(MOCK_COURTS);
  const [editingCourt, setEditingCourt] = useState<Court | null>(null);
  const [courtForm, setCourtForm] = useState<{
    name: string;
    hourlyRate: number;
    status: "AVAILABLE" | "MAINTENANCE" | "BOOKED";
    type: Court["type"];
  }>({
    name: "",
    hourlyRate: 4500,
    status: "AVAILABLE",
    type: "Panoramic Championship",
  });

  const openEditor = (c: any) => {
    setEditingCourt(c);
    setCourtForm({
      name: c.name,
      hourlyRate: c.hourlyRate,
      status: c.status,
      type: c.type,
    });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCourt) return;

    const updated = courts.map((c) =>
      c.id === editingCourt.id
        ? { ...c, ...courtForm }
        : c
    );

    setCourts(updated);
    logAdminAction({
      action: `Updated Court 0${editingCourt.number} (${courtForm.status}, PKR ${courtForm.hourlyRate}/hr)`,
      entity: "Court Management",
    });
    setEditingCourt(null);
  };

  const toggleCourtStatus = (id: string) => {
    const updated = courts.map((c) => {
      if (c.id === id) {
        const nextStatus = c.status === "AVAILABLE" ? "MAINTENANCE" : "AVAILABLE";
        logAdminAction({
          action: `Toggled Court 0${c.number} status to ${nextStatus}`,
          entity: "Court Management",
        });
        return { ...c, status: nextStatus as any };
      }
      return c;
    });
    setCourts(updated);
  };

  return (
    <AdminLayout>
      <div className="space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-lime font-bold text-xs uppercase tracking-widest mb-1">
              <Sliders className="w-3.5 h-3.5" />
              CHAMPIONSHIP COURTS INFRASTRUCTURE
            </div>
            <h1 className="font-athletic text-3xl sm:text-5xl text-white tracking-tight">
              COURTS & <span className="text-lime">PRICING MANAGER</span>
            </h1>
            <p className="text-xs sm:text-sm text-neutral-400 max-w-xl">
              Control court operating status, maintenance blockers, and hourly rental pricing.
            </p>
          </div>
        </div>

        {/* Courts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {courts.map((c) => (
            <div
              key={c.id}
              className={`rounded-3xl bg-[#121212] border p-6 space-y-5 transition-all shadow-xl ${
                c.status === "AVAILABLE"
                  ? "border-neutral-800 hover:border-lime/40"
                  : "border-amber-500/30 bg-[#16120d]"
              }`}
            >
              <div className="relative aspect-video rounded-2xl overflow-hidden bg-neutral-900 border border-neutral-800">
                <Image src={c.image} alt={c.name} fill className="object-cover" />
                <div className="absolute top-3 left-3">
                  <span
                    className={`font-athletic text-xs font-bold px-3 py-1 rounded uppercase ${
                      c.status === "AVAILABLE"
                        ? "bg-lime text-black shadow-neon-sm"
                        : "bg-amber-500 text-black font-extrabold"
                    }`}
                  >
                    {c.status === "AVAILABLE" ? "● ACTIVE FOR PLAY" : "⚠️ IN MAINTENANCE"}
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-lime uppercase tracking-widest">
                    COURT 0{c.number}
                  </span>
                  <span className="font-athletic text-2xl text-white font-black">
                    PKR {c.hourlyRate.toLocaleString()} <span className="text-xs font-normal text-neutral-400">/ hr</span>
                  </span>
                </div>

                <h3 className="font-athletic text-2xl text-white">{c.name}</h3>
                <p className="text-xs text-neutral-400">
                  {c.surface} · {c.lighting} · {c.type}
                </p>
              </div>

              {/* Bottom Actions */}
              <div className="pt-4 border-t border-neutral-800 flex items-center justify-between">
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => toggleCourtStatus(c.id)}
                  className={`text-xs ${
                    c.status === "AVAILABLE"
                      ? "text-amber-400 hover:text-amber-300"
                      : "text-lime hover:text-white"
                  }`}
                >
                  {c.status === "AVAILABLE" ? "Set Maintenance" : "Set Active"}
                </Button>

                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => openEditor(c)}
                  className="text-xs bg-neutral-900 border-neutral-800 hover:border-lime"
                >
                  <Edit3 className="w-3.5 h-3.5 mr-1 text-lime" /> Edit Rate & Info
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Edit Modal */}
        {editingCourt && (
          <Modal
            isOpen={!!editingCourt}
            onClose={() => setEditingCourt(null)}
            title={`EDIT COURT 0${editingCourt.number}`}
            subtitle="Configure hourly rate and operating status."
          >
            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div>
                <label className="block text-neutral-300 font-semibold mb-1">Court Name</label>
                <input
                  type="text"
                  required
                  value={courtForm.name}
                  onChange={(e) => setCourtForm({ ...courtForm, name: e.target.value })}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-neutral-300 font-semibold mb-1">Hourly Rate (PKR)</label>
                  <input
                    type="number"
                    step={250}
                    required
                    value={courtForm.hourlyRate}
                    onChange={(e) => setCourtForm({ ...courtForm, hourlyRate: parseInt(e.target.value) || 0 })}
                    className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime"
                  />
                </div>

                <div>
                  <label className="block text-neutral-300 font-semibold mb-1">Status</label>
                  <select
                    value={courtForm.status}
                    onChange={(e) => setCourtForm({ ...courtForm, status: e.target.value as any })}
                    className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime"
                  >
                    <option value="AVAILABLE">AVAILABLE (Active)</option>
                    <option value="MAINTENANCE">MAINTENANCE (Blocked)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-neutral-300 font-semibold mb-1">Court Specification Type</label>
                <select
                  value={courtForm.type}
                  onChange={(e) => setCourtForm({ ...courtForm, type: e.target.value as Court["type"] })}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime"
                >
                  <option value="Panoramic Championship">Panoramic Championship</option>
                  <option value="Indoor Pro">Indoor Pro</option>
                  <option value="Outdoor Ultra">Outdoor Ultra</option>
                </select>
              </div>

              <Button type="submit" className="w-full bg-lime text-black font-extrabold mt-4">
                SAVE COURT SETTINGS
              </Button>
            </form>
          </Modal>
        )}

      </div>
    </AdminLayout>
  );
}
