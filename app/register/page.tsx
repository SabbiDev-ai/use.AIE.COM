"use client";

import SectionHeading from "@/components/SectionHeading";
import RegisterForm from "@/components/auth/RegisterForm";

export default function RegisterPage() {
  return (
    <main className="flex min-h-[calc(100vh-6rem)] items-center justify-center bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8 rounded-[2rem] bg-white p-8 shadow-sm">
        <SectionHeading title="Create an account" subtitle="Start shopping now." />
        <RegisterForm />
      </div>
    </main>
  );
}
