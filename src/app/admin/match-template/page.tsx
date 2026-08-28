"use client";

import React, { useState } from "react";
import { 
  Edit3, 
  Sparkles, 
  Save, 
  Send, 
  Eye, 
  Check, 
  Info,
  Copy,
  MessageCircle
} from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/Button";
import { DEFAULT_MATCH_TEMPLATE } from "@/lib/match/match-service";
import { MOCK_MATCHES } from "@/lib/mock-data";
import { generateMatchShareText } from "@/lib/match/match-service";

export default function AdminMatchTemplatePage() {
  const [templateContent, setTemplateContent] = useState(DEFAULT_MATCH_TEMPLATE.templateContent);
  const [savedStatus, setSavedStatus] = useState<string | null>(null);

  const availableVariables = DEFAULT_MATCH_TEMPLATE.availableVariables;
  const sampleMatch = MOCK_MATCHES[0];
  const livePreviewText = generateMatchShareText(sampleMatch, {
    ...DEFAULT_MATCH_TEMPLATE,
    templateContent,
  });

  const handleSave = () => {
    setSavedStatus("Template published successfully!");
    setTimeout(() => setSavedStatus(null), 2500);
  };

  const insertVariable = (variable: string) => {
    setTemplateContent((prev) => `${prev} ${variable}`);
  };

  return (
    <AdminLayout>
      <div className="space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-neutral-800">
          <div>
            <div className="text-xs text-lime font-bold uppercase tracking-widest flex items-center gap-1.5">
              <Edit3 className="w-4 h-4 text-lime" />
              AUTO-GENERATED SHARE FORMAT CMS
            </div>
            <h1 className="font-athletic text-3xl sm:text-4xl text-white">
              MATCH SHARING TEMPLATE EDITOR
            </h1>
            <p className="text-xs text-neutral-400">
              Customize the automatic text generated when players share matches to WhatsApp and social channels.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Button
              size="sm"
              onClick={handleSave}
              className="bg-lime text-black font-extrabold text-xs shadow-neon-sm flex items-center gap-1.5"
            >
              <Save className="w-3.5 h-3.5" /> PUBLISH TEMPLATE
            </Button>
          </div>
        </div>

        {savedStatus && (
          <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold flex items-center gap-2">
            <Check className="w-4 h-4" /> {savedStatus}
          </div>
        )}

        {/* 2-Column Editor Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left 6 Columns: Editor */}
          <div className="lg:col-span-6 space-y-6">
            <div className="rounded-3xl bg-[#121212] border border-neutral-800 p-6 space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-neutral-800">
                <h3 className="font-athletic text-xl text-white">TEMPLATE SOURCE</h3>
                <span className="text-[10px] text-neutral-400 font-mono">WhatsApp Plaintext</span>
              </div>

              <textarea
                value={templateContent}
                onChange={(e) => setTemplateContent(e.target.value)}
                rows={14}
                className="w-full bg-neutral-950 border border-neutral-700 rounded-2xl p-4 font-mono text-xs text-neutral-200 leading-relaxed focus:border-lime focus:outline-none"
              />

              {/* Tokens Picker */}
              <div className="space-y-2 pt-2">
                <span className="text-[11px] font-bold text-neutral-400 uppercase">Available Variables (Click to Insert):</span>
                <div className="flex flex-wrap gap-1.5">
                  {availableVariables.map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => insertVariable(v)}
                      className="text-[10px] font-mono bg-neutral-900 border border-neutral-800 text-lime px-2.5 py-1 rounded-lg hover:border-lime/60 hover:bg-neutral-800 transition-all"
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right 6 Columns: Live Preview */}
          <div className="lg:col-span-6 space-y-6">
            <div className="rounded-3xl bg-[#121212] border border-lime/30 p-6 space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-neutral-800">
                <div className="flex items-center gap-2 text-lime font-athletic text-lg font-bold">
                  <Eye className="w-4 h-4" />
                  LIVE WHATSAPP PREVIEW
                </div>
                <span className="text-[10px] bg-lime/15 text-lime px-2 py-0.5 rounded font-mono font-bold">
                  REAL-TIME TOKENS
                </span>
              </div>

              <div className="rounded-2xl bg-[#0B0B0B] border border-neutral-800 p-5 font-mono text-xs sm:text-sm text-neutral-300 whitespace-pre-wrap leading-relaxed shadow-inner">
                {livePreviewText}
              </div>

              <div className="text-[11px] text-neutral-500 flex items-center gap-1.5">
                <Info className="w-3.5 h-3.5 text-lime" />
                <span>Tokens are dynamically replaced with match details and verified player names.</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </AdminLayout>
  );
}
