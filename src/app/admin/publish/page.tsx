"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Send, 
  CheckCircle2, 
  AlertCircle, 
  Eye, 
  RotateCcw, 
  Clock, 
  Calendar, 
  Sparkles,
  ArrowRight,
  ShieldCheck
} from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { useCMSStore } from "@/lib/cms/cms-store";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";

export default function PublishCenterPage() {
  const { 
    homepageSections, 
    publishAllDrafts, 
    publishSection, 
    discardSectionDraft 
  } = useCMSStore();

  const pendingSections = homepageSections.filter((s) => s.hasDraftChanges);
  const [scheduleModalOpen, setScheduleModalOpen] = useState(false);
  const [scheduleTime, setScheduleTime] = useState("2026-08-29T18:00");
  const [publishSuccess, setPublishSuccess] = useState(false);

  const handlePublishAll = () => {
    publishAllDrafts();
    setPublishSuccess(true);
    setTimeout(() => setPublishSuccess(false), 4000);
  };

  return (
    <AdminLayout>
      <div className="space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-lime font-bold text-xs uppercase tracking-widest mb-1">
              <Send className="w-3.5 h-3.5" />
              RELEASE & VERSION CONTROL
            </div>
            <h1 className="font-athletic text-3xl sm:text-5xl text-white tracking-tight">
              PUBLISH <span className="text-lime">CENTER</span>
            </h1>
            <p className="text-xs sm:text-sm text-neutral-400 max-w-xl">
              Inspect draft changes, compare side-by-side versions, and release updates to the public website.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Button
              size="sm"
              variant="secondary"
              onClick={() => setScheduleModalOpen(true)}
              className="text-xs"
            >
              <Clock className="w-3.5 h-3.5 mr-1" /> Schedule Release
            </Button>

            <Button
              size="sm"
              disabled={pendingSections.length === 0}
              onClick={handlePublishAll}
              className="bg-lime text-black font-black text-xs shadow-neon-sm disabled:opacity-40"
            >
              <Send className="w-3.5 h-3.5 mr-1.5" /> PUBLISH ALL ({pendingSections.length})
            </Button>
          </div>
        </div>

        {/* Success Alert */}
        {publishSuccess && (
          <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 flex items-center gap-3 animate-in fade-in">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <div className="text-xs font-semibold">
              All changes published live successfully! The public site has been updated.
            </div>
          </div>
        )}

        {/* Pending Drafts List */}
        <div className="rounded-3xl bg-[#121212] border border-neutral-800 p-6 sm:p-8 space-y-6 shadow-2xl">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-athletic text-2xl text-white">PENDING UNPUBLISHED CHANGES</h2>
              <p className="text-xs text-neutral-400">Review before publishing to ensure brand and layout consistency.</p>
            </div>
            <span className="text-xs font-bold text-lime">
              {pendingSections.length} Sections Pending
            </span>
          </div>

          {pendingSections.length === 0 ? (
            <div className="py-12 text-center space-y-3 bg-neutral-900/60 rounded-2xl border border-neutral-800">
              <div className="w-12 h-12 rounded-full bg-lime/20 text-lime flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div className="font-athletic text-xl text-white">ALL CONTENT IS CURRENT & LIVE</div>
              <p className="text-xs text-neutral-400 max-w-sm mx-auto">
                There are no pending drafts. Any new edits in Homepage or Page Builder will appear here for review.
              </p>
              <Link href="/admin/website/homepage">
                <Button size="sm" variant="secondary" className="text-xs mt-2">
                  Open Homepage Editor →
                </Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {pendingSections.map((sec) => (
                <div
                  key={sec.id}
                  className="p-5 rounded-2xl bg-neutral-900 border border-neutral-800 space-y-4 text-xs"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-neutral-800">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-white text-sm">{sec.name}</span>
                      <span className="text-[10px] bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded font-bold uppercase">
                        DRAFT MODIFIED
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => discardSectionDraft(sec.id)}
                        className="text-xs text-red-400 hover:text-red-300"
                      >
                        Discard
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => publishSection(sec.id)}
                        className="bg-lime text-black font-extrabold text-xs"
                      >
                        <Send className="w-3.5 h-3.5 mr-1" /> Publish This
                      </Button>
                    </div>
                  </div>

                  {/* Side by side diff preview */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Live Version */}
                    <div className="p-3.5 rounded-xl bg-neutral-950 border border-neutral-800 space-y-1">
                      <div className="text-[10px] font-bold text-neutral-500 uppercase tracking-wider">
                        CURRENT LIVE VERSION
                      </div>
                      <div className="font-bold text-white text-sm">
                        {sec.content.headingLine1 ? `${sec.content.headingLine1} ${sec.content.headingLine2 || ""} ${sec.content.headingLine3 || ""}` : (sec.content.headline || sec.title)}
                      </div>
                      <div className="text-neutral-400 text-[11px]">
                        {sec.content.subheading || sec.content.subtitle || sec.description}
                      </div>
                    </div>

                    {/* Draft Version */}
                    <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 space-y-1">
                      <div className="text-[10px] font-bold text-amber-300 uppercase tracking-wider">
                        NEW DRAFT VERSION
                      </div>
                      <div className="font-bold text-white text-sm">
                        {sec.draftContent?.headingLine1 ? `${sec.draftContent.headingLine1} ${sec.draftContent.headingLine2 || ""} ${sec.draftContent.headingLine3 || ""}` : (sec.draftContent?.headline || sec.title)}
                      </div>
                      <div className="text-neutral-300 text-[11px]">
                        {sec.draftContent?.subheading || sec.draftContent?.subtitle || sec.description}
                      </div>
                    </div>
                  </div>

                </div>
              ))}
            </div>
          )}
        </div>

        {/* Scheduled Publish Modal */}
        <Modal
          isOpen={scheduleModalOpen}
          onClose={() => setScheduleModalOpen(false)}
          title="SCHEDULE BULK RELEASE"
          subtitle="All pending drafts will be published at this designated time."
        >
          <div className="space-y-4 text-xs">
            <div>
              <label className="block text-neutral-300 font-semibold mb-1">
                Release Date & Time (PKT)
              </label>
              <input
                type="datetime-local"
                value={scheduleTime}
                onChange={(e) => setScheduleTime(e.target.value)}
                className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime"
              />
            </div>

            <Button
              className="w-full bg-lime text-black font-extrabold mt-4"
              onClick={() => {
                setScheduleModalOpen(false);
                alert(`Scheduled release confirmed for ${scheduleTime.replace("T", " @ ")}`);
              }}
            >
              CONFIRM SCHEDULED RELEASE
            </Button>
          </div>
        </Modal>

      </div>
    </AdminLayout>
  );
}
