import React from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  Zap, 
  Sparkles, 
  Sun, 
  ShowerHead, 
  Coffee, 
  Car, 
  ShieldCheck, 
  ArrowRight 
} from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function FacilitiesPage() {
  const facilities = [
    {
      title: "Championship Panoramic Courts",
      desc: "Four international tournament-standard courts with 12mm tempered safety glass, Mondo Supercourt XN turf for optimal ball bounce, and reinforced anti-glare mesh.",
      image: "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=1000&auto=format&fit=crop&q=80",
      features: ["Mondo Supercourt XN Turf", "12mm Panoramic Glass", "WPT Specifications", "Anti-Injury Shock Absorption"],
    },
    {
      title: "1000 Lux LED Stadium Lighting",
      desc: "Engineered specifically for nighttime padel with zero shadows and flicker-free video recording. Play with full daylight clarity until 01:00 AM.",
      image: "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=1000&auto=format&fit=crop&q=80",
      features: ["Flicker-Free 1000 Lux LEDs", "Even Court Illumination", "HD Broadcast Ready", "Anti-Glare Optics"],
    },
    {
      title: "Luxury Clubhouse Lounge & Cafe",
      desc: "Air-conditioned players' lounge with match streaming monitors, recovery drinks, protein shakes, artisanal coffee, and comfortable viewing terraces.",
      image: "https://images.unsplash.com/photo-1511067007398-7e4b90cfa4bc?w=1000&auto=format&fit=crop&q=80",
      features: ["Live Match Streaming TV", "Recovery Drinks & Coffee", "Spectator Seating Area", "High-Speed Wi-Fi"],
    },
    {
      title: "Pro Locker Rooms & Amenities",
      desc: "Modern shower facilities, private lockers, and secure changing areas maintained with top-tier hygiene standards.",
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=1000&auto=format&fit=crop&q=80",
      features: ["Hot Showers & Towel Service", "Digital Keypad Lockers", "Grooming Amenities", "Clean Restrooms"],
    },
  ];

  return (
    <div className="min-h-screen bg-[#0B0B0B] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="text-left mb-16 space-y-2">
          <div className="inline-flex items-center gap-2 text-lime font-bold text-xs uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            WORLD-CLASS VENUE & INFRASTRUCTURE
          </div>
          <h1 className="font-athletic text-4xl sm:text-6xl lg:text-7xl text-white tracking-tight">
            OUR <span className="text-lime">FACILITIES</span>
          </h1>
          <p className="text-sm sm:text-base text-neutral-300 max-w-2xl">
            Designed from the ground up to bring professional international padel standards to Faisalabad.
          </p>
        </div>

        {/* Facilities Grid */}
        <div className="space-y-16">
          {facilities.map((fac, idx) => (
            <div
              key={fac.title}
              className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-center ${
                idx % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* Image */}
              <div className={`lg:col-span-6 ${idx % 2 === 1 ? "lg:order-2" : ""}`}>
                <div className="relative aspect-[16/10] rounded-3xl overflow-hidden bg-neutral-900 border border-neutral-800 shadow-2xl group">
                  <Image
                    src={fac.image}
                    alt={fac.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>

              {/* Text */}
              <div className={`lg:col-span-6 space-y-6 ${idx % 2 === 1 ? "lg:order-1" : ""}`}>
                <span className="font-athletic text-4xl text-neutral-700">0{idx + 1}</span>
                <h2 className="font-athletic text-3xl sm:text-4xl text-white">
                  {fac.title}
                </h2>
                <p className="text-sm text-neutral-300 leading-relaxed">
                  {fac.desc}
                </p>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  {fac.features.map((f) => (
                    <div key={f} className="flex items-center gap-2 text-xs text-neutral-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-lime" />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>

                <Link href="/matches/create" className="inline-block pt-2">
                  <Button className="bg-lime text-black font-extrabold text-xs">
                    CREATE MATCH ON COURT <ArrowRight className="w-3.5 h-3.5 ml-1" />
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
