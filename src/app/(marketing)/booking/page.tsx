"use client";

import React, { useState } from "react";
import Image from "next/image";
import { 
  Calendar as CalendarIcon, 
  Clock, 
  CheckCircle2, 
  Zap, 
  Sparkles, 
  ShieldCheck, 
  Car, 
  ShowerHead,
  Plus,
  Minus,
  MessageCircle,
  Phone
} from "lucide-react";
import { MOCK_COURTS } from "@/lib/mock-data";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { processPayment } from "@/lib/payments/provider";
import { siteConfig } from "@/lib/site-config";

export default function BookingPage() {
  const [selectedCourtId, setSelectedCourtId] = useState<string>("court-1");
  const [selectedDate, setSelectedDate] = useState<string>("Today, Aug 26");
  const [selectedSlot, setSelectedSlot] = useState<string>("19:30 - 21:00");
  const [duration, setDuration] = useState<number>(90);
  const [racketRentals, setRacketRentals] = useState<number>(0);
  const [ballCans, setBallCans] = useState<number>(0);
  
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [bookingSuccess, setBookingSuccess] = useState<boolean>(false);
  const [txMessage, setTxMessage] = useState<string>("");

  const [formData, setFormData] = useState({
    name: "",
    phone: "+92 ",
    email: "",
    paymentMethod: "CASH_AT_VENUE" as "CASH_AT_VENUE" | "PAYFAST" | "BANK_TRANSFER",
    notes: "",
  });

  const dates = [
    { label: "Today, Aug 26", day: "WED" },
    { label: "Thu, Aug 27", day: "THU" },
    { label: "Fri, Aug 28", day: "FRI" },
    { label: "Sat, Aug 29", day: "SAT" },
    { label: "Sun, Aug 30", day: "SUN" },
    { label: "Mon, Aug 31", day: "MON" },
    { label: "Tue, Sep 01", day: "TUE" },
  ];

  const timeSlots = [
    { time: "06:00 - 07:30", available: true, peak: false },
    { time: "07:30 - 09:00", available: true, peak: false },
    { time: "09:00 - 10:30", available: true, peak: false },
    { time: "16:30 - 18:00", available: true, peak: false },
    { time: "18:00 - 19:30", available: false, peak: true },
    { time: "19:30 - 21:00", available: true, peak: true },
    { time: "21:00 - 22:30", available: true, peak: true },
    { time: "22:30 - 00:00", available: true, peak: true },
    { time: "00:00 - 01:00", available: true, peak: false },
  ];

  const selectedCourt = MOCK_COURTS.find((c) => c.id === selectedCourtId) || MOCK_COURTS[0];
  const courtBasePrice = Math.round((selectedCourt.hourlyRate * duration) / 60);
  const racketTotal = racketRentals * 500;
  const ballsTotal = ballCans * 1200;
  const grandTotal = courtBasePrice + racketTotal + ballsTotal;

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert("Please enter your full name and phone number.");
      return;
    }

    const res = await processPayment({
      amount: grandTotal,
      currency: "PKR",
      customerName: formData.name,
      customerPhone: formData.phone,
      customerEmail: formData.email,
      description: `Court Booking: ${selectedCourt.name} (${selectedDate} @ ${selectedSlot})`,
      method: formData.paymentMethod,
    });

    setTxMessage(res.instructions || "Reservation successfully confirmed!");
    setBookingSuccess(true);
  };

  return (
    <div className="min-h-screen bg-[#0B0B0B] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="mb-10 text-left">
          <div className="inline-flex items-center gap-2 text-lime font-bold text-xs uppercase tracking-widest mb-2">
            <Zap className="w-3.5 h-3.5 fill-lime" />
            OFFICIAL COURT RESERVATION SYSTEM
          </div>
          <h1 className="font-athletic text-4xl sm:text-6xl text-white tracking-tight">
            BOOK A <span className="text-lime">CHAMPIONSHIP COURT</span>
          </h1>
          <p className="text-xs sm:text-base text-neutral-300 max-w-2xl mt-1">
            Choose your court, slot, and equipment. Floodlights included for all evening and night sessions.
          </p>
        </div>

        {/* 2-Column Booking Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left 8 Cols: Interactive Court Grid & Calendar */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* 1. Court Selector */}
            <div className="bg-[#121212] border border-neutral-800 rounded-3xl p-6 shadow-xl space-y-4">
              <h2 className="text-xs font-bold text-neutral-400 uppercase tracking-wider flex items-center justify-between">
                <span>1. SELECT COURT (4 CHAMPIONSHIP COURTS)</span>
                <span className="text-lime">Mondo Supercourt XN Turf</span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {MOCK_COURTS.map((court) => {
                  const isSelected = court.id === selectedCourtId;
                  return (
                    <div
                      key={court.id}
                      onClick={() => setSelectedCourtId(court.id)}
                      className={`cursor-pointer rounded-2xl border transition-all overflow-hidden relative group ${
                        isSelected
                          ? "bg-neutral-900 border-lime shadow-neon-sm"
                          : "bg-neutral-950/80 border-neutral-800 hover:border-neutral-700"
                      }`}
                    >
                      <div className="relative aspect-[16/9] w-full bg-neutral-900 overflow-hidden">
                        <Image
                          src={court.image}
                          alt={court.name}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-transparent" />
                        
                        <div className="absolute top-3 left-3">
                          <span className="bg-black/80 backdrop-blur-md text-white font-athletic text-sm px-2.5 py-1 rounded">
                            COURT 0{court.number}
                          </span>
                        </div>

                        <div className="absolute top-3 right-3">
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                              court.status === "AVAILABLE"
                                ? "bg-lime text-black"
                                : "bg-red-500 text-white"
                            }`}
                          >
                            {court.status}
                          </span>
                        </div>
                      </div>

                      <div className="p-4 flex items-center justify-between">
                        <div>
                          <div className="font-athletic text-lg text-white group-hover:text-lime transition-colors">
                            {court.name}
                          </div>
                          <div className="text-xs text-neutral-400">{court.lighting}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-xs text-neutral-400 font-medium">Hourly</div>
                          <div className="font-athletic text-lg text-lime font-extrabold">
                            PKR {court.hourlyRate.toLocaleString()}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 2. Date & Duration */}
            <div className="bg-[#121212] border border-neutral-800 rounded-3xl p-6 shadow-xl space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-bold text-neutral-400 uppercase tracking-wider">
                  2. SELECT DATE & DURATION
                </h2>
                <div className="flex items-center gap-1.5 bg-neutral-900 p-1 rounded-lg border border-neutral-800">
                  {[60, 90, 120].map((mins) => (
                    <button
                      key={mins}
                      onClick={() => setDuration(mins)}
                      className={`text-xs px-3 py-1 rounded font-athletic tracking-wider transition-all ${
                        duration === mins
                          ? "bg-lime text-black font-extrabold shadow-sm"
                          : "text-neutral-400 hover:text-white"
                      }`}
                    >
                      {mins} MINS
                    </button>
                  ))}
                </div>
              </div>

              {/* Date Pills */}
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
                {dates.map((d) => {
                  const isSelected = d.label === selectedDate;
                  return (
                    <button
                      key={d.label}
                      onClick={() => setSelectedDate(d.label)}
                      className={`p-3 rounded-xl border text-center transition-all ${
                        isSelected
                          ? "bg-lime text-black border-lime font-bold shadow-neon-sm"
                          : "bg-neutral-900 text-neutral-300 border-neutral-800 hover:border-neutral-700"
                      }`}
                    >
                      <div className={`text-[10px] font-bold uppercase ${isSelected ? "text-black" : "text-neutral-400"}`}>
                        {d.day}
                      </div>
                      <div className="font-athletic text-sm mt-1">{d.label.split(", ")[1]}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Time Slots */}
            <div className="bg-[#121212] border border-neutral-800 rounded-3xl p-6 shadow-xl space-y-4">
              <h2 className="text-xs font-bold text-neutral-400 uppercase tracking-wider flex items-center gap-2">
                <Clock className="w-4 h-4 text-lime" />
                3. SELECT TIME SLOT
              </h2>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {timeSlots.map((slot) => {
                  const isSelected = slot.time === selectedSlot;
                  return (
                    <button
                      key={slot.time}
                      disabled={!slot.available}
                      onClick={() => setSelectedSlot(slot.time)}
                      className={`p-3.5 rounded-xl border text-left transition-all ${
                        !slot.available
                          ? "bg-neutral-950 border-neutral-900 text-neutral-600 cursor-not-allowed opacity-40"
                          : isSelected
                          ? "bg-lime/15 border-lime text-white shadow-neon-sm"
                          : "bg-neutral-900 border-neutral-800 text-neutral-300 hover:border-neutral-700"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-athletic text-base">{slot.time}</span>
                        {isSelected && <CheckCircle2 className="w-4 h-4 text-lime" />}
                      </div>
                      <div className="text-[10px] text-neutral-400 mt-1 flex items-center justify-between">
                        <span>{slot.available ? (slot.peak ? "⚡ Peak Floodlit" : "Off-Peak") : "Booked"}</span>
                        {slot.available && <span className="text-lime font-bold">AVAILABLE</span>}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4. Equipment Add-Ons */}
            <div className="bg-[#121212] border border-neutral-800 rounded-3xl p-6 shadow-xl space-y-4">
              <h2 className="text-xs font-bold text-neutral-400 uppercase tracking-wider">
                4. OPTIONAL RENTAL EQUIPMENT
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-between">
                  <div>
                    <div className="text-sm font-bold text-white">Pro Test Rackets</div>
                    <div className="text-xs text-neutral-400">Bullpadel / Nox (Rs. 500 each)</div>
                  </div>
                  <div className="flex items-center gap-2 bg-neutral-800 rounded-lg p-1 border border-neutral-700">
                    <button
                      onClick={() => setRacketRentals(Math.max(0, racketRentals - 1))}
                      className="w-7 h-7 flex items-center justify-center text-neutral-300 hover:text-white"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="font-athletic text-base text-white w-6 text-center">{racketRentals}</span>
                    <button
                      onClick={() => setRacketRentals(racketRentals + 1)}
                      className="w-7 h-7 flex items-center justify-center text-neutral-300 hover:text-white"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-between">
                  <div>
                    <div className="text-sm font-bold text-white">Head Pro Ball Can (3 Balls)</div>
                    <div className="text-xs text-neutral-400">New sealed can (Rs. 1,200)</div>
                  </div>
                  <div className="flex items-center gap-2 bg-neutral-800 rounded-lg p-1 border border-neutral-700">
                    <button
                      onClick={() => setBallCans(Math.max(0, ballCans - 1))}
                      className="w-7 h-7 flex items-center justify-center text-neutral-300 hover:text-white"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="font-athletic text-base text-white w-6 text-center">{ballCans}</span>
                    <button
                      onClick={() => setBallCans(ballCans + 1)}
                      className="w-7 h-7 flex items-center justify-center text-neutral-300 hover:text-white"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Right 4 Cols: Sticky Order Summary & Checkout Card */}
          <div className="lg:col-span-4 sticky top-24 space-y-6">
            <div className="bg-[#141414] border border-neutral-800 rounded-3xl p-6 shadow-2xl space-y-6">
              
              <div className="pb-4 border-b border-neutral-800">
                <h3 className="font-athletic text-2xl text-white tracking-wide">RESERVATION SUMMARY</h3>
                <p className="text-xs text-neutral-400 mt-0.5">The Padel Range Faisalabad</p>
              </div>

              <div className="space-y-3 text-xs text-neutral-300">
                <div className="flex justify-between">
                  <span className="text-neutral-400">Court:</span>
                  <span className="font-bold text-white">{selectedCourt.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-400">Date:</span>
                  <span className="font-semibold text-white">{selectedDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-400">Time Slot:</span>
                  <span className="font-semibold text-white">{selectedSlot} ({duration} mins)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-400">Court Hire:</span>
                  <span className="font-semibold text-white">PKR {courtBasePrice.toLocaleString()}</span>
                </div>
                {racketRentals > 0 && (
                  <div className="flex justify-between">
                    <span className="text-neutral-400">Rackets ({racketRentals}x):</span>
                    <span className="font-semibold text-white">PKR {racketTotal.toLocaleString()}</span>
                  </div>
                )}
                {ballCans > 0 && (
                  <div className="flex justify-between">
                    <span className="text-neutral-400">Balls ({ballCans} can):</span>
                    <span className="font-semibold text-white">PKR {ballsTotal.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-neutral-400">Lighting & Showers:</span>
                  <span className="text-lime font-bold">INCLUDED</span>
                </div>

                <div className="pt-3 border-t border-neutral-800 flex justify-between items-baseline font-athletic text-white">
                  <span className="text-base">TOTAL PAYABLE</span>
                  <span className="text-2xl text-lime font-black">PKR {grandTotal.toLocaleString()}</span>
                </div>
              </div>

              <Button
                size="lg"
                onClick={() => {
                  setBookingSuccess(false);
                  setIsModalOpen(true);
                }}
                className="w-full bg-lime text-black font-black text-base shadow-neon py-4"
              >
                PROCEED TO CONFIRM
              </Button>

              <div className="pt-2 text-[11px] text-neutral-400 text-center space-y-1">
                <div className="flex items-center justify-center gap-1.5 text-lime">
                  <ShieldCheck className="w-4 h-4" /> 100% Free Rescheduling up to 12h before
                </div>
                <div>Questions? Call {siteConfig.phone}</div>
              </div>

            </div>

            {/* Quick Contact Box */}
            <div className="p-4 rounded-2xl bg-neutral-900 border border-neutral-800 text-xs text-neutral-400 space-y-2 text-center">
              <p>Prefer to book via WhatsApp or have a custom tournament inquiry?</p>
              <a
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-lime font-bold hover:underline"
              >
                <MessageCircle className="w-4 h-4" /> Chat with Concierge
              </a>
            </div>

          </div>

        </div>

      </div>

      {/* Checkout Modal */}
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
            <h4 className="font-athletic text-2xl text-white">BOOKING CONFIRMED!</h4>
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
                <span>Lighting</span>
                <span className="text-lime font-semibold">Included</span>
              </div>
              <div className="flex justify-between pt-1 border-t border-neutral-800 text-sm font-athletic">
                <span className="text-white">TOTAL PAYABLE</span>
                <span className="text-lime text-base font-extrabold">PKR {grandTotal.toLocaleString()}</span>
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
              CONFIRM RESERVATION (PKR {grandTotal.toLocaleString()})
            </Button>
          </form>
        )}
      </Modal>
    </div>
  );
}
