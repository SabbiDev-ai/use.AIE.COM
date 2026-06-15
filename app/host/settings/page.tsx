import AuthGuard from "@/components/auth/AuthGuard";
import SectionHeading from "@/components/SectionHeading";

export default function HostSettingsPage() {
  return (
    <AuthGuard role="host" redirectTo="/host/login">
      <main className="px-4 pb-20 pt-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl space-y-10">
          <SectionHeading title="Host settings" subtitle="Update store preferences." />
          <div className="rounded-[2rem] bg-white p-8 shadow-sm">
            <p className="text-sm text-slate-500">This section is reserved for host configuration and security settings.</p>
          </div>
        </div>
      </main>
    </AuthGuard>
  );
}
