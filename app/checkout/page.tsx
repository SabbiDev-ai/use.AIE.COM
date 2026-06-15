"use client";

import SectionHeading from "@/components/SectionHeading";
import AuthGuard from "@/components/auth/AuthGuard";

export default function CheckoutPage() {
  return (
    <AuthGuard>
      <main className="px-4 pb-20 pt-8 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.1fr_0.85fr]">
          <section className="space-y-6 rounded-[2rem] bg-white p-8 shadow-sm">
            <SectionHeading title="Checkout" subtitle="Review your order." />
          <div className="space-y-4">
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
              <p className="font-semibold">No billing data yet</p>
              <p className="text-sm text-slate-500">Checkout UI is ready for a frontend-only shopping experience.</p>
            </div>
            <button className="w-full rounded-3xl bg-slate-950 px-6 py-4 text-white transition hover:bg-slate-800">
              Continue to payment
            </button>
          </div>
        </section>
        <aside className="space-y-6 rounded-[2rem] bg-slate-950 p-8 text-slate-50 shadow-xl">
          <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Order summary</p>
          <div className="space-y-4">
            <div className="rounded-3xl bg-slate-900/90 p-4">
              <p className="text-sm text-slate-400">Subtotal</p>
              <p className="mt-2 text-2xl font-semibold">$0.00</p>
            </div>
            <div className="rounded-3xl bg-slate-900/90 p-4">
              <p className="text-sm text-slate-400">Shipping</p>
              <p className="mt-2 text-lg">Calculated at checkout</p>
            </div>
          </div>
        </aside>
        </div>
      </main>
    </AuthGuard>
  );
}
