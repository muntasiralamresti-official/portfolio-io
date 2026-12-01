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
} from "lucide-react";

const TABS = [
  {
    id: "experiences",
    label: "Jobs & Experience",
    icon: Briefcase,
    endpoint: "/api/admin/experiences",
    fields: [
      { name: "title", label: "Job Role / Title", type: "text", placeholder: "e.g. Frontend Developer", required: true },
      { name: "org", label: "Company / Organization", type: "text", placeholder: "e.g. Acme Tech Ltd.", required: true },
      { name: "date", label: "Duration", type: "text", placeholder: "e.g. 2025 — Present", required: true },
      { name: "location", label: "Location", type: "text", placeholder: "e.g. Dhaka / Remote" },
      { name: "current", label: "Currently Working Here", type: "checkbox" },
      { name: "desc", label: "Description", type: "textarea", placeholder: "What you do / responsibilities...", required: true },
    ],
  },
  {
    id: "certificates",
    label: "Certificates",
    icon: Award,
    endpoint: "/api/admin/certificates",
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
  const [dbStatus, setDbStatus] = useState({ loading: true, configured: false, connected: false, error: null });
  const [items, setItems] = useState([]);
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
    if (!dbStatus.connected) return;
    setLoadingItems(true);
    try {
      const res = await fetch(activeTab.endpoint);
      const data = await res.json();
      if (res.ok) {
        setItems(data.items || []);
      }
    } finally {
      setLoadingItems(false);
    }
  }, [activeTab.endpoint, dbStatus.connected]);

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
          message: editingId ? "Updated successfully!" : "Added successfully!",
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
    const next = {};
    for (const f of activeTab.fields) {
      next[f.name] = item[f.name] ?? (f.type === "checkbox" ? false : "");
    }
    setFormData(next);
    setEditingId(item._id);
    setFeedback(null);
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this item?")) return;
    try {
      const res = await fetch(`${activeTab.endpoint}/${id}`, { method: "DELETE" });
      if (res.ok) {
        setFeedback({ type: "success", message: "Deleted successfully!" });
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
        setFeedback({ type: "success", message: "Default portfolio data imported to MongoDB!" });
        await fetchItems();
        await checkStatus();
      } else {
        setFeedback({ type: "error", message: data.error || "Seed failed" });
      }
    } catch {
      setFeedback({ type: "error", message: "Failed to import defaults" });
    }
  };

  return (
    <div className="min-h-screen bg-[#050814] text-white p-4 md:p-8 font-inter">
      <div className="max-w-7xl mx-auto">
        {/* Top Bar */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-8 border-b border-[#1A2235]">
          <div>
            <h1 className="text-4xl md:text-5xl font-bebas tracking-wider text-white">
              SPIDER-MAN <span className="text-[#E62429]">ADMIN PANEL</span>
            </h1>
            <p className="text-zinc-400 text-sm mt-1">
              Manage your jobs, certificates, projects, and skills in MongoDB.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* DB Status Pill */}
            <div
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border ${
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

            {dbStatus.connected && (
              <button
                onClick={handleSeedDefaults}
                className="flex items-center gap-2 px-3 py-2 bg-[#0A0D14] border border-[#1A2235] hover:border-[#E62429] rounded-lg text-xs text-zinc-200 transition-colors cursor-pointer"
                title="Populate empty collections with your default portfolio data"
              >
                <Download size={14} />
                Import Defaults
              </button>
            )}

            <Link
              href="/"
              target="_blank"
              className="flex items-center gap-2 px-3 py-2 bg-[#0A0D14] border border-[#1A2235] hover:border-[#E62429] rounded-lg text-xs text-zinc-200 transition-colors"
            >
              <ExternalLink size={14} />
              View Portfolio
            </Link>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 bg-zinc-800 hover:bg-[#E62429] rounded-lg text-xs font-medium transition-colors cursor-pointer"
            >
              <LogOut size={14} />
              Logout
            </button>
          </div>
        </header>

        {/* MongoDB Setup Warning */}
        {!dbStatus.loading && !dbStatus.connected && (
          <div className="mb-8 p-5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-200 flex items-start gap-3">
            <AlertTriangle className="shrink-0 mt-0.5 text-amber-400" size={20} />
            <div className="text-sm leading-relaxed">
              <p className="font-semibold text-amber-300 mb-1">MongoDB URI Required</p>
              <p>
                Open <code className="bg-black/40 px-1.5 py-0.5 rounded text-white">.env</code> in your project root and paste your MongoDB connection string into{" "}
                <code className="bg-black/40 px-1.5 py-0.5 rounded text-white">MONGODB_URI</code>, then restart the dev server.
              </p>
              {dbStatus.error && <p className="text-xs text-amber-400/80 mt-2">Details: {dbStatus.error}</p>}
            </div>
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = tab.id === activeTabId;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTabId(tab.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all cursor-pointer border ${
                  active
                    ? "bg-[#E62429] border-[#E62429] text-white shadow-[0_0_20px_rgba(230,36,41,0.3)]"
                    : "bg-[#0A0D14] border-[#1A2235] text-zinc-400 hover:text-white hover:border-zinc-700"
                }`}
              >
                <Icon size={16} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Feedback Banner */}
        {feedback && (
          <div
            className={`mb-6 p-4 rounded-lg border flex items-center justify-between text-sm ${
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

        {/* Main Grid: Form + List */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Form Column */}
          <div className="lg:col-span-5">
            <div className="bg-[#0A0D14] border border-[#1A2235] rounded-xl p-6 sticky top-6">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-2xl font-bebas tracking-wide text-white">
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
                          className="w-4 h-4 accent-[#E62429]"
                        />
                        {field.label}
                      </label>
                    ) : (
                      <>
                        <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1.5">
                          {field.label} {field.required && <span className="text-[#E62429]">*</span>}
                        </label>
                        {field.type === "textarea" ? (
                          <textarea
                            rows={3}
                            required={field.required}
                            placeholder={field.placeholder}
                            value={formData[field.name] || ""}
                            onChange={(e) => setFormData({ ...formData, [field.name]: e.target.value })}
                            className="w-full p-3 bg-[#111827] border border-zinc-800 rounded-lg text-sm text-white focus:border-[#E62429] outline-none resize-none"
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
                            className="w-full p-3 bg-[#111827] border border-zinc-800 rounded-lg text-sm text-white focus:border-[#E62429] outline-none"
                          />
                        )}
                      </>
                    )}
                  </div>
                ))}

                <button
                  type="submit"
                  disabled={saving || !dbStatus.connected}
                  className="w-full flex items-center justify-center gap-2 py-3 bg-[#E62429] hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bebas text-xl tracking-wider rounded-lg transition-colors cursor-pointer"
                >
                  <Plus size={18} />
                  {saving ? "Saving..." : editingId ? "Update Entry" : "Add to Portfolio"}
                </button>
              </form>
            </div>
          </div>

          {/* List Column */}
          <div className="lg:col-span-7">
            <div className="bg-[#0A0D14] border border-[#1A2235] rounded-xl p-6">
              <h2 className="text-2xl font-bebas tracking-wide text-white mb-5">
                Saved {activeTab.label} ({items.length})
              </h2>

              {loadingItems ? (
                <p className="text-zinc-400 text-sm py-8 text-center">Loading from MongoDB...</p>
              ) : items.length === 0 ? (
                <div className="text-center py-12 border border-dashed border-zinc-800 rounded-lg">
                  <p className="text-zinc-400 text-sm">
                    {dbStatus.connected
                      ? "No items yet. Use the form on the left to add one, or click 'Import Defaults' above."
                      : "Connect MongoDB in .env to view and manage items."}
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((item) => (
                    <div
                      key={item._id}
                      className="p-4 rounded-xl bg-[#050814] border border-[#1A2235] hover:border-[#E62429]/40 transition-colors flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                    >
                      <div className="space-y-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                          {item.current && (
                            <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-[#E62429]/20 text-[#E62429] border border-[#E62429]/40">
                              Current Job
                            </span>
                          )}
                          {typeof item.percentage === "number" && (
                            <span className="text-xs px-2 py-0.5 rounded bg-[#E62429]/15 text-[#E62429] font-semibold">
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
                          <p className="text-xs text-[#E62429]/90">{item.tech}</p>
                        )}

                        {item.desc && (
                          <p className="text-xs text-zinc-400 line-clamp-2 pt-1">{item.desc}</p>
                        )}
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          onClick={() => handleEdit(item)}
                          className="p-2 rounded-lg bg-[#111827] hover:bg-zinc-800 text-zinc-300 hover:text-white transition-colors cursor-pointer"
                          title="Edit"
                        >
                          <Pencil size={15} />
                        </button>
                        <button
                          onClick={() => handleDelete(item._id)}
                          className="p-2 rounded-lg bg-[#111827] hover:bg-[#E62429] text-zinc-300 hover:text-white transition-colors cursor-pointer"
                          title="Delete"
                        >
                          <Trash2 size={15} />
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
