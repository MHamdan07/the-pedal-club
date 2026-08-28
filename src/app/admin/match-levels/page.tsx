"use client";

import React, { useState } from "react";
import { 
  Sliders, 
  Plus, 
  Edit2, 
  Trash2, 
  Check, 
  Save, 
  X, 
  ShieldCheck, 
  Sparkles,
  Award
} from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/Button";
import { MOCK_LEVELS } from "@/lib/mock-data";
import { PlayerLevel } from "@/types";

export default function AdminMatchLevelsPage() {
  const [levels, setLevels] = useState<PlayerLevel[]>(MOCK_LEVELS);
  const [editingLevel, setEditingLevel] = useState<PlayerLevel | null>(null);
  const [isAdding, setIsAdding] = useState(false);

  // Form State
  const [name, setName] = useState("");
  const [shortName, setShortName] = useState("");
  const [minRating, setMinRating] = useState(1200);
  const [maxRating, setMaxRating] = useState(1400);
  const [description, setDescription] = useState("");
  const [badgeColor, setBadgeColor] = useState("#CDFF04");

  const handleEdit = (lvl: PlayerLevel) => {
    setEditingLevel(lvl);
    setName(lvl.name);
    setShortName(lvl.shortName);
    setMinRating(lvl.minRating);
    setMaxRating(lvl.maxRating);
    setDescription(lvl.description);
    setBadgeColor(lvl.badgeColor);
    setIsAdding(false);
  };

  const handleAddNew = () => {
    setEditingLevel(null);
    setName("");
    setShortName("");
    setMinRating(1600);
    setMaxRating(2000);
    setDescription("");
    setBadgeColor("#CDFF04");
    setIsAdding(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingLevel) {
      setLevels((prev) =>
        prev.map((l) =>
          l.id === editingLevel.id
            ? {
                ...l,
                name,
                shortName,
                minRating: Number(minRating),
                maxRating: Number(maxRating),
                description,
                badgeColor,
              }
            : l
        )
      );
      setEditingLevel(null);
    } else if (isAdding) {
      const newLvl: PlayerLevel = {
        id: `lvl_${Date.now()}`,
        name,
        shortName,
        minRating: Number(minRating),
        maxRating: Number(maxRating),
        description,
        badgeColor,
        sortOrder: levels.length + 1,
        isActive: true,
      };
      setLevels((prev) => [...prev, newLvl]);
      setIsAdding(false);
    }
  };

  const handleDelete = (id: string) => {
    if (confirm("Delete this match rating level?")) {
      setLevels((prev) => prev.filter((l) => l.id !== id));
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-neutral-800">
          <div>
            <div className="text-xs text-lime font-bold uppercase tracking-widest flex items-center gap-1.5">
              <Award className="w-4 h-4 text-lime" />
              DYNAMIC RATING ENGINE
            </div>
            <h1 className="font-athletic text-3xl sm:text-4xl text-white">
              MATCH RATING LEVELS
            </h1>
            <p className="text-xs text-neutral-400">
              Configure official rating thresholds and level brackets. When a player’s rating crosses a threshold, their profile level automatically updates.
            </p>
          </div>

          <Button
            size="sm"
            onClick={handleAddNew}
            className="bg-lime text-black font-extrabold text-xs shadow-neon-sm flex items-center gap-1"
          >
            <Plus className="w-3.5 h-3.5 stroke-[3]" /> ADD LEVEL
          </Button>
        </div>

        {/* Add/Edit Modal */}
        {(editingLevel || isAdding) && (
          <div className="rounded-3xl bg-[#121212] border border-lime/40 p-6 sm:p-8 shadow-2xl space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-neutral-800">
              <h3 className="font-athletic text-xl text-white">
                {editingLevel ? `EDIT LEVEL: ${editingLevel.name}` : "CREATE NEW RATING BRACKET"}
              </h3>
              <button
                onClick={() => {
                  setEditingLevel(null);
                  setIsAdding(false);
                }}
                className="p-1.5 rounded-lg bg-neutral-900 text-neutral-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSave} className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-neutral-300 uppercase">Level Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Intermediate"
                  required
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-3.5 py-2.5 text-white"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-neutral-300 uppercase">Short Bracket Label</label>
                <input
                  type="text"
                  value={shortName}
                  onChange={(e) => setShortName(e.target.value)}
                  placeholder="e.g. 3.0 - 4.5"
                  required
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-3.5 py-2.5 text-white"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-neutral-300 uppercase">Minimum Rating (Points)</label>
                <input
                  type="number"
                  value={minRating}
                  onChange={(e) => setMinRating(Number(e.target.value))}
                  required
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-3.5 py-2.5 text-white font-mono"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-neutral-300 uppercase">Maximum Rating (Points)</label>
                <input
                  type="number"
                  value={maxRating}
                  onChange={(e) => setMaxRating(Number(e.target.value))}
                  required
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-3.5 py-2.5 text-white font-mono"
                />
              </div>

              <div className="sm:col-span-2 space-y-1">
                <label className="font-bold text-neutral-300 uppercase">Level Description</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={2}
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-xl p-3 text-white"
                />
              </div>

              <div className="sm:col-span-2 pt-2 flex items-center justify-end gap-2">
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    setEditingLevel(null);
                    setIsAdding(false);
                  }}
                >
                  Cancel
                </Button>
                <Button type="submit" size="sm" className="bg-lime text-black font-bold">
                  <Save className="w-3.5 h-3.5 mr-1" /> Save Level Bracket
                </Button>
              </div>
            </form>
          </div>
        )}

        {/* Levels Table */}
        <div className="rounded-3xl bg-[#121212] border border-neutral-800 overflow-hidden shadow-xl">
          <table className="w-full text-left text-xs">
            <thead className="bg-neutral-900/80 text-neutral-400 font-bold uppercase tracking-wider border-b border-neutral-800">
              <tr>
                <th className="py-3.5 px-5">Level Name</th>
                <th className="py-3.5 px-4">Bracket</th>
                <th className="py-3.5 px-4">Rating Range</th>
                <th className="py-3.5 px-4">Description</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-800/60">
              {levels.map((lvl) => (
                <tr key={lvl.id} className="hover:bg-neutral-900/40 transition-colors">
                  <td className="py-4 px-5">
                    <div className="font-bold text-white text-sm font-athletic flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: lvl.badgeColor }} />
                      {lvl.name}
                    </div>
                  </td>
                  <td className="py-4 px-4 font-mono text-lime font-bold">
                    {lvl.shortName}
                  </td>
                  <td className="py-4 px-4 font-mono text-neutral-300">
                    {lvl.minRating} – {lvl.maxRating} PTS
                  </td>
                  <td className="py-4 px-4 text-neutral-400 max-w-xs truncate">
                    {lvl.description}
                  </td>
                  <td className="py-4 px-4 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        onClick={() => handleEdit(lvl)}
                        className="p-2 rounded-lg bg-neutral-900 text-lime hover:bg-neutral-800"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDelete(lvl.id)}
                        className="p-2 rounded-lg bg-neutral-900 text-red-400 hover:bg-neutral-800"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </AdminLayout>
  );
}
