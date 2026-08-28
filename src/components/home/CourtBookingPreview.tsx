"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  Calendar as CalendarIcon, 
  Clock, 
  CheckCircle2, 
  Zap, 
  Sparkles, 
  ShieldCheck, 
  ChevronRight,
  Info
} from "lucide-react";
import { MOCK_COURTS } from "@/lib/mock-data";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { processPayment } from "@/lib/payments/provider";

export function CourtBookingPreview() {
  const [selectedCourtId, setSelectedCourtId] = useState<string>("court-1");
  const [selectedDate, setSelectedDate] = useState<string>("Today, Aug 26");
  const [selectedSlot, setSelectedSlot] = useState<string>("19:30 - 21:00");
  const [duration, setDuration] = useState<number>(90);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [bookingSuccess, setBookingSuccess] = useState<boolean>(false);
  const [txMessage, setTxMessage] = useState<string>("");

  // Booking Form State
  const [formData, setFormData] = useState({
    name: "",
    phone: "+92 ",
    email: "",
    paymentMethod: "CASH_AT_VENUE" as "CASH_AT_VENUE" | "PAYFAST" | "BANK_TRANSFER",
  });

  const dates = [
    { label: "Today, Aug 26", day: "WED", available: true },
    { label: "Tomorrow, Aug 27", day: "THU", available: true },
    { label: "Fri, Aug 28", day: "FRI", available: true },
    { label: "Sat, Aug 29", day: "SAT", available: true },
    { label: "Sun, Aug 30", day: "SUN", available: true },
    { label: "Mon, Aug 31", day: "MON", available: true },
  ];

  const timeSlots = [
    { time: "16:30 - 18:00", available: true, peak: false },
    { time: "18:00 - 19:30", available: false, peak: true },
    { time: "19:30 - 21:00", available: true, peak: true },
    { time: "21:00 - 22:30", available: true, peak: true },
    { time: "22:30 - 00:00", available: true, peak: true },
    { time: "00:00 - 01:00", available: true, peak: false },
  ];

  const selectedCourt = MOCK_COURTS.find((c) => c.id === selectedCourtId) || MOCK_COURTS[0];
  const totalPrice = Math.round((selectedCourt.hourlyRate * duration) / 60);

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert("Please enter your name and phone number.");
      return;
    }

    const res = await processPayment({
      amount: totalPrice,
      currency: "PKR",
      customerName: formData.name,
      customerPhone: formData.phone,
      customerEmail: formData.email,
      description: `Court Booking: ${selectedCourt.name} (${selectedDate} @ ${selectedSlot})`,
      method: formData.paymentMethod,
    });

    setTxMessage(res.instructions || "Booking confirmed!");
    setBookingSuccess(true);
  };

  return (
    <section className="py-20 bg-[#0E0E0E] border-b border-neutral-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-lime font-bold text-xs uppercase tracking-widest mb-2">
              <span className="w-2 h-2 rounded-full bg-lime animate-pulse" />
              CHAMPIONSHIP COURTS SCHEDULER
            </div>
            <h2 className="font-athletic text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight">
              BOOK YOUR <span className="text-lime">COURT</span>
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs text-neutral-400">Floodlights included in all evening slots</span>
            <Link href="/booking">
              <Button variant="secondary" size="sm" className="text-xs">
                FULL 7-DAY CALENDAR →
              </Button>
            </Link>
          </div>
        </div>

        {/* Interactive Booking Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-[#141414] border border-neutral-800 rounded-3xl p-6 sm:p-8 shadow-2xl">
          
          {/* Left 5 Cols: Court Selector & Visual */}
          <div className="lg:col-span-5 space-y-6">
            <div className="text-xs font-bold text-neutral-400 uppercase tracking-wider">
              1. SELECT COURT (4 CHAMPIONSHIP COURTS)
            </div>

            <div className="grid grid-cols-2 gap-3">
              {MOCK_COURTS.map((court) => {
                const isSelected = court.id === selectedCourtId;
                return (
                  <button
                    key={court.id}
                    onClick={() => setSelectedCourtId(court.id)}
                    className={`p-3.5 rounded-xl text-left border transition-all relative overflow-hidden ${
                      isSelected
                        ? "bg-neutral-900 border-lime shadow-neon-sm"
                        : "bg-neutral-950/60 border-neutral-800 hover:border-neutral-700"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-athletic text-lg text-white">
                        COURT 0{court.number}
                      </span>
                      <span
                        className={`text-[9px] px-2 py-0.5 rounded-full font-bold uppercase ${
                          court.status === "AVAILABLE"
                            ? "bg-lime/20 text-lime border border-lime/30"
                            : "bg-red-500/20 text-red-400 border border-red-500/30"
                        }`}
                      >
                        {court.status}
                      </span>
                    </div>
                    <div className="text-[11px] text-neutral-400 line-clamp-1">{court.type}</div>
                    <div className="text-xs font-bold text-lime mt-1">
                      PKR {court.hourlyRate.toLocaleString()} / hr
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Selected Court Image & Details Card */}
            <div className="relative rounded-2xl overflow-hidden bg-neutral-900 border border-neutral-800 aspect-video group">
              <Image
                src={selectedCourt.image}
                alt={selectedCourt.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <div className="text-xs font-bold text-lime uppercase tracking-wider mb-0.5">
                  {selectedCourt.surface} · {selectedCourt.lighting}
                </div>
                <div className="font-athletic text-xl text-white">
                  {selectedCourt.name}
                </div>
              </div>
            </div>

          </div>

          {/* Right 7 Cols: Date, Time & Checkout CTA */}
          <div className="lg:col-span-7 space-y-6 flex flex-col justify-between">
            
            {/* Step 2: Date Selector */}
            <div>
              <div className="text-xs font-bold text-neutral-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                <CalendarIcon className="w-3.5 h-3.5 text-lime" />
                2. SELECT DATE
              </div>

              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {dates.map((d) => {
                  const isSelected = d.label === selectedDate;
                  return (
                    <button
                      key={d.label}
                      onClick={() => setSelectedDate(d.label)}
                      className={`p-2.5 rounded-xl border text-center transition-all ${
                        isSelected
                          ? "bg-lime text-black border-lime font-bold shadow-neon-sm"
                          : "bg-neutral-900 text-neutral-300 border-neutral-800 hover:border-neutral-700"
                      }`}
                    >
                      <div className={`text-[10px] uppercase ${isSelected ? "text-black" : "text-neutral-400"}`}>
                        {d.day}
                      </div>
                      <div className="font-athletic text-sm mt-0.5">{d.label.split(", ")[1]}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Duration & Time Slot Picker */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="text-xs font-bold text-neutral-400 uppercase tracking-wider flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-lime" />
                  3. SELECT TIME SLOT
                </div>

                {/* Duration Pills */}
                <div className="flex items-center gap-1.5 bg-neutral-900 p-1 rounded-lg border border-neutral-800">
                  {[60, 90, 120].map((mins) => (
                    <button
                      key={mins}
                      onClick={() => setDuration(mins)}
                      className={`text-xs px-2.5 py-1 rounded font-athletic tracking-wider ${
                        duration === mins
                          ? "bg-lime text-black font-extrabold"
                          : "text-neutral-400 hover:text-white"
                      }`}
                    >
                      {mins} MINS
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {timeSlots.map((slot) => {
                  const isSelected = slot.time === selectedSlot;
                  return (
                    <button
                      key={slot.time}
                      disabled={!slot.available}
                      onClick={() => setSelectedSlot(slot.time)}
                      className={`p-3 rounded-xl border text-left transition-all ${
                        !slot.available
                          ? "bg-neutral-950 border-neutral-900 text-neutral-600 cursor-not-allowed opacity-50"
                          : isSelected
                          ? "bg-lime/15 border-lime text-white shadow-neon-sm"
                          : "bg-neutral-900 border-neutral-800 text-neutral-300 hover:border-neutral-700"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-athletic text-sm">{slot.time}</span>
                        {isSelected && <CheckCircle2 className="w-3.5 h-3.5 text-lime" />}
                      </div>
                      <div className="text-[10px] text-neutral-400 mt-1">
                        {slot.available ? (slot.peak ? "⚡ Peak Floodlit" : "Off-Peak") : "Booked"}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 4: Summary Bar & Book Button */}
            <div className="p-5 rounded-2xl bg-neutral-900/90 border border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="space-y-0.5 text-left w-full sm:w-auto">
                <div className="text-xs text-neutral-400">
                  {selectedCourt.name} · {selectedDate}
                </div>
                <div className="font-athletic text-2xl text-white">
                  {selectedSlot} <span className="text-lime text-base font-normal">({duration} mins)</span>
                </div>
                <div className="text-xs font-bold text-lime">
                  TOTAL: PKR {totalPrice.toLocaleString()}
                </div>
              </div>

              <Button
                size="lg"
                onClick={() => {
                  setBookingSuccess(false);
                  setIsModalOpen(true);
                }}
                className="w-full sm:w-auto bg-lime text-black font-extrabold px-8 shadow-neon text-sm whitespace-nowrap"
              >
                PROCEED TO BOOK <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>

          </div>

        </div>

      </div>

      {/* Booking Checkout Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="CONFIRM COURT RESERVATION"
        subtitle={`${selectedCourt.name} · ${selectedDate} @ ${selectedSlot}`}
      >
        {bookingSuccess ? (
          <div className="py-6 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-lime/20 border border-lime text-lime flex items-center justify-center mx-auto shadow-neon">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="font-athletic text-2xl text-white">RESERVATION CONFIRMED!</h4>
            <p className="text-xs text-neutral-300 max-w-sm mx-auto leading-relaxed">
              {txMessage}
            </p>
            <div className="p-3 bg-neutral-900 rounded-xl border border-neutral-800 text-xs text-neutral-400 max-w-xs mx-auto">
              📍 The Padel Range, Canal Villas Rd, Faisalabad
            </div>
            <Button
              className="bg-lime text-black mt-4"
              onClick={() => setIsModalOpen(false)}
            >
              DONE
            </Button>
          </div>
        ) : (
          <form onSubmit={handleBookingSubmit} className="space-y-4">
            <div className="p-3.5 rounded-xl bg-neutral-900 border border-neutral-800 text-xs space-y-1">
              <div className="flex justify-between text-neutral-400">
                <span>Duration</span>
                <span className="text-white font-semibold">{duration} Minutes</span>
              </div>
              <div className="flex justify-between text-neutral-400">
                <span>Lighting Fee</span>
                <span className="text-lime font-semibold">FREE / Included</span>
              </div>
              <div className="flex justify-between pt-1 border-t border-neutral-800 text-sm font-athletic">
                <span className="text-white">TOTAL PAYABLE</span>
                <span className="text-lime text-base font-extrabold">PKR {totalPrice.toLocaleString()}</span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-300 uppercase mb-1">
                Player Full Name *
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. Hamza Tariq"
                className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-3.5 py-2 text-sm text-white focus:outline-none focus:border-lime"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-neutral-300 uppercase mb-1">
                  Phone / WhatsApp *
                </label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+92 300 1234567"
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-3.5 py-2 text-sm text-white focus:outline-none focus:border-lime"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-300 uppercase mb-1">
                  Email (Optional)
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="player@gmail.com"
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-3.5 py-2 text-sm text-white focus:outline-none focus:border-lime"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-300 uppercase mb-1">
                Payment Option
              </label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, paymentMethod: "CASH_AT_VENUE" })}
                  className={`p-2.5 rounded-lg border text-center text-xs transition-all ${
                    formData.paymentMethod === "CASH_AT_VENUE"
                      ? "bg-lime text-black font-bold border-lime"
                      : "bg-neutral-900 text-neutral-300 border-neutral-800"
                  }`}
                >
                  Pay at Desk
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, paymentMethod: "PAYFAST" })}
                  className={`p-2.5 rounded-lg border text-center text-xs transition-all ${
                    formData.paymentMethod === "PAYFAST"
                      ? "bg-lime text-black font-bold border-lime"
                      : "bg-neutral-900 text-neutral-300 border-neutral-800"
                  }`}
                >
                  PayFast (Card/Jazz)
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, paymentMethod: "BANK_TRANSFER" })}
                  className={`p-2.5 rounded-lg border text-center text-xs transition-all ${
                    formData.paymentMethod === "BANK_TRANSFER"
                      ? "bg-lime text-black font-bold border-lime"
                      : "bg-neutral-900 text-neutral-300 border-neutral-800"
                  }`}
                >
                  Bank Transfer
                </button>
              </div>
            </div>

            <Button type="submit" className="w-full bg-lime text-black font-extrabold mt-4">
              CONFIRM RESERVATION (PKR {totalPrice.toLocaleString()})
            </Button>
          </form>
        )}
      </Modal>
    </section>
  );
}
