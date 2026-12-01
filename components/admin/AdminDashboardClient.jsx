"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Briefcase,
  Award,
  FolderGit2,
  Zap,
  Plus,
  Pencil,
  Trash2,
  LogOut,
  ExternalLink,
  Database,
  CheckCircle2,
  AlertTriangle,
  Download,
  X,
  RefreshCw,
} from "lucide-react";
import {
  defaultExperiences,
  defaultCertificates,
  defaultProjects,
  defaultSkills,
} from "@/lib/defaults";

const TABS = [
  {
    id: "experiences",
    label: "Jobs & Experience",
    icon: Briefcase,
    endpoint: "/api/admin/experiences",
    defaults: defaultExperiences,
    fields: [
      { name: "title", label: "Job Role / Title", type: "text", placeholder: "e.g. Web & Frontend Developer", required: true },
      { name: "org", label: "Company / Organization", type: "text", placeholder: "e.g. CLICK2IT BD", required: true },
      { name: "date", label: "Duration", type: "text", placeholder: "e.g. Present or 2025 — Present", required: true },
      { name: "location", label: "Location", type: "text", placeholder: "e.g. Dhaka, Bangladesh" },
      { name: "current", label: "Currently Working Here", type: "checkbox" },
      { name: "desc", label: "Description", type: "textarea", placeholder: "What you do / responsibilities...", required: true },
    ],
  },
  {
    id: "certificates",
    label: "Certificates",
    icon: Award,
    endpoint: "/api/admin/certificates",
    defaults: defaultCertificates,
    fields: [
      { name: "title", label: "Certificate Title", type: "text", placeholder: "e.g. UI/UX Design Using Figma", required: true },
      { name: "issuer", label: "Issuing Organization", type: "text", placeholder: "e.g. Coursera / Creative IT", required: true },
      { name: "year", label: "Year", type: "text", placeholder: "e.g. 2025", required: true },
      { name: "image", label: "Image Path / URL", type: "text", placeholder: "e.g. /ui.jpeg or https://..." },
      { name: "certificateUrl", label: "Certificate / Verify Link", type: "text", placeholder: "e.g. https://... or /ui.jpeg" },
      { name: "desc", label: "Description", type: "textarea", placeholder: "What you learned..." },
    ],
  },
  {
    id: "projects",
    label: "Projects",
    icon: FolderGit2,
    endpoint: "/api/admin/projects",
    defaults: defaultProjects,
    fields: [
      { name: "title", label: "Project Title", type: "text", placeholder: "e.g. Shopora E-Commerce", required: true },
      { name: "tech", label: "Tech Stack (comma separated)", type: "text", placeholder: "e.g. Next.js, Tailwind CSS, MongoDB" },
      { name: "image", label: "Image Path / URL", type: "text", placeholder: "e.g. /shopora.png or https://..." },
      { name: "github", label: "GitHub URL", type: "text", placeholder: "https://github.com/..." },
      { name: "live", label: "Live URL", type: "text", placeholder: "https://..." },
      { name: "desc", label: "Description", type: "textarea", placeholder: "Short summary of the project...", required: true },
    ],
  },
  {
    id: "skills",
    label: "Skills",
    icon: Zap,
    endpoint: "/api/admin/skills",
    defaults: defaultSkills,
    fields: [
      { name: "title", label: "Skill Name", type: "text", placeholder: "e.g. Next.js / React", required: true },
      { name: "percentage", label: "Proficiency (%)", type: "number", min: 0, max: 100, placeholder: "e.g. 90", required: true },
    ],
  },
];

function getEmptyForm(fields) {
  const initial = {};
  for (const f of fields) {
    initial[f.name] = f.type === "checkbox" ? false : f.type === "number" ? 80 : "";
  }
  return initial;
}

export default function AdminDashboardClient() {
  const router = useRouter();
  const [activeTabId, setActiveTabId] = useState("experiences");
  const [dbStatus, setDbStatus] = useState({
    loading: true,
    configured: false,
    connected: false,
    counts: null,
    error: null,
  });
  const [items, setItems] = useState([]);
  const [showingDefaults, setShowingDefaults] = useState(false);
  const [loadingItems, setLoadingItems] = useState(false);
  const [formData, setFormData] = useState(() => getEmptyForm(TABS[0].fields));
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const activeTab = TABS.find((t) => t.id === activeTabId);

  const checkStatus = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/status");
      if (res.status === 401) {
        router.push("/admin/login");
        return;
      }
      const data = await res.json();
      setDbStatus({ loading: false, ...data });
    } catch {
      setDbStatus({ loading: false, configured: false, connected: false, error: "Failed to check DB status" });
    }
  }, [router]);

  const fetchItems = useCallback(async () => {
    if (!dbStatus.connected) {
      setItems(activeTab.defaults);
      setShowingDefaults(true);
      return;
    }
    setLoadingItems(true);
    try {
      const res = await fetch(activeTab.endpoint);
      const data = await res.json();
      if (res.ok && Array.isArray(data.items) && data.items.length > 0) {
        setItems(data.items);
        setShowingDefaults(false);
      } else {
        setItems(activeTab.defaults);
        setShowingDefaults(true);
      }
    } finally {
      setLoadingItems(false);
    }
  }, [activeTab.defaults, activeTab.endpoint, dbStatus.connected]);

  useEffect(() => {
    checkStatus();
  }, [checkStatus]);

  useEffect(() => {
    setFormData(getEmptyForm(activeTab.fields));
    setEditingId(null);
    setFeedback(null);
    fetchItems();
  }, [activeTab, fetchItems]);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setFeedback(null);

    const payload = { ...formData };
    for (const f of activeTab.fields) {
      if (f.type === "number") {
        payload[f.name] = Number(payload[f.name]);
      }
    }

    try {
      const url = editingId ? `${activeTab.endpoint}/${editingId}` : activeTab.endpoint;
      const method = editingId ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        setFeedback({ type: "error", message: data.error || "Failed to save" });
      } else {
        setFeedback({
          type: "success",
          message: editingId ? "Updated in MongoDB!" : "Added to MongoDB!",
        });
        setFormData(getEmptyForm(activeTab.fields));
        setEditingId(null);
        await fetchItems();
        await checkStatus();
      }
    } catch {
      setFeedback({ type: "error", message: "Network error while saving" });
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (item) => {
    if (String(item._id).startsWith("default-")) {
      setFeedback({
        type: "error",
        message: "Click 'Sync Website Data to MongoDB' first to edit default items.",
      });
      return;
    }
    const next = {};
    for (const f of activeTab.fields) {
      next[f.name] = item[f.name] ?? (f.type === "checkbox" ? false : "");
    }
    setFormData(next);
    setEditingId(item._id);
    setFeedback(null);
  };

  const handleDelete = async (id) => {
    if (String(id).startsWith("default-")) {
      setFeedback({
        type: "error",
        message: "Click 'Sync Website Data to MongoDB' first to delete default items.",
      });
      return;
    }
    if (!confirm("Are you sure you want to delete this item?")) return;
    try {
      const res = await fetch(`${activeTab.endpoint}/${id}`, { method: "DELETE" });
      if (res.ok) {
        setFeedback({ type: "success", message: "Deleted from MongoDB!" });
        if (editingId === id) {
          setEditingId(null);
          setFormData(getEmptyForm(activeTab.fields));
        }
        await fetchItems();
        await checkStatus();
      }
    } catch {
      setFeedback({ type: "error", message: "Failed to delete item" });
    }
  };

  const handleSeedDefaults = async () => {
    setFeedback(null);
    try {
      const res = await fetch("/api/admin/seed", { method: "POST" });
      const data = await res.json();
      if (res.ok) {
        setFeedback({ type: "success", message: "All website data synced to MongoDB!" });
        await fetchItems();
        await checkStatus();
      } else {
        setFeedback({ type: "error", message: data.error || "Sync failed" });
      }
    } catch {
      setFeedback({ type: "error", message: "Failed to sync defaults" });
    }
  };

  return (
    <div className="min-h-screen bg-[#050507] text-white p-4 md:p-8 relative overflow-hidden">
      <div className="pointer-events-none fixed -left-24 -top-24 h-80 w-80 rounded-full bg-[#8B5CF6]/15 blur-[130px]" />
      <div className="pointer-events-none fixed -right-24 bottom-0 h-80 w-80 rounded-full bg-[#EC4899]/10 blur-[130px]" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 mb-8 border-b border-white/10">
          <div>
            <div className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.25em] text-[#A78BFA] mb-1">
              Muntasir Portfolio CMS
            </div>
            <h1 className="text-3xl md:text-4xl font-black uppercase tracking-tight text-white">
              Admin <span className="bg-gradient-to-r from-[#8B5CF6] via-[#EC4899] to-[#F97316] bg-clip-text text-transparent">Dashboard</span>
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div
              className={`flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-semibold border ${
                dbStatus.connected
                  ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                  : "bg-amber-500/10 border-amber-500/30 text-amber-300"
              }`}
            >
              <Database size={14} />
              {dbStatus.loading
                ? "Checking MongoDB..."
                : dbStatus.connected
                ? "MongoDB Connected"
                : "MongoDB Not Connected"}
            </div>

            <button
              onClick={checkStatus}
              className="flex items-center gap-1.5 px-3 py-2 bg-[#0B0B10] border border-white/15 hover:border-white/40 rounded-full text-xs text-zinc-300 transition-colors cursor-pointer"
              title="Re-check MongoDB connection"
            >
              <RefreshCw size={13} />
              Retry DB
            </button>

            {dbStatus.connected && (
              <button
                onClick={handleSeedDefaults}
                className="flex items-center gap-2 px-4 py-2 pill-gradient rounded-full text-xs font-bold text-white shadow-[0_0_20px_rgba(139,92,246,0.35)] hover:opacity-90 transition-opacity cursor-pointer"
              >
                <Download size={14} />
                Sync Website Data to MongoDB
              </button>
            )}

            <Link
              href="/"
              target="_blank"
              className="flex items-center gap-2 px-4 py-2 bg-[#0B0B10] border border-white/15 hover:border-white/40 rounded-full text-xs font-semibold text-zinc-200 transition-colors"
            >
              <ExternalLink size={13} />
              View Site
            </Link>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-red-500/20 border border-white/10 hover:border-red-500/40 rounded-full text-xs font-semibold text-zinc-200 transition-colors cursor-pointer"
            >
              <LogOut size={13} />
              Logout
            </button>
          </div>
        </header>

        {/* Stats Overview Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const dbCount = dbStatus.counts?.[tab.id];
            const count = dbStatus.connected && dbCount > 0 ? dbCount : tab.defaults.length;
            const active = tab.id === activeTabId;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTabId(tab.id)}
                className={`text-left p-5 rounded-2xl border transition-all cursor-pointer ${
                  active
                    ? "bg-[#0F0F16] border-[#8B5CF6] shadow-[0_0_25px_rgba(139,92,246,0.2)]"
                    : "bg-[#0B0B10] border-white/10 hover:border-white/25"
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="p-2 rounded-xl bg-white/5 text-[#A78BFA]">
                    <Icon size={17} />
                  </span>
                  <span className="text-2xl font-black text-white">{count}</span>
                </div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-zinc-300">
                  {tab.label}
                </p>
              </button>
            );
          })}
        </div>

        {/* MongoDB Connection Warning */}
        {!dbStatus.loading && !dbStatus.connected && (
          <div className="mb-8 p-5 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-200 flex items-start gap-3">
            <AlertTriangle className="shrink-0 mt-0.5 text-amber-400" size={20} />
            <div className="text-sm leading-relaxed">
              <p className="font-bold text-amber-300 mb-1">MongoDB Not Connected — Showing Current Website Data</p>
              <p className="text-zinc-300 text-xs">
                Paste your MongoDB URI into <code className="bg-black/50 px-1.5 py-0.5 rounded text-white">.env</code> and restart the dev server. If Atlas <code className="bg-black/50 px-1.5 py-0.5 rounded text-white">mongodb+srv://</code> fails with <code className="bg-black/50 px-1.5 py-0.5 rounded text-white">querySrv ECONNREFUSED</code>, use Atlas&apos;s Standard Connection String (<code className="bg-black/50 px-1.5 py-0.5 rounded text-white">mongodb://...</code>).
              </p>
              {dbStatus.error && <p className="text-xs text-amber-400/80 mt-2">Details: {dbStatus.error}</p>}
            </div>
          </div>
        )}

        {/* Feedback Banner */}
        {feedback && (
          <div
            className={`mb-6 p-4 rounded-2xl border flex items-center justify-between text-sm ${
              feedback.type === "success"
                ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
                : "bg-red-500/10 border-red-500/30 text-red-300"
            }`}
          >
            <div className="flex items-center gap-2">
              {feedback.type === "success" ? <CheckCircle2 size={16} /> : <AlertTriangle size={16} />}
              <span>{feedback.message}</span>
            </div>
            <button onClick={() => setFeedback(null)} className="text-zinc-400 hover:text-white cursor-pointer">
              <X size={16} />
            </button>
          </div>
        )}

        {/* Main Grid: Form + Saved List */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Form Column */}
          <div className="lg:col-span-5">
            <div className="bg-[#0B0B10] border border-white/15 rounded-3xl p-6 md:p-7 sticky top-6">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-xl font-extrabold uppercase tracking-tight text-white">
                  {editingId ? `Edit ${activeTab.label}` : `Add ${activeTab.label}`}
                </h2>
                {editingId && (
                  <button
                    onClick={() => {
                      setEditingId(null);
                      setFormData(getEmptyForm(activeTab.fields));
                    }}
                    className="text-xs text-zinc-400 hover:text-white cursor-pointer"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {activeTab.fields.map((field) => (
                  <div key={field.name}>
                    {field.type === "checkbox" ? (
                      <label className="flex items-center gap-2.5 text-sm text-zinc-300 cursor-pointer pt-1">
                        <input
                          type="checkbox"
                          checked={Boolean(formData[field.name])}
                          onChange={(e) => setFormData({ ...formData, [field.name]: e.target.checked })}
                          className="w-4 h-4 accent-[#8B5CF6]"
                        />
                        {field.label}
                      </label>
                    ) : (
                      <>
                        <label className="block text-[11px] font-bold uppercase tracking-[0.14em] text-zinc-400 mb-1.5">
                          {field.label} {field.required && <span className="text-[#EC4899]">*</span>}
                        </label>
                        {field.type === "textarea" ? (
                          <textarea
                            rows={3}
                            required={field.required}
                            placeholder={field.placeholder}
                            value={formData[field.name] || ""}
                            onChange={(e) => setFormData({ ...formData, [field.name]: e.target.value })}
                            className="w-full p-3.5 bg-[#050507] border border-white/15 rounded-xl text-sm text-white focus:border-[#8B5CF6] outline-none resize-none"
                          />
                        ) : (
                          <input
                            type={field.type}
                            min={field.min}
                            max={field.max}
                            required={field.required}
                            placeholder={field.placeholder}
                            value={formData[field.name] ?? ""}
                            onChange={(e) => setFormData({ ...formData, [field.name]: e.target.value })}
                            className="w-full p-3.5 bg-[#050507] border border-white/15 rounded-xl text-sm text-white focus:border-[#8B5CF6] outline-none"
                          />
                        )}
                      </>
                    )}
                  </div>
                ))}

                <button
                  type="submit"
                  disabled={saving || !dbStatus.connected}
                  className="w-full flex items-center justify-center gap-2 py-3.5 pill-gradient hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold uppercase tracking-[0.16em] text-xs rounded-full transition-opacity cursor-pointer"
                >
                  <Plus size={16} />
                  {saving ? "Saving..." : editingId ? "Update Entry" : "Add to Portfolio"}
                </button>
              </form>
            </div>
          </div>

          {/* List Column */}
          <div className="lg:col-span-7">
            <div className="bg-[#0B0B10] border border-white/15 rounded-3xl p-6 md:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                <h2 className="text-xl font-extrabold uppercase tracking-tight text-white">
                  {activeTab.label} ({items.length})
                </h2>
                {showingDefaults && (
                  <span className="text-[10px] font-bold uppercase tracking-[0.16em] px-3 py-1 rounded-full bg-[#8B5CF6]/15 text-[#A78BFA] border border-[#8B5CF6]/30">
                    Current Website Data
                  </span>
                )}
              </div>

              {loadingItems ? (
                <p className="text-zinc-400 text-sm py-8 text-center">Loading from MongoDB...</p>
              ) : (
                <div className="space-y-4">
                  {items.map((item) => (
                    <div
                      key={item._id}
                      className="p-5 rounded-2xl bg-[#050507] border border-white/10 hover:border-[#8B5CF6]/50 transition-colors flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                    >
                      <div className="space-y-1.5 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-base font-bold text-white">{item.title}</h3>
                          {item.current && (
                            <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                              Current
                            </span>
                          )}
                          {typeof item.percentage === "number" && (
                            <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#8B5CF6]/15 text-[#A78BFA] font-bold">
                              {item.percentage}%
                            </span>
                          )}
                        </div>

                        {(item.org || item.issuer) && (
                          <p className="text-xs text-zinc-400">
                            {item.org || item.issuer}
                            {(item.date || item.year) && ` • ${item.date || item.year}`}
                            {item.location && ` • ${item.location}`}
                          </p>
                        )}

                        {item.tech && (
                          <p className="text-xs text-[#EC4899]">{item.tech}</p>
                        )}

                        {item.desc && (
                          <p className="text-xs text-zinc-400 line-clamp-2 pt-0.5">{item.desc}</p>
                        )}
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          onClick={() => handleEdit(item)}
                          className="p-2.5 rounded-xl bg-white/5 hover:bg-[#8B5CF6] text-zinc-300 hover:text-white transition-colors cursor-pointer"
                          title="Edit"
                        >
                          <Pencil size={14} />
                        </button>
                        <button
                          onClick={() => handleDelete(item._id)}
                          className="p-2.5 rounded-xl bg-white/5 hover:bg-red-500 text-zinc-300 hover:text-white transition-colors cursor-pointer"
                          title="Delete"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
