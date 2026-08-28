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
  CheckCircle2,
  ExternalLink
} from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Player, Division } from "@/types";
import { MOCK_PLAYERS, MOCK_LEVELS } from "@/lib/mock-data";
import { getPlayerLevelFromRating } from "@/lib/level/level-service";

export default function PlayersAdminPage() {
  const [players, setPlayers] = useState<Player[]>(MOCK_PLAYERS);
  const [searchQuery, setSearchQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingPlayer, setEditingPlayer] = useState<Player | null>(null);

  const [form, setForm] = useState({
    name: "",
    username: "",
    email: "",
    phone: "+92 ",
    division: "BEGINNER" as Division,
    rating: 1200,
  });

  const openEditor = (p?: Player) => {
    if (p) {
      setEditingPlayer(p);
      setForm({
        name: p.name,
        username: p.username,
        email: p.email || "",
        phone: p.phone || "+92 ",
        division: p.division,
        rating: p.rating,
      });
    } else {
      setEditingPlayer(null);
      setForm({
        name: "",
        username: "",
        email: "",
        phone: "+92 ",
        division: "BEGINNER",
        rating: 1200,
      });
    }
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name) return;

    const matchedLevel = getPlayerLevelFromRating(form.rating, MOCK_LEVELS);

    if (editingPlayer) {
      const updated = players.map((p) =>
        p.id === editingPlayer.id
          ? {
              ...p,
              ...form,
              levelId: matchedLevel.id,
              levelName: matchedLevel.name,
            }
          : p
      );
      setPlayers(updated);
    } else {
      const newPlayer: Player = {
        id: `ply_${Date.now()}`,
        name: form.name,
        username: form.username || `player_${Date.now().toString().slice(-4)}`,
        displayName: form.name,
        email: form.email,
        phone: form.phone,
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80",
        division: form.division,
        levelId: matchedLevel.id,
        levelName: matchedLevel.name,
        rating: form.rating,
        previousRating: form.rating,
        rank: players.length + 1,
        bestRank: players.length + 1,
        matchesPlayed: 0,
        wins: 0,
        losses: 0,
        points: 0,
        trend: 0,
        preferredSide: "Both",
        joinedDate: "Today",
        recentForm: [],
        isPublic: true,
      };
      setPlayers([newPlayer, ...players]);
    }
    setModalOpen(false);
  };

  const filteredPlayers = players.filter(
    (p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (p.email && p.email.toLowerCase().includes(searchQuery.toLowerCase()))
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
              PLAYER <span className="text-lime">ROSTER & RATINGS</span>
            </h1>
            <p className="text-xs sm:text-sm text-neutral-400 max-w-xl">
              Directory of verified players with Elo rating points, dynamic levels, ladder ranks, and public profiles.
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
              placeholder="Search player by name or @username..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-neutral-900 border border-neutral-800 rounded-xl pl-9 pr-3.5 py-2 text-xs text-white focus:border-lime focus:outline-none"
            />
          </div>
        </div>

        {/* Players Table */}
        <div className="rounded-3xl bg-[#121212] border border-neutral-800 overflow-hidden shadow-2xl">
          <div className="grid grid-cols-12 px-6 py-4 bg-neutral-900/80 border-b border-neutral-800 text-xs font-bold text-neutral-400 uppercase tracking-wider">
            <div className="col-span-4">PLAYER NAME & HANDLE</div>
            <div className="col-span-2 text-center">LEVEL & TIER</div>
            <div className="col-span-2 text-center">ELO RATING</div>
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
                  <div className="font-bold text-white text-sm flex items-center gap-2">
                    <span>{p.name}</span>
                    <Link href={`/players/${p.username}`} target="_blank" className="text-lime hover:underline">
                      <ExternalLink className="w-3 h-3 inline" />
                    </Link>
                  </div>
                  <div className="text-[11px] text-lime font-mono">@{p.username}</div>
                  <div className="text-[10px] text-neutral-500">{p.phone}</div>
                </div>

                <div className="col-span-2 text-center">
                  <span className="text-[10px] bg-lime/20 text-lime font-bold px-2 py-0.5 rounded uppercase">
                    {p.levelName}
                  </span>
                </div>

                <div className="col-span-2 text-center">
                  <span className="font-athletic text-base text-white font-bold font-mono">{p.rating} PTS</span>
                </div>

                <div className="col-span-2 text-center text-neutral-300">
                  <span className="font-bold">{p.wins}W - {p.losses}L</span>
                  <div className="text-[10px] text-neutral-500 font-mono">Rank #{p.rank}</div>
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
          subtitle="Configure rating points and player credentials."
        >
          <form onSubmit={handleSave} className="space-y-4 text-xs">
            <div>
              <label className="block text-neutral-300 font-semibold mb-1">Full Name *</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g. Burak Kaya"
                className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-neutral-300 font-semibold mb-1">Username Handle *</label>
                <input
                  type="text"
                  required
                  value={form.username}
                  onChange={(e) => setForm({ ...form, username: e.target.value })}
                  placeholder="burak_kaya"
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime"
                />
              </div>

              <div>
                <label className="block text-neutral-300 font-semibold mb-1">Rating (Points)</label>
                <input
                  type="number"
                  required
                  value={form.rating}
                  onChange={(e) => setForm({ ...form, rating: parseInt(e.target.value) || 1200 })}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime font-mono"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-neutral-300 font-semibold mb-1">Phone</label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+92 300 1234567"
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime"
                />
              </div>

              <div>
                <label className="block text-neutral-300 font-semibold mb-1">Division</label>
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
