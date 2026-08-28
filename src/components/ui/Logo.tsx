import React from "react";
import Link from "next/link";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  showTagline?: boolean;
}

export function Logo({ size = "md", showTagline = false }: LogoProps) {
  const sizeClasses = {
    sm: "text-lg",
    md: "text-2xl",
    lg: "text-4xl",
  };

  const badgeSizes = {
    sm: "w-8 h-8",
    md: "w-11 h-11",
    lg: "w-16 h-16",
  };

  return (
    <Link href="/" className="inline-flex items-center gap-3 group select-none">
      {/* Official crossed-rackets styled emblem */}
      <div className={`relative ${badgeSizes[size]} rounded-2xl bg-gradient-to-br from-[#CDFF04] to-[#a8d600] flex items-center justify-center shadow-neon-sm p-1.5 transition-transform duration-300 group-hover:scale-105`}>
        <svg viewBox="0 0 100 100" className="w-full h-full text-black fill-current">
          {/* Crossed Padel Rackets Graphic */}
          <circle cx="50" cy="50" r="46" fill="#CDFF04" stroke="#0B0B0B" strokeWidth="4" />
          {/* Left Racket (Red/Black accent) */}
          <g transform="rotate(-30 50 50)">
            <rect x="46" y="55" width="8" height="35" rx="3" fill="#0B0B0B" />
            <ellipse cx="50" cy="35" rx="22" ry="26" fill="#EF4444" stroke="#0B0B0B" strokeWidth="3" />
            <circle cx="44" cy="30" r="2" fill="#0B0B0B" />
            <circle cx="50" cy="30" r="2" fill="#0B0B0B" />
            <circle cx="56" cy="30" r="2" fill="#0B0B0B" />
            <circle cx="44" cy="38" r="2" fill="#0B0B0B" />
            <circle cx="50" cy="38" r="2" fill="#0B0B0B" />
            <circle cx="56" cy="38" r="2" fill="#0B0B0B" />
          </g>
          {/* Right Racket (Cyan/Blue accent) */}
          <g transform="rotate(30 50 50)">
            <rect x="46" y="55" width="8" height="35" rx="3" fill="#0B0B0B" />
            <ellipse cx="50" cy="35" rx="22" ry="26" fill="#0284C7" stroke="#0B0B0B" strokeWidth="3" />
            <circle cx="44" cy="30" r="2" fill="#0B0B0B" />
            <circle cx="50" cy="30" r="2" fill="#0B0B0B" />
            <circle cx="56" cy="30" r="2" fill="#0B0B0B" />
            <circle cx="44" cy="38" r="2" fill="#0B0B0B" />
            <circle cx="50" cy="38" r="2" fill="#0B0B0B" />
            <circle cx="56" cy="38" r="2" fill="#0B0B0B" />
          </g>
        </svg>
      </div>

      <div className="flex flex-col">
        <div className="flex items-center gap-1.5 leading-none">
          <span className={`font-athletic ${sizeClasses[size]} tracking-wider text-white group-hover:text-lime transition-colors`}>
            THE PADEL
          </span>
          <span className={`font-athletic ${sizeClasses[size]} tracking-wider text-lime bg-lime/10 px-1.5 py-0.5 rounded border border-lime/20`}>
            RANGE
          </span>
        </div>
        {showTagline && (
          <span className="text-[10px] tracking-[0.25em] text-neutral-400 font-semibold uppercase mt-1">
            FAISALABAD · CLUB & LADDER
          </span>
        )}
      </div>
    </Link>
  );
}
