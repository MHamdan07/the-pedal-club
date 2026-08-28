"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Users, 
  Search, 
  Plus, 
  ShieldCheck, 
  Edit3, 
  Trash2, 
  Mail, 
  Phone, 
  Award,
  CheckCircle2
} from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Player, Division } from "@/types";
import { logAdminAction } from "@/lib/cms/audit-logger";

const INITIAL_PLAYERS: Player[] = [
  {
    id: "p-1",
    name: "Hamza Tariq",
    email: "hamza@example.com",
    phone: "+92 300 1234567",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80",
    division: "INTERMEDIATE",
    rating: 4.2,
    rank: 1,
    bestRank: 1,
    matchesPlayed: 14,
    wins: 12,
    losses: 2,
    points: 36,
    trend: 0,
    preferredSide: "Left",
    joinedDate: "10 Jan 2026",
    recentForm: ["W", "W", "W", "W", "L"],
  },
  {
    id: "p-2",
    name: "Zain Malik",
    email: "zain@example.com",
    phone: "+92 321 7654321",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80",
    division: "INTERMEDIATE",
    rating: 4.0,
    rank: 1,
    bestRank: 1,
    matchesPlayed: 14,
    wins: 12,
    losses: 2,
    points: 36,
    trend: 0,
    preferredSide: "Right",
    joinedDate: "12 Jan 2026",
    recentForm: ["W", "W", "W", "W", "W"],
  },
  {
    id: "p-3",
    name: "Bilal Aslam",
    email: "bilal@example.com",
    phone: "+92 333 9988776",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80",
    division: "INTERMEDIATE",
    rating: 3.8,
    rank: 2,
    bestRank: 2,
    matchesPlayed: 13,
    wins: 10,
    losses: 3,
    points: 30,
    trend: 1,
    preferredSide: "Both",
    joinedDate: "15 Jan 2026",
    recentForm: ["W", "W", "L", "W", "W"],
  },
  {
    id: "p-4",
    name: "Usman Raza",
    email: "usman@example.com",
    phone: "+92 301 4455667",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&auto=format&fit=crop&q=80",
    division: "INTERMEDIATE",
    rating: 3.7,
    rank: 2,
    bestRank: 2,
    matchesPlayed: 13,
    wins: 10,
    losses: 3,
    points: 30,
    trend: 1,
    preferredSide: "Right",
    joinedDate: "15 Jan 2026",
    recentForm: ["W", "W", "L", "W", "W"],
  },
];

export default function PlayersAdminPage() {
  const [players, setPlayers] = useState<Player[]>(INITIAL_PLAYERS);
  const [searchQuery, setSearchQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingPlayer, setEditingPlayer] = useState<Player | null>(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "+92 ",
    division: "INTERMEDIATE" as Division,
    rating: 3.5,
  });

  const openEditor = (p?: Player) => {
    if (p) {
      setEditingPlayer(p);
      setForm({
        name: p.name,
        email: p.email,
        phone: p.phone,
        division: p.division,
        rating: p.rating,
      });
    } else {
      setEditingPlayer(null);
      setForm({
        name: "",
        email: "",
        phone: "+92 ",
        division: "INTERMEDIATE",
        rating: 3.0,
      });
    }
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone) return;

    if (editingPlayer) {
      const updated = players.map((p) =>
        p.id === editingPlayer.id
          ? { ...p, ...form }
          : p
      );
      setPlayers(updated);
      logAdminAction({
        action: `Updated player profile for ${form.name}`,
        entity: "Player Management",
      });
    } else {
      const newPlayer: Player = {
        id: `p-${Date.now()}`,
        name: form.name,
        email: form.email,
        phone: form.phone,
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80",
        division: form.division,
        rating: form.rating,
        rank: 99,
        bestRank: 99,
        matchesPlayed: 0,
        wins: 0,
        losses: 0,
        points: 0,
        trend: 0,
        preferredSide: "Both",
        joinedDate: "Today",
        recentForm: [],
      };
      setPlayers([newPlayer, ...players]);
      logAdminAction({
        action: `Registered new club player ${form.name}`,
        entity: "Player Management",
      });
    }
    setModalOpen(false);
  };

  const filteredPlayers = players.filter(
    (p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.phone.includes(searchQuery)
  );

  return (
    <AdminLayout>
      <div className="space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-lime font-bold text-xs uppercase tracking-widest mb-1">
              <Users className="w-3.5 h-3.5" />
              REGISTERED CLUB PLAYERS
            </div>
            <h1 className="font-athletic text-3xl sm:text-5xl text-white tracking-tight">
              PLAYER <span className="text-lime">ROSTER</span>
            </h1>
            <p className="text-xs sm:text-sm text-neutral-400 max-w-xl">
              Member directory, skill ratings (1.0 - 6.0), ladder division assignments, and contact records.
            </p>
          </div>

          <Button
            size="sm"
            onClick={() => openEditor()}
            className="bg-lime text-black font-extrabold text-xs"
          >
            <Plus className="w-3.5 h-3.5 mr-1" /> Add Player
          </Button>
        </div>

        {/* Search */}
        <div className="bg-[#121212] p-4 rounded-2xl border border-neutral-800">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search player by name, email, phone..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-neutral-900 border border-neutral-800 rounded-xl pl-9 pr-3.5 py-2 text-xs text-white focus:border-lime focus:outline-none"
            />
          </div>
        </div>

        {/* Players Table */}
        <div className="rounded-3xl bg-[#121212] border border-neutral-800 overflow-hidden shadow-2xl">
          <div className="grid grid-cols-12 px-6 py-4 bg-neutral-900/80 border-b border-neutral-800 text-xs font-bold text-neutral-400 uppercase tracking-wider">
            <div className="col-span-4">PLAYER NAME & CONTACT</div>
            <div className="col-span-2 text-center">DIVISION</div>
            <div className="col-span-2 text-center">RATING (NTRP)</div>
            <div className="col-span-2 text-center">RECORD</div>
            <div className="col-span-2 text-right">ACTION</div>
          </div>

          <div className="divide-y divide-neutral-800/60 text-xs">
            {filteredPlayers.map((p) => (
              <div
                key={p.id}
                className="grid grid-cols-12 px-6 py-4 items-center hover:bg-neutral-800/30 transition-colors"
              >
                <div className="col-span-4 space-y-0.5">
                  <div className="font-bold text-white text-sm">{p.name}</div>
                  <div className="text-[11px] text-neutral-400 font-mono">{p.phone}</div>
                  <div className="text-[10px] text-neutral-500">{p.email}</div>
                </div>

                <div className="col-span-2 text-center">
                  <span className="text-[10px] bg-lime/20 text-lime font-bold px-2 py-0.5 rounded uppercase">
                    {p.division}
                  </span>
                </div>

                <div className="col-span-2 text-center">
                  <span className="font-athletic text-base text-white font-bold">{p.rating}</span>
                </div>

                <div className="col-span-2 text-center text-neutral-300">
                  <span className="font-bold">{p.wins}W - {p.losses}L</span>
                  <div className="text-[10px] text-neutral-500">{p.points} PTS</div>
                </div>

                <div className="col-span-2 flex items-center justify-end gap-2">
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => openEditor(p)}
                    className="text-xs bg-neutral-900 border-neutral-800 hover:border-lime"
                  >
                    <Edit3 className="w-3.5 h-3.5 mr-1 text-lime" /> Edit
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Modal */}
        <Modal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          title={editingPlayer ? "EDIT PLAYER PROFILE" : "REGISTER CLUB PLAYER"}
          subtitle="Configure division tier and contact credentials."
        >
          <form onSubmit={handleSave} className="space-y-4 text-xs">
            <div>
              <label className="block text-neutral-300 font-semibold mb-1">Player Full Name *</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g. Asad Shah"
                className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-neutral-300 font-semibold mb-1">Phone / WhatsApp *</label>
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+92 300 1234567"
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime"
                />
              </div>

              <div>
                <label className="block text-neutral-300 font-semibold mb-1">Email</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="player@gmail.com"
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-neutral-300 font-semibold mb-1">Division Tier</label>
                <select
                  value={form.division}
                  onChange={(e) => setForm({ ...form, division: e.target.value as Division })}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime"
                >
                  <option value="BEGINNER">BEGINNER</option>
                  <option value="INTERMEDIATE">INTERMEDIATE</option>
                  <option value="ADVANCED">ADVANCED</option>
                  <option value="PRO">PRO</option>
                </select>
              </div>

              <div>
                <label className="block text-neutral-300 font-semibold mb-1">Rating (1.0 - 6.0)</label>
                <input
                  type="number"
                  step={0.1}
                  min={1.0}
                  max={6.0}
                  value={form.rating}
                  onChange={(e) => setForm({ ...form, rating: parseFloat(e.target.value) || 3.0 })}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime"
                />
              </div>
            </div>

            <Button type="submit" className="w-full bg-lime text-black font-extrabold mt-4">
              SAVE PLAYER PROFILE
            </Button>
          </form>
        </Modal>

      </div>
    </AdminLayout>
  );
}
