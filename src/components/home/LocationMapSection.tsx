import React from "react";
import { 
  MapPin, 
  Phone, 
  Clock, 
  MessageCircle, 
  Navigation, 
  Car, 
  ShowerHead, 
  Coffee, 
  ShieldCheck,
  ArrowUpRight 
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/site-config";

export function LocationMapSection() {
  const amenities = [
    { icon: Car, label: "Valet & Secure Parking" },
    { icon: ShowerHead, label: "Changing Rooms & Lockers" },
    { icon: Coffee, label: "Clubhouse Cafe & Lounge" },
    { icon: ShieldCheck, label: "24/7 Security & CCTV" },
  ];

  return (
    <section className="py-20 bg-[#0B0B0B] border-b border-neutral-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
          <div className="inline-flex items-center gap-2 text-lime font-bold text-xs uppercase tracking-widest">
            <MapPin className="w-4 h-4 text-lime" />
            EAST CANAL ROAD · FAISALABAD
          </div>
          <h2 className="font-athletic text-4xl sm:text-6xl text-white tracking-tight">
            LOCATION & <span className="text-lime">DIRECTIONS</span>
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400">
            Centrally situated on East Canal Road in Gulshan-e-Iqbal Town, Faisalabad. Easily accessible with dedicated on-site parking.
          </p>
        </div>

        {/* Location Content & Map Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left 5 Cols: Details & CTAs */}
          <div className="lg:col-span-5 rounded-3xl bg-[#121212] border border-neutral-800 p-8 flex flex-col justify-between shadow-2xl space-y-8">
            <div className="space-y-6">
              
              <div>
                <div className="text-xs font-bold text-lime uppercase tracking-wider mb-1">
                  OFFICIAL CLUB ADDRESS
                </div>
                <h3 className="font-athletic text-3xl text-white">THE PADEL RANGE</h3>
                <p className="text-sm text-neutral-300 mt-1 leading-relaxed">
                  {siteConfig.address}
                </p>
                <p className="text-xs text-neutral-500 mt-0.5">
                  Landmark: {siteConfig.landmark}
                </p>
              </div>

              {/* Hours & Phone */}
              <div className="space-y-3 pt-2 border-t border-neutral-800">
                <div className="flex items-center gap-3 text-xs text-neutral-300">
                  <div className="w-8 h-8 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-lime">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-semibold text-white">Opening Hours</div>
                    <div className="text-neutral-400">{siteConfig.openingHours}</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-xs text-neutral-300">
                  <div className="w-8 h-8 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-lime">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-semibold text-white">Direct Phone Lines</div>
                    <div className="text-neutral-400">{siteConfig.phone} · {siteConfig.altPhone}</div>
                  </div>
                </div>
              </div>

              {/* Venue Amenities */}
              <div className="pt-2 border-t border-neutral-800">
                <div className="text-xs font-bold text-neutral-400 uppercase tracking-wider mb-3">
                  VENUE AMENITIES
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  {amenities.map((a) => {
                    const Icon = a.icon;
                    return (
                      <div
                        key={a.label}
                        className="flex items-center gap-2 p-2 rounded-lg bg-neutral-900 border border-neutral-800 text-[11px] text-neutral-300"
                      >
                        <Icon className="w-3.5 h-3.5 text-lime flex-shrink-0" />
                        <span className="truncate">{a.label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-neutral-800">
              <a
                href={siteConfig.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full"
              >
                <Button className="w-full bg-lime text-black font-extrabold text-xs shadow-neon-sm">
                  <Navigation className="w-3.5 h-3.5 mr-1" /> GET DIRECTIONS
                </Button>
              </a>

              <a
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full"
              >
                <Button variant="secondary" className="w-full text-xs">
                  <MessageCircle className="w-3.5 h-3.5 mr-1 text-lime" /> WHATSAPP
                </Button>
              </a>
            </div>

          </div>

          {/* Right 7 Cols: Google Maps Interactive Frame */}
          <div className="lg:col-span-7 rounded-3xl overflow-hidden bg-neutral-900 border border-neutral-800 relative min-h-[420px] shadow-2xl">
            {/* Google Map Iframe for Faisalabad East Canal Road */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d108990.22271842888!2d73.0579083!3d31.4258836!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x392242a895a55ca9%3A0xdec58f889326b16c!2sFaisalabad%2C%20Punjab%2C%20Pakistan!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full min-h-[420px]"
            />

            {/* Map Overlay Badge */}
            <div className="absolute top-4 left-4 bg-black/90 backdrop-blur-md border border-neutral-700 rounded-xl p-3 shadow-xl max-w-xs">
              <div className="flex items-center gap-2 text-xs font-bold text-lime">
                <MapPin className="w-4 h-4 fill-lime text-black" />
                THE PADEL RANGE FAISALABAD
              </div>
              <div className="text-[11px] text-neutral-300 mt-1">
                East Canal Road, next to Beaconhouse School
              </div>
              <a
                href={siteConfig.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="text-[10px] text-lime font-bold hover:underline mt-1.5 inline-flex items-center gap-1"
              >
                Open in Google Maps App <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
