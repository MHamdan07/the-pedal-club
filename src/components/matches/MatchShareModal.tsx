"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  X, 
  Copy, 
  Check, 
  MessageCircle, 
  ExternalLink, 
  Sparkles, 
  Trophy, 
  Calendar, 
  Clock, 
  MapPin,
  Share2
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Match } from "@/types";
import { generateMatchShareText, getWhatsAppShareUrl } from "@/lib/match/match-service";

interface MatchShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  match: Match;
}

export function MatchShareModal({ isOpen, onClose, match }: MatchShareModalProps) {
  const [copiedFormat, setCopiedFormat] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  if (!isOpen) return null;

  const baseUrl = typeof window !== "undefined" ? window.location.origin : "https://thepadelrange.com";
  const publicUrl = `${baseUrl}/matches/${match.publicCode}`;
  const shareText = generateMatchShareText(match, undefined, baseUrl);
  const whatsappUrl = getWhatsAppShareUrl(match);

  const handleCopyFormat = () => {
    navigator.clipboard.writeText(shareText);
    setCopiedFormat(true);
    setTimeout(() => setCopiedFormat(false), 2000);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(publicUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
      <div className="relative w-full max-w-2xl bg-[#121212] border border-neutral-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 overflow-hidden">
        
        {/* Top Glow */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-lime to-transparent" />

        {/* Modal Header */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-lime/10 border border-lime/40 text-lime flex items-center justify-center font-athletic text-2xl font-black shadow-neon-sm">
              🎾
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 text-lime text-xs font-bold uppercase tracking-widest">
                <Sparkles className="w-3.5 h-3.5" />
                MATCH CREATED SUCCESSFULLY
              </div>
              <h3 className="font-athletic text-2xl sm:text-3xl text-white tracking-wider">
                SHAREABLE MATCH CARD & LINK
              </h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Generated Preview Card */}
        <div className="rounded-2xl bg-[#0B0B0B] border border-neutral-800 p-5 font-mono text-xs sm:text-sm text-neutral-300 whitespace-pre-wrap leading-relaxed shadow-inner overflow-x-auto select-all">
          {shareText}
        </div>

        {/* Action Buttons Row (4 Big Actions) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2">
          {/* WhatsApp Direct Share */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full"
          >
            <Button
              size="md"
              className="w-full bg-[#25D366] text-black font-extrabold text-xs sm:text-sm hover:bg-[#20bd5a] flex items-center justify-center gap-1.5 shadow-md"
            >
              <MessageCircle className="w-4 h-4 fill-black" />
              <span>WHATSAPP</span>
            </Button>
          </a>

          {/* Copy Format */}
          <Button
            onClick={handleCopyFormat}
            variant="secondary"
            size="md"
            className="text-xs sm:text-sm flex items-center justify-center gap-1.5 bg-neutral-900 border border-neutral-700 text-white hover:border-lime"
          >
            {copiedFormat ? (
              <>
                <Check className="w-4 h-4 text-lime" />
                <span className="text-lime">COPIED</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-neutral-400" />
                <span>COPY FORMAT</span>
              </>
            )}
          </Button>

          {/* Copy Link */}
          <Button
            onClick={handleCopyLink}
            variant="secondary"
            size="md"
            className="text-xs sm:text-sm flex items-center justify-center gap-1.5 bg-neutral-900 border border-neutral-700 text-white hover:border-lime"
          >
            {copiedLink ? (
              <>
                <Check className="w-4 h-4 text-lime" />
                <span className="text-lime">LINK COPIED</span>
              </>
            ) : (
              <>
                <Share2 className="w-4 h-4 text-neutral-400" />
                <span>COPY LINK</span>
              </>
            )}
          </Button>

          {/* View Public Page */}
          <Link href={`/matches/${match.publicCode}`} className="w-full">
            <Button
              variant="outline"
              size="md"
              className="w-full text-xs sm:text-sm border-lime/40 text-lime hover:bg-lime hover:text-black flex items-center justify-center gap-1.5"
            >
              <span>VIEW MATCH</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Button>
          </Link>
        </div>

        {/* Public Match URL box */}
        <div className="pt-2 text-center text-xs text-neutral-500 flex items-center justify-center gap-2">
          <span>Public Link:</span>
          <span className="text-lime font-mono font-bold select-all">{publicUrl}</span>
        </div>
      </div>
    </div>
  );
}
