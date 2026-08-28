"use client";

import React, { useState } from "react";
import { 
  Sliders, 
  Phone, 
  MapPin, 
  Clock, 
  Share2, 
  Save, 
  CheckCircle2, 
  Sparkles, 
  ShieldAlert 
} from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { useCMSStore } from "@/lib/cms/cms-store";
import { Button } from "@/components/ui/Button";

export default function ClubSettingsPage() {
  const { siteSettings, updateSiteSettings } = useCMSStore();
  const [form, setForm] = useState(siteSettings);
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateSiteSettings(form);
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
              <Sliders className="w-3.5 h-3.5" />
              CENTRAL CLUB CONFIGURATION
            </div>
            <h1 className="font-athletic text-3xl sm:text-5xl text-white tracking-tight">
              CLUB <span className="text-lime">SETTINGS</span>
            </h1>
            <p className="text-xs sm:text-sm text-neutral-400 max-w-xl">
              Centralized store for official club name, phone lines, Google Maps URL, operating hours, and social channels.
            </p>
          </div>
        </div>

        {saved && (
          <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 flex items-center gap-3 animate-in fade-in">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <span className="text-xs font-semibold">Club settings saved! All public header, footer, and contact pages updated.</span>
          </div>
        )}

        {/* Form Container */}
        <form onSubmit={handleSubmit} className="space-y-8">
          
          {/* General Brand & Identity */}
          <div className="rounded-3xl bg-[#121212] border border-neutral-800 p-6 sm:p-8 space-y-4 shadow-2xl">
            <h2 className="font-athletic text-2xl text-white">GENERAL CLUB IDENTITY</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block text-neutral-300 font-semibold mb-1">Official Club Name</label>
                <input
                  type="text"
                  required
                  value={form.clubName}
                  onChange={(e) => setForm({ ...form, clubName: e.target.value })}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime font-athletic text-base"
                />
              </div>

              <div>
                <label className="block text-neutral-300 font-semibold mb-1">Brand Tagline</label>
                <input
                  type="text"
                  value={form.tagline}
                  onChange={(e) => setForm({ ...form, tagline: e.target.value })}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime font-athletic text-base"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-neutral-300 font-semibold mb-1">Club Description</label>
                <textarea
                  rows={2}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime leading-relaxed"
                />
              </div>
            </div>
          </div>

          {/* Contact & Location */}
          <div className="rounded-3xl bg-[#121212] border border-neutral-800 p-6 sm:p-8 space-y-4 shadow-2xl">
            <h2 className="font-athletic text-2xl text-white">CONTACT LINES & LOCATION</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block text-neutral-300 font-semibold mb-1">Primary Phone / WhatsApp</label>
                <input
                  type="text"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime font-mono text-lime font-bold"
                />
              </div>

              <div>
                <label className="block text-neutral-300 font-semibold mb-1">Alternative Phone</label>
                <input
                  type="text"
                  value={form.altPhone}
                  onChange={(e) => setForm({ ...form, altPhone: e.target.value })}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime font-mono"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-neutral-300 font-semibold mb-1">Official Address</label>
                <input
                  type="text"
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-neutral-300 font-semibold mb-1">Google Maps URL</label>
                <input
                  type="url"
                  value={form.googleMapsUrl}
                  onChange={(e) => setForm({ ...form, googleMapsUrl: e.target.value })}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime font-mono text-[11px]"
                />
              </div>
            </div>
          </div>

          {/* Operating Hours & Special Closures */}
          <div className="rounded-3xl bg-[#121212] border border-neutral-800 p-6 sm:p-8 space-y-4 shadow-2xl">
            <h2 className="font-athletic text-2xl text-white">OPERATING HOURS & SPECIAL CLOSURES</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block text-neutral-300 font-semibold mb-1">Daily Operating Hours</label>
                <input
                  type="text"
                  value={form.openingHoursWeekday}
                  onChange={(e) => setForm({ ...form, openingHoursWeekday: e.target.value })}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime"
                />
              </div>

              <div>
                <label className="block text-neutral-300 font-semibold mb-1">Weekend Schedule</label>
                <input
                  type="text"
                  value={form.openingHoursWeekend}
                  onChange={(e) => setForm({ ...form, openingHoursWeekend: e.target.value })}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime"
                />
              </div>
            </div>
          </div>

          {/* Social Channels */}
          <div className="rounded-3xl bg-[#121212] border border-neutral-800 p-6 sm:p-8 space-y-4 shadow-2xl">
            <h2 className="font-athletic text-2xl text-white">OFFICIAL SOCIAL MEDIA LINKS</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block text-neutral-300 font-semibold mb-1">Instagram URL</label>
                <input
                  type="url"
                  value={form.social.instagram}
                  onChange={(e) => setForm({ ...form, social: { ...form.social, instagram: e.target.value } })}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime font-mono text-[11px]"
                />
              </div>

              <div>
                <label className="block text-neutral-300 font-semibold mb-1">Facebook URL</label>
                <input
                  type="url"
                  value={form.social.facebook}
                  onChange={(e) => setForm({ ...form, social: { ...form.social, facebook: e.target.value } })}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime font-mono text-[11px]"
                />
              </div>

              <div>
                <label className="block text-neutral-300 font-semibold mb-1">WhatsApp Direct Link</label>
                <input
                  type="url"
                  value={form.social.whatsapp}
                  onChange={(e) => setForm({ ...form, social: { ...form.social, whatsapp: e.target.value } })}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime font-mono text-[11px]"
                />
              </div>

              <div>
                <label className="block text-neutral-300 font-semibold mb-1">TikTok URL</label>
                <input
                  type="url"
                  value={form.social.tiktok}
                  onChange={(e) => setForm({ ...form, social: { ...form.social, tiktok: e.target.value } })}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime font-mono text-[11px]"
                />
              </div>
            </div>
          </div>

          <Button type="submit" size="lg" className="bg-lime text-black font-black px-10 shadow-neon-sm">
            <Save className="w-4 h-4 mr-2" /> SAVE ALL CLUB SETTINGS
          </Button>

        </form>

      </div>
    </AdminLayout>
  );
}
