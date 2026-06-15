"use client";

import Link from "next/link";

export default function SocialLoginButtons() {
  return (
    <div className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <Link
          href="#"
          className="inline-flex items-center justify-center gap-2 rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
        >
          <span>Google</span>
        </Link>
        <Link
          href="#"
          className="inline-flex items-center justify-center gap-2 rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
        >
          <span>Apple</span>
        </Link>
      </div>
      <p className="text-center text-xs uppercase tracking-[0.35em] text-slate-400">Or continue with email</p>
    </div>
  );
}