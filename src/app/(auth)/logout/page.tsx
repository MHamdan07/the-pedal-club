"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { Logo } from "@/components/ui/Logo";

export default function LogoutPage() {
  const { logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    logout();
    const timer = setTimeout(() => {
      router.replace("/");
    }, 1000);
    return () => clearTimeout(timer);
  }, [logout, router]);

  return (
    <div className="min-h-screen bg-[#0B0B0B] flex items-center justify-center py-16 px-4 text-center">
      <div className="w-full max-w-sm bg-[#121212] border border-neutral-800 rounded-3xl p-8 shadow-2xl space-y-4">
        <div className="inline-block mb-2">
          <Logo size="md" />
        </div>
        <h1 className="font-athletic text-2xl text-white">SIGNING OUT...</h1>
        <p className="text-xs text-neutral-400">
          Your session has been securely ended. Redirecting to home...
        </p>
      </div>
    </div>
  );
}
