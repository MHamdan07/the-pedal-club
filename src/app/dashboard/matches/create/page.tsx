import React from "react";
import type { Metadata } from "next";
import { CreateMatchForm } from "@/components/matches/CreateMatchForm";
import { Sparkles, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Create Match | Player Dashboard",
  description: "Organize a new match at The Padel Range.",
};

export default function DashboardCreateMatchPage() {
  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-lime/10 border border-lime/30 text-lime text-xs font-athletic tracking-widest uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            MATCH CREATOR
          </div>
          <h1 className="font-athletic text-3xl sm:text-4xl text-white tracking-wider">
            CREATE NEW MATCH
          </h1>
          <p className="text-xs sm:text-sm text-neutral-400">
            Publish match information and generate your WhatsApp invitation card.
          </p>
        </div>

        <Link href="/dashboard/matches">
          <Button variant="ghost" size="sm" className="text-xs">
            <ArrowLeft className="w-3.5 h-3.5 mr-1" /> Back to My Matches
          </Button>
        </Link>
      </div>

      <CreateMatchForm />
    </div>
  );
}
