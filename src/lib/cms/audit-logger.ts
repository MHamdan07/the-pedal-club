"use client";

import { AuditLogEntry, AdminRole } from "./types";

const AUDIT_LOG_KEY = "tpr_audit_logs_v1";

const DEFAULT_LOGS: AuditLogEntry[] = [
  {
    id: "log-1",
    userName: "Muhammad Ali (Admin)",
    userRole: "SUPER_ADMIN",
    action: "Published Homepage Hero revision",
    entity: "Homepage CMS",
    previousValue: "PLAY. COMPETE. WIN.",
    newValue: "PLAY. COMPETE. CLIMB.",
    timestamp: "26 Aug 2026, 15:22",
  },
  {
    id: "log-2",
    userName: "Tariq Mahmood",
    userRole: "MANAGER",
    action: "Updated Court 03 Status to MAINTENANCE",
    entity: "Court Management",
    previousValue: "AVAILABLE",
    newValue: "MAINTENANCE",
    timestamp: "26 Aug 2026, 14:48",
  },
  {
    id: "log-3",
    userName: "Hamza Staff",
    userRole: "STAFF",
    action: "Approved Ladder Challenge #CH-882",
    entity: "Ladder Engine",
    previousValue: "PENDING",
    newValue: "ACCEPTED",
    timestamp: "26 Aug 2026, 13:15",
  },
  {
    id: "log-4",
    userName: "Muhammad Ali (Admin)",
    userRole: "SUPER_ADMIN",
    action: "Created Coach Sajjad 1-on-1 Promotion package deal",
    entity: "Coaching CMS",
    previousValue: "Rs. 8,000",
    newValue: "Rs. 5,000",
    timestamp: "26 Aug 2026, 11:30",
  },
];

export function getAuditLogs(): AuditLogEntry[] {
  if (typeof window === "undefined") return DEFAULT_LOGS;
  try {
    const stored = localStorage.getItem(AUDIT_LOG_KEY);
    if (stored) return JSON.parse(stored);
  } catch {
    // fallback
  }
  return DEFAULT_LOGS;
}

export function logAdminAction(params: {
  userName?: string;
  userRole?: AdminRole;
  action: string;
  entity: string;
  entityId?: string;
  previousValue?: string;
  newValue?: string;
}) {
  const newEntry: AuditLogEntry = {
    id: `log-${Date.now()}`,
    userName: params.userName || "Muhammad Ali (Admin)",
    userRole: params.userRole || "SUPER_ADMIN",
    action: params.action,
    entity: params.entity,
    entityId: params.entityId,
    previousValue: params.previousValue,
    newValue: params.newValue,
    timestamp: new Date().toLocaleString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }),
  };

  const current = getAuditLogs();
  const updated = [newEntry, ...current].slice(0, 100);

  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(AUDIT_LOG_KEY, JSON.stringify(updated));
    } catch {
      // ignore
    }
  }

  return newEntry;
}
