"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Calendar, User, Clock, ArrowRight, Sparkles } from "lucide-react";
import { MOCK_NEWS } from "@/lib/mock-data";
import { Button } from "@/components/ui/Button";

export default function NewsPage() {
  return (
    <div className="min-h-screen bg-[#0B0B0B] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="mb-10 text-left">
          <div className="inline-flex items-center gap-2 text-lime font-bold text-xs uppercase tracking-widest mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            ANNOUNCEMENTS & TOURNAMENT RECAPS
          </div>
          <h1 className="font-athletic text-4xl sm:text-6xl text-white tracking-tight">
            CLUB <span className="text-lime">NEWS & UPDATES</span>
          </h1>
          <p className="text-xs sm:text-base text-neutral-300 max-w-2xl mt-1">
            Stay updated with tournament schedules, ladder movements, coaching tips, and club announcements.
          </p>
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {MOCK_NEWS.map((post) => (
            <article
              key={post.id}
              className="rounded-3xl bg-[#121212] border border-neutral-800 overflow-hidden flex flex-col justify-between group hover:border-lime/40 transition-all shadow-xl"
            >
              <div>
                <div className="relative aspect-[16/10] bg-neutral-900 overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="bg-lime text-black font-athletic text-xs px-2.5 py-0.5 rounded font-bold uppercase shadow-neon-sm">
                      {post.category}
                    </span>
                  </div>
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-3 text-[11px] text-neutral-400">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-lime" /> {post.publishedAt}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-lime" /> {post.readTime}
                    </span>
                  </div>

                  <h2 className="font-athletic text-2xl text-white group-hover:text-lime transition-colors leading-tight">
                    {post.title}
                  </h2>

                  <p className="text-xs text-neutral-400 leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0">
                <button
                  onClick={() => alert(`Showing article: "${post.title}"`)}
                  className="w-full text-xs font-bold text-lime flex items-center justify-between py-2 border-t border-neutral-800 group-hover:text-white"
                >
                  <span>READ FULL ARTICLE</span>
                  <ArrowRight className="w-4 h-4 text-lime" />
                </button>
              </div>
            </article>
          ))}
        </div>

      </div>
    </div>
  );
}
