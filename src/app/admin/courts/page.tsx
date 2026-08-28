"use client";

import React, { useState } from "react";
import { 
  Grid, 
  Plus, 
  Edit2, 
  Trash2, 
  Eye, 
  EyeOff, 
  Wrench, 
  Check, 
  Sparkles, 
  Image as ImageIcon,
  Save,
  X
} from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/Button";
import { MOCK_COURTS } from "@/lib/mock-data";
import { Court, CourtStatus } from "@/types";

export default function AdminCourtsPage() {
  const [courts, setCourts] = useState<Court[]>(MOCK_COURTS);
  const [editingCourt, setEditingCourt] = useState<Court | null>(null);
  const [isAdding, setIsAdding] = useState(false);

  // Form fields
  const [name, setName] = useState("");
  const [number, setNumber] = useState(5);
  const [type, setType] = useState<any>("Panoramic Championship");
  const [image, setImage] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<CourtStatus>("ACTIVE");
  const [features, setFeatures] = useState("12mm Glass, Mondo Turf, 1000 Lux LED");

  const handleEdit = (c: Court) => {
    setEditingCourt(c);
    setName(c.name);
    setNumber(c.number);
    setType(c.type);
    setImage(c.image);
    setDescription(c.description);
    setStatus(c.status);
    setFeatures(c.features.join(", "));
    setIsAdding(false);
  };

  const handleAddNew = () => {
    setEditingCourt(null);
    setName(`Court 0${courts.length + 1}`);
    setNumber(courts.length + 1);
    setType("Panoramic Championship");
    setImage("https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=800&auto=format&fit=crop&q=80");
    setDescription("Professional championship padel court.");
    setStatus("ACTIVE");
    setFeatures("12mm Glass, Mondo Turf, Floodlights");
    setIsAdding(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const splitFeatures = features.split(",").map((f) => f.trim()).filter(Boolean);

    if (editingCourt) {
      setCourts((prev) =>
        prev.map((c) =>
          c.id === editingCourt.id
            ? {
                ...c,
                name,
                number,
                type,
                image,
                description,
                status,
                features: splitFeatures,
              }
            : c
        )
      );
      setEditingCourt(null);
    } else if (isAdding) {
      const newCourt: Court = {
        id: `court-${Date.now()}`,
        number,
        name,
        type,
        surface: "Mondo Supercourt XN",
        lighting: "LED Pro 1000 Lux",
        image,
        status,
        features: splitFeatures,
        description,
        sortOrder: courts.length + 1,
      };
      setCourts((prev) => [...prev, newCourt]);
      setIsAdding(false);
    }
  };

  const toggleStatus = (id: string, newStatus: CourtStatus) => {
    setCourts((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: newStatus } : c))
    );
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this court?")) {
      setCourts((prev) => prev.filter((c) => c.id !== id));
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-neutral-800">
          <div>
            <div className="text-xs text-lime font-bold uppercase tracking-widest flex items-center gap-1.5">
              <Grid className="w-4 h-4 text-lime" />
              MATCH LOCATION ENTITIES (NO BOOKING SYSTEM)
            </div>
            <h1 className="font-athletic text-3xl sm:text-4xl text-white">
              COURTS MANAGEMENT
            </h1>
            <p className="text-xs text-neutral-400">
              Manage court listings, photos, features, and active maintenance statuses. Courts are selected as match venues without reservation locks.
            </p>
          </div>

          <Button
            size="sm"
            onClick={handleAddNew}
            className="bg-lime text-black font-extrabold text-xs shadow-neon-sm flex items-center gap-1"
          >
            <Plus className="w-3.5 h-3.5 stroke-[3]" /> ADD COURT
          </Button>
        </div>

        {/* Edit or Add Form Modal/Card */}
        {(editingCourt || isAdding) && (
          <div className="rounded-3xl bg-[#121212] border border-lime/40 p-6 sm:p-8 shadow-2xl space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-neutral-800">
              <h3 className="font-athletic text-xl text-white">
                {editingCourt ? `EDIT ${editingCourt.name.toUpperCase()}` : "ADD NEW CLUB COURT"}
              </h3>
              <button
                onClick={() => {
                  setEditingCourt(null);
                  setIsAdding(false);
                }}
                className="p-1.5 rounded-lg bg-neutral-900 text-neutral-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSave} className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-neutral-300 uppercase">Court Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-3.5 py-2.5 text-white"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-neutral-300 uppercase">Court Number</label>
                <input
                  type="number"
                  value={number}
                  onChange={(e) => setNumber(Number(e.target.value))}
                  required
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-3.5 py-2.5 text-white"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-neutral-300 uppercase">Court Type</label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-3.5 py-2.5 text-white"
                >
                  <option value="Panoramic Championship">Panoramic Championship</option>
                  <option value="Indoor Pro">Indoor Pro</option>
                  <option value="Outdoor Ultra">Outdoor Ultra</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-neutral-300 uppercase">Status</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as CourtStatus)}
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-3.5 py-2.5 text-white"
                >
                  <option value="ACTIVE">ACTIVE</option>
                  <option value="INACTIVE">INACTIVE</option>
                  <option value="MAINTENANCE">MAINTENANCE</option>
                  <option value="HIDDEN">HIDDEN</option>
                </select>
              </div>

              <div className="sm:col-span-2 space-y-1">
                <label className="font-bold text-neutral-300 uppercase">Photo Image URL</label>
                <input
                  type="text"
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-3.5 py-2.5 text-white"
                />
              </div>

              <div className="sm:col-span-2 space-y-1">
                <label className="font-bold text-neutral-300 uppercase">Features (comma separated)</label>
                <input
                  type="text"
                  value={features}
                  onChange={(e) => setFeatures(e.target.value)}
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-3.5 py-2.5 text-white"
                />
              </div>

              <div className="sm:col-span-2 space-y-1">
                <label className="font-bold text-neutral-300 uppercase">Description</label>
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
                    setEditingCourt(null);
                    setIsAdding(false);
                  }}
                >
                  Cancel
                </Button>
                <Button type="submit" size="sm" className="bg-lime text-black font-bold">
                  <Save className="w-3.5 h-3.5 mr-1" /> Save Court
                </Button>
              </div>
            </form>
          </div>
        )}

        {/* Courts Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {courts.map((court) => (
            <div
              key={court.id}
              className="rounded-3xl bg-[#121212] border border-neutral-800 overflow-hidden shadow-xl flex flex-col justify-between"
            >
              <div className="relative h-48 w-full bg-neutral-900">
                <img
                  src={court.image}
                  alt={court.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 bg-black/80 backdrop-blur-sm px-3 py-1 rounded-xl text-xs font-athletic text-white font-bold">
                  Court #{court.number}
                </div>
                <div className="absolute top-3 right-3">
                  <span
                    className={`text-[10px] font-bold px-2.5 py-1 rounded-lg uppercase ${
                      court.status === "ACTIVE"
                        ? "bg-lime text-black font-extrabold shadow-neon-sm"
                        : court.status === "MAINTENANCE"
                        ? "bg-amber-500 text-black font-bold"
                        : "bg-neutral-800 text-neutral-400"
                    }`}
                  >
                    {court.status}
                  </span>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <h3 className="font-athletic text-2xl text-white">{court.name}</h3>
                  <div className="text-xs text-neutral-400">{court.type} · {court.surface}</div>
                  <p className="text-xs text-neutral-300 mt-2 line-clamp-2">{court.description}</p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {court.features.map((feat, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] bg-neutral-900 border border-neutral-800 text-neutral-300 px-2 py-0.5 rounded-md"
                    >
                      {feat}
                    </span>
                  ))}
                </div>

                {/* Actions Footer */}
                <div className="flex items-center justify-between pt-3 border-t border-neutral-800">
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() =>
                        toggleStatus(
                          court.id,
                          court.status === "ACTIVE" ? "MAINTENANCE" : "ACTIVE"
                        )
                      }
                      className="p-2 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white text-xs flex items-center gap-1"
                    >
                      <Wrench className="w-3.5 h-3.5" />
                      <span>{court.status === "MAINTENANCE" ? "End Maint." : "Maint."}</span>
                    </button>

                    <button
                      onClick={() =>
                        toggleStatus(
                          court.id,
                          court.status === "HIDDEN" ? "ACTIVE" : "HIDDEN"
                        )
                      }
                      className="p-2 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white text-xs flex items-center gap-1"
                    >
                      {court.status === "HIDDEN" ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                      <span>{court.status === "HIDDEN" ? "Unhide" : "Hide"}</span>
                    </button>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => handleEdit(court)}
                      className="p-2 rounded-xl bg-neutral-900 border border-neutral-800 text-lime hover:bg-neutral-800"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={() => handleDelete(court.id)}
                      className="p-2 rounded-xl bg-neutral-900 border border-neutral-800 text-red-400 hover:bg-neutral-800"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </AdminLayout>
  );
}
