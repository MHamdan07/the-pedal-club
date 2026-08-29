"use client";

import React, { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { User, Mail, Lock, ArrowRight, AlertCircle, Sparkles, Check } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/context/AuthContext";

const AVATAR_PRESETS = ["🎾", "⚡", "🏆", "🔥", "👑", "🎯", "⭐", "🚀"];

function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectUrl = searchParams.get("redirect") || "/dashboard";

  const { register } = useAuth();
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [selectedAvatar, setSelectedAvatar] = useState("🎾");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!displayName.trim()) {
      setError("Please choose a Display Name (this will appear on match cards).");
      return;
    }

    if (!email.trim()) {
      setError("Please enter a valid email address.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    const res = await register({
      displayName: displayName.trim(),
      email: email.trim(),
      password,
      avatarUrl: selectedAvatar,
    });
    setLoading(false);

    if (res.success) {
      router.push(redirectUrl);
    } else {
      setError(res.error || "Registration failed. Please try again.");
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
          <h1 className="font-athletic text-3xl text-white">CREATE PLAYER ACCOUNT</h1>
          <p className="text-xs text-neutral-400">
            Join The Padel Range community to create and participate in matches.
          </p>
        </div>

        {error && (
          <div className="p-3.5 rounded-xl bg-red-950/60 border border-red-800/80 text-red-300 text-xs flex items-center gap-2 font-medium">
            <AlertCircle className="w-4 h-4 flex-shrink-0 text-red-400" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Display Name */}
          <div>
            <label className="block text-xs font-semibold text-neutral-300 uppercase mb-1">
              Display Name *
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                placeholder="e.g. Burak"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="w-full bg-neutral-900 border border-neutral-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-lime"
              />
            </div>
            <span className="text-[11px] text-neutral-500 mt-1 block">
              🛡️ Privacy First: Only your chosen Display Name is shown on match cards. Your email and private details are never shown.
            </span>
          </div>

          {/* Email */}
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

          {/* Password */}
          <div>
            <label className="block text-xs font-semibold text-neutral-300 uppercase mb-1">
              Password *
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                placeholder="At least 6 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-neutral-900 border border-neutral-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-lime"
              />
            </div>
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-xs font-semibold text-neutral-300 uppercase mb-1">
              Confirm Password *
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                placeholder="Re-enter password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full bg-neutral-900 border border-neutral-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-lime"
              />
            </div>
          </div>

          {/* Optional Avatar Icon */}
          <div>
            <label className="block text-xs font-semibold text-neutral-300 uppercase mb-1.5">
              Player Icon (Optional)
            </label>
            <div className="flex gap-2 flex-wrap">
              {AVATAR_PRESETS.map((icon) => (
                <button
                  key={icon}
                  type="button"
                  onClick={() => setSelectedAvatar(icon)}
                  className={`w-9 h-9 rounded-xl flex items-center justify-center text-lg transition-all ${
                    selectedAvatar === icon
                      ? "bg-lime/20 border-2 border-lime scale-110 shadow-neon-sm"
                      : "bg-neutral-900 border border-neutral-800 hover:border-neutral-700"
                  }`}
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>

          <Button 
            type="submit" 
            size="lg" 
            disabled={loading}
            className="w-full bg-lime text-black font-extrabold text-sm shadow-neon mt-2"
          >
            {loading ? "CREATING ACCOUNT..." : "CREATE ACCOUNT & SIGN IN"} <ArrowRight className="w-4 h-4 ml-1" />
          </Button>
        </form>

        <div className="pt-4 border-t border-neutral-800 text-center text-xs text-neutral-400">
          Already have an account?{" "}
          <Link href={`/login${redirectUrl !== "/dashboard" ? `?redirect=${encodeURIComponent(redirectUrl)}` : ""}`} className="text-lime font-bold hover:underline">
            Sign In here
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#0B0B0B] flex items-center justify-center text-lime font-athletic text-2xl">LOADING REGISTRATION...</div>}>
      <RegisterForm />
    </Suspense>
  );
}
