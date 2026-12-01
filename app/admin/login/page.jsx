"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock } from "lucide-react";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Login failed");
      } else {
        router.push("/admin");
        router.refresh();
      }
    } catch {
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#050507] text-white px-4 relative overflow-hidden">
      <div className="pointer-events-none absolute h-80 w-80 rounded-full bg-[#8B5CF6]/20 blur-[120px] -top-10 -left-10" />
      <div className="pointer-events-none absolute h-80 w-80 rounded-full bg-[#EC4899]/15 blur-[120px] -bottom-10 -right-10" />

      <div className="relative z-10 bg-[#0B0B10] p-8 md:p-10 rounded-3xl border border-white/15 w-full max-w-md shadow-[0_30px_90px_rgba(0,0,0,0.65)]">
        <div className="flex items-center justify-center mb-5">
          <span className="h-12 w-12 rounded-2xl pill-gradient flex items-center justify-center shadow-[0_0_25px_rgba(139,92,246,0.45)]">
            <Lock size={20} className="text-white" />
          </span>
        </div>

        <h1 className="text-3xl font-black uppercase tracking-tight text-center mb-1 text-white">
          Portfolio Admin
        </h1>
        <p className="text-xs text-zinc-400 text-center mb-6">
          Sign in to manage jobs, certificates, projects &amp; skills
        </p>

        {error && (
          <p className="text-red-400 bg-red-500/10 border border-red-500/30 rounded-xl p-3 text-xs mb-4 text-center">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="p-3.5 bg-[#050507] border border-white/15 rounded-xl text-sm text-white focus:border-[#8B5CF6] outline-none"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="p-3.5 bg-[#050507] border border-white/15 rounded-xl text-sm text-white focus:border-[#8B5CF6] outline-none"
            required
          />
          <button
            type="submit"
            disabled={loading}
            className="mt-2 py-3.5 pill-gradient text-white font-bold uppercase tracking-[0.16em] text-xs rounded-full hover:opacity-90 transition-opacity cursor-pointer disabled:opacity-50"
          >
            {loading ? "Signing In..." : "Access Dashboard"}
          </button>
        </form>
      </div>
    </div>
  );
}
