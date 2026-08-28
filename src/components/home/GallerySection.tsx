import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Camera, Sparkles, ArrowRight } from "lucide-react";
import { MOCK_GALLERY } from "@/lib/mock-data";
import { Button } from "@/components/ui/Button";

export function GallerySection() {
  const images = MOCK_GALLERY.slice(0, 6);

  return (
    <section className="py-20 bg-[#0E0E0E] border-b border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-lime font-bold text-xs uppercase tracking-widest mb-2">
              <Camera className="w-4 h-4 text-lime" />
              THE VENUE & COMMUNITY
            </div>
            <h2 className="font-athletic text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight">
              CLUB <span className="text-lime">ATMOSPHERE</span>
            </h2>
          </div>
          <Link href="/gallery">
            <Button variant="secondary" size="sm" className="text-xs">
              VIEW FULL PHOTO GALLERY →
            </Button>
          </Link>
        </div>

        {/* Masonry / Responsive Photo Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {images.map((item, idx) => (
            <div
              key={item.id}
              className={`relative rounded-2xl overflow-hidden bg-neutral-900 border border-neutral-800 group shadow-lg ${
                idx === 0 ? "sm:col-span-2 aspect-[21/9]" : "aspect-[4/3]"
              }`}
            >
              <Image
                src={item.imageUrl}
                alt={item.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

              <div className="absolute top-3 left-3">
                <span className="bg-black/70 backdrop-blur-md border border-neutral-700 text-lime text-[10px] font-athletic px-2.5 py-1 rounded tracking-wider uppercase">
                  {item.category}
                </span>
              </div>

              <div className="absolute bottom-4 left-4 right-4 text-white">
                <h4 className="font-athletic text-lg sm:text-xl text-white group-hover:text-lime transition-colors">
                  {item.title}
                </h4>
                <p className="text-xs text-neutral-300 line-clamp-1 mt-0.5">
                  {item.caption}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
