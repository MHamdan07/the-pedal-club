"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Save, 
  Eye, 
  Send, 
  Calendar, 
  RotateCcw, 
  History, 
  CheckCircle2, 
  AlertCircle,
  Clock
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";

interface PublishActionBarProps {
  title: string;
  status?: "DRAFT" | "PUBLISHED" | "SCHEDULED" | "ARCHIVED";
  lastSaved?: string;
  hasUnpublishedChanges?: boolean;
  onSaveDraft?: () => void;
  onPublish?: () => void;
  onDiscard?: () => void;
  previewUrl?: string;
  versions?: { versionNumber: number; savedAt: string; savedBy: string; status: string }[];
  onRestoreVersion?: (versionNumber: number) => void;
}

export function PublishActionBar({
  title,
  status = "PUBLISHED",
  lastSaved = "Just now",
  hasUnpublishedChanges = false,
  onSaveDraft,
  onPublish,
  onDiscard,
  previewUrl,
  versions = [],
  onRestoreVersion,
}: PublishActionBarProps) {
  const [scheduleModalOpen, setScheduleModalOpen] = useState(false);
  const [historyModalOpen, setHistoryModalOpen] = useState(false);
  const [scheduleDate, setScheduleDate] = useState("2026-08-29T18:00");
  const [successToast, setSuccessToast] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setSuccessToast(msg);
    setTimeout(() => setSuccessToast(null), 3000);
  };

  const handleSave = () => {
    if (onSaveDraft) onSaveDraft();
    triggerToast("Draft saved successfully. Public website unchanged.");
  };

  const handlePublish = () => {
    if (onPublish) onPublish();
    triggerToast("Published! Live website updated.");
  };

  const handleDiscard = () => {
    if (confirm("Discard all unpublished draft changes? The live website will remain unchanged.")) {
      if (onDiscard) onDiscard();
      triggerToast("Draft discarded.");
    }
  };

  return (
    <>
      <div className="bg-[#141414] border border-neutral-800 rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xl">
        {/* Left Status & Title */}
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span
              className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${
                hasUnpublishedChanges
                  ? "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                  : status === "PUBLISHED"
                  ? "bg-lime/20 text-lime border border-lime/30"
                  : "bg-neutral-800 text-neutral-300"
              }`}
            >
              {hasUnpublishedChanges ? "● Draft Changes Pending" : `● ${status}`}
            </span>
            <span className="text-xs text-neutral-400">Last updated: {lastSaved}</span>
          </div>
          <h2 className="font-athletic text-2xl text-white">{title}</h2>
        </div>

        {/* Right Actions Grid */}
        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          {/* History */}
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => setHistoryModalOpen(true)}
            className="text-xs px-3"
          >
            <History className="w-3.5 h-3.5 mr-1" /> Revisions
          </Button>

          {/* Preview */}
          {previewUrl && (
            <Link href={previewUrl} target="_blank">
              <Button type="button" variant="secondary" size="sm" className="text-xs px-3">
                <Eye className="w-3.5 h-3.5 mr-1 text-lime" /> Preview
              </Button>
            </Link>
          )}

          {/* Discard */}
          {hasUnpublishedChanges && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={handleDiscard}
              className="text-xs text-red-400 hover:text-red-300 hover:bg-red-500/10 px-3"
            >
              <RotateCcw className="w-3.5 h-3.5 mr-1" /> Discard
            </Button>
          )}

          {/* Save Draft */}
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={handleSave}
            className="text-xs bg-neutral-900 border-neutral-700 text-white hover:border-lime px-4"
          >
            <Save className="w-3.5 h-3.5 mr-1 text-lime" /> Save Draft
          </Button>

          {/* Schedule */}
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => setScheduleModalOpen(true)}
            className="text-xs px-3 hidden sm:inline-flex"
          >
            <Clock className="w-3.5 h-3.5 mr-1" /> Schedule
          </Button>

          {/* Publish Now */}
          <Button
            type="button"
            size="sm"
            onClick={handlePublish}
            className="text-xs bg-lime text-black font-black px-5 shadow-neon-sm"
          >
            <Send className="w-3.5 h-3.5 mr-1" /> Publish Live
          </Button>
        </div>
      </div>

      {/* Toast Notification */}
      {successToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-neutral-950 border border-lime text-white px-4 py-3 rounded-xl shadow-2xl flex items-center gap-3 animate-in fade-in slide-in-from-bottom-3">
          <CheckCircle2 className="w-5 h-5 text-lime" />
          <span className="text-xs font-semibold">{successToast}</span>
        </div>
      )}

      {/* Schedule Publish Modal */}
      <Modal
        isOpen={scheduleModalOpen}
        onClose={() => setScheduleModalOpen(false)}
        title="SCHEDULE PUBLISHING"
        subtitle="Set an automated date and time for this draft to go live."
      >
        <div className="space-y-4 text-xs">
          <div>
            <label className="block text-neutral-300 uppercase font-semibold mb-1">
              Publish Date & Time (PKT - UTC+5)
            </label>
            <input
              type="datetime-local"
              value={scheduleDate}
              onChange={(e) => setScheduleDate(e.target.value)}
              className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime"
            />
          </div>

          <div className="p-3 bg-neutral-900 rounded-xl border border-neutral-800 text-neutral-400">
            ⏰ The content will automatically become visible on the public website at the scheduled time without manual intervention.
          </div>

          <Button
            className="w-full bg-lime text-black font-extrabold"
            onClick={() => {
              setScheduleModalOpen(false);
              triggerToast(`Scheduled for ${scheduleDate.replace("T", " @ ")}`);
            }}
          >
            CONFIRM SCHEDULED PUBLISH
          </Button>
        </div>
      </Modal>

      {/* Version History Modal */}
      <Modal
        isOpen={historyModalOpen}
        onClose={() => setHistoryModalOpen(false)}
        title="VERSION HISTORY & REVISIONS"
        subtitle="Restore previous published states or compare changes."
      >
        <div className="space-y-3 text-xs">
          {versions.length === 0 ? (
            <div className="p-4 text-center text-neutral-500 bg-neutral-900 rounded-xl">
              No previous revisions recorded yet.
            </div>
          ) : (
            versions.map((v) => (
              <div
                key={v.versionNumber}
                className="p-3.5 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-between"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-white font-athletic text-base">v{v.versionNumber}</span>
                    <span className="text-[10px] bg-lime/20 text-lime px-2 py-0.5 rounded font-bold">
                      {v.status}
                    </span>
                  </div>
                  <div className="text-neutral-400 text-[11px]">Saved on {v.savedAt} by {v.savedBy}</div>
                </div>

                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => {
                    if (onRestoreVersion) onRestoreVersion(v.versionNumber);
                    setHistoryModalOpen(false);
                    triggerToast(`Restored version v${v.versionNumber} into current draft.`);
                  }}
                  className="text-xs px-3"
                >
                  <RotateCcw className="w-3.5 h-3.5 mr-1" /> Restore to Draft
                </Button>
              </div>
            ))
          )}
        </div>
      </Modal>
    </>
  );
}
