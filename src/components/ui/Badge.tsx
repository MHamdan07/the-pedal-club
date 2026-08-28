import React from "react";

interface BadgeProps {
  variant?: "lime" | "dark" | "outline" | "danger" | "warning" | "success";
  size?: "sm" | "md";
  className?: string;
  children: React.ReactNode;
}

export function Badge({ variant = "lime", size = "sm", className = "", children }: BadgeProps) {
  const variantStyles = {
    lime: "bg-lime text-black font-extrabold shadow-sm",
    dark: "bg-neutral-900 text-offwhite border border-neutral-700",
    outline: "bg-transparent text-lime border border-lime/50",
    danger: "bg-red-500/20 text-red-400 border border-red-500/30",
    warning: "bg-amber-500/20 text-amber-300 border border-amber-500/30",
    success: "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30",
  };

  const sizeStyles = {
    sm: "text-[11px] px-2.5 py-0.5 rounded-full font-athletic tracking-wider",
    md: "text-xs px-3 py-1 rounded-full font-athletic tracking-wider",
  };

  return (
    <span className={`inline-flex items-center gap-1.5 uppercase ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}>
      {children}
    </span>
  );
}
