"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, ShieldCheck } from "lucide-react";
import { useCart } from "@/lib/store";
import { Button } from "@/components/ui/Button";

export function CartDrawer() {
  const { items, isOpen, setIsOpen, removeItem, updateQuantity, subtotal, clearCart } = useCart();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
        onClick={() => setIsOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#121212] border-l border-neutral-800 shadow-2xl flex flex-col">
          {/* Header */}
          <div className="p-6 border-b border-neutral-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-lime/10 border border-lime/20 flex items-center justify-center text-lime">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-athletic text-2xl text-white tracking-wide">YOUR GEAR CART</h2>
                <p className="text-xs text-neutral-400">
                  {items.length} {items.length === 1 ? "item" : "items"} selected
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-16 h-16 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-500 mb-4">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h3 className="font-athletic text-xl text-white mb-1">YOUR CART IS EMPTY</h3>
                <p className="text-xs text-neutral-400 max-w-xs mb-6">
                  Explore our Pro Shop for official rackets, World Padel Tour balls, and TPR athletic merch.
                </p>
                <Button
                  size="sm"
                  onClick={() => setIsOpen(false)}
                  className="bg-lime text-black"
                >
                  BROWSE PRO SHOP
                </Button>
              </div>
            ) : (
              items.map(({ product, quantity }) => (
                <div
                  key={product.id}
                  className="p-3.5 rounded-xl bg-neutral-900/80 border border-neutral-800 flex gap-4 items-center group hover:border-lime/30 transition-all"
                >
                  <div className="relative w-16 h-16 rounded-lg bg-neutral-800 overflow-hidden flex-shrink-0">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] font-bold text-lime uppercase tracking-wider">
                      {product.brand}
                    </span>
                    <h4 className="text-sm font-semibold text-white truncate group-hover:text-lime transition-colors">
                      {product.name}
                    </h4>
                    <div className="text-xs font-bold text-neutral-300 mt-1">
                      PKR {(product.price * quantity).toLocaleString()}
                    </div>
                  </div>

                  {/* Quantity controls */}
                  <div className="flex flex-col items-end gap-2">
                    <button
                      onClick={() => removeItem(product.id)}
                      className="text-neutral-500 hover:text-red-400 transition-colors p-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                    <div className="flex items-center gap-2 bg-neutral-800 rounded-lg p-1 border border-neutral-700">
                      <button
                        onClick={() => updateQuantity(product.id, quantity - 1)}
                        className="w-5 h-5 flex items-center justify-center text-neutral-300 hover:text-white"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-xs font-bold text-white w-4 text-center">
                        {quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(product.id, quantity + 1)}
                        className="w-5 h-5 flex items-center justify-center text-neutral-300 hover:text-white"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer & Checkout */}
          {items.length > 0 && (
            <div className="p-6 border-t border-neutral-800 bg-[#0E0E0E] space-y-4">
              <div className="space-y-1.5 text-xs text-neutral-400">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-white">PKR {subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Club Pickup</span>
                  <span className="text-lime font-semibold">FREE (Canal Road Venue)</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-neutral-800 text-sm font-athletic tracking-wide">
                  <span className="text-white text-base">TOTAL</span>
                  <span className="text-lime text-lg font-extrabold">PKR {subtotal.toLocaleString()}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 text-[11px] text-neutral-400 justify-center">
                <ShieldCheck className="w-4 h-4 text-lime" />
                <span>100% Authentic Equipment · Local Pickup & Delivery</span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={clearCart}
                  className="w-full text-xs"
                >
                  CLEAR CART
                </Button>
                <Link
                  href="/shop"
                  onClick={() => {
                    setIsOpen(false);
                    alert(`Order simulated for PKR ${subtotal.toLocaleString()}! Our pro shop concierge will confirm on WhatsApp.`);
                    clearCart();
                  }}
                  className="w-full"
                >
                  <Button
                    variant="primary"
                    size="sm"
                    className="w-full text-xs bg-lime text-black"
                  >
                    CHECKOUT <ArrowRight className="w-3.5 h-3.5 ml-1" />
                  </Button>
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
