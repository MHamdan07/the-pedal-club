"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { User, Lock, ArrowRight, ShieldCheck } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("player@thepadelrange.com");
  const [password, setPassword] = useState("••••••••");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen bg-[#0B0B0B] flex items-center justify-center py-16 px-4">
      <div className="w-full max-w-md bg-[#121212] border border-neutral-800 rounded-3xl p-8 shadow-2xl space-y-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-lime to-transparent" />

        <div className="text-center space-y-2">
          <div className="inline-block mb-2">
            <Logo size="md" />
          </div>
          <h1 className="font-athletic text-3xl text-white">PLAYER & STAFF SIGN IN</h1>
          <p className="text-xs text-neutral-400">
            Access your player ranking, active challenges, and bookings
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-neutral-300 uppercase mb-1">
              Email or Phone
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-neutral-900 border border-neutral-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-lime"
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="text-xs font-semibold text-neutral-300 uppercase">
                Password
              </label>
              <a href="#" className="text-[11px] text-lime hover:underline">
                Forgot password?
              </a>
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-neutral-900 border border-neutral-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-lime"
              />
            </div>
          </div>

          <Button type="submit" size="lg" className="w-full bg-lime text-black font-extrabold text-sm shadow-neon mt-2">
            SIGN IN TO PORTAL <ArrowRight className="w-4 h-4 ml-1" />
          </Button>
        </form>

        <div className="pt-4 border-t border-neutral-800 text-center text-xs text-neutral-400">
          New to The Padel Range?{" "}
          <Link href="/ladder" className="text-lime font-bold hover:underline">
            Register your team
          </Link>
        </div>
      </div>
    </div>
  );
}
