"use client";

import React, { useState } from "react";
import Image from "next/image";
import { 
  Image as ImageIcon, 
  Upload, 
  Search, 
  Folder, 
  Trash2, 
  Copy, 
  CheckCircle2, 
  Sparkles, 
  ExternalLink,
  Plus
} from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { useCMSStore } from "@/lib/cms/cms-store";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { MediaAsset } from "@/lib/cms/types";

export default function MediaLibraryPage() {
  const { mediaAssets, addMediaAsset, deleteMediaAsset } = useCMSStore();
  const [selectedFolder, setSelectedFolder] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const [newAsset, setNewAsset] = useState({
    filename: "",
    url: "",
    folder: "Courts" as MediaAsset["folder"],
    altText: "",
    caption: "",
  });

  const folders = ["ALL", "Brand", "Courts", "Coaching", "Coach Sajjad", "Events", "Players", "Gallery", "Shop", "News"];

  const filteredAssets = mediaAssets.filter((asset) => {
    const matchesFolder = selectedFolder === "ALL" || asset.folder === selectedFolder;
    const matchesSearch =
      asset.filename.toLowerCase().includes(searchQuery.toLowerCase()) ||
      asset.caption.toLowerCase().includes(searchQuery.toLowerCase()) ||
      asset.altText.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFolder && matchesSearch;
  });

  const handleCopyUrl = (url: string, id: string) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAsset.filename || !newAsset.url) return;

    const asset: MediaAsset = {
      id: `med-${Date.now()}`,
      filename: newAsset.filename,
      url: newAsset.url,
      folder: newAsset.folder,
      fileSize: "680 KB",
      dimensions: "1920 x 1080",
      altText: newAsset.altText || newAsset.filename,
      caption: newAsset.caption || "Club asset",
      usedOn: ["Website CMS"],
      uploadedAt: "26 Aug 2026",
    };

    addMediaAsset(asset);
    setUploadModalOpen(false);
    setNewAsset({ filename: "", url: "", folder: "Courts", altText: "", caption: "" });
  };

  return (
    <AdminLayout>
      <div className="space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-lime font-bold text-xs uppercase tracking-widest mb-1">
              <ImageIcon className="w-3.5 h-3.5" />
              DIGITAL ASSET MANAGEMENT
            </div>
            <h1 className="font-athletic text-3xl sm:text-5xl text-white tracking-tight">
              MEDIA <span className="text-lime">LIBRARY</span>
            </h1>
            <p className="text-xs sm:text-sm text-neutral-400 max-w-xl">
              Upload, organize, and reference high-resolution club photography, branding graphics, and promotional flyers.
            </p>
          </div>

          <Button
            size="sm"
            onClick={() => setUploadModalOpen(true)}
            className="bg-lime text-black font-extrabold text-xs"
          >
            <Upload className="w-3.5 h-3.5 mr-1" /> Upload Media
          </Button>
        </div>

        {/* Filters & Search */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-[#121212] p-3 rounded-2xl border border-neutral-800">
          {/* Folders */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
            {folders.map((f) => (
              <button
                key={f}
                onClick={() => setSelectedFolder(f)}
                className={`px-3 py-1.5 rounded-xl font-athletic text-xs whitespace-nowrap transition-all ${
                  selectedFolder === f
                    ? "bg-lime text-black font-black shadow-neon-sm"
                    : "text-neutral-400 hover:text-white bg-neutral-900"
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search filename or caption..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-neutral-900 border border-neutral-800 rounded-xl pl-9 pr-3.5 py-1.5 text-xs text-white placeholder-neutral-500 focus:border-lime focus:outline-none"
            />
          </div>
        </div>

        {/* Media Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredAssets.map((asset) => (
            <div
              key={asset.id}
              className="rounded-2xl bg-[#121212] border border-neutral-800 overflow-hidden group hover:border-lime/40 transition-all flex flex-col justify-between shadow-xl"
            >
              <div>
                <div className="relative aspect-video bg-neutral-900 overflow-hidden">
                  <Image
                    src={asset.url}
                    alt={asset.altText}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-2 left-2">
                    <span className="bg-black/80 backdrop-blur-md text-lime font-athletic text-[10px] px-2 py-0.5 rounded border border-lime/30 uppercase font-bold">
                      {asset.folder}
                    </span>
                  </div>
                </div>

                <div className="p-4 space-y-1 text-xs">
                  <div className="font-bold text-white truncate" title={asset.filename}>
                    {asset.filename}
                  </div>
                  <div className="text-neutral-400 text-[11px] line-clamp-1">{asset.caption}</div>
                  <div className="flex items-center gap-3 text-[10px] text-neutral-500 pt-1">
                    <span>{asset.dimensions}</span>
                    <span>•</span>
                    <span>{asset.fileSize}</span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="p-4 pt-0 border-t border-neutral-800/80 mt-2 flex items-center justify-between text-xs">
                <button
                  onClick={() => handleCopyUrl(asset.url, asset.id)}
                  className="flex items-center gap-1 text-lime font-bold hover:underline"
                >
                  {copiedId === asset.id ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" /> Copy URL
                    </>
                  )}
                </button>

                <button
                  onClick={() => {
                    if (confirm(`Delete ${asset.filename}?`)) {
                      deleteMediaAsset(asset.id);
                    }
                  }}
                  className="text-neutral-500 hover:text-red-400 p-1"
                  title="Delete Asset"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Upload Modal */}
        <Modal
          isOpen={uploadModalOpen}
          onClose={() => setUploadModalOpen(false)}
          title="REGISTER DIGITAL MEDIA ASSET"
          subtitle="Add high-res photo or graphic URL to media library."
        >
          <form onSubmit={handleUploadSubmit} className="space-y-4 text-xs">
            <div>
              <label className="block text-neutral-300 font-semibold mb-1">Asset Filename *</label>
              <input
                type="text"
                required
                value={newAsset.filename}
                onChange={(e) => setNewAsset({ ...newAsset, filename: e.target.value })}
                placeholder="e.g. center-court-night.jpg"
                className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime"
              />
            </div>

            <div>
              <label className="block text-neutral-300 font-semibold mb-1">Image / Video URL *</label>
              <input
                type="url"
                required
                value={newAsset.url}
                onChange={(e) => setNewAsset({ ...newAsset, url: e.target.value })}
                placeholder="https://..."
                className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime font-mono text-[11px]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-neutral-300 font-semibold mb-1">Target Folder</label>
                <select
                  value={newAsset.folder}
                  onChange={(e) => setNewAsset({ ...newAsset, folder: e.target.value as any })}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime"
                >
                  {folders.filter(f => f !== "ALL").map(f => (
                    <option key={f} value={f}>{f}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-neutral-300 font-semibold mb-1">Alt Text</label>
                <input
                  type="text"
                  value={newAsset.altText}
                  onChange={(e) => setNewAsset({ ...newAsset, altText: e.target.value })}
                  placeholder="Accessibility description"
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime"
                />
              </div>
            </div>

            <div>
              <label className="block text-neutral-300 font-semibold mb-1">Caption</label>
              <input
                type="text"
                value={newAsset.caption}
                onChange={(e) => setNewAsset({ ...newAsset, caption: e.target.value })}
                placeholder="Display caption on website"
                className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime"
              />
            </div>

            <Button type="submit" className="w-full bg-lime text-black font-extrabold mt-4">
              ADD TO MEDIA LIBRARY
            </Button>
          </form>
        </Modal>

      </div>
    </AdminLayout>
  );
}
