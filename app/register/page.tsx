import SectionHeading from "@/components/SectionHeading";

export default function RegisterPage() {
  return (
    <main className="flex min-h-[calc(100vh-6rem)] items-center justify-center px-4 py-10 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8 rounded-[2rem] bg-white p-8 shadow-sm">
        <SectionHeading title="Create an account" subtitle="Start shopping now." />
        <form className="space-y-5">
          <label className="block text-sm font-medium text-slate-700">Name</label>
          <input className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-5 py-4 outline-none focus:border-slate-400" />
          <label className="block text-sm font-medium text-slate-700">Email</label>
          <input type="email" className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-5 py-4 outline-none focus:border-slate-400" />
          <label className="block text-sm font-medium text-slate-700">Password</label>
          <input type="password" className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-5 py-4 outline-none focus:border-slate-400" />
          <button className="w-full rounded-3xl bg-slate-950 px-5 py-4 text-white transition hover:bg-slate-800">Register</button>
        </form>
      </div>
    </main>
  );
}
