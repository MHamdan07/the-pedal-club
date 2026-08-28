"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Camera, Sparkles } from "lucide-react";
import { MOCK_GALLERY } from "@/lib/mock-data";

export default function GalleryPage() {
  const [activeCat, setActiveCat] = useState<string>("ALL");

  const categories = ["ALL", "Courts", "Players", "Coaching", "Tournaments", "Clubhouse"];

  const filtered =
    activeCat === "ALL"
      ? MOCK_GALLERY
      : MOCK_GALLERY.filter((g) => g.category === activeCat);

  return (
    <div className="min-h-screen bg-[#0B0B0B] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="mb-10 text-left">
          <div className="inline-flex items-center gap-2 text-lime font-bold text-xs uppercase tracking-widest mb-2">
            <Camera className="w-4 h-4 text-lime" />
            VENUE PHOTOGRAPHY & HIGHLIGHTS
          </div>
          <h1 className="font-athletic text-4xl sm:text-6xl text-white tracking-tight">
            CLUB <span className="text-lime">GALLERY</span>
          </h1>
          <p className="text-xs sm:text-base text-neutral-300 max-w-2xl mt-1">
            Dynamic court shots, tournament celebrations, coaching sessions, and our luxury clubhouse.
          </p>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap items-center gap-2 mb-8 bg-[#121212] p-2 rounded-2xl border border-neutral-800 w-fit">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCat(cat)}
              className={`px-4 py-2 rounded-xl font-athletic text-xs tracking-wider transition-all ${
                activeCat === cat
                  ? "bg-lime text-black font-extrabold shadow-neon-sm"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              {cat.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="rounded-3xl overflow-hidden bg-neutral-900 border border-neutral-800 group shadow-xl relative aspect-[4/3]"
            >
              <Image
                src={item.imageUrl}
                alt={item.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

              <div className="absolute top-3 left-3">
                <span className="bg-black/80 backdrop-blur-md border border-neutral-700 text-lime text-[10px] font-athletic px-2.5 py-1 rounded tracking-wider uppercase">
                  {item.category}
                </span>
              </div>

              <div className="absolute bottom-4 left-4 right-4 text-white">
                <h3 className="font-athletic text-xl text-white group-hover:text-lime transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-neutral-300 line-clamp-1 mt-0.5">
                  {item.caption}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
