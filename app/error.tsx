"use client";

import { useEffect } from "react";

export default function Error({ error }: { error: Error }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex min-h-[calc(100vh-6rem)] items-center justify-center px-4 py-10 sm:px-6 lg:px-8">
      <div className="max-w-xl rounded-[2rem] bg-white p-10 text-center shadow-sm">
        <p className="text-sm uppercase tracking-[0.35em] text-red-500">Error</p>
        <h1 className="mt-4 text-4xl font-semibold text-slate-950">Something went wrong</h1>
        <p className="mt-4 text-slate-600">Please refresh the page or try again later.</p>
      </div>
    </main>
  );
}
