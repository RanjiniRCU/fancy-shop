"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setError(data.error || "Login failed");
        return;
      }
      router.push("/admin");
      router.refresh();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[70dvh] flex flex-col items-center justify-center px-3 min-[400px]:px-4 py-10 sm:py-16">
      <div className="w-full max-w-sm bg-white border border-gray-200 rounded-2xl shadow-sm p-5 sm:p-8">
        <h1 className="text-xl font-bold text-gray-900 text-center">Store owner</h1>
        <p className="text-sm text-gray-500 text-center mt-2 mb-6">
          Sign in to view orders and manage products.
        </p>
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label htmlFor="pw" className="block text-xs font-semibold text-gray-700 mb-1.5">
              Password
            </label>
            <input
              id="pw"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 text-base focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              required
            />
          </div>
          {error && <p className="text-sm text-rose-600">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full min-h-[48px] bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white font-semibold rounded-xl py-3 touch-manipulation"
          >
            {loading ? "Signing in…" : "Sign in"}
          </button>
        </form>
        <p className="text-xs text-gray-400 mt-6 text-center leading-relaxed">
          Set <code className="text-gray-600">ADMIN_PASSWORD</code> in <code className="text-gray-600">.env.local</code>.
          If unset in development, the default password is <code className="text-gray-600">admin</code>.
        </p>
        <Link href="/" className="block text-center text-sm text-indigo-600 mt-4 hover:text-indigo-700">
          ← Back to shop
        </Link>
      </div>
    </div>
  );
}
