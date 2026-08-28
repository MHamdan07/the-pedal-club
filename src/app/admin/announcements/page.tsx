"use client";

import React, { useState } from "react";
import { 
  Megaphone, 
  Plus, 
  Eye, 
  EyeOff, 
  Edit3, 
  Trash2, 
  Calendar, 
  Clock, 
  CheckCircle2, 
  Sparkles,
  ExternalLink
} from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { useCMSStore } from "@/lib/cms/cms-store";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { AnnouncementItem } from "@/lib/cms/types";

export default function AnnouncementsPage() {
  const { announcements, updateAnnouncement, addAnnouncement, toggleAnnouncement } = useCMSStore();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<AnnouncementItem | null>(null);

  const [formData, setFormData] = useState({
    title: "",
    badge: "TOURNAMENT",
    linkText: "REGISTER NOW",
    linkUrl: "/events",
    priority: "HIGH" as "HIGH" | "NORMAL",
    targetDevice: "ALL" as "ALL" | "DESKTOP" | "MOBILE",
    isEnabled: true,
  });

  const openModal = (item?: AnnouncementItem) => {
    if (item) {
      setEditingItem(item);
      setFormData({
        title: item.title,
        badge: item.badge,
        linkText: item.linkText,
        linkUrl: item.linkUrl,
        priority: item.priority,
        targetDevice: item.targetDevice,
        isEnabled: item.isEnabled,
      });
    } else {
      setEditingItem(null);
      setFormData({
        title: "",
        badge: "ANNOUNCEMENT",
        linkText: "LEARN MORE",
        linkUrl: "/events",
        priority: "NORMAL",
        targetDevice: "ALL",
        isEnabled: true,
      });
    }
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title) return;

    if (editingItem) {
      updateAnnouncement({
        ...editingItem,
        ...formData,
      });
    } else {
      const newItem: AnnouncementItem = {
        id: `ann-${Date.now()}`,
        ...formData,
      };
      addAnnouncement(newItem);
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
              <Megaphone className="w-3.5 h-3.5" />
              TOP NOTIFICATION BAR
            </div>
            <h1 className="font-athletic text-3xl sm:text-5xl text-white tracking-tight">
              ANNOUNCEMENT <span className="text-lime">BANNERS</span>
            </h1>
            <p className="text-xs sm:text-sm text-neutral-400 max-w-xl">
              Display urgent alerts, tournament launches, weather closures, and membership promotions across all pages.
            </p>
          </div>

          <Button
            size="sm"
            onClick={() => openModal()}
            className="bg-lime text-black font-extrabold text-xs"
          >
            <Plus className="w-3.5 h-3.5 mr-1" /> Create Banner
          </Button>
        </div>

        {/* Announcements List */}
        <div className="rounded-3xl bg-[#121212] border border-neutral-800 p-6 sm:p-8 space-y-4 shadow-2xl">
          <div className="text-xs font-bold text-neutral-400 uppercase tracking-wider mb-2">
            ACTIVE & SCHEDULED CLUB BANNERS
          </div>

          <div className="space-y-4">
            {announcements.map((ann) => (
              <div
                key={ann.id}
                className={`p-5 rounded-2xl border transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs ${
                  ann.isEnabled
                    ? "bg-neutral-900 border-neutral-800 hover:border-lime/40"
                    : "bg-neutral-950/60 border-neutral-900 opacity-60"
                }`}
              >
                {/* Banner Preview */}
                <div className="space-y-2 flex-1">
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase ${
                        ann.isEnabled
                          ? "bg-lime/20 text-lime border border-lime/30"
                          : "bg-neutral-800 text-neutral-400"
                      }`}
                    >
                      {ann.isEnabled ? "ACTIVE ON LIVE SITE" : "DISABLED"}
                    </span>
                    <span className="text-[10px] bg-neutral-800 text-neutral-300 px-2 py-0.5 rounded font-bold uppercase">
                      {ann.priority} PRIORITY
                    </span>
                    <span className="text-[10px] bg-neutral-800 text-neutral-400 px-2 py-0.5 rounded font-bold uppercase">
                      {ann.targetDevice}
                    </span>
                  </div>

                  {/* Visual Banner Preview */}
                  <div className="p-3 bg-black rounded-xl border border-neutral-800 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2 text-white font-medium truncate">
                      <span className="bg-lime text-black font-athletic font-bold px-2 py-0.5 rounded text-[10px]">
                        {ann.badge}
                      </span>
                      <span className="truncate">{ann.title}</span>
                    </div>

                    <span className="text-lime font-bold hover:underline whitespace-nowrap flex items-center gap-1">
                      {ann.linkText} <ExternalLink className="w-3 h-3" />
                    </span>
                  </div>
                </div>

                {/* Right Controls */}
                <div className="flex items-center gap-2 justify-end w-full md:w-auto">
                  <button
                    onClick={() => toggleAnnouncement(ann.id, !ann.isEnabled)}
                    className={`p-2 rounded-lg transition-colors ${
                      ann.isEnabled ? "bg-neutral-800 text-lime" : "bg-neutral-800 text-neutral-500"
                    }`}
                    title={ann.isEnabled ? "Disable Banner" : "Enable Banner"}
                  >
                    {ann.isEnabled ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                  </button>

                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => openModal(ann)}
                    className="text-xs bg-neutral-800 hover:border-lime"
                  >
                    <Edit3 className="w-3.5 h-3.5 mr-1 text-lime" /> Edit
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Edit Modal */}
        <Modal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          title={editingItem ? "EDIT ANNOUNCEMENT BANNER" : "CREATE ANNOUNCEMENT BANNER"}
          subtitle="Configure top notification bar message and call to action."
        >
          <form onSubmit={handleSave} className="space-y-4 text-xs">
            <div>
              <label className="block text-neutral-300 font-semibold mb-1">Banner Headline Message *</label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="e.g. 🔥 THE PADEL RANGE CUP — REGISTRATION OPEN"
                className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-neutral-300 font-semibold mb-1">Badge Tag</label>
                <input
                  type="text"
                  value={formData.badge}
                  onChange={(e) => setFormData({ ...formData, badge: e.target.value })}
                  placeholder="e.g. TOURNAMENT"
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime font-athletic uppercase"
                />
              </div>

              <div>
                <label className="block text-neutral-300 font-semibold mb-1">CTA Button Label</label>
                <input
                  type="text"
                  value={formData.linkText}
                  onChange={(e) => setFormData({ ...formData, linkText: e.target.value })}
                  placeholder="e.g. REGISTER NOW"
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-neutral-300 font-semibold mb-1">Target URL</label>
                <input
                  type="text"
                  value={formData.linkUrl}
                  onChange={(e) => setFormData({ ...formData, linkUrl: e.target.value })}
                  placeholder="e.g. /events"
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime"
                />
              </div>

              <div>
                <label className="block text-neutral-300 font-semibold mb-1">Priority Level</label>
                <select
                  value={formData.priority}
                  onChange={(e) => setFormData({ ...formData, priority: e.target.value as any })}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime"
                >
                  <option value="HIGH">HIGH (Top Sticky)</option>
                  <option value="NORMAL">NORMAL</option>
                </select>
              </div>
            </div>

            <Button type="submit" className="w-full bg-lime text-black font-extrabold mt-4">
              SAVE ANNOUNCEMENT BANNER
            </Button>
          </form>
        </Modal>

      </div>
    </AdminLayout>
  );
}
