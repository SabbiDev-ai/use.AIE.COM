"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ProfileDropdown from "@/components/auth/ProfileDropdown";
import { useAuth } from "@/components/auth/AuthContext";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Categories", href: "/categories" },
  { label: "Search", href: "/search" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user } = useAuth();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="text-lg font-semibold tracking-tight text-slate-950">
          Aipai
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <Link key={item.label} href={item.href} className="text-sm font-medium text-slate-600 transition hover:text-slate-950">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/cart" className="rounded-full border border-slate-200 px-4 py-2 text-sm text-slate-700 transition hover:bg-slate-50">
            Cart
          </Link>
          <div className="hidden md:block">
            {user ? (
              <ProfileDropdown />
            ) : (
              <Link href="/login" className="rounded-full border border-slate-200 px-4 py-2 text-sm text-slate-700 transition hover:bg-slate-50">
                Login
              </Link>
            )}
          </div>
          <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
            <span className="block h-0.5 w-6 rounded-full bg-slate-900"></span>
            <span className="mt-1 block h-0.5 w-6 rounded-full bg-slate-900"></span>
            <span className="mt-1 block h-0.5 w-6 rounded-full bg-slate-900"></span>
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t border-slate-200 bg-white px-4 pb-4 pt-3 md:hidden"
          >
            <div className="flex flex-col gap-3">
              {navItems.map((item) => (
                <Link key={item.label} href={item.href} className="rounded-3xl px-4 py-3 text-sm text-slate-700 transition hover:bg-slate-100">
                  {item.label}
                </Link>
              ))}
              <Link href="/login" className="rounded-3xl bg-slate-950 px-4 py-3 text-sm text-white transition hover:bg-slate-800">
                Login
              </Link>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
