"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mail, ArrowRight, ArrowLeft, CheckCircle2 } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0B0B] flex items-center justify-center py-16 px-4">
      <div className="w-full max-w-md bg-[#121212] border border-neutral-800 rounded-3xl p-8 shadow-2xl space-y-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-lime to-transparent" />

        <div className="text-center space-y-2">
          <div className="inline-block mb-2">
            <Logo size="md" />
          </div>
          <h1 className="font-athletic text-3xl text-white">RESET PASSWORD</h1>
          <p className="text-xs text-neutral-400">
            Enter your account email to receive a password reset link.
          </p>
        </div>

        {submitted ? (
          <div className="p-6 rounded-2xl bg-neutral-900 border border-lime/30 text-center space-y-4">
            <CheckCircle2 className="w-12 h-12 text-lime mx-auto" />
            <h3 className="font-bold text-white text-base">Reset Link Sent</h3>
            <p className="text-xs text-neutral-400 leading-relaxed">
              If an account exists for <span className="text-white font-bold">{email}</span>, a password reset link has been dispatched to your inbox.
            </p>
            <Link href="/login" className="inline-block pt-2">
              <Button variant="primary" size="sm">
                BACK TO SIGN IN
              </Button>
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-neutral-300 uppercase mb-1">
                Email Address *
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  placeholder="player@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-lime"
                />
              </div>
            </div>

            <Button 
              type="submit" 
              size="lg" 
              className="w-full bg-lime text-black font-extrabold text-sm shadow-neon mt-2"
            >
              SEND RESET LINK <ArrowRight className="w-4 h-4 ml-1" />
            </Button>

            <div className="pt-4 border-t border-neutral-800 text-center">
              <Link href="/login" className="text-xs text-neutral-400 hover:text-white inline-flex items-center gap-1 font-medium">
                <ArrowLeft className="w-3.5 h-3.5" /> Back to Sign In
              </Link>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
