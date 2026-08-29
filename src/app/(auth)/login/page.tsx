"use client";

import React, { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Mail, Lock, ArrowRight, CheckCircle2, AlertCircle } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/context/AuthContext";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectUrl = searchParams.get("redirect") || "/dashboard";

  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (!email) {
      setError("Please enter your email address.");
      setLoading(false);
      return;
    }

    const res = await login(email, password);
    setLoading(false);

    if (res.success) {
      router.push(redirectUrl);
    } else {
      setError(res.error || "Login failed. Please check your credentials.");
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
          <h1 className="font-athletic text-3xl text-white">PLAYER SIGN IN</h1>
          <p className="text-xs text-neutral-400">
            Sign in to create matches, join open fixtures, and manage your account.
          </p>
        </div>

        {error && (
          <div className="p-3.5 rounded-xl bg-red-950/60 border border-red-800/80 text-red-300 text-xs flex items-center gap-2 font-medium">
            <AlertCircle className="w-4 h-4 flex-shrink-0 text-red-400" />
            <span>{error}</span>
          </div>
        )}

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
                placeholder="your.email@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-neutral-900 border border-neutral-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-lime"
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="text-xs font-semibold text-neutral-300 uppercase">
                Password *
              </label>
              <Link href="/forgot-password" className="text-[11px] text-lime hover:underline font-bold">
                Forgot password?
              </Link>
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-neutral-900 border border-neutral-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-lime"
              />
            </div>
          </div>

          <Button 
            type="submit" 
            size="lg" 
            disabled={loading}
            className="w-full bg-lime text-black font-extrabold text-sm shadow-neon mt-2"
          >
            {loading ? "SIGNING IN..." : "SIGN IN"} <ArrowRight className="w-4 h-4 ml-1" />
          </Button>
        </form>

        {/* Quick demo presets */}
        <div className="pt-3 border-t border-neutral-900 text-center">
          <span className="text-[11px] text-neutral-500 uppercase tracking-wider block mb-2 font-bold">
            Instant Demo Sign-In
          </span>
          <div className="flex flex-wrap gap-2 justify-center">
            {["Burak", "Feyza", "Ahmed", "Mayn"].map((name) => (
              <button
                key={name}
                type="button"
                onClick={() => {
                  setEmail(`${name.toLowerCase()}@thepadelrange.com`);
                  setPassword("password123");
                }}
                className="px-2.5 py-1 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-[11px] text-neutral-300 hover:text-lime border border-neutral-800 font-medium transition-colors"
              >
                {name}
              </button>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-neutral-800 text-center text-xs text-neutral-400">
          Don&apos;t have an account yet?{" "}
          <Link href={`/register${redirectUrl !== "/dashboard" ? `?redirect=${encodeURIComponent(redirectUrl)}` : ""}`} className="text-lime font-bold hover:underline">
            Create Player Account
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#0B0B0B] flex items-center justify-center text-lime font-athletic text-2xl">LOADING SIGN IN...</div>}>
      <LoginForm />
    </Suspense>
  );
}
