import React from "react";
import Link from "next/link";
import { Plus, Trophy, Award, UserCheck, Flame, Gift, Users } from "lucide-react";

export function QuickActions() {
  const actions = [
    {
      title: "CREATE MATCH",
      subtitle: "Instant WhatsApp share cards",
      href: "/matches/create",
      icon: Plus,
      highlight: true,
    },
    {
      title: "OPEN MATCHES",
      subtitle: "Join available player slots",
      href: "/matches",
      icon: Users,
      highlight: false,
    },
    {
      title: "PADEL LADDER",
      subtitle: "Beginner & Inter rankings",
      href: "/ladder",
      icon: Trophy,
      highlight: false,
    },
    {
      title: "LOYALTY PROGRAM",
      subtitle: "Play 10 games → Free hour",
      href: "/dashboard/loyalty",
      icon: Gift,
      highlight: false,
    },
    {
      title: "COACH SAJJAD",
      subtitle: "Private 1-on-1 sessions",
      href: "/coaching",
      icon: UserCheck,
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
                    ? "bg-lime text-black shadow-neon-sm"
                    : "bg-neutral-800 text-lime group-hover:bg-lime group-hover:text-black"
                }`}
              >
                <Icon className="w-4 h-4 stroke-[2.5]" />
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
