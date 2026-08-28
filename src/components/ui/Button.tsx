"use client";

import React, { forwardRef } from "react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: any[]) {
  return twMerge(clsx(inputs));
}

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger" | "glass";
  size?: "sm" | "md" | "lg" | "xl";
  glow?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", glow = false, children, ...props }, ref) => {
    const baseStyles = "inline-flex items-center justify-center font-athletic tracking-wider transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98] select-none rounded-lg";

    const variantStyles = {
      primary: "bg-lime text-black font-extrabold hover:bg-[#d8ff33] hover:shadow-neon hover:-translate-y-0.5",
      secondary: "bg-dark-elevated text-offwhite border border-dark-border hover:bg-neutral-800 hover:border-lime/40",
      outline: "bg-transparent text-lime border-2 border-lime hover:bg-lime hover:text-black",
      ghost: "bg-transparent text-offwhite-muted hover:text-white hover:bg-white/5",
      danger: "bg-red-600 text-white hover:bg-red-700",
      glass: "bg-white/10 backdrop-blur-md text-white border border-white/20 hover:bg-white/20",
    };

    const sizeStyles = {
      sm: "text-sm px-3.5 py-1.5 gap-1.5",
      md: "text-base px-5 py-2.5 gap-2",
      lg: "text-lg px-7 py-3.5 gap-2.5",
      xl: "text-xl px-9 py-4 gap-3",
    };

    const glowStyle = glow ? "shadow-neon" : "";

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variantStyles[variant], sizeStyles[size], glowStyle, className)}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
