"use client";

import React, { useState } from "react";
import { 
  ShieldCheck, 
  Plus, 
  Edit3, 
  CheckCircle2, 
  DollarSign, 
  Sparkles, 
  Crown,
  Eye,
  EyeOff
} from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { MOCK_MEMBERSHIP_PLANS } from "@/lib/mock-data";
import { MembershipPlan } from "@/types";
import { logAdminAction } from "@/lib/cms/audit-logger";

export default function MembershipAdminPage() {
  const [plans, setPlans] = useState<MembershipPlan[]>(MOCK_MEMBERSHIP_PLANS);
  const [editingPlan, setEditingPlan] = useState<MembershipPlan | null>(null);
  const [form, setForm] = useState({
    name: "",
    tagline: "",
    monthlyPrice: 0,
    annualPrice: 0,
    courtDiscountPercent: 15,
  });

  const openEditor = (p: MembershipPlan) => {
    setEditingPlan(p);
    setForm({
      name: p.name,
      tagline: p.tagline,
      monthlyPrice: p.monthlyPrice,
      annualPrice: p.annualPrice,
      courtDiscountPercent: p.courtDiscountPercent || 0,
    });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPlan) return;

    const updated = plans.map((p) =>
      p.id === editingPlan.id
        ? { ...p, ...form }
        : p
    );

    setPlans(updated);
    logAdminAction({
      action: `Updated ${editingPlan.name} membership rates (Monthly: PKR ${form.monthlyPrice}, Annual: PKR ${form.annualPrice})`,
      entity: "Membership CMS",
    });
    setEditingPlan(null);
  };

  return (
    <AdminLayout>
      <div className="space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-lime font-bold text-xs uppercase tracking-widest mb-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              CLUB MEMBERSHIP TIERS & PRICING
            </div>
            <h1 className="font-athletic text-3xl sm:text-5xl text-white tracking-tight">
              MEMBERSHIP <span className="text-lime">PLANS</span>
            </h1>
            <p className="text-xs sm:text-sm text-neutral-400 max-w-xl">
              Configure subscription tiers, court booking discounts, guest passes, and member perks.
            </p>
          </div>
        </div>

        {/* Membership Tiers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((p) => (
            <div
              key={p.id}
              className={`p-6 rounded-3xl bg-[#121212] border flex flex-col justify-between space-y-6 shadow-xl ${
                p.popular ? "border-lime shadow-neon-sm" : "border-neutral-800"
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-athletic text-2xl text-white font-bold">{p.name}</span>
                  {p.popular && (
                    <span className="text-[10px] bg-lime text-black font-extrabold px-2 py-0.5 rounded uppercase shadow-neon-sm">
                      POPULAR
                    </span>
                  )}
                </div>

                <div className="space-y-1">
                  <div className="font-athletic text-3xl text-lime font-black">
                    PKR {p.monthlyPrice.toLocaleString()}{" "}
                    <span className="text-xs text-neutral-400 font-normal">/ mo</span>
                  </div>
                  <div className="text-[11px] text-neutral-500">
                    Annual: PKR {p.annualPrice.toLocaleString()} / yr
                  </div>
                </div>

                <div className="space-y-2 pt-2 border-t border-neutral-800 text-xs text-neutral-300">
                  {p.features.map((f) => (
                    <div key={f} className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-lime flex-shrink-0" />
                      <span className="text-[11px]">{f}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-neutral-800">
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => openEditor(p)}
                  className="w-full text-xs bg-neutral-900 border-neutral-800 hover:border-lime"
                >
                  <Edit3 className="w-3.5 h-3.5 mr-1 text-lime" /> Edit Pricing & Perks
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Edit Modal */}
        {editingPlan && (
          <Modal
            isOpen={!!editingPlan}
            onClose={() => setEditingPlan(null)}
            title={`EDIT PLAN: ${editingPlan.name.toUpperCase()}`}
            subtitle="Configure monthly and annual membership fees."
          >
            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div>
                <label className="block text-neutral-300 font-semibold mb-1">Plan Name</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-neutral-300 font-semibold mb-1">Monthly Fee (PKR)</label>
                  <input
                    type="number"
                    step={500}
                    value={form.monthlyPrice}
                    onChange={(e) => setForm({ ...form, monthlyPrice: parseInt(e.target.value) || 0 })}
                    className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white font-athletic text-base focus:border-lime"
                  />
                </div>

                <div>
                  <label className="block text-neutral-300 font-semibold mb-1">Annual Fee (PKR)</label>
                  <input
                    type="number"
                    step={1000}
                    value={form.annualPrice}
                    onChange={(e) => setForm({ ...form, annualPrice: parseInt(e.target.value) || 0 })}
                    className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white font-athletic text-base focus:border-lime"
                  />
                </div>
              </div>

              <div>
                <label className="block text-neutral-300 font-semibold mb-1">Court Booking Discount (%)</label>
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={form.courtDiscountPercent}
                  onChange={(e) => setForm({ ...form, courtDiscountPercent: parseInt(e.target.value) || 0 })}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime"
                />
              </div>

              <Button type="submit" className="w-full bg-lime text-black font-extrabold mt-4">
                SAVE MEMBERSHIP PLAN
              </Button>
            </form>
          </Modal>
        )}

      </div>
    </AdminLayout>
  );
}
