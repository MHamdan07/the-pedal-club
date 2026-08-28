"use client";

import React, { useState } from "react";
import { 
  History, 
  Search, 
  Filter, 
  ShieldCheck, 
  Clock, 
  User, 
  ArrowRight,
  Sparkles
} from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { getAuditLogs } from "@/lib/cms/audit-logger";

export default function AuditLogsPage() {
  const [logs, setLogs] = useState(getAuditLogs());
  const [searchQuery, setSearchQuery] = useState("");

  const filteredLogs = logs.filter(
    (l) =>
      l.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.entity.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <AdminLayout>
      <div className="space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-lime font-bold text-xs uppercase tracking-widest mb-1">
              <History className="w-3.5 h-3.5" />
              SYSTEM GOVERNANCE & SECURITY TRAIL
            </div>
            <h1 className="font-athletic text-3xl sm:text-5xl text-white tracking-tight">
              AUDIT <span className="text-lime">LOGS</span>
            </h1>
            <p className="text-xs sm:text-sm text-neutral-400 max-w-xl">
              Immutable record of all staff edits, score corrections, booking cancellations, CMS releases, and pricing changes.
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by user, action, entity..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#121212] border border-neutral-800 rounded-xl pl-9 pr-3.5 py-2 text-xs text-white focus:border-lime focus:outline-none"
            />
          </div>
        </div>

        {/* Audit Log Table */}
        <div className="rounded-3xl bg-[#121212] border border-neutral-800 overflow-hidden shadow-2xl">
          <div className="grid grid-cols-12 px-6 py-4 bg-neutral-900/80 border-b border-neutral-800 text-xs font-bold text-neutral-400 uppercase tracking-wider">
            <div className="col-span-3">TIMESTAMP & USER</div>
            <div className="col-span-4">ACTION TAKEN</div>
            <div className="col-span-2">TARGET MODULE</div>
            <div className="col-span-3">CHANGE DIFF / DETAIL</div>
          </div>

          <div className="divide-y divide-neutral-800/60 text-xs">
            {filteredLogs.map((log) => (
              <div
                key={log.id}
                className="grid grid-cols-12 px-6 py-4 items-center hover:bg-neutral-800/30 transition-colors"
              >
                <div className="col-span-3 space-y-0.5">
                  <div className="font-mono text-neutral-400 text-[11px]">{log.timestamp}</div>
                  <div className="font-bold text-white flex items-center gap-1.5">
                    <span>{log.userName}</span>
                    <span className="text-[9px] bg-neutral-800 text-lime px-1.5 py-0.2 rounded uppercase">
                      {log.userRole}
                    </span>
                  </div>
                </div>

                <div className="col-span-4 font-medium text-neutral-200">
                  {log.action}
                </div>

                <div className="col-span-2">
                  <span className="text-[10px] bg-neutral-900 text-neutral-300 px-2 py-0.5 rounded border border-neutral-800">
                    {log.entity}
                  </span>
                </div>

                <div className="col-span-3 space-y-1 font-mono text-[11px]">
                  {log.previousValue && (
                    <div className="text-red-400 line-clamp-1 truncate">
                      - {log.previousValue}
                    </div>
                  )}
                  {log.newValue && (
                    <div className="text-emerald-400 line-clamp-1 truncate">
                      + {log.newValue}
                    </div>
                  )}
                  {!log.previousValue && !log.newValue && (
                    <span className="text-neutral-500 text-[10px]">Action executed</span>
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
