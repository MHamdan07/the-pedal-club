"use client";

import React, { useState } from "react";
import { 
  Bell, 
  CheckCircle2, 
  Swords, 
  Calendar, 
  Trophy, 
  Sparkles, 
  Mail, 
  MessageCircle,
  Plus
} from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/Button";

export default function NotificationsAdminPage() {
  const [notifications, setNotifications] = useState([
    {
      id: "nt-1",
      title: "New Ladder Challenge Issued",
      message: "Team Apex Padel challenged Faisalabad Smashers for Friday 08:30 PM.",
      type: "CHALLENGE",
      time: "10 mins ago",
      isRead: false,
    },
    {
      id: "nt-2",
      title: "Court 01 Booking Confirmed",
      message: "Hamza Tariq reserved Center Court 01 for 19:30 tonight.",
      type: "BOOKING",
      time: "45 mins ago",
      isRead: false,
    },
    {
      id: "nt-3",
      title: "Coach Sajjad Session Booked",
      message: "1-on-1 private masterclass scheduled with Coach Sajjad for Thursday 6 PM.",
      type: "COACHING",
      time: "2 hours ago",
      isRead: true,
    },
    {
      id: "nt-4",
      title: "The Padel Range Cup Registration",
      message: "Team Range Strikers completed tournament fee registration.",
      type: "EVENT",
      time: "5 hours ago",
      isRead: true,
    },
  ]);

  const markAllRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, isRead: true })));
  };

  return (
    <AdminLayout>
      <div className="space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-lime font-bold text-xs uppercase tracking-widest mb-1">
              <Bell className="w-3.5 h-3.5" />
              SYSTEM NOTIFICATION DISPATCH
            </div>
            <h1 className="font-athletic text-3xl sm:text-5xl text-white tracking-tight">
              NOTIFICATIONS <span className="text-lime">CENTER</span>
            </h1>
            <p className="text-xs sm:text-sm text-neutral-400 max-w-xl">
              Live operational alerts for new player registrations, booking confirmations, and ladder challenges.
            </p>
          </div>

          <Button
            size="sm"
            variant="secondary"
            onClick={markAllRead}
            className="text-xs bg-neutral-900 border-neutral-800 hover:border-lime"
          >
            <CheckCircle2 className="w-3.5 h-3.5 mr-1 text-lime" /> Mark All as Read
          </Button>
        </div>

        {/* Notifications List */}
        <div className="rounded-3xl bg-[#121212] border border-neutral-800 p-6 sm:p-8 space-y-3 shadow-2xl">
          {notifications.map((n) => (
            <div
              key={n.id}
              className={`p-4 rounded-2xl border transition-all flex items-start justify-between gap-4 text-xs ${
                n.isRead
                  ? "bg-neutral-900/60 border-neutral-800 text-neutral-400"
                  : "bg-neutral-900 border-lime/30 text-white shadow-sm"
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-lime/10 border border-lime/20 text-lime flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Bell className="w-4 h-4" />
                </div>
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-white text-sm">{n.title}</span>
                    {!n.isRead && (
                      <span className="w-2 h-2 rounded-full bg-lime animate-pulse" />
                    )}
                  </div>
                  <p className="text-neutral-300 text-xs">{n.message}</p>
                  <div className="text-[10px] text-neutral-500 font-mono pt-0.5">{n.time}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </AdminLayout>
  );
}
