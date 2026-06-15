import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";

export default function VerifyEmailPage() {
  return (
    <main className="flex min-h-[calc(100vh-6rem)] items-center justify-center px-4 py-10 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8 rounded-[2rem] bg-white p-8 shadow-sm text-center">
        <SectionHeading title="Verify your email" subtitle="Check your inbox for a verification link." />
        <p className="text-sm text-slate-500">For frontend flows, use the demo verification screen once your email is confirmed.</p>
        <Link href="/login" className="inline-flex items-center justify-center rounded-3xl bg-slate-950 px-6 py-4 text-sm font-semibold text-white transition hover:bg-slate-800">
          Back to login
        </Link>
      </div>
    </main>
  );
}
