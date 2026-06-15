export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white/95 px-4 py-10 text-slate-600 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm">© 2026 Aipai. Built for modern e-commerce.</p>
        <div className="flex flex-wrap items-center gap-4 text-sm">
          <a href="/" className="transition hover:text-slate-950">Home</a>
          <a href="/shop" className="transition hover:text-slate-950">Shop</a>
          <a href="/contact" className="transition hover:text-slate-950">Support</a>
        </div>
      </div>
    </footer>
  );
}
