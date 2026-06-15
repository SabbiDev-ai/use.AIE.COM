export default function Showcase() {
  return (
    <section className="overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 px-6 py-12 text-slate-50 shadow-2xl shadow-slate-900/15 sm:px-10 sm:py-16">
      <div className="mx-auto max-w-6xl grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="space-y-6">
          <span className="inline-flex rounded-full bg-white/10 px-4 py-2 text-sm uppercase tracking-[0.35em] text-slate-200">
            Premium Store
          </span>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Shop modern essentials with a premium experience.
          </h1>
          <p className="max-w-2xl text-base leading-8 text-slate-300">
            Discover minimalist products designed for comfort, performance, and elegant daily wear.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href="/shop" className="inline-flex items-center justify-center rounded-full bg-white px-6 py-4 text-sm font-semibold text-slate-950 transition hover:bg-slate-100">
              Start shopping
            </a>
            <a href="/categories" className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-6 py-4 text-sm font-semibold text-slate-100 transition hover:border-white/40">
              Browse categories
            </a>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-[2rem] bg-slate-900/80 p-5 text-slate-100">
            <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Best sellers</p>
            <p className="mt-4 text-2xl font-semibold">Shop curated styles with easy checkout.</p>
          </div>
          <div className="rounded-[2rem] bg-white/10 p-5 text-slate-100">
            <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Free shipping</p>
            <p className="mt-4 text-2xl font-semibold">Enjoy premium delivery on orders over $100.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
