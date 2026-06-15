import SectionHeading from "@/components/SectionHeading";
import AuthGuard from "@/components/auth/AuthGuard";

export default function HostDashboardPage() {
  return (
    <AuthGuard role="host" redirectTo="/host/login">
      <main className="px-4 pb-20 pt-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl space-y-10">
          <SectionHeading title="Host dashboard" subtitle="Manage store workflow and listings." />
          <div className="grid gap-6 rounded-[2rem] bg-white p-8 shadow-sm sm:grid-cols-2">
            <div className="rounded-[2rem] border border-slate-200 p-6">
              <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Sales</p>
              <p className="mt-4 text-3xl font-semibold text-slate-950">$12,300</p>
              <p className="mt-2 text-sm text-slate-500">Latest week performance.</p>
            </div>
            <div className="rounded-[2rem] border border-slate-200 p-6">
              <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Products</p>
              <p className="mt-4 text-3xl font-semibold text-slate-950">24 active</p>
              <p className="mt-2 text-sm text-slate-500">Your current listings.</p>
            </div>
          </div>
        </div>
      </main>
    </AuthGuard>
  );
}
