import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[calc(100vh-6rem)] items-center justify-center px-4 py-10 sm:px-6 lg:px-8">
      <div className="max-w-xl rounded-[2rem] bg-white p-10 text-center shadow-sm">
        <p className="text-sm uppercase tracking-[0.35em] text-slate-400">404</p>
        <h1 className="mt-4 text-4xl font-semibold text-slate-950">Page not found</h1>
        <p className="mt-4 text-slate-600">The page you are looking for doesn’t exist or has been moved.</p>
        <Link href="/" className="mt-8 inline-flex rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
          Go home
        </Link>
      </div>
    </main>
  );
}
