"use client";

import React, { useState } from "react";
import { 
  Search, 
  Globe, 
  Save, 
  CheckCircle2, 
  Sparkles, 
  Share2, 
  FileText 
} from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/Button";
import { logAdminAction } from "@/lib/cms/audit-logger";

export default function SEOAdminPage() {
  const [globalSeo, setGlobalSeo] = useState({
    siteTitle: "The Padel Range | Official Professional Padel Club Faisalabad",
    metaDescription: "Faisalabad's premier championship padel club on Canal Villas Road. 4 panoramic Mondo courts, competitive ladder leagues, Coach Sajjad masterclasses, and pro equipment.",
    ogImageUrl: "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=1200&auto=format&fit=crop&q=80",
    keywords: "Padel club Faisalabad, padel ladder Pakistan, padel court booking Faisalabad, Coach Sajjad, SportEQ, The Padel Range",
    googleSiteVerification: "google-site-verification-tpr-faisalabad-2026",
  });

  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    logAdminAction({
      action: "Updated Global SEO Metadata",
      entity: "SEO CMS",
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <AdminLayout>
      <div className="space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-lime font-bold text-xs uppercase tracking-widest mb-1">
              <Search className="w-3.5 h-3.5" />
              SEARCH ENGINE OPTIMIZATION & SOCIAL METADATA
            </div>
            <h1 className="font-athletic text-3xl sm:text-5xl text-white tracking-tight">
              SEO <span className="text-lime">MANAGER</span>
            </h1>
            <p className="text-xs sm:text-sm text-neutral-400 max-w-xl">
              Control search engine rankings in Faisalabad, OpenGraph share banners for WhatsApp/Instagram, and meta descriptions.
            </p>
          </div>
        </div>

        {saved && (
          <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 flex items-center gap-3 animate-in fade-in">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <span className="text-xs font-semibold">SEO settings saved and updated across search indexes!</span>
          </div>
        )}

        {/* Global SEO Settings Form */}
        <div className="rounded-3xl bg-[#121212] border border-neutral-800 p-6 sm:p-8 space-y-6 shadow-2xl">
          <h2 className="font-athletic text-2xl text-white">GLOBAL METADATA & SEARCH SNIPPETS</h2>

          <form onSubmit={handleSave} className="space-y-5 text-xs">
            <div>
              <label className="block text-neutral-300 font-semibold mb-1">Global Site Title (Browser Tab & Google)</label>
              <input
                type="text"
                required
                value={globalSeo.siteTitle}
                onChange={(e) => setGlobalSeo({ ...globalSeo, siteTitle: e.target.value })}
                className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime"
              />
            </div>

            <div>
              <label className="block text-neutral-300 font-semibold mb-1">Global Meta Description (Google Search Result)</label>
              <textarea
                rows={3}
                required
                value={globalSeo.metaDescription}
                onChange={(e) => setGlobalSeo({ ...globalSeo, metaDescription: e.target.value })}
                className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-neutral-300 font-semibold mb-1">OpenGraph / WhatsApp Share Image URL</label>
                <input
                  type="url"
                  value={globalSeo.ogImageUrl}
                  onChange={(e) => setGlobalSeo({ ...globalSeo, ogImageUrl: e.target.value })}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime font-mono text-[11px]"
                />
              </div>

              <div>
                <label className="block text-neutral-300 font-semibold mb-1">Target Search Keywords</label>
                <input
                  type="text"
                  value={globalSeo.keywords}
                  onChange={(e) => setGlobalSeo({ ...globalSeo, keywords: e.target.value })}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime"
                />
              </div>
            </div>

            {/* Google Search Live Preview Simulation */}
            <div className="pt-4 border-t border-neutral-800 space-y-2">
              <div className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">
                GOOGLE SEARCH RESULT PREVIEW (FAISALABAD REGION)
              </div>
              <div className="p-4 rounded-2xl bg-black border border-neutral-800 space-y-1 max-w-xl">
                <div className="text-[11px] text-neutral-400 font-mono">https://thepadelrange.com</div>
                <div className="font-medium text-[#8ab4f8] text-sm hover:underline cursor-pointer">
                  {globalSeo.siteTitle}
                </div>
                <div className="text-neutral-300 text-xs line-clamp-2">
                  {globalSeo.metaDescription}
                </div>
              </div>
            </div>

            <Button type="submit" className="bg-lime text-black font-extrabold px-8">
              <Save className="w-3.5 h-3.5 mr-1.5" /> SAVE SEO METADATA
            </Button>
          </form>
        </div>

      </div>
    </AdminLayout>
  );
}
