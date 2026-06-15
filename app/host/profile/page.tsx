import AuthGuard from "@/components/auth/AuthGuard";
import SectionHeading from "@/components/SectionHeading";
import { useAuth } from "@/components/auth/AuthContext";

export default function HostProfilePage() {
  const { user, logout } = useAuth();

  return (
    <AuthGuard role="host" redirectTo="/host/login">
      <main className="px-4 pb-20 pt-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl space-y-10">
          <SectionHeading title="Host profile" subtitle="Manage your host account." />
          <div className="grid gap-6 rounded-[2rem] bg-white p-8 shadow-sm sm:grid-cols-2">
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Name</p>
              <p className="text-lg font-semibold text-slate-950">{user?.name}</p>
            </div>
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Email</p>
              <p className="text-lg font-semibold text-slate-950">{user?.email}</p>
            </div>
          </div>
          <button
            onClick={logout}
            className="w-full max-w-xs rounded-3xl bg-rose-600 px-6 py-4 text-white transition hover:bg-rose-700"
          >
            Sign out
          </button>
        </div>
      </main>
    </AuthGuard>
  );
}
