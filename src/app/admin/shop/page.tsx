"use client";

import React, { useState } from "react";
import Image from "next/image";
import { 
  ShoppingBag, 
  Plus, 
  Search, 
  Edit3, 
  Trash2, 
  CheckCircle2, 
  Sparkles, 
  DollarSign,
  Star
} from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { MOCK_PRODUCTS } from "@/lib/mock-data";
import { Product } from "@/types";
import { logAdminAction } from "@/lib/cms/audit-logger";

export default function ShopAdminPage() {
  const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS);
  const [searchQuery, setSearchQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const [form, setForm] = useState({
    name: "",
    brand: "Bullpadel",
    category: "Rackets" as Product["category"],
    price: 45000,
    stockCount: 10,
    image: "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=800&auto=format&fit=crop&q=80",
    description: "",
  });

  const openEditor = (p?: Product) => {
    if (p) {
      setEditingProduct(p);
      setForm({
        name: p.name,
        brand: p.brand,
        category: p.category,
        price: p.price,
        stockCount: p.stockCount,
        image: p.image,
        description: p.description,
      });
    } else {
      setEditingProduct(null);
      setForm({
        name: "",
        brand: "Bullpadel",
        category: "Rackets",
        price: 35000,
        stockCount: 8,
        image: "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=800&auto=format&fit=crop&q=80",
        description: "High-performance padel racket for competitive players.",
      });
    }
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name) return;

    if (editingProduct) {
      const updated = products.map((p) =>
        p.id === editingProduct.id
          ? { ...p, ...form }
          : p
      );
      setProducts(updated);
      logAdminAction({
        action: `Updated product: ${form.name} (Price: PKR ${form.price}, Stock: ${form.stockCount})`,
        entity: "Pro Shop Inventory",
      });
    } else {
      const newProd: Product = {
        id: `prod-${Date.now()}`,
        slug: form.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        name: form.name,
        brand: form.brand,
        category: form.category,
        price: form.price,
        rating: 5.0,
        reviewsCount: 1,
        inStock: form.stockCount > 0,
        stockCount: form.stockCount,
        image: form.image,
        description: form.description,
      };
      setProducts([newProd, ...products]);
      logAdminAction({
        action: `Added new product to shop: ${form.name}`,
        entity: "Pro Shop Inventory",
      });
    }
    setModalOpen(false);
  };

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <AdminLayout>
      <div className="space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-lime font-bold text-xs uppercase tracking-widest mb-1">
              <ShoppingBag className="w-3.5 h-3.5" />
              SPORTEQ PRO SHOP CATALOG
            </div>
            <h1 className="font-athletic text-3xl sm:text-5xl text-white tracking-tight">
              PRO SHOP & <span className="text-lime">INVENTORY</span>
            </h1>
            <p className="text-xs sm:text-sm text-neutral-400 max-w-xl">
              Manage racket inventory, balls, apparel, accessories, and official The Padel Range merchandise.
            </p>
          </div>

          <Button
            size="sm"
            onClick={() => openEditor()}
            className="bg-lime text-black font-extrabold text-xs"
          >
            <Plus className="w-3.5 h-3.5 mr-1" /> Add Product
          </Button>
        </div>

        {/* Search */}
        <div className="bg-[#121212] p-4 rounded-2xl border border-neutral-800">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search product, brand, category..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-neutral-900 border border-neutral-800 rounded-xl pl-9 pr-3.5 py-2 text-xs text-white focus:border-lime focus:outline-none"
            />
          </div>
        </div>

        {/* Products Table */}
        <div className="rounded-3xl bg-[#121212] border border-neutral-800 overflow-hidden shadow-2xl">
          <div className="grid grid-cols-12 px-6 py-4 bg-neutral-900/80 border-b border-neutral-800 text-xs font-bold text-neutral-400 uppercase tracking-wider">
            <div className="col-span-5">PRODUCT & BRAND</div>
            <div className="col-span-2 text-center">CATEGORY</div>
            <div className="col-span-2 text-center">STOCK LEVEL</div>
            <div className="col-span-2 text-center">PRICE</div>
            <div className="col-span-1 text-right">ACTION</div>
          </div>

          <div className="divide-y divide-neutral-800/60 text-xs">
            {filteredProducts.map((p) => (
              <div
                key={p.id}
                className="grid grid-cols-12 px-6 py-4 items-center hover:bg-neutral-800/30 transition-colors"
              >
                <div className="col-span-5 flex items-center gap-3">
                  <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-black border border-neutral-800 flex-shrink-0">
                    <Image src={p.image} alt={p.name} fill className="object-cover" />
                  </div>
                  <div>
                    <div className="font-bold text-white text-sm line-clamp-1">{p.name}</div>
                    <div className="text-[11px] text-lime font-bold">{p.brand}</div>
                  </div>
                </div>

                <div className="col-span-2 text-center">
                  <span className="text-[10px] bg-neutral-800 text-neutral-300 font-bold px-2 py-0.5 rounded uppercase">
                    {p.category}
                  </span>
                </div>

                <div className="col-span-2 text-center">
                  <span
                    className={`font-bold text-xs ${
                      p.stockCount > 5 ? "text-emerald-400" : "text-amber-400"
                    }`}
                  >
                    {p.stockCount} in stock
                  </span>
                </div>

                <div className="col-span-2 text-center font-athletic text-base text-white font-bold">
                  PKR {p.price.toLocaleString()}
                </div>

                <div className="col-span-1 flex items-center justify-end">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => openEditor(p)}
                    className="text-xs p-1.5 text-lime hover:text-white"
                  >
                    <Edit3 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Modal */}
        <Modal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          title={editingProduct ? "EDIT PRODUCT" : "ADD PRODUCT TO PRO SHOP"}
          subtitle="Configure SportEQ catalog listing and inventory stock."
        >
          <form onSubmit={handleSave} className="space-y-4 text-xs">
            <div>
              <label className="block text-neutral-300 font-semibold mb-1">Product Title *</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g. Bullpadel Hack 03 Master Series"
                className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-neutral-300 font-semibold mb-1">Brand Name</label>
                <input
                  type="text"
                  value={form.brand}
                  onChange={(e) => setForm({ ...form, brand: e.target.value })}
                  placeholder="e.g. Bullpadel, Wilson, Head"
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime"
                />
              </div>

              <div>
                <label className="block text-neutral-300 font-semibold mb-1">Category</label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value as any })}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime"
                >
                  <option value="Rackets">Rackets</option>
                  <option value="Balls">Balls</option>
                  <option value="Apparel">Apparel</option>
                  <option value="Bags">Bags</option>
                  <option value="Accessories">Accessories</option>
                  <option value="TPR Merch">TPR Merch</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-neutral-300 font-semibold mb-1">Retail Price (PKR) *</label>
                <input
                  type="number"
                  step={500}
                  required
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: parseInt(e.target.value) || 0 })}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white font-athletic text-base focus:border-lime"
                />
              </div>

              <div>
                <label className="block text-neutral-300 font-semibold mb-1">Stock Quantity</label>
                <input
                  type="number"
                  min={0}
                  value={form.stockCount}
                  onChange={(e) => setForm({ ...form, stockCount: parseInt(e.target.value) || 0 })}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime"
                />
              </div>
            </div>

            <div>
              <label className="block text-neutral-300 font-semibold mb-1">Product Photo URL</label>
              <input
                type="url"
                value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
                className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime font-mono text-[11px]"
              />
            </div>

            <div>
              <label className="block text-neutral-300 font-semibold mb-1">Description</label>
              <textarea
                rows={3}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime"
              />
            </div>

            <Button type="submit" className="w-full bg-lime text-black font-extrabold mt-4">
              SAVE PRODUCT
            </Button>
          </form>
        </Modal>

      </div>
    </AdminLayout>
  );
}
