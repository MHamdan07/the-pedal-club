"use client";

import React, { useState } from "react";
import { 
  Lock, 
  Users, 
  Plus, 
  ShieldCheck, 
  Edit3, 
  Trash2, 
  CheckCircle2, 
  Key,
  Shield
} from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { useCMSStore } from "@/lib/cms/cms-store";
import { AdminUser, AdminRole } from "@/lib/cms/types";
import { logAdminAction } from "@/lib/cms/audit-logger";

export default function UsersAndRolesPage() {
  const { adminUsers } = useCMSStore();
  const [users, setUsers] = useState<AdminUser[]>(adminUsers);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<AdminUser | null>(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    role: "MANAGER" as AdminRole,
  });

  const openModal = (u?: AdminUser) => {
    if (u) {
      setEditingUser(u);
      setForm({
        name: u.name,
        email: u.email,
        role: u.role,
      });
    } else {
      setEditingUser(null);
      setForm({
        name: "",
        email: "",
        role: "STAFF",
      });
    }
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email) return;

    if (editingUser) {
      const updated = users.map((u) =>
        u.id === editingUser.id ? { ...u, ...form } : u
      );
      setUsers(updated);
      logAdminAction({
        action: `Updated role for ${form.name} to ${form.role}`,
        entity: "User & Role Access",
      });
    } else {
      const newUser: AdminUser = {
        id: `usr-${Date.now()}`,
        name: form.name,
        email: form.email,
        role: form.role,
        avatar: form.name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2),
        lastActive: "Never",
        status: "ACTIVE",
      };
      setUsers([...users, newUser]);
      logAdminAction({
        action: `Invited new admin user ${form.name} with role ${form.role}`,
        entity: "User & Role Access",
      });
    }
    setModalOpen(false);
  };

  const roleDescriptions: Record<AdminRole, string> = {
    SUPER_ADMIN: "Full unrestricted access to CMS, database, users, and financial logs.",
    ADMIN: "Full operational access across all pages, ladder, and matches.",
    MANAGER: "Manage daily club fixtures, ladder disputes, and member progress.",
    CONTENT_EDITOR: "Edit homepage, news, FAQs, gallery, and SEO content.",
    MATCH_OFFICIAL: "Moderate open matches, score submissions, and court dispute records.",
    COACH: "Manage coach profile, private packages, and training appointments.",
    STAFF: "Check-in players, review equipment rentals, and view court status.",
  };

  return (
    <AdminLayout>
      <div className="space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-lime font-bold text-xs uppercase tracking-widest mb-1">
              <Lock className="w-3.5 h-3.5" />
              ROLE-BASED ACCESS CONTROL (RBAC)
            </div>
            <h1 className="font-athletic text-3xl sm:text-5xl text-white tracking-tight">
              USERS & <span className="text-lime">PERMISSIONS</span>
            </h1>
            <p className="text-xs sm:text-sm text-neutral-400 max-w-xl">
              Control staff access, assign specialized roles, and protect sensitive financial & ranking data.
            </p>
          </div>

          <Button
            size="sm"
            onClick={() => openModal()}
            className="bg-lime text-black font-extrabold text-xs"
          >
            <Plus className="w-3.5 h-3.5 mr-1" /> Invite Staff Member
          </Button>
        </div>

        {/* Users Table */}
        <div className="rounded-3xl bg-[#121212] border border-neutral-800 overflow-hidden shadow-2xl">
          <div className="grid grid-cols-12 px-6 py-4 bg-neutral-900/80 border-b border-neutral-800 text-xs font-bold text-neutral-400 uppercase tracking-wider">
            <div className="col-span-5">ADMIN / STAFF MEMBER</div>
            <div className="col-span-3">ASSIGNED ROLE</div>
            <div className="col-span-2 text-center">LAST ACTIVE</div>
            <div className="col-span-2 text-right">ACTION</div>
          </div>

          <div className="divide-y divide-neutral-800/60 text-xs">
            {users.map((u) => (
              <div
                key={u.id}
                className="grid grid-cols-12 px-6 py-4 items-center hover:bg-neutral-800/30 transition-colors"
              >
                <div className="col-span-5 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-neutral-800 text-lime font-athletic text-base font-bold flex items-center justify-center">
                    {u.avatar}
                  </div>
                  <div>
                    <div className="font-bold text-white text-sm">{u.name}</div>
                    <div className="text-[11px] text-neutral-400 font-mono">{u.email}</div>
                  </div>
                </div>

                <div className="col-span-3">
                  <span className="text-[10px] bg-lime/20 text-lime font-bold px-2.5 py-0.5 rounded uppercase border border-lime/30">
                    {u.role.replace("_", " ")}
                  </span>
                  <div className="text-[10px] text-neutral-500 line-clamp-1 mt-0.5">
                    {roleDescriptions[u.role]}
                  </div>
                </div>

                <div className="col-span-2 text-center text-neutral-400 font-mono text-[11px]">
                  {u.lastActive}
                </div>

                <div className="col-span-2 flex items-center justify-end">
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => openModal(u)}
                    className="text-xs bg-neutral-900 border-neutral-800 hover:border-lime"
                  >
                    <Edit3 className="w-3.5 h-3.5 mr-1 text-lime" /> Edit Role
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Permissions Reference Matrix */}
        <div className="rounded-3xl bg-[#121212] border border-neutral-800 p-6 sm:p-8 space-y-4 shadow-2xl">
          <h2 className="font-athletic text-2xl text-white">ROLE PERMISSION MATRIX</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
            {(Object.keys(roleDescriptions) as AdminRole[]).map((r) => (
              <div key={r} className="p-4 rounded-2xl bg-neutral-900 border border-neutral-800 space-y-1.5">
                <div className="font-athletic text-base text-lime font-bold">{r.replace("_", " ")}</div>
                <p className="text-neutral-400 text-[11px] leading-relaxed">{roleDescriptions[r]}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Modal */}
        <Modal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          title={editingUser ? "EDIT STAFF ROLE" : "INVITE STAFF MEMBER"}
          subtitle="Assign role and operational permission level."
        >
          <form onSubmit={handleSave} className="space-y-4 text-xs">
            <div>
              <label className="block text-neutral-300 font-semibold mb-1">Staff Member Name *</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g. Asad Shah"
                className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime"
              />
            </div>

            <div>
              <label className="block text-neutral-300 font-semibold mb-1">Email Address *</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="staff@thepadelrange.com"
                className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime"
              />
            </div>

            <div>
              <label className="block text-neutral-300 font-semibold mb-1">Assigned Role</label>
              <select
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value as AdminRole })}
                className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime font-bold"
              >
                <option value="SUPER_ADMIN">SUPER ADMIN (Full Unrestricted)</option>
                <option value="ADMIN">ADMIN (Operations & Content)</option>
                <option value="MANAGER">MANAGER (Fixtures & Roster)</option>
                <option value="CONTENT_EDITOR">CONTENT EDITOR (CMS & Blog)</option>
                <option value="MATCH_OFFICIAL">MATCH OFFICIAL (Results & Disputes)</option>
                <option value="COACH">COACH (Coaching Portal)</option>
                <option value="STAFF">STAFF (Check-in Desk)</option>
              </select>
            </div>

            <Button type="submit" className="w-full bg-lime text-black font-extrabold mt-4">
              SAVE ROLE PERMISSIONS
            </Button>
          </form>
        </Modal>

      </div>
    </AdminLayout>
  );
}
