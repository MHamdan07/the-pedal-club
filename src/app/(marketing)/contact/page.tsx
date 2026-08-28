"use client";

import React, { useState } from "react";
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  MessageCircle, 
  Navigation, 
  CheckCircle2, 
  ArrowUpRight,
  Send
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/site-config";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "+92 ",
    email: "",
    subject: "Court Booking & Membership Inquiry",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.message) {
      alert("Please fill out all required fields.");
      return;
    }
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#0B0B0B] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="mb-12 text-left">
          <div className="inline-flex items-center gap-2 text-lime font-bold text-xs uppercase tracking-widest mb-2">
            <MapPin className="w-4 h-4 text-lime" />
            CONNECT WITH CLUB CONCIERGE
          </div>
          <h1 className="font-athletic text-4xl sm:text-6xl text-white tracking-tight">
            CONTACT & <span className="text-lime">LOCATION</span>
          </h1>
          <p className="text-xs sm:text-base text-neutral-300 max-w-2xl mt-1">
            Get in touch for court reservations, tournament entries, coaching schedules, or corporate event bookings.
          </p>
        </div>

        {/* 2-Column Contact Info & Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-16">
          
          {/* Left 5 Cols: Contact Information */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 rounded-3xl bg-[#121212] border border-neutral-800 space-y-6 shadow-2xl">
              <div>
                <h3 className="font-athletic text-3xl text-white">THE PADEL RANGE</h3>
                <p className="text-xs text-lime font-semibold uppercase tracking-wider">
                  Championship Padel Club Faisalabad
                </p>
              </div>

              <div className="space-y-4 text-xs text-neutral-300">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-lime flex-shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-semibold text-white">Address</div>
                    <div>{siteConfig.address}</div>
                    <div className="text-[11px] text-neutral-500 mt-0.5">{siteConfig.landmark}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-lime flex-shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-semibold text-white">Phone & WhatsApp</div>
                    <div>{siteConfig.phone}</div>
                    <div className="text-[11px] text-neutral-400">{siteConfig.altPhone}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-lime flex-shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-semibold text-white">Hours of Operation</div>
                    <div>{siteConfig.openingHours}</div>
                    <div className="text-[11px] text-lime">Floodlit Championship Play Daily</div>
                  </div>
                </div>
              </div>

              {/* Direct Buttons */}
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
          </div>

          {/* Right 7 Cols: Interactive Contact Form */}
          <div className="lg:col-span-7 p-8 rounded-3xl bg-[#121212] border border-neutral-800 shadow-2xl">
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-lime/20 border border-lime text-lime flex items-center justify-center mx-auto shadow-neon">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-athletic text-3xl text-white">MESSAGE SENT SUCCESSFULLY!</h3>
                <p className="text-xs sm:text-sm text-neutral-300 max-w-md mx-auto leading-relaxed">
                  Thank you for reaching out to The Padel Range. Our club concierge team will reply promptly to your phone/WhatsApp.
                </p>
                <Button
                  className="bg-lime text-black mt-4 font-extrabold text-xs"
                  onClick={() => setSubmitted(false)}
                >
                  SEND ANOTHER MESSAGE
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="border-b border-neutral-800 pb-3 mb-2">
                  <h3 className="font-athletic text-2xl text-white">SEND US A DIRECT INQUIRY</h3>
                  <p className="text-xs text-neutral-400">Fill in the details below and we will get back to you.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-neutral-300 uppercase mb-1">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Hamza Tariq"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-lime"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-neutral-300 uppercase mb-1">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-lime"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-neutral-300 uppercase mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      placeholder="you@gmail.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-lime"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-neutral-300 uppercase mb-1">
                      Inquiry Subject
                    </label>
                    <select
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-lime"
                    >
                      <option>Court Booking & Membership Inquiry</option>
                      <option>Private Coaching with Coach Sajjad</option>
                      <option>Padel Ladder Registration</option>
                      <option>Corporate / Private Event Booking</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-300 uppercase mb-1">
                    Your Message *
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Tell us what dates or questions you have..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full bg-neutral-900 border border-neutral-800 rounded-xl p-4 text-sm text-white focus:outline-none focus:border-lime"
                  />
                </div>

                <Button type="submit" size="lg" className="w-full bg-lime text-black font-extrabold text-sm shadow-neon">
                  <Send className="w-4 h-4 mr-2" /> SUBMIT MESSAGE TO CLUB
                </Button>
              </form>
            )}
          </div>

        </div>

        {/* Embedded Interactive Google Map */}
        <div className="rounded-3xl overflow-hidden bg-neutral-900 border border-neutral-800 relative min-h-[450px] shadow-2xl">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d108990.22271842888!2d73.0579083!3d31.4258836!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x392242a895a55ca9%3A0xdec58f889326b16c!2sFaisalabad%2C%20Punjab%2C%20Pakistan!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s"
            width="100%"
            height="450"
            style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />

          <div className="absolute top-4 left-4 bg-black/90 backdrop-blur-md border border-neutral-700 rounded-2xl p-4 shadow-2xl max-w-sm">
            <div className="flex items-center gap-2 text-xs font-bold text-lime">
              <MapPin className="w-4 h-4 fill-lime text-black" />
              THE PADEL RANGE · EAST CANAL ROAD
            </div>
            <p className="text-xs text-neutral-300 mt-1">
              Canal Villas Rd, Gulshan e Iqbal Town, Faisalabad
            </p>
            <a
              href={siteConfig.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              className="text-xs text-lime font-bold hover:underline mt-2 inline-flex items-center gap-1"
            >
              Open Direct Google Maps Navigation <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
