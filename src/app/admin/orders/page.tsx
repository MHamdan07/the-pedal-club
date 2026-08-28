"use client";

import React, { useState } from "react";
import { 
  ShoppingBag, 
  Search, 
  CheckCircle2, 
  Clock, 
  Truck, 
  DollarSign,
  User,
  Phone,
  MapPin
} from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/Button";

export default function OrdersAdminPage() {
  const [orders, setOrders] = useState([
    {
      id: "ORD-9821",
      customerName: "Hamza Tariq",
      phone: "+92 300 1234567",
      address: "Canal Road, Faisalabad",
      items: "Bullpadel Hack 03 (x1), Wilson Pro Balls (x2)",
      totalAmount: 48500,
      paymentMethod: "PAYFAST",
      status: "PROCESSING",
      date: "Today @ 14:15",
    },
    {
      id: "ORD-9822",
      customerName: "Zubair Hashmi",
      phone: "+92 321 9876543",
      address: "Gulshan-e-Iqbal Town, Faisalabad",
      items: "The Padel Range Pro Overgrips (x3)",
      totalAmount: 3600,
      paymentMethod: "CASH_ON_DELIVERY",
      status: "DISPATCHED",
      date: "Today @ 11:30",
    },
  ]);

  const updateStatus = (id: string, newStatus: string) => {
    const updated = orders.map((o) => (o.id === id ? { ...o, status: newStatus } : o));
    setOrders(updated);
  };

  return (
    <AdminLayout>
      <div className="space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-lime font-bold text-xs uppercase tracking-widest mb-1">
              <ShoppingBag className="w-3.5 h-3.5" />
              CUSTOMER COMMERCE & FULFILLMENT
            </div>
            <h1 className="font-athletic text-3xl sm:text-5xl text-white tracking-tight">
              PRO SHOP <span className="text-lime">ORDERS</span>
            </h1>
            <p className="text-xs sm:text-sm text-neutral-400 max-w-xl">
              Track customer purchases, gear fulfillment, and payment receipts.
            </p>
          </div>
        </div>

        {/* Orders Table */}
        <div className="rounded-3xl bg-[#121212] border border-neutral-800 overflow-hidden shadow-2xl">
          <div className="grid grid-cols-12 px-6 py-4 bg-neutral-900/80 border-b border-neutral-800 text-xs font-bold text-neutral-400 uppercase tracking-wider">
            <div className="col-span-3">ORDER ID & CUSTOMER</div>
            <div className="col-span-4">ITEMS PURCHASED</div>
            <div className="col-span-2 text-center">TOTAL AMOUNT</div>
            <div className="col-span-3 text-right">STATUS / ACTION</div>
          </div>

          <div className="divide-y divide-neutral-800/60 text-xs">
            {orders.map((ord) => (
              <div
                key={ord.id}
                className="grid grid-cols-12 px-6 py-4 items-center hover:bg-neutral-800/30 transition-colors"
              >
                <div className="col-span-3 space-y-0.5">
                  <div className="font-bold text-white font-mono text-sm">{ord.id}</div>
                  <div className="text-neutral-300 font-semibold">{ord.customerName}</div>
                  <div className="text-[10px] text-neutral-500">{ord.phone}</div>
                </div>

                <div className="col-span-4 space-y-1">
                  <div className="text-neutral-200 font-medium">{ord.items}</div>
                  <div className="text-[10px] text-neutral-500">{ord.date} · {ord.paymentMethod}</div>
                </div>

                <div className="col-span-2 text-center font-athletic text-lg text-lime font-black">
                  PKR {ord.totalAmount.toLocaleString()}
                </div>

                <div className="col-span-3 flex items-center justify-end gap-2">
                  <span className="text-[10px] bg-lime/20 text-lime font-bold px-2 py-0.5 rounded uppercase">
                    {ord.status}
                  </span>

                  {ord.status === "PROCESSING" && (
                    <Button
                      size="sm"
                      onClick={() => updateStatus(ord.id, "DISPATCHED")}
                      className="bg-lime text-black font-extrabold text-[11px] px-2.5 py-1"
                    >
                      Dispatch
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </AdminLayout>
  );
}
