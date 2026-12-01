"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    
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
    } catch (err) {
      setError("Something went wrong");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#050814] text-white">
      <div className="bg-[#0A0D14] p-8 rounded-xl border border-[#1A2235] w-full max-w-md">
        <h1 className="text-4xl font-bebas text-center mb-6 text-[#E62429]">Admin Login</h1>
        {error && <p className="text-red-500 mb-4 text-center">{error}</p>}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="p-3 bg-[#111827] border border-zinc-800 rounded text-white focus:border-[#E62429] outline-none"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="p-3 bg-[#111827] border border-zinc-800 rounded text-white focus:border-[#E62429] outline-none"
            required
          />
          <button
            type="submit"
            className="mt-4 p-3 bg-[#E62429] text-white font-bebas text-xl rounded hover:bg-white hover:text-[#E62429] transition-colors"
          >
            Access Dashboard
          </button>
        </form>
      </div>
    </div>
  );
}
