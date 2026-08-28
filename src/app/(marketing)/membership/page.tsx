"use client";

import React, { useState } from "react";
import { CheckCircle2, Zap, Sparkles, ShieldCheck, Crown } from "lucide-react";
import { MOCK_MEMBERSHIP_PLANS } from "@/lib/mock-data";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";

export default function MembershipPage() {
  const [billingCycle, setBillingCycle] = useState<"MONTHLY" | "ANNUAL">("MONTHLY");
  const [selectedPlan, setSelectedPlan] = useState(MOCK_MEMBERSHIP_PLANS[1]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="min-h-screen bg-[#0B0B0B] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 bg-lime/10 border border-lime/30 text-lime px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
            <Crown className="w-3.5 h-3.5" />
            EXCLUSIVE CLUB PRIVILEGES
          </div>
          <h1 className="font-athletic text-4xl sm:text-6xl text-white tracking-tight">
            MEMBERSHIP <span className="text-lime">PLANS</span>
          </h1>
          <p className="text-xs sm:text-base text-neutral-300">
            Enjoy priority court bookings, coaching discounts, complimentary equipment rentals, and exclusive club tournament access.
          </p>

          {/* Billing Switcher */}
          <div className="pt-4 flex items-center justify-center gap-3">
            <div className="bg-[#141414] p-1 rounded-xl border border-neutral-800 flex items-center">
              <button
                onClick={() => setBillingCycle("MONTHLY")}
                className={`px-5 py-2 rounded-lg font-athletic text-xs tracking-wider transition-all ${
                  billingCycle === "MONTHLY"
                    ? "bg-lime text-black font-extrabold shadow-sm"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                MONTHLY BILLING
              </button>
              <button
                onClick={() => setBillingCycle("ANNUAL")}
                className={`px-5 py-2 rounded-lg font-athletic text-xs tracking-wider transition-all ${
                  billingCycle === "ANNUAL"
                    ? "bg-lime text-black font-extrabold shadow-sm"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                ANNUAL BILLING <span className="text-[10px] text-emerald-400 font-bold ml-1">(SAVE 15%)</span>
              </button>
            </div>
          </div>
        </div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {MOCK_MEMBERSHIP_PLANS.map((plan) => {
            const price = billingCycle === "MONTHLY" ? plan.monthlyPrice : plan.annualPrice;
            return (
              <div
                key={plan.id}
                className={`rounded-3xl p-8 flex flex-col justify-between relative transition-all duration-300 shadow-2xl ${
                  plan.popular
                    ? "bg-gradient-to-b from-[#181818] via-[#121212] to-[#0E0E0E] border-2 border-lime shadow-neon-sm scale-105"
                    : "bg-[#121212] border border-neutral-800 hover:border-neutral-700"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-lime text-black font-athletic text-xs px-3.5 py-1 rounded-full font-black uppercase tracking-wider shadow-sm">
                    MOST POPULAR
                  </div>
                )}

                <div className="space-y-6">
                  <div>
                    <h3 className="font-athletic text-3xl text-white tracking-wide">{plan.name}</h3>
                    <p className="text-xs text-neutral-400 mt-1">{plan.tagline}</p>
                  </div>

                  <div className="py-4 border-y border-neutral-800 space-y-1">
                    <div className="text-xs text-neutral-400 uppercase font-semibold">
                      {billingCycle === "MONTHLY" ? "Monthly Fee" : "Annual Fee"}
                    </div>
                    <div className="font-athletic text-4xl text-lime font-black">
                      PKR {price.toLocaleString()}
                      <span className="text-xs font-normal text-neutral-400 font-sans">
                        /{billingCycle === "MONTHLY" ? "mo" : "yr"}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="text-xs font-bold text-neutral-300 uppercase tracking-wider">
                      INCLUDED BENEFITS:
                    </div>
                    {plan.features.map((feat) => (
                      <div key={feat} className="flex items-start gap-2.5 text-xs text-neutral-300">
                        <CheckCircle2 className="w-4 h-4 text-lime flex-shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-8">
                  <Button
                    size="lg"
                    onClick={() => {
                      setSelectedPlan(plan);
                      setSubmitted(false);
                      setIsModalOpen(true);
                    }}
                    className={`w-full font-extrabold text-sm py-3.5 ${
                      plan.popular
                        ? "bg-lime text-black shadow-neon"
                        : "bg-neutral-900 border border-neutral-700 text-white hover:border-lime"
                    }`}
                  >
                    JOIN AS {plan.name.toUpperCase()}
                  </Button>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Membership Signup Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={`APPLY FOR ${selectedPlan.name.toUpperCase()}`}
        subtitle={`Fee: PKR ${(billingCycle === "MONTHLY" ? selectedPlan.monthlyPrice : selectedPlan.annualPrice).toLocaleString()} (${billingCycle})`}
      >
        {submitted ? (
          <div className="py-6 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-lime/20 border border-lime text-lime flex items-center justify-center mx-auto shadow-neon">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="font-athletic text-2xl text-white">APPLICATION RECEIVED!</h4>
            <p className="text-xs text-neutral-300 max-w-sm mx-auto leading-relaxed">
              Our membership director will reach out to you via WhatsApp to issue your digital club membership card and welcome package.
            </p>
            <Button className="bg-lime text-black mt-4" onClick={() => setIsModalOpen(false)}>
              DONE
            </Button>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            className="space-y-4"
          >
            <div>
              <label className="block text-xs font-semibold text-neutral-300 uppercase mb-1">
                Full Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Hamza Tariq"
                className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-3.5 py-2 text-sm text-white focus:outline-none focus:border-lime"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-neutral-300 uppercase mb-1">
                  Phone / WhatsApp *
                </label>
                <input
                  type="tel"
                  required
                  defaultValue="+92 "
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-3.5 py-2 text-sm text-white focus:outline-none focus:border-lime"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-300 uppercase mb-1">
                  CNIC / ID (Optional)
                </label>
                <input
                  type="text"
                  placeholder="33100-XXXXXXX-X"
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-3.5 py-2 text-sm text-white focus:outline-none focus:border-lime"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-300 uppercase mb-1">
                Email Address
              </label>
              <input
                type="email"
                placeholder="member@gmail.com"
                className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-3.5 py-2 text-sm text-white focus:outline-none focus:border-lime"
              />
            </div>

            <Button type="submit" className="w-full bg-lime text-black font-black mt-2">
              SUBMIT APPLICATION (PKR {(billingCycle === "MONTHLY" ? selectedPlan.monthlyPrice : selectedPlan.annualPrice).toLocaleString()})
            </Button>
          </form>
        )}
      </Modal>
    </div>
  );
}
