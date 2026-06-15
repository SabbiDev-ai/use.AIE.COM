import SectionHeading from "@/components/SectionHeading";

export default function ProfilePage() {
  return (
    <main className="px-4 pb-20 pt-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-10">
        <SectionHeading title="Profile" subtitle="Your account details." />
        <div className="grid gap-6 rounded-[2rem] bg-white p-8 shadow-sm sm:grid-cols-2">
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Name</p>
            <p className="text-lg font-semibold text-slate-950">Jamie Taylor</p>
          </div>
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Email</p>
            <p className="text-lg font-semibold text-slate-950">jamie@example.com</p>
          </div>
        </div>
      </div>
    </main>
  );
}
