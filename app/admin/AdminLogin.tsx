"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLogin() {
  const [pw, setPw] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const login = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); setError("");
    const res = await fetch("/api/admin/login", { method: "POST", body: JSON.stringify({ password: pw }), headers: { "Content-Type": "application/json" } });
    if (res.ok) { router.refresh(); }
    else { setError("Incorrect password. Try again."); setLoading(false); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-5" style={{ background: "#0a0908" }}>
      <div className="w-full max-w-sm">
        <div className="font-serif text-[40px] font-semibold text-off-white mb-2 text-center">OF<span style={{ color: "var(--gold)" }}>.</span></div>
        <p className="text-center text-muted text-[13px] mb-10 tracking-wide">Admin Dashboard</p>
        <form onSubmit={login} className="space-y-4">
          <div>
            <label className="block text-[11px] font-bold tracking-[0.14em] uppercase text-muted mb-2">Password</label>
            <input type="password" value={pw} onChange={e => setPw(e.target.value)} className="form-input" placeholder="Enter admin password" required autoFocus/>
          </div>
          {error && <p className="text-[13px] text-red-400">{error}</p>}
          <button type="submit" disabled={loading} className="w-full py-3 text-[12px] font-bold tracking-[0.16em] uppercase rounded-sm transition-colors disabled:opacity-50"
            style={{ background: "var(--gold)", color: "#0a0908" }}>
            {loading ? "Verifying..." : "Enter Dashboard"}
          </button>
        </form>
      </div>
    </div>
  );
}
