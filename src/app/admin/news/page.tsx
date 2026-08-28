"use client";

import React, { useState } from "react";
import Image from "next/image";
import { 
  Newspaper, 
  Plus, 
  Search, 
  Edit3, 
  Trash2, 
  Calendar, 
  Clock, 
  CheckCircle2, 
  Send, 
  Sparkles 
} from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { MOCK_NEWS } from "@/lib/mock-data";
import { NewsPost } from "@/types";
import { logAdminAction } from "@/lib/cms/audit-logger";

export default function NewsAdminPage() {
  const [posts, setPosts] = useState<NewsPost[]>(MOCK_NEWS);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<NewsPost | null>(null);

  const [form, setForm] = useState({
    title: "",
    category: "TOURNAMENTS",
    excerpt: "",
    content: "",
    author: "The Padel Range Editorial",
    image: "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=1000&auto=format&fit=crop&q=80",
  });

  const openEditor = (p?: NewsPost) => {
    if (p) {
      setEditingPost(p);
      setForm({
        title: p.title,
        category: p.category,
        excerpt: p.excerpt,
        content: p.content,
        author: p.author,
        image: p.image,
      });
    } else {
      setEditingPost(null);
      setForm({
        title: "",
        category: "ANNOUNCEMENTS",
        excerpt: "",
        content: "",
        author: "The Padel Range Editorial",
        image: "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=1000&auto=format&fit=crop&q=80",
      });
    }
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title) return;

    if (editingPost) {
      const updated = posts.map((p) =>
        p.id === editingPost.id ? { ...p, ...form } : p
      );
      setPosts(updated);
      logAdminAction({
        action: `Updated news article: ${form.title}`,
        entity: "News & Blog CMS",
      });
    } else {
      const newPost: NewsPost = {
        id: `news-${Date.now()}`,
        slug: form.title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        title: form.title,
        category: form.category,
        excerpt: form.excerpt,
        content: form.content || form.excerpt,
        author: form.author,
        publishedAt: "26 Aug 2026",
        readTime: "3 min read",
        image: form.image,
      };
      setPosts([newPost, ...posts]);
      logAdminAction({
        action: `Published new article: ${form.title}`,
        entity: "News & Blog CMS",
      });
    }
    setModalOpen(false);
  };

  return (
    <AdminLayout>
      <div className="space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-lime font-bold text-xs uppercase tracking-widest mb-1">
              <Newspaper className="w-3.5 h-3.5" />
              EDITORIAL CMS & CLUB BLOG
            </div>
            <h1 className="font-athletic text-3xl sm:text-5xl text-white tracking-tight">
              NEWS & <span className="text-lime">BLOG MANAGER</span>
            </h1>
            <p className="text-xs sm:text-sm text-neutral-400 max-w-xl">
              Write announcements, post tournament recaps, share coaching guides, and manage public articles.
            </p>
          </div>

          <Button
            size="sm"
            onClick={() => openEditor()}
            className="bg-lime text-black font-extrabold text-xs"
          >
            <Plus className="w-3.5 h-3.5 mr-1" /> Write Article
          </Button>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {posts.map((post) => (
            <div
              key={post.id}
              className="rounded-3xl bg-[#121212] border border-neutral-800 overflow-hidden flex flex-col justify-between group hover:border-lime/40 transition-all shadow-xl"
            >
              <div>
                <div className="relative aspect-[16/10] bg-neutral-900 overflow-hidden">
                  <Image src={post.image} alt={post.title} fill className="object-cover" />
                  <div className="absolute top-3 left-3">
                    <span className="bg-lime text-black font-athletic text-xs font-bold px-2.5 py-0.5 rounded uppercase">
                      {post.category}
                    </span>
                  </div>
                </div>

                <div className="p-6 space-y-2 text-xs">
                  <div className="text-neutral-500 text-[11px] flex items-center gap-2">
                    <Calendar className="w-3 h-3 text-lime" /> {post.publishedAt} · {post.readTime}
                  </div>

                  <h3 className="font-athletic text-2xl text-white group-hover:text-lime transition-colors leading-tight">
                    {post.title}
                  </h3>

                  <p className="text-neutral-400 line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0 border-t border-neutral-800 flex items-center justify-between text-xs">
                <span className="text-[10px] text-neutral-500">By {post.author}</span>
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => openEditor(post)}
                  className="text-xs bg-neutral-900 border-neutral-800 hover:border-lime"
                >
                  <Edit3 className="w-3.5 h-3.5 mr-1 text-lime" /> Edit
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Modal */}
        <Modal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          title={editingPost ? "EDIT CLUB ARTICLE" : "WRITE CLUB ARTICLE"}
          subtitle="Publish news, match recaps, and announcements."
          maxWidth="xl"
        >
          <form onSubmit={handleSave} className="space-y-4 text-xs">
            <div>
              <label className="block text-neutral-300 font-semibold mb-1">Headline Title *</label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="e.g. Apex Padel Wins Season 1 Championship"
                className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime font-athletic text-base"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-neutral-300 font-semibold mb-1">Category</label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime"
                >
                  <option value="ANNOUNCEMENTS">ANNOUNCEMENTS</option>
                  <option value="TOURNAMENTS">TOURNAMENTS</option>
                  <option value="LADDER">LADDER NEWS</option>
                  <option value="COACHING">COACHING TIPS</option>
                </select>
              </div>

              <div>
                <label className="block text-neutral-300 font-semibold mb-1">Author</label>
                <input
                  type="text"
                  value={form.author}
                  onChange={(e) => setForm({ ...form, author: e.target.value })}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime"
                />
              </div>
            </div>

            <div>
              <label className="block text-neutral-300 font-semibold mb-1">Cover Image URL</label>
              <input
                type="url"
                value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
                className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime font-mono text-[11px]"
              />
            </div>

            <div>
              <label className="block text-neutral-300 font-semibold mb-1">Excerpt Summary</label>
              <textarea
                rows={2}
                value={form.excerpt}
                onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
                placeholder="Short summary displayed on cards"
                className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime"
              />
            </div>

            <div>
              <label className="block text-neutral-300 font-semibold mb-1">Full Article Body</label>
              <textarea
                rows={6}
                value={form.content}
                onChange={(e) => setForm({ ...form, content: e.target.value })}
                placeholder="Full article content..."
                className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:border-lime leading-relaxed"
              />
            </div>

            <Button type="submit" className="w-full bg-lime text-black font-extrabold mt-4">
              SAVE & PUBLISH ARTICLE
            </Button>
          </form>
        </Modal>

      </div>
    </AdminLayout>
  );
}
