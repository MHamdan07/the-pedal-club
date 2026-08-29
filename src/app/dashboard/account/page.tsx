"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { 
  User, 
  Mail, 
  Lock, 
  ShieldCheck, 
  Check, 
  LogOut, 
  AlertCircle, 
  ArrowLeft,
  KeyRound
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/context/AuthContext";

const AVATAR_PRESETS = ["🎾", "⚡", "🏆", "🔥", "👑", "🎯", "⭐", "🚀", "BK", "FH", "AK", "MN"];

export default function AccountPage() {
  const router = useRouter();
  const { user, isAuthenticated, isLoading, updateAccount, logout } = useAuth();

  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [selectedAvatar, setSelectedAvatar] = useState("🎾");

  // Password change state
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");

  const [statusMessage, setStatusMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push("/login?redirect=/dashboard/account");
    } else if (user) {
      setDisplayName(user.displayName);
      setEmail(user.email);
      if (user.avatarUrl) setSelectedAvatar(user.avatarUrl);
    }
  }, [user, isAuthenticated, isLoading, router]);

  if (isLoading || !user) {
    return (
      <div className="min-h-screen bg-[#0B0B0B] flex items-center justify-center text-lime font-athletic text-2xl">
        LOADING ACCOUNT...
      </div>
    );
  }

  const handleProfileSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);
    setIsSaving(true);

    if (!displayName.trim()) {
      setStatusMessage({ type: "error", text: "Display Name cannot be empty." });
      setIsSaving(false);
      return;
    }

    const res = await updateAccount({
      displayName: displayName.trim(),
      email: email.trim(),
      avatarUrl: selectedAvatar,
    });

    setIsSaving(false);
    if (res.success) {
      setStatusMessage({ type: "success", text: "Profile details updated successfully." });
    } else {
      setStatusMessage({ type: "error", text: res.error || "Failed to update profile." });
    }
  };

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);

    if (newPassword.length < 6) {
      setStatusMessage({ type: "error", text: "New password must be at least 6 characters long." });
      return;
    }

    if (newPassword !== confirmNewPassword) {
      setStatusMessage({ type: "error", text: "New passwords do not match." });
      return;
    }

    setIsSaving(true);
    // Update password
    const res = await updateAccount({
      displayName: user.displayName,
      email: user.email,
      password: newPassword,
      avatarUrl: user.avatarUrl,
    });
    setIsSaving(false);

    if (res.success) {
      setCurrentPassword("");
      setNewPassword("");
      setConfirmNewPassword("");
      setStatusMessage({ type: "success", text: "Password changed successfully." });
    } else {
      setStatusMessage({ type: "error", text: res.error || "Failed to update password." });
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0B0B] py-10 sm:py-14">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8">
        
        {/* Navigation Back */}
        <div className="flex items-center justify-between">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 text-xs text-neutral-400 hover:text-lime transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Dashboard</span>
          </Link>

          <Button
            variant="outline"
            size="sm"
            onClick={logout}
            className="text-xs border-neutral-800 text-neutral-400 hover:text-red-400 hover:border-red-800"
          >
            <LogOut className="w-3.5 h-3.5 mr-1" /> LOGOUT
          </Button>
        </div>

        {/* Page Title */}
        <div className="space-y-2">
          <div className="text-xs font-bold text-lime uppercase tracking-widest">
            PLAYER PROFILE & SECURITY
          </div>
          <h1 className="font-athletic text-3xl sm:text-4xl text-white tracking-wide">
            MY ACCOUNT
          </h1>
          <p className="text-xs sm:text-sm text-neutral-400">
            Manage your public display name, private login email, and password.
          </p>
        </div>

        {/* Alert Notifications */}
        {statusMessage && (
          <div
            className={`p-4 rounded-2xl border text-xs flex items-center gap-3 font-medium ${
              statusMessage.type === "success"
                ? "bg-lime/10 border-lime/30 text-lime"
                : "bg-red-950/60 border-red-800 text-red-300"
            }`}
          >
            {statusMessage.type === "success" ? (
              <Check className="w-4 h-4 text-lime" />
            ) : (
              <AlertCircle className="w-4 h-4 text-red-400" />
            )}
            <span>{statusMessage.text}</span>
          </div>
        )}

        {/* Section 1: Basic Profile Details */}
        <div className="rounded-3xl bg-[#121212] border border-neutral-800 p-6 sm:p-8 space-y-6 shadow-xl">
          <div className="flex items-center gap-3 pb-4 border-b border-neutral-800">
            <div className="w-10 h-10 rounded-xl bg-lime/10 border border-lime/30 text-lime flex items-center justify-center font-athletic text-lg font-black">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-athletic text-2xl text-white">PROFILE INFORMATION</h2>
              <p className="text-xs text-neutral-400">Update how your name appears on match cards.</p>
            </div>
          </div>

          <form onSubmit={handleProfileSubmit} className="space-y-5">
            {/* Display Name */}
            <div>
              <label className="block text-xs font-semibold text-neutral-300 uppercase mb-1.5">
                Display Name *
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="e.g. Burak"
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-xl pl-10 pr-4 py-3 text-sm text-white focus:outline-none focus:border-lime"
                />
              </div>
              <span className="text-[11px] text-neutral-500 mt-1 block">
                🛡️ This is the only name other players will see when you join or create a match.
              </span>
            </div>

            {/* Email Address */}
            <div>
              <label className="block text-xs font-semibold text-neutral-300 uppercase mb-1.5">
                Account Email *
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your.email@example.com"
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-xl pl-10 pr-4 py-3 text-sm text-white focus:outline-none focus:border-lime"
                />
              </div>
              <span className="text-[11px] text-neutral-500 mt-1 block">
                🔒 Private. Your email is never exposed publicly to other players.
              </span>
            </div>

            {/* Player Icon / Avatar */}
            <div>
              <label className="block text-xs font-semibold text-neutral-300 uppercase mb-2">
                Player Icon / Avatar
              </label>
              <div className="flex gap-2 flex-wrap">
                {AVATAR_PRESETS.map((icon) => (
                  <button
                    key={icon}
                    type="button"
                    onClick={() => setSelectedAvatar(icon)}
                    className={`w-10 h-10 rounded-xl flex items-center justify-center font-athletic text-base transition-all ${
                      selectedAvatar === icon
                        ? "bg-lime/20 border-2 border-lime text-lime scale-110 shadow-neon-sm font-bold"
                        : "bg-neutral-900 border border-neutral-800 text-neutral-300 hover:border-neutral-700"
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
              disabled={isSaving}
              className="bg-lime text-black font-extrabold text-xs sm:text-sm px-6 shadow-neon"
            >
              {isSaving ? "SAVING..." : "SAVE PROFILE CHANGES"}
            </Button>
          </form>
        </div>

        {/* Section 2: Change Password */}
        <div className="rounded-3xl bg-[#121212] border border-neutral-800 p-6 sm:p-8 space-y-6 shadow-xl">
          <div className="flex items-center gap-3 pb-4 border-b border-neutral-800">
            <div className="w-10 h-10 rounded-xl bg-neutral-900 border border-neutral-700 text-neutral-300 flex items-center justify-center font-athletic text-lg font-black">
              <KeyRound className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-athletic text-2xl text-white">CHANGE PASSWORD</h2>
              <p className="text-xs text-neutral-400">Update your account authentication password.</p>
            </div>
          </div>

          <form onSubmit={handlePasswordSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-neutral-300 uppercase mb-1">
                Current Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  placeholder="••••••••"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-lime"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-neutral-300 uppercase mb-1">
                  New Password *
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    required
                    placeholder="At least 6 characters"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full bg-neutral-900 border border-neutral-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-lime"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-300 uppercase mb-1">
                  Confirm New Password *
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    required
                    placeholder="Confirm new password"
                    value={confirmNewPassword}
                    onChange={(e) => setConfirmNewPassword(e.target.value)}
                    className="w-full bg-neutral-900 border border-neutral-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-lime"
                  />
                </div>
              </div>
            </div>

            <Button
              type="submit"
              size="lg"
              disabled={isSaving}
              variant="secondary"
              className="bg-neutral-900 border border-neutral-700 text-white font-bold text-xs sm:text-sm px-6 hover:border-lime"
            >
              {isSaving ? "UPDATING..." : "UPDATE PASSWORD"}
            </Button>
          </form>
        </div>

      </div>
    </div>
  );
}
