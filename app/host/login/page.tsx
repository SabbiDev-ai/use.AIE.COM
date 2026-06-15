"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { motion } from "framer-motion";
import { useAuth } from "@/components/auth/AuthContext";

export default function HostLoginPage() {
  const router = useRouter();
  const { login, loading, error } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);
    if (!email || !password) {
      setFormError("Please enter email and password.");
      return;
    }
    try {
      await login(email, password, remember, "host");
      router.push("/host/dashboard");
    } catch (err) {
      setFormError((err as Error).message);
    }
  };

  return (
    <main className="flex min-h-[calc(100vh-6rem)] items-center justify-center bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md space-y-8 rounded-[2rem] bg-white p-8 shadow-sm"
      >
        <div className="space-y-2 text-center">
          <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Host access</p>
          <h1 className="text-3xl font-semibold text-slate-950">Host login</h1>
          <p className="text-sm text-slate-500">Secure access for merchants and sellers.</p>
        </div>
        <form className="space-y-5" onSubmit={handleSubmit}>
          <label className="block text-sm font-medium text-slate-700">Email</label>
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-5 py-4 outline-none transition focus:border-slate-400"
          />
          <label className="block text-sm font-medium text-slate-700">Password</label>
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-5 py-4 outline-none transition focus:border-slate-400"
          />
          <div className="flex items-center justify-between gap-4 text-sm text-slate-600">
            <label className="inline-flex items-center gap-2">
              <input type="checkbox" checked={remember} onChange={(event) => setRemember(event.target.checked)} className="h-4 w-4 rounded border-slate-300 text-slate-950" />
              Remember me
            </label>
            <Link href="/host/login" className="text-slate-500 hover:text-slate-950">
              Need help?
            </Link>
          </div>
          {(formError || error) && <p className="rounded-3xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{formError || error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-3xl bg-slate-950 px-5 py-4 text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Signing in…" : "Sign in"}
          </button>
        </form>
        <p className="text-center text-sm text-slate-500">
          Not a host? <Link href="/login" className="font-semibold text-slate-950">Sign in as user</Link>
        </p>
      </motion.div>
    </main>
  );
}
