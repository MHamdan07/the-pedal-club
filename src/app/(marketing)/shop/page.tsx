"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  ShoppingBag, 
  Star, 
  Sparkles, 
  ShieldCheck, 
  Truck, 
  RotateCcw, 
  Headphones, 
  Flame, 
  Check, 
  ArrowRight,
  Filter
} from "lucide-react";
import { MOCK_PRODUCTS } from "@/lib/mock-data";
import { Product } from "@/types";
import { Button } from "@/components/ui/Button";
import { useCart } from "@/lib/store";

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const { addItem, setIsOpen: setCartOpen } = useCart();
  const [addedId, setAddedId] = useState<string | null>(null);

  const categories = [
    { label: "ALL GEAR", value: "ALL" },
    { label: "PADEL RACKETS", value: "Rackets" },
    { label: "MATCH BALLS", value: "Balls" },
    { label: "TPR MERCH", value: "TPR Merch" },
    { label: "PADEL BAGS", value: "Bags" },
  ];

  const filteredProducts =
    selectedCategory === "ALL"
      ? MOCK_PRODUCTS
      : MOCK_PRODUCTS.filter((p) => p.category === selectedCategory);

  const handleAddToCart = (product: Product) => {
    addItem(product, 1);
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1500);
  };

  return (
    <div className="min-h-screen bg-[#0B0B0B] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Top Free Delivery Banner (SportEQ Style) */}
        <div className="bg-[#141414] border border-neutral-800 rounded-2xl p-3 mb-8 flex flex-wrap items-center justify-around text-xs text-neutral-400 gap-4">
          <div className="flex items-center gap-2">
            <Truck className="w-4 h-4 text-lime" />
            <span>Fast Delivery in Faisalabad & All Pakistan</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-lime" />
            <span>100% Authentic Brand Guarantees</span>
          </div>
          <div className="flex items-center gap-2">
            <RotateCcw className="w-4 h-4 text-lime" />
            <span>Club Demo Test Rackets Available</span>
          </div>
        </div>

        {/* Hero Gear Showcase (SportEQ "GEAR UP. PLAY HARD." Vibe) */}
        <div className="relative rounded-3xl bg-gradient-to-r from-[#121212] via-[#1a1a1a] to-[#121212] border border-neutral-800 p-8 sm:p-12 mb-12 overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-lime/10 blur-[130px] rounded-full pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 bg-lime/10 border border-lime/30 text-lime px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                OFFICIAL THE PADEL RANGE PRO SHOP
              </div>

              <h1 className="font-athletic text-4xl sm:text-6xl lg:text-7xl text-white tracking-tight leading-none">
                GEAR UP. <br />
                <span className="text-lime">PLAY HARD.</span>
              </h1>

              <p className="text-sm sm:text-base text-neutral-300 max-w-lg leading-relaxed">
                Top-quality padel rackets from Nox, Bullpadel, and Babolat, official World Padel Tour match balls, and exclusive club athletic apparel.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onClick={() => setSelectedCategory("Rackets")}
                  className="bg-lime text-black font-athletic text-sm px-6 py-3 rounded-lg font-black shadow-neon-sm hover:bg-[#d8ff33] transition-all"
                >
                  EXPLORE RACKETS
                </button>
                <button
                  onClick={() => setCartOpen(true)}
                  className="bg-neutral-900 border border-neutral-700 text-white font-athletic text-sm px-6 py-3 rounded-lg hover:border-lime transition-all flex items-center gap-2"
                >
                  <ShoppingBag className="w-4 h-4 text-lime" /> OPEN CART
                </button>
              </div>
            </div>

            {/* Featured Showcase Racket Card */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl bg-neutral-900 border border-neutral-800 p-6 shadow-2xl text-center space-y-4 group hover:border-lime/40 transition-all">
                <span className="absolute top-4 right-4 bg-lime text-black text-[10px] font-athletic px-2.5 py-1 rounded font-black uppercase">
                  BEST SELLER
                </span>
                
                <div className="relative aspect-square max-w-[240px] mx-auto overflow-hidden rounded-xl bg-neutral-950">
                  <Image
                    src="https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?w=600&auto=format&fit=crop&q=80"
                    alt="Nox AT10 Genius 18K"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div>
                  <div className="text-[11px] text-lime font-bold uppercase tracking-wider">NOX 2026 EDITION</div>
                  <h3 className="font-athletic text-2xl text-white">AT10 GENIUS 18K</h3>
                  <div className="font-athletic text-2xl text-lime font-extrabold mt-1">
                    PKR 92,000
                  </div>
                </div>

                <Button
                  className="w-full bg-lime text-black font-extrabold text-xs"
                  onClick={() => handleAddToCart(MOCK_PRODUCTS[0])}
                >
                  ADD TO CART
                </Button>
              </div>
            </div>

          </div>
        </div>

        {/* Shop By Category Filter Pills (SportEQ Style) */}
        <div className="mb-10 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-athletic text-2xl sm:text-3xl text-white tracking-wide">
              SHOP BY CATEGORY
            </h2>
            <span className="text-xs text-neutral-400">
              Showing {filteredProducts.length} products
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setSelectedCategory(cat.value)}
                className={`px-5 py-2.5 rounded-xl font-athletic text-sm tracking-wider transition-all ${
                  selectedCategory === cat.value
                    ? "bg-lime text-black font-extrabold shadow-neon-sm"
                    : "bg-neutral-900 border border-neutral-800 text-neutral-300 hover:border-neutral-700 hover:text-white"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="rounded-3xl bg-[#121212] border border-neutral-800 p-5 flex flex-col justify-between group hover:border-lime/40 transition-all duration-300 shadow-xl"
            >
              {/* Top Image Box */}
              <div>
                <div className="relative aspect-square rounded-2xl bg-neutral-900 border border-neutral-800 overflow-hidden mb-4">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  
                  {product.isBestSeller && (
                    <span className="absolute top-3 left-3 bg-lime text-black text-[10px] font-athletic px-2.5 py-0.5 rounded font-black">
                      BEST SELLER
                    </span>
                  )}
                  {product.isNew && (
                    <span className="absolute top-3 left-3 bg-neutral-900 text-lime border border-lime/40 text-[10px] font-athletic px-2.5 py-0.5 rounded font-black">
                      NEW ARRIVAL
                    </span>
                  )}

                  <div className="absolute bottom-3 right-3 bg-black/80 backdrop-blur-sm px-2 py-0.5 rounded-md flex items-center gap-1 text-[11px] text-amber-400 font-bold">
                    <Star className="w-3 h-3 fill-amber-400" />
                    <span>{product.rating}</span>
                    <span className="text-neutral-500">({product.reviewsCount})</span>
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="text-[11px] font-bold text-lime uppercase tracking-wider">
                    {product.brand} · {product.category}
                  </div>

                  <h3 className="font-semibold text-white text-base group-hover:text-lime transition-colors line-clamp-1">
                    {product.name}
                  </h3>

                  <p className="text-xs text-neutral-400 line-clamp-2 mt-1">
                    {product.description}
                  </p>
                </div>
              </div>

              {/* Price & Add to Cart Button */}
              <div className="pt-5 border-t border-neutral-800/80 mt-5 space-y-3">
                <div className="flex items-baseline justify-between">
                  <div className="flex items-baseline gap-2">
                    <span className="font-athletic text-2xl text-lime font-black">
                      PKR {product.price.toLocaleString()}
                    </span>
                    {product.originalPrice && (
                      <span className="text-xs line-through text-neutral-500">
                        PKR {product.originalPrice.toLocaleString()}
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] text-neutral-400 font-medium">In Stock ({product.stockCount})</span>
                </div>

                <Button
                  onClick={() => handleAddToCart(product)}
                  className={`w-full text-xs font-extrabold py-3 transition-all ${
                    addedId === product.id
                      ? "bg-emerald-500 text-white"
                      : "bg-lime text-black hover:bg-[#d8ff33]"
                  }`}
                >
                  {addedId === product.id ? (
                    <span className="flex items-center justify-center gap-1">
                      <Check className="w-4 h-4" /> ADDED TO CART!
                    </span>
                  ) : (
                    <span className="flex items-center justify-center gap-1.5">
                      <ShoppingBag className="w-3.5 h-3.5" /> ADD TO CART
                    </span>
                  )}
                </Button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
