import React from "react";
import Link from "next/link";
import { Calendar, Trophy, Award, UserCheck, Flame, ShoppingBag } from "lucide-react";

export function QuickActions() {
  const actions = [
    {
      title: "BOOK A COURT",
      subtitle: "Instant court slots & lights",
      href: "/booking",
      icon: Calendar,
      highlight: true,
    },
    {
      title: "PADEL LADDER",
      subtitle: "Beginner & Inter rankings",
      href: "/ladder",
      icon: Trophy,
      highlight: false,
    },
    {
      title: "VIEW RANKINGS",
      subtitle: "Live club leaderboard",
      href: "/rankings",
      icon: Award,
      highlight: false,
    },
    {
      title: "COACH SAJJAD",
      subtitle: "Private 1-on-1 sessions",
      href: "/coaching",
      icon: UserCheck,
      highlight: false,
    },
    {
      title: "TOURNAMENTS",
      subtitle: "The Padel Range Cup",
      href: "/events",
      icon: Flame,
      highlight: false,
    },
  ];

  return (
    <div className="bg-[#0e0e0e] border-b border-neutral-800 py-4 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {actions.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.title}
              href={item.href}
              className={`p-3.5 rounded-xl border transition-all flex items-center gap-3 group ${
                item.highlight
                  ? "bg-lime/10 border-lime/40 hover:bg-lime/20"
                  : "bg-neutral-900/80 border-neutral-800 hover:border-lime/40 hover:bg-neutral-800"
              }`}
            >
              <div
                className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors ${
                  item.highlight
                    ? "bg-lime text-black"
                    : "bg-neutral-800 text-lime group-hover:bg-lime group-hover:text-black"
                }`}
              >
                <Icon className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="font-athletic text-sm text-white tracking-wider truncate group-hover:text-lime transition-colors">
                  {item.title}
                </div>
                <div className="text-[10px] text-neutral-400 truncate">{item.subtitle}</div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
