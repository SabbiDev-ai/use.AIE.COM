"use client";

import Link from "next/link";
import { useState } from "react";
import { useAuth } from "@/components/auth/AuthContext";

export default function ProfileDropdown() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);

  if (!user) return null;

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="inline-flex items-center gap-3 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 transition hover:bg-slate-50"
      >
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-950 text-xs font-semibold text-white">{user.name.charAt(0)}</span>
        <span>{user.name}</span>
      </button>
      {open ? (
        <div className="absolute right-0 z-20 mt-3 w-56 rounded-3xl border border-slate-200 bg-white p-4 shadow-xl">
          <div className="space-y-3 text-sm text-slate-700">
            {user.role === "user" ? (
              <>
                <Link href="/profile" className="block rounded-2xl px-3 py-2 transition hover:bg-slate-50">
                  My profile
                </Link>
                <Link href="/orders" className="block rounded-2xl px-3 py-2 transition hover:bg-slate-50">
                  Orders
                </Link>
              </>
            ) : (
              <>
                <Link href="/host/dashboard" className="block rounded-2xl px-3 py-2 transition hover:bg-slate-50">
                  Host dashboard
                </Link>
                <Link href="/host/profile" className="block rounded-2xl px-3 py-2 transition hover:bg-slate-50">
                  Host profile
                </Link>
              </>
            )}
            <button onClick={logout} className="w-full rounded-2xl bg-slate-950 px-3 py-2 text-left text-sm text-white transition hover:bg-slate-800">
              Sign out
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}