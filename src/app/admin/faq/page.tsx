"use client";

import React, { useState } from "react";
import { 
  HelpCircle, 
  Plus, 
  Edit3, 
  Trash2, 
  ArrowUp, 
  ArrowDown, 
  CheckCircle2 
} from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { MOCK_FAQS } from "@/lib/mock-data";
import { FAQItem } from "@/types";
import { logAdminAction } from "@/lib/cms/audit-logger";

export default function FAQAdminPage() {
  const [faqs, setFaqs] = useState<FAQItem[]>(MOCK_FAQS);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingFaq, setEditingFaq] = useState<{ index: number; item: FAQItem } | null>(null);

  const [form, setForm] = useState({
    question: "",
    answer: "",
    category: "Matches" as FAQItem["category"],
  });

  const openEditor = (item?: FAQItem, index?: number) => {
    if (item && index !== undefined) {
      setEditingFaq({ index, item });
      setForm({
        question: item.question,
        answer: item.answer,
        category: item.category,
      });
    } else {
      setEditingFaq(null);
      setForm({
        question: "",
        answer: "",
        category: "Matches",
      });
    }
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.question || !form.answer) return;

    if (editingFaq) {
      const updated = [...faqs];
      updated[editingFaq.index] = { ...form };
      setFaqs(updated);
      logAdminAction({
        action: `Updated FAQ: "${form.question}"`,
        entity: "FAQ CMS",
      });
    } else {
      setFaqs([...faqs, { ...form }]);
      logAdminAction({
        action: `Added new FAQ: "${form.question}"`,
        entity: "FAQ CMS",
      });
    }
    setModalOpen(false);
  };

  const moveFaq = (index: number, direction: "UP" | "DOWN") => {
    const updated = [...faqs];
    const target = direction === "UP" ? index - 1 : index + 1;
    if (target < 0 || target >= updated.length) return;
    const temp = updated[index];
    updated[index] = updated[target];
    updated[target] = temp;
    setFaqs(updated);
  };

  const deleteFaq = (index: number) => {
    if (confirm("Delete this FAQ item?")) {
      const updated = faqs.filter((_, i) => i !== index);
      setFaqs(updated);
      logAdminAction({
        action: `Deleted FAQ item #${index + 1}`,
        entity: "FAQ CMS",
      });
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-lime font-bold text-xs uppercase tracking-widest mb-1">
              <HelpCircle className="w-3.5 h-3.5" />
              KNOWLEDGE BASE & PLAYER HELP
            </div>
            <h1 className="font-athletic text-3xl sm:text-5xl text-white tracking-tight">
              FAQ <span className="text-lime">MANAGER</span>
            </h1>
            <p className="text-xs sm:text-sm text-neutral-400 max-w-xl">
              Answer common questions on court reservations, ladder rules, coaching rates, and club access.
            </p>
          </div>

          <Button
            size="sm"
            onClick={() => openEditor()}
            className="bg-lime text-black font-extrabold text-xs"
          >
            <Plus className="w-3.5 h-3.5 mr-1" /> Add FAQ Question
          </Button>
        </div>

        {/* FAQs List */}
        <div className="rounded-3xl bg-[#121212] border border-neutral-800 p-6 sm:p-8 space-y-3 shadow-2xl">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-neutral-900 border border-neutral-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs"
            >
              <div className="space-y-1.5 flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-lime uppercase bg-lime/10 px-2 py-0.5 rounded text-[10px]">
                    {faq.category}
                  </span>
                  <span className="font-bold text-white text-sm">
                    {idx + 1}. {faq.question}
                  </span>
                </div>
                <p className="text-neutral-400 leading-relaxed pl-2 border-l border-neutral-800">
                  {faq.answer}
                </p>
              </div>

              <div className="flex items-center gap-1.5 justify-end w-full md:w-auto">
                <button
                  disabled={idx === 0}
                  onClick={() => moveFaq(idx, "UP")}
                  className="p-1.5 rounded-lg bg-neutral-800 text-neutral-300 hover:text-white disabled:opacity-30"
                  title="Move Up"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
                <button
                  disabled={idx === faqs.length - 1}
                  onClick={() => moveFaq(idx, "DOWN")}
                  className="p-1.5 rounded-lg bg-neutral-800 text-neutral-300 hover:text-white disabled:opacity-30"
                  title="Move Down"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>

                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => openEditor(faq, idx)}
                  className="text-xs bg-neutral-800 hover:border-lime"
                >
                  <Edit3 className="w-3.5 h-3.5 mr-1 text-lime" /> Edit
                </Button>

                <button
                  onClick={() => deleteFaq(idx)}
                  className="p-1.5 text-red-400 hover:text-red-300"
                  title="Delete"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Modal */}
        <Modal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          title={editingFaq ? "EDIT FAQ" : "CREATE FAQ"}
          subtitle="Add question and helpful answer for player self-service."
        >
          <form onSubmit={handleSave} className="space-y-4 text-xs">
            <div>
              <label className="block text-neutral-300 font-semibold mb-1">Category</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value as any })}
                className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime"
              >
                <option value="Matches">Matches & Fixtures</option>
                <option value="Ladder">Ladder & Competition</option>
                <option value="Loyalty">Loyalty Program</option>
                <option value="Coaching">Coaching & Training</option>
                <option value="Equipment">Equipment & Rackets</option>
                <option value="Club Info">Club Info & Location</option>
              </select>
            </div>

            <div>
              <label className="block text-neutral-300 font-semibold mb-1">Question Headline *</label>
              <input
                type="text"
                required
                value={form.question}
                onChange={(e) => setForm({ ...form, question: e.target.value })}
                placeholder="e.g. Can we rent rackets and buy balls at the club?"
                className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime font-bold"
              />
            </div>

            <div>
              <label className="block text-neutral-300 font-semibold mb-1">Answer Content *</label>
              <textarea
                rows={4}
                required
                value={form.answer}
                onChange={(e) => setForm({ ...form, answer: e.target.value })}
                placeholder="Detailed answer for players..."
                className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime leading-relaxed"
              />
            </div>

            <Button type="submit" className="w-full bg-lime text-black font-extrabold mt-4">
              SAVE FAQ
            </Button>
          </form>
        </Modal>

      </div>
    </AdminLayout>
  );
}
