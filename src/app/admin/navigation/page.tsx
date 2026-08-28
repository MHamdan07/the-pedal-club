"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Compass, 
  Plus, 
  ArrowUp, 
  ArrowDown, 
  Eye, 
  EyeOff, 
  Edit3, 
  Trash2, 
  Send, 
  CheckCircle2 
} from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { useCMSStore } from "@/lib/cms/cms-store";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { NavigationItem } from "@/lib/cms/types";

export default function NavigationManagerPage() {
  const { navigation, updateNavigation } = useCMSStore();
  const [items, setItems] = useState<NavigationItem[]>(navigation);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<NavigationItem | null>(null);
  const [formData, setFormData] = useState({ title: "", href: "", isVisible: true });

  const moveItem = (index: number, direction: "UP" | "DOWN") => {
    const newItems = [...items];
    const target = direction === "UP" ? index - 1 : index + 1;
    if (target < 0 || target >= newItems.length) return;
    const temp = newItems[index];
    newItems[index] = newItems[target];
    newItems[target] = temp;
    setItems(newItems);
    updateNavigation(newItems);
  };

  const toggleVisibility = (id: string) => {
    const updated = items.map((i) => (i.id === id ? { ...i, isVisible: !i.isVisible } : i));
    setItems(updated);
    updateNavigation(updated);
  };

  const handleSaveItem = () => {
    if (!formData.title || !formData.href) return;
    let updated: NavigationItem[];
    if (editingItem) {
      updated = items.map((i) =>
        i.id === editingItem.id ? { ...i, title: formData.title, href: formData.href } : i
      );
    } else {
      const newItem: NavigationItem = {
        id: `nav-${Date.now()}`,
        title: formData.title,
        href: formData.href,
        isVisible: true,
        order: items.length + 1,
      };
      updated = [...items, newItem];
    }
    setItems(updated);
    updateNavigation(updated);
    setModalOpen(false);
    setEditingItem(null);
  };

  const deleteItem = (id: string) => {
    if (confirm("Delete this navigation item?")) {
      const updated = items.filter((i) => i.id !== id);
      setItems(updated);
      updateNavigation(updated);
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-lime font-bold text-xs uppercase tracking-widest mb-1">
              <Compass className="w-3.5 h-3.5" />
              MENU ARCHITECTURE & HEADER LINKS
            </div>
            <h1 className="font-athletic text-3xl sm:text-5xl text-white tracking-tight">
              NAVIGATION <span className="text-lime">BUILDER</span>
            </h1>
            <p className="text-xs sm:text-sm text-neutral-400 max-w-xl">
              Control desktop sticky navbar links, sub-menus, dropdowns, and mobile slide drawer items.
            </p>
          </div>

          <Button
            size="sm"
            onClick={() => {
              setEditingItem(null);
              setFormData({ title: "", href: "/", isVisible: true });
              setModalOpen(true);
            }}
            className="bg-lime text-black font-extrabold text-xs"
          >
            <Plus className="w-3.5 h-3.5 mr-1" /> Add Menu Item
          </Button>
        </div>

        {/* Menu Items List */}
        <div className="rounded-3xl bg-[#121212] border border-neutral-800 p-6 sm:p-8 space-y-4 shadow-2xl">
          <div className="text-xs font-bold text-neutral-400 uppercase tracking-wider mb-2">
            MAIN NAVBAR LINKS & SUBMENUS
          </div>

          <div className="space-y-3">
            {items.map((item, idx) => (
              <div
                key={item.id}
                className="p-4 rounded-2xl bg-neutral-900 border border-neutral-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs"
              >
                {/* Left Info */}
                <div className="space-y-1">
                  <div className="flex items-center gap-3">
                    <span className="font-athletic text-base font-bold text-white">
                      {idx + 1}. {item.title}
                    </span>
                    <span className="font-mono text-lime text-[11px]">{item.href}</span>
                    {item.children && (
                      <span className="text-[10px] bg-lime/20 text-lime px-2 py-0.5 rounded font-bold uppercase">
                        {item.children.length} Sub-links
                      </span>
                    )}
                  </div>
                  {item.children && (
                    <div className="flex flex-wrap gap-2 pt-1 pl-4 border-l-2 border-neutral-800 text-[11px] text-neutral-400">
                      {item.children.map((sub) => (
                        <span key={sub.id} className="bg-neutral-950 px-2 py-0.5 rounded border border-neutral-800">
                          {sub.title} ({sub.href})
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Right Controls */}
                <div className="flex items-center gap-2 justify-end">
                  <button
                    disabled={idx === 0}
                    onClick={() => moveItem(idx, "UP")}
                    className="p-1.5 rounded-lg bg-neutral-800 text-neutral-300 hover:text-white disabled:opacity-30"
                    title="Move Up"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    disabled={idx === items.length - 1}
                    onClick={() => moveItem(idx, "DOWN")}
                    className="p-1.5 rounded-lg bg-neutral-800 text-neutral-300 hover:text-white disabled:opacity-30"
                    title="Move Down"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => toggleVisibility(item.id)}
                    className={`p-1.5 rounded-lg ${
                      item.isVisible ? "bg-neutral-800 text-lime" : "bg-neutral-800 text-neutral-500"
                    }`}
                    title={item.isVisible ? "Visible on Header" : "Hidden"}
                  >
                    {item.isVisible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                  </button>

                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => {
                      setEditingItem(item);
                      setFormData({ title: item.title, href: item.href, isVisible: item.isVisible });
                      setModalOpen(true);
                    }}
                    className="text-xs px-2.5"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </Button>

                  <button
                    onClick={() => deleteItem(item.id)}
                    className="p-1.5 text-red-400 hover:text-red-300"
                    title="Delete Item"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Modal */}
        <Modal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          title={editingItem ? "EDIT MENU ITEM" : "ADD MENU ITEM"}
          subtitle="Configure navigation label and target URL."
        >
          <div className="space-y-4 text-xs">
            <div>
              <label className="block text-neutral-300 font-semibold mb-1">Menu Label</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="e.g. Tournaments"
                className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime"
              />
            </div>

            <div>
              <label className="block text-neutral-300 font-semibold mb-1">Target Route / URL</label>
              <input
                type="text"
                value={formData.href}
                onChange={(e) => setFormData({ ...formData, href: e.target.value })}
                placeholder="e.g. /events"
                className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime"
              />
            </div>

            <Button onClick={handleSaveItem} className="w-full bg-lime text-black font-extrabold mt-4">
              SAVE MENU ITEM
            </Button>
          </div>
        </Modal>

      </div>
    </AdminLayout>
  );
}
