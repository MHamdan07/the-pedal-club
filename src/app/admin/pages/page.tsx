"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  FileText, 
  Eye, 
  Edit3, 
  Send, 
  History, 
  Sparkles, 
  Search, 
  CheckCircle2, 
  Globe, 
  ExternalLink,
  Plus
} from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { useCMSStore } from "@/lib/cms/cms-store";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { PageRecord } from "@/lib/cms/types";

export default function PageManagerPage() {
  const { pages, updatePage, publishPage } = useCMSStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [editingPage, setEditingPage] = useState<PageRecord | null>(null);
  const [pageForm, setPageForm] = useState<{ title: string; seoTitle: string; seoDescription: string }>({
    title: "",
    seoTitle: "",
    seoDescription: "",
  });

  const filteredPages = pages.filter(
    (p) =>
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.slug.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const openEditor = (page: PageRecord) => {
    setEditingPage(page);
    setPageForm({
      title: page.title,
      seoTitle: page.seoTitle,
      seoDescription: page.seoDescription,
    });
  };

  const handleSaveDraft = () => {
    if (editingPage) {
      updatePage({
        ...editingPage,
        title: pageForm.title,
        seoTitle: pageForm.seoTitle,
        seoDescription: pageForm.seoDescription,
        lastUpdated: "Draft saved just now",
      });
      setEditingPage(null);
    }
  };

  const handlePublishNow = () => {
    if (editingPage) {
      updatePage({
        ...editingPage,
        title: pageForm.title,
        seoTitle: pageForm.seoTitle,
        seoDescription: pageForm.seoDescription,
      });
      publishPage(editingPage.id);
      setEditingPage(null);
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-lime font-bold text-xs uppercase tracking-widest mb-1">
              <FileText className="w-3.5 h-3.5" />
              SITE PAGES & METADATA
            </div>
            <h1 className="font-athletic text-3xl sm:text-5xl text-white tracking-tight">
              PAGE <span className="text-lime">MANAGER</span>
            </h1>
            <p className="text-xs sm:text-sm text-neutral-400 max-w-xl">
              Control page titles, publishing states, SEO tags, and view traffic metrics across all 13 club routes.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative w-64">
              <Search className="w-4 h-4 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search page or route..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#121212] border border-neutral-800 rounded-xl pl-9 pr-3.5 py-2 text-xs text-white placeholder-neutral-500 focus:border-lime focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Pages Table */}
        <div className="rounded-3xl bg-[#121212] border border-neutral-800 overflow-hidden shadow-2xl">
          
          {/* Table Header */}
          <div className="grid grid-cols-12 px-6 py-4 bg-neutral-900/80 border-b border-neutral-800 text-xs font-bold text-neutral-400 uppercase tracking-wider">
            <div className="col-span-4">PAGE NAME & ROUTE</div>
            <div className="col-span-2 text-center">STATUS</div>
            <div className="col-span-3">LAST UPDATED</div>
            <div className="col-span-3 text-right">ACTIONS</div>
          </div>

          {/* Table Rows */}
          <div className="divide-y divide-neutral-800/60">
            {filteredPages.map((page) => (
              <div
                key={page.id}
                className="grid grid-cols-12 px-6 py-4 items-center hover:bg-neutral-800/30 transition-colors text-xs"
              >
                {/* Name & Slug */}
                <div className="col-span-4 space-y-0.5">
                  <div className="font-athletic text-lg text-white font-bold">{page.title}</div>
                  <div className="text-[11px] font-mono text-lime flex items-center gap-1">
                    <span>{page.slug}</span>
                    <Link href={page.slug} target="_blank">
                      <ExternalLink className="w-3 h-3 text-neutral-500 hover:text-white" />
                    </Link>
                  </div>
                </div>

                {/* Status Badge */}
                <div className="col-span-2 text-center">
                  <span className="text-[10px] bg-lime/20 text-lime font-bold px-2.5 py-0.5 rounded uppercase border border-lime/30">
                    {page.status}
                  </span>
                </div>

                {/* Last Updated */}
                <div className="col-span-3 space-y-0.5 text-neutral-400">
                  <div>{page.lastUpdated}</div>
                  <div className="text-[10px] text-neutral-500">By {page.updatedBy}</div>
                </div>

                {/* Actions */}
                <div className="col-span-3 flex items-center justify-end gap-2">
                  <Link href={`/admin/preview${page.slug === "/" ? "/home" : page.slug}`} target="_blank">
                    <Button variant="ghost" size="sm" className="text-xs text-neutral-400 hover:text-white px-2.5">
                      <Eye className="w-3.5 h-3.5" />
                    </Button>
                  </Link>

                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => openEditor(page)}
                    className="text-xs bg-neutral-900 border-neutral-800 hover:border-lime"
                  >
                    <Edit3 className="w-3.5 h-3.5 mr-1 text-lime" /> Edit
                  </Button>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Edit Page Modal */}
        {editingPage && (
          <Modal
            isOpen={!!editingPage}
            onClose={() => setEditingPage(null)}
            title={`EDIT PAGE: ${editingPage.title.toUpperCase()}`}
            subtitle={`Route: ${editingPage.slug}`}
          >
            <div className="space-y-4 text-xs">
              <div>
                <label className="block text-neutral-300 font-semibold mb-1">Page Title</label>
                <input
                  type="text"
                  value={pageForm.title}
                  onChange={(e) => setPageForm({ ...pageForm, title: e.target.value })}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime"
                />
              </div>

              <div>
                <label className="block text-neutral-300 font-semibold mb-1">SEO Title (Browser Tab & Google)</label>
                <input
                  type="text"
                  value={pageForm.seoTitle}
                  onChange={(e) => setPageForm({ ...pageForm, seoTitle: e.target.value })}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime"
                />
              </div>

              <div>
                <label className="block text-neutral-300 font-semibold mb-1">Meta Description</label>
                <textarea
                  rows={3}
                  value={pageForm.seoDescription}
                  onChange={(e) => setPageForm({ ...pageForm, seoDescription: e.target.value })}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime"
                />
              </div>

              <div className="pt-4 border-t border-neutral-800 flex items-center justify-between">
                <Button variant="ghost" onClick={() => setEditingPage(null)} className="text-neutral-400">
                  Cancel
                </Button>
                <div className="flex items-center gap-2">
                  <Button variant="secondary" onClick={handleSaveDraft} className="text-white">
                    Save Draft
                  </Button>
                  <Button onClick={handlePublishNow} className="bg-lime text-black font-extrabold">
                    <Send className="w-3.5 h-3.5 mr-1" /> Publish Live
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
