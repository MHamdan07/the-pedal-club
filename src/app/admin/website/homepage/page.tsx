"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  Layers, 
  Eye, 
  ArrowUp, 
  ArrowDown, 
  EyeOff, 
  CheckCircle2, 
  Edit3, 
  Save, 
  Send, 
  Sparkles, 
  Move,
  RotateCcw,
  Plus
} from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { PublishActionBar } from "@/components/admin/PublishActionBar";
import { useCMSStore } from "@/lib/cms/cms-store";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { HomepageSectionConfig } from "@/lib/cms/types";

export default function HomepageEditorPage() {
  const { 
    homepageSections, 
    saveSectionDraft, 
    publishSection, 
    discardSectionDraft, 
    publishAllDrafts, 
    reorderHomepageSections,
    toggleSectionVisibility
  } = useCMSStore();

  const [editingSection, setEditingSection] = useState<HomepageSectionConfig | null>(null);
  const [heroForm, setHeroForm] = useState<Record<string, any>>({});

  // When clicking edit on a section
  const openSectionEditor = (section: HomepageSectionConfig) => {
    setEditingSection(section);
    setHeroForm(section.draftContent || section.content);
  };

  const handleSaveHeroDraft = () => {
    if (editingSection) {
      saveSectionDraft(editingSection.id, heroForm);
      setEditingSection(null);
    }
  };

  const moveSection = (index: number, direction: "UP" | "DOWN") => {
    const newItems = [...homepageSections];
    const targetIndex = direction === "UP" ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= newItems.length) return;
    const temp = newItems[index];
    newItems[index] = newItems[targetIndex];
    newItems[targetIndex] = temp;
    reorderHomepageSections(newItems);
  };

  return (
    <AdminLayout>
      <div className="space-y-8">
        
        {/* Publish Action Bar */}
        <PublishActionBar
          title="HOMEPAGE SECTION BUILDER"
          status="PUBLISHED"
          hasUnpublishedChanges={homepageSections.some((s) => s.hasDraftChanges)}
          onPublish={publishAllDrafts}
          previewUrl="/admin/preview/home"
        />

        {/* Section Structure Overview */}
        <div className="rounded-3xl bg-[#121212] border border-neutral-800 p-6 sm:p-8 space-y-6 shadow-2xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-athletic text-3xl text-white">HOMEPAGE SECTIONS & ORDER</h2>
              <p className="text-xs text-neutral-400">
                Reorder blocks with arrow controls, toggle visibility, and edit copy/images without touching code.
              </p>
            </div>

            <Button
              size="sm"
              onClick={publishAllDrafts}
              className="bg-lime text-black font-extrabold text-xs"
            >
              <Send className="w-3.5 h-3.5 mr-1" /> PUBLISH ALL DRAFTS
            </Button>
          </div>

          {/* Draggable/Reorderable Sections List */}
          <div className="space-y-3">
            {homepageSections.map((section, idx) => {
              const hasDraft = section.hasDraftChanges;
              return (
                <div
                  key={section.id}
                  className={`p-4 sm:p-5 rounded-2xl border transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
                    hasDraft
                      ? "bg-[#18150d] border-amber-500/40"
                      : section.isVisible
                      ? "bg-neutral-900/90 border-neutral-800 hover:border-neutral-700"
                      : "bg-neutral-950/60 border-neutral-900 opacity-60"
                  }`}
                >
                  {/* Left Index & Info */}
                  <div className="flex items-center gap-4">
                    <div className="w-8 h-8 rounded-xl bg-neutral-800 text-white font-athletic text-base flex items-center justify-center font-bold">
                      {idx + 1}
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-white text-sm">{section.name}</span>
                        {hasDraft ? (
                          <span className="text-[10px] bg-amber-500/20 text-amber-300 font-bold px-2 py-0.5 rounded border border-amber-500/30">
                            DRAFT SAVED
                          </span>
                        ) : section.isVisible ? (
                          <span className="text-[10px] bg-lime/20 text-lime font-bold px-2 py-0.5 rounded">
                            PUBLISHED
                          </span>
                        ) : (
                          <span className="text-[10px] bg-neutral-800 text-neutral-400 font-bold px-2 py-0.5 rounded">
                            HIDDEN
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-neutral-400 mt-0.5 line-clamp-1">
                        {section.description}
                      </div>
                    </div>
                  </div>

                  {/* Right Controls */}
                  <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                    {/* Reorder Buttons */}
                    <button
                      disabled={idx === 0}
                      onClick={() => moveSection(idx, "UP")}
                      className="p-2 rounded-lg bg-neutral-800 text-neutral-300 hover:text-white disabled:opacity-30 transition-colors"
                      title="Move Up"
                    >
                      <ArrowUp className="w-4 h-4" />
                    </button>
                    <button
                      disabled={idx === homepageSections.length - 1}
                      onClick={() => moveSection(idx, "DOWN")}
                      className="p-2 rounded-lg bg-neutral-800 text-neutral-300 hover:text-white disabled:opacity-30 transition-colors"
                      title="Move Down"
                    >
                      <ArrowDown className="w-4 h-4" />
                    </button>

                    {/* Visibility Toggle */}
                    <button
                      onClick={() => toggleSectionVisibility(section.id, !section.isVisible)}
                      className={`p-2 rounded-lg transition-colors ${
                        section.isVisible
                          ? "bg-neutral-800 text-lime hover:bg-neutral-700"
                          : "bg-neutral-800 text-neutral-500 hover:text-white"
                      }`}
                      title={section.isVisible ? "Hide on Website" : "Show on Website"}
                    >
                      {section.isVisible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                    </button>

                    {/* Edit Section Content */}
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() => openSectionEditor(section)}
                      className="text-xs bg-neutral-800 hover:border-lime"
                    >
                      <Edit3 className="w-3.5 h-3.5 mr-1 text-lime" /> Edit
                    </Button>

                    {/* Publish Specific Section */}
                    {hasDraft && (
                      <Button
                        size="sm"
                        onClick={() => publishSection(section.id)}
                        className="bg-lime text-black font-extrabold text-xs"
                      >
                        Publish
                      </Button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Edit Section Modal */}
        {editingSection && (
          <Modal
            isOpen={!!editingSection}
            onClose={() => setEditingSection(null)}
            title={`EDIT: ${editingSection.name.toUpperCase()}`}
            subtitle="Changes will be saved as draft. Click Publish Live when ready."
            maxWidth="xl"
          >
            <div className="space-y-4 text-xs">
              
              {/* If Hero Section */}
              {editingSection.id === "sec-hero" ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="block text-neutral-300 font-semibold mb-1">Headline Word 1</label>
                      <input
                        type="text"
                        value={heroForm.headingLine1 || ""}
                        onChange={(e) => setHeroForm({ ...heroForm, headingLine1: e.target.value })}
                        className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2 text-white font-athletic text-base focus:border-lime"
                      />
                    </div>
                    <div>
                      <label className="block text-neutral-300 font-semibold mb-1">Headline Word 2</label>
                      <input
                        type="text"
                        value={heroForm.headingLine2 || ""}
                        onChange={(e) => setHeroForm({ ...heroForm, headingLine2: e.target.value })}
                        className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2 text-white font-athletic text-base focus:border-lime"
                      />
                    </div>
                    <div>
                      <label className="block text-neutral-300 font-semibold mb-1">Headline Word 3</label>
                      <input
                        type="text"
                        value={heroForm.headingLine3 || ""}
                        onChange={(e) => setHeroForm({ ...heroForm, headingLine3: e.target.value })}
                        className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2 text-white font-athletic text-base focus:border-lime"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-neutral-300 font-semibold mb-1">Location Badge Text</label>
                    <input
                      type="text"
                      value={heroForm.locationBadge || ""}
                      onChange={(e) => setHeroForm({ ...heroForm, locationBadge: e.target.value })}
                      className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime"
                    />
                  </div>

                  <div>
                    <label className="block text-neutral-300 font-semibold mb-1">Hero Subheading Description</label>
                    <textarea
                      rows={3}
                      value={heroForm.subheading || ""}
                      onChange={(e) => setHeroForm({ ...heroForm, subheading: e.target.value })}
                      className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime"
                    />
                  </div>

                  <div>
                    <label className="block text-neutral-300 font-semibold mb-1">Background Image URL</label>
                    <input
                      type="url"
                      value={heroForm.bgImageUrl || ""}
                      onChange={(e) => setHeroForm({ ...heroForm, bgImageUrl: e.target.value })}
                      className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime font-mono text-[11px]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-neutral-300 font-semibold mb-1">Primary CTA Label</label>
                      <input
                        type="text"
                        value={heroForm.primaryButtonLabel || ""}
                        onChange={(e) => setHeroForm({ ...heroForm, primaryButtonLabel: e.target.value })}
                        className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2 text-white focus:border-lime"
                      />
                    </div>
                    <div>
                      <label className="block text-neutral-300 font-semibold mb-1">Primary CTA URL</label>
                      <input
                        type="text"
                        value={heroForm.primaryButtonUrl || ""}
                        onChange={(e) => setHeroForm({ ...heroForm, primaryButtonUrl: e.target.value })}
                        className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2 text-white focus:border-lime"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-neutral-300 font-semibold mb-1">Secondary CTA Label</label>
                      <input
                        type="text"
                        value={heroForm.secondaryButtonLabel || ""}
                        onChange={(e) => setHeroForm({ ...heroForm, secondaryButtonLabel: e.target.value })}
                        className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2 text-white focus:border-lime"
                      />
                    </div>
                    <div>
                      <label className="block text-neutral-300 font-semibold mb-1">Secondary CTA URL</label>
                      <input
                        type="text"
                        value={heroForm.secondaryButtonUrl || ""}
                        onChange={(e) => setHeroForm({ ...heroForm, secondaryButtonUrl: e.target.value })}
                        className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2 text-white focus:border-lime"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                /* Generic Section Editor */
                <div className="space-y-3">
                  <div>
                    <label className="block text-neutral-300 font-semibold mb-1">Section Title / Headline</label>
                    <input
                      type="text"
                      value={heroForm.headline || heroForm.title || ""}
                      onChange={(e) => setHeroForm({ ...heroForm, headline: e.target.value })}
                      className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime"
                    />
                  </div>

                  <div>
                    <label className="block text-neutral-300 font-semibold mb-1">Badge Callout</label>
                    <input
                      type="text"
                      value={heroForm.badge || ""}
                      onChange={(e) => setHeroForm({ ...heroForm, badge: e.target.value })}
                      className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime"
                    />
                  </div>

                  <div>
                    <label className="block text-neutral-300 font-semibold mb-1">Subtitle / Supporting Text</label>
                    <textarea
                      rows={3}
                      value={heroForm.subtitle || heroForm.subheadline || heroForm.desc || ""}
                      onChange={(e) => setHeroForm({ ...heroForm, subtitle: e.target.value })}
                      className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime"
                    />
                  </div>
                </div>
              )}

              {/* Modal Bottom Actions */}
              <div className="pt-4 border-t border-neutral-800 flex items-center justify-between">
                <Button
                  variant="ghost"
                  onClick={() => setEditingSection(null)}
                  className="text-neutral-400"
                >
                  Cancel
                </Button>

                <div className="flex items-center gap-2">
                  <Button
                    variant="secondary"
                    onClick={handleSaveHeroDraft}
                    className="bg-neutral-800 hover:border-lime text-white"
                  >
                    <Save className="w-3.5 h-3.5 mr-1 text-lime" /> Save Draft
                  </Button>

                  <Button
                    onClick={() => {
                      saveSectionDraft(editingSection.id, heroForm);
                      publishSection(editingSection.id);
                      setEditingSection(null);
                    }}
                    className="bg-lime text-black font-black"
                  >
                    <Send className="w-3.5 h-3.5 mr-1" /> Publish Now
                  </Button>
                </div>
              </div>

            </div>
          </Modal>
        )}

      </div>
    </AdminLayout>
  );
}
