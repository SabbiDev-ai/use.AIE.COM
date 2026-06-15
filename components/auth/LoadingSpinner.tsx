"use client";

export default function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center rounded-3xl bg-slate-100 p-6 text-slate-500 shadow-sm">
      <div className="h-8 w-8 animate-spin rounded-full border-4 border-slate-300 border-t-slate-950" />
    </div>
  );
}