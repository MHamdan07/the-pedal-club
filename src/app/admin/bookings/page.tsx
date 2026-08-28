"use client";

import React, { useState } from "react";
import { 
  Calendar as CalendarIcon, 
  Clock, 
  Plus, 
  Search, 
  CheckCircle2, 
  XCircle, 
  User, 
  Phone, 
  ShieldAlert, 
  Filter,
  DollarSign
} from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { MOCK_COURTS } from "@/lib/mock-data";
import { logAdminAction } from "@/lib/cms/audit-logger";

export default function BookingsAdminPage() {
  const [selectedCourt, setSelectedCourt] = useState<string>("ALL");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);

  const [bookings, setBookings] = useState([
    {
      id: "BK-104",
      customerName: "Hamza Tariq",
      phone: "+92 300 1234567",
      courtName: "Center Court 01",
      courtNumber: 1,
      date: "Today, Aug 26",
      time: "19:30 - 21:00",
      duration: 90,
      totalPrice: 6750,
      status: "CONFIRMED",
      paymentStatus: "PAID",
      rackets: 2,
    },
    {
      id: "BK-105",
      customerName: "Zubair Hashmi",
      phone: "+92 321 9876543",
      courtName: "Court 02",
      courtNumber: 2,
      date: "Today, Aug 26",
      time: "21:00 - 22:30",
      duration: 90,
      totalPrice: 6750,
      status: "CONFIRMED",
      paymentStatus: "UNPAID (AT DESK)",
      rackets: 0,
    },
    {
      id: "BK-106",
      customerName: "Bilal Aslam",
      phone: "+92 333 4455667",
      courtName: "Court 03",
      courtNumber: 3,
      date: "Today, Aug 26",
      time: "18:00 - 19:30",
      duration: 90,
      totalPrice: 6750,
      status: "MAINTENANCE BLOCKED",
      paymentStatus: "N/A",
      rackets: 0,
    },
    {
      id: "BK-107",
      customerName: "Dr. Usman Raza",
      phone: "+92 301 8899001",
      courtName: "Court 04",
      courtNumber: 4,
      date: "Tomorrow, Aug 27",
      time: "20:00 - 21:30",
      duration: 90,
      totalPrice: 6750,
      status: "PENDING",
      paymentStatus: "UNPAID",
      rackets: 4,
    },
  ]);

  const [newBooking, setNewBooking] = useState({
    customerName: "",
    phone: "+92 ",
    courtNumber: 1,
    date: "Today, Aug 26",
    time: "19:30 - 21:00",
    duration: 90,
    price: 6750,
  });

  const handleCreateBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBooking.customerName || !newBooking.phone) return;

    const item = {
      id: `BK-${Date.now().toString().slice(-4)}`,
      customerName: newBooking.customerName,
      phone: newBooking.phone,
      courtName: `Court 0${newBooking.courtNumber}`,
      courtNumber: newBooking.courtNumber,
      date: newBooking.date,
      time: newBooking.time,
      duration: newBooking.duration,
      totalPrice: newBooking.price,
      status: "CONFIRMED",
      paymentStatus: "PAID",
      rackets: 0,
    };

    setBookings([item, ...bookings]);
    logAdminAction({
      action: `Created Walk-in Booking #${item.id} for ${item.customerName}`,
      entity: "Court Bookings",
    });
    setModalOpen(false);
  };

  const handleStatusChange = (id: string, newStatus: string) => {
    const updated = bookings.map((b) => (b.id === id ? { ...b, status: newStatus } : b));
    setBookings(updated);
    logAdminAction({
      action: `Updated Booking #${id} status to ${newStatus}`,
      entity: "Court Bookings",
    });
  };

  const filteredBookings = bookings.filter((b) => {
    const matchesCourt = selectedCourt === "ALL" || b.courtNumber === parseInt(selectedCourt);
    const matchesStatus = statusFilter === "ALL" || b.status === statusFilter;
    const matchesSearch =
      b.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.phone.includes(searchQuery) ||
      b.id.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCourt && matchesStatus && matchesSearch;
  });

  return (
    <AdminLayout>
      <div className="space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-lime font-bold text-xs uppercase tracking-widest mb-1">
              <CalendarIcon className="w-3.5 h-3.5" />
              COURT RESERVATIONS & SCHEDULES
            </div>
            <h1 className="font-athletic text-3xl sm:text-5xl text-white tracking-tight">
              BOOKING <span className="text-lime">MANAGER</span>
            </h1>
            <p className="text-xs sm:text-sm text-neutral-400 max-w-xl">
              Monitor daily court schedules, reserve walk-in players, block slots for tournaments, and process payments.
            </p>
          </div>

          <Button
            size="sm"
            onClick={() => setModalOpen(true)}
            className="bg-lime text-black font-extrabold text-xs"
          >
            <Plus className="w-3.5 h-3.5 mr-1" /> Add Walk-in Booking
          </Button>
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-[#121212] p-4 rounded-2xl border border-neutral-800 text-xs">
          {/* Search */}
          <div className="relative">
            <Search className="w-4 h-4 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search customer, phone, ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-neutral-900 border border-neutral-800 rounded-xl pl-9 pr-3 py-2 text-white focus:border-lime focus:outline-none"
            />
          </div>

          {/* Court Filter */}
          <select
            value={selectedCourt}
            onChange={(e) => setSelectedCourt(e.target.value)}
            className="bg-neutral-900 border border-neutral-800 rounded-xl px-3 py-2 text-white focus:border-lime focus:outline-none"
          >
            <option value="ALL">All Courts (1-4)</option>
            <option value="1">Court 01 (Center)</option>
            <option value="2">Court 02</option>
            <option value="3">Court 03</option>
            <option value="4">Court 04</option>
          </select>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-neutral-900 border border-neutral-800 rounded-xl px-3 py-2 text-white focus:border-lime focus:outline-none"
          >
            <option value="ALL">All Statuses</option>
            <option value="CONFIRMED">Confirmed</option>
            <option value="PENDING">Pending</option>
            <option value="CANCELLED">Cancelled</option>
          </select>
        </div>

        {/* Bookings List Table */}
        <div className="rounded-3xl bg-[#121212] border border-neutral-800 overflow-hidden shadow-2xl">
          <div className="grid grid-cols-12 px-6 py-4 bg-neutral-900/80 border-b border-neutral-800 text-xs font-bold text-neutral-400 uppercase tracking-wider">
            <div className="col-span-3">CUSTOMER & PHONE</div>
            <div className="col-span-3">COURT & DATE</div>
            <div className="col-span-2">TIME SLOT</div>
            <div className="col-span-2 text-center">PAYMENT</div>
            <div className="col-span-2 text-right">STATUS / ACTION</div>
          </div>

          <div className="divide-y divide-neutral-800/60 text-xs">
            {filteredBookings.map((b) => (
              <div
                key={b.id}
                className="grid grid-cols-12 px-6 py-4 items-center hover:bg-neutral-800/30 transition-colors"
              >
                {/* Customer */}
                <div className="col-span-3 space-y-0.5">
                  <div className="font-bold text-white text-sm">{b.customerName}</div>
                  <div className="text-[11px] text-neutral-400 font-mono">{b.phone}</div>
                  <div className="text-[10px] text-neutral-500">ID: {b.id}</div>
                </div>

                {/* Court */}
                <div className="col-span-3 space-y-0.5">
                  <div className="font-athletic text-base text-lime font-bold">{b.courtName}</div>
                  <div className="text-neutral-400 text-[11px]">{b.date}</div>
                </div>

                {/* Time */}
                <div className="col-span-2 space-y-0.5">
                  <div className="font-bold text-white">{b.time}</div>
                  <div className="text-neutral-500 text-[10px]">{b.duration} Minutes</div>
                </div>

                {/* Payment */}
                <div className="col-span-2 text-center space-y-0.5">
                  <div className="font-bold text-white">PKR {b.totalPrice.toLocaleString()}</div>
                  <span
                    className={`text-[9px] px-2 py-0.5 rounded font-bold uppercase ${
                      b.paymentStatus.includes("PAID")
                        ? "bg-emerald-500/20 text-emerald-300"
                        : "bg-amber-500/20 text-amber-300"
                    }`}
                  >
                    {b.paymentStatus}
                  </span>
                </div>

                {/* Actions */}
                <div className="col-span-2 flex items-center justify-end gap-1.5">
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase ${
                      b.status === "CONFIRMED"
                        ? "bg-lime/20 text-lime"
                        : "bg-red-500/20 text-red-400"
                    }`}
                  >
                    {b.status}
                  </span>

                  <button
                    onClick={() => handleStatusChange(b.id, b.status === "CONFIRMED" ? "CANCELLED" : "CONFIRMED")}
                    className="p-1 text-neutral-500 hover:text-white"
                    title="Toggle Status"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Add Walk-in Modal */}
        <Modal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          title="CREATE WALK-IN RESERVATION"
          subtitle="Reserve court time directly from reception desk."
        >
          <form onSubmit={handleCreateBooking} className="space-y-4 text-xs">
            <div>
              <label className="block text-neutral-300 font-semibold mb-1">Customer Full Name *</label>
              <input
                type="text"
                required
                value={newBooking.customerName}
                onChange={(e) => setNewBooking({ ...newBooking, customerName: e.target.value })}
                placeholder="e.g. Asad Shah"
                className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime"
              />
            </div>

            <div>
              <label className="block text-neutral-300 font-semibold mb-1">Phone / WhatsApp *</label>
              <input
                type="tel"
                required
                value={newBooking.phone}
                onChange={(e) => setNewBooking({ ...newBooking, phone: e.target.value })}
                placeholder="+92 300 1234567"
                className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-neutral-300 font-semibold mb-1">Court</label>
                <select
                  value={newBooking.courtNumber}
                  onChange={(e) => setNewBooking({ ...newBooking, courtNumber: parseInt(e.target.value) })}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime"
                >
                  <option value={1}>Center Court 01</option>
                  <option value={2}>Court 02</option>
                  <option value={3}>Court 03</option>
                  <option value={4}>Court 04</option>
                </select>
              </div>

              <div>
                <label className="block text-neutral-300 font-semibold mb-1">Duration</label>
                <select
                  value={newBooking.duration}
                  onChange={(e) => setNewBooking({ ...newBooking, duration: parseInt(e.target.value) })}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime"
                >
                  <option value={60}>60 Minutes (PKR 4,500)</option>
                  <option value={90}>90 Minutes (PKR 6,750)</option>
                  <option value={120}>120 Minutes (PKR 9,000)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-neutral-300 font-semibold mb-1">Time Slot</label>
              <input
                type="text"
                value={newBooking.time}
                onChange={(e) => setNewBooking({ ...newBooking, time: e.target.value })}
                className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime font-mono"
              />
            </div>

            <Button type="submit" className="w-full bg-lime text-black font-extrabold mt-4">
              CONFIRM & ISSUE TICKET
            </Button>
          </form>
        </Modal>

      </div>
    </AdminLayout>
  );
}
