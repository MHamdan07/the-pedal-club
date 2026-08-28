"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  Trophy, 
  Calendar, 
  Users, 
  Plus, 
  Edit3, 
  CheckCircle2, 
  Sparkles, 
  DollarSign,
  Search
} from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { MOCK_EVENTS } from "@/lib/mock-data";
import { EventItem } from "@/types";
import { logAdminAction } from "@/lib/cms/audit-logger";

export default function EventsAdminPage() {
  const [events, setEvents] = useState<EventItem[]>(MOCK_EVENTS);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<EventItem | null>(null);

  const [form, setForm] = useState({
    title: "",
    category: "TOURNAMENTS" as EventItem["category"],
    date: "Saturday, Sep 05",
    time: "07:00 PM",
    entryFee: 3000,
    prizePool: "PKR 50,000 Cash + Trophies",
    maxTeams: 32,
    status: "REGISTRATION_OPEN" as EventItem["status"],
    description: "",
  });

  const openEditor = (e?: EventItem) => {
    if (e) {
      setEditingEvent(e);
      setForm({
        title: e.title,
        category: e.category,
        date: e.date,
        time: e.time,
        entryFee: e.entryFee,
        prizePool: e.prizePool,
        maxTeams: e.maxTeams,
        status: e.status,
        description: e.description,
      });
    } else {
      setEditingEvent(null);
      setForm({
        title: "",
        category: "TOURNAMENTS",
        date: "Saturday, Sep 12",
        time: "07:00 PM",
        entryFee: 3500,
        prizePool: "PKR 60,000",
        maxTeams: 32,
        status: "REGISTRATION_OPEN",
        description: "Official club tournament open to all players in Faisalabad.",
      });
    }
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title) return;

    if (editingEvent) {
      const updated = events.map((ev) =>
        ev.id === editingEvent.id
          ? { ...ev, ...form }
          : ev
      );
      setEvents(updated);
      logAdminAction({
        action: `Updated event: ${form.title}`,
        entity: "Events & Tournaments",
      });
    } else {
      const newEv: EventItem = {
        id: `ev-${Date.now()}`,
        slug: form.title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        title: form.title,
        category: form.category,
        division: "OPEN",
        date: form.date,
        time: form.time,
        entryFee: form.entryFee,
        maxTeams: form.maxTeams,
        registeredTeams: 0,
        prizePool: form.prizePool,
        image: "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=1000&auto=format&fit=crop&q=80",
        description: form.description,
        rules: ["Official FIP Rules", "Best of 3 Sets", "Registration required prior to draw"],
        status: form.status,
      };
      setEvents([newEv, ...events]);
      logAdminAction({
        action: `Created new event: ${form.title}`,
        entity: "Events & Tournaments",
      });
    }
    setModalOpen(false);
  };

  return (
    <AdminLayout>
      <div className="space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-lime font-bold text-xs uppercase tracking-widest mb-1">
              <Trophy className="w-3.5 h-3.5" />
              TOURNAMENTS, LEAGUES & CLINICS
            </div>
            <h1 className="font-athletic text-3xl sm:text-5xl text-white tracking-tight">
              EVENT <span className="text-lime">MANAGER</span>
            </h1>
            <p className="text-xs sm:text-sm text-neutral-400 max-w-xl">
              Create club tournaments, manage registration limits, set prize pools, and organize draws.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link href="/admin/tournaments">
              <Button size="sm" variant="secondary" className="text-xs">
                Tournament Brackets →
              </Button>
            </Link>
            <Button
              size="sm"
              onClick={() => openEditor()}
              className="bg-lime text-black font-extrabold text-xs"
            >
              <Plus className="w-3.5 h-3.5 mr-1" /> Create Event
            </Button>
          </div>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((ev) => (
            <div
              key={ev.id}
              className="rounded-3xl bg-[#121212] border border-neutral-800 overflow-hidden flex flex-col justify-between group hover:border-lime/40 transition-all shadow-xl"
            >
              <div>
                <div className="relative aspect-video bg-neutral-900 overflow-hidden">
                  <Image src={ev.image} alt={ev.title} fill className="object-cover" />
                  <div className="absolute top-3 left-3">
                    <span className="bg-lime text-black font-athletic text-xs font-bold px-2.5 py-0.5 rounded uppercase">
                      {ev.category}
                    </span>
                  </div>
                </div>

                <div className="p-6 space-y-3 text-xs">
                  <div className="flex items-center gap-2 text-neutral-400">
                    <Calendar className="w-3.5 h-3.5 text-lime" />
                    <span>{ev.date} @ {ev.time}</span>
                  </div>

                  <h3 className="font-athletic text-2xl text-white group-hover:text-lime transition-colors">
                    {ev.title}
                  </h3>

                  <p className="text-neutral-400 line-clamp-2">{ev.description}</p>

                  <div className="pt-2 border-t border-neutral-800/80 space-y-1">
                    <div className="flex justify-between text-neutral-300">
                      <span>Prize Pool:</span>
                      <span className="text-lime font-bold">{ev.prizePool}</span>
                    </div>
                    <div className="flex justify-between text-neutral-300">
                      <span>Entry Fee:</span>
                      <span className="text-white font-semibold">PKR {ev.entryFee.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-neutral-300">
                      <span>Registered Teams:</span>
                      <span className="text-white font-semibold">{ev.registeredTeams} / {ev.maxTeams}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 pt-0 border-t border-neutral-800 flex items-center justify-between text-xs">
                <span className="text-[10px] bg-lime/20 text-lime font-bold px-2 py-0.5 rounded uppercase">
                  {ev.status.replace("_", " ")}
                </span>

                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => openEditor(ev)}
                  className="text-xs bg-neutral-900 border-neutral-800 hover:border-lime"
                >
                  <Edit3 className="w-3.5 h-3.5 mr-1 text-lime" /> Edit
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Modal */}
        <Modal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          title={editingEvent ? "EDIT CLUB EVENT" : "CREATE CLUB EVENT"}
          subtitle="Configure tournament details, entry fee, and capacity."
        >
          <form onSubmit={handleSave} className="space-y-4 text-xs">
            <div>
              <label className="block text-neutral-300 font-semibold mb-1">Event Title *</label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="e.g. The Padel Range Spring Open"
                className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-neutral-300 font-semibold mb-1">Category</label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value as any })}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime"
                >
                  <option value="TOURNAMENTS">TOURNAMENTS</option>
                  <option value="LADDER">LADDER EVENT</option>
                  <option value="SOCIAL">SOCIAL NIGHT</option>
                  <option value="COACHING">COACHING CLINIC</option>
                </select>
              </div>

              <div>
                <label className="block text-neutral-300 font-semibold mb-1">Status</label>
                <select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value as any })}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime"
                >
                  <option value="REGISTRATION_OPEN">REGISTRATION OPEN</option>
                  <option value="UPCOMING">UPCOMING</option>
                  <option value="IN_PROGRESS">IN PROGRESS</option>
                  <option value="COMPLETED">COMPLETED</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-neutral-300 font-semibold mb-1">Date & Time</label>
                <input
                  type="text"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  placeholder="e.g. Saturday, Oct 10"
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime"
                />
              </div>

              <div>
                <label className="block text-neutral-300 font-semibold mb-1">Entry Fee (PKR)</label>
                <input
                  type="number"
                  step={500}
                  value={form.entryFee}
                  onChange={(e) => setForm({ ...form, entryFee: parseInt(e.target.value) || 0 })}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime"
                />
              </div>
            </div>

            <div>
              <label className="block text-neutral-300 font-semibold mb-1">Prize Pool Description</label>
              <input
                type="text"
                value={form.prizePool}
                onChange={(e) => setForm({ ...form, prizePool: e.target.value })}
                placeholder="e.g. PKR 50,000 Cash + Official Trophies"
                className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime"
              />
            </div>

            <div>
              <label className="block text-neutral-300 font-semibold mb-1">Description</label>
              <textarea
                rows={3}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime"
              />
            </div>

            <Button type="submit" className="w-full bg-lime text-black font-extrabold mt-4">
              SAVE EVENT
            </Button>
          </form>
        </Modal>

      </div>
    </AdminLayout>
  );
}
