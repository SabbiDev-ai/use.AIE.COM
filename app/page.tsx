import ProductCard from "@/components/ProductCard";
import SectionHeading from "@/components/SectionHeading";
import Showcase from "@/components/Showcase";
import { products, brands, categories } from "@/data/store";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 pb-20 pt-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-14">
        <Showcase />
        <section className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
          <article className="space-y-6 card-glow p-6">
            <SectionHeading title="Featured products" subtitle="Selected premium items." />
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {products.slice(0, 6).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </article>
          <aside className="space-y-6 rounded-[2rem] bg-slate-950 p-6 text-slate-50 shadow-xl shadow-slate-500/10">
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">New arrivals</p>
              <h2 className="text-3xl font-semibold">Shop the latest drops</h2>
              <p className="text-slate-300">Modern essentials for comfort and style with a clean, minimal design.</p>
            </div>
            <div className="grid gap-4">
              {categories.slice(0, 3).map((item) => (
                <div key={item.name} className="rounded-3xl bg-slate-800/90 p-4">
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-400">{item.name}</p>
                  <p className="text-xl font-semibold">{item.count} items</p>
                </div>
              ))}
            </div>
          </aside>
        </section>
        <section className="space-y-6">
          <SectionHeading title="Best sellers" subtitle="Loved by customers worldwide." />
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {products.slice(6, 12).map((product) => (
              <ProductCard key={product.id} product={product} compact />
            ))}
          </div>
        </section>
        <section className="grid gap-6 lg:grid-cols-2">
          <article className="card-glow p-6">
            <SectionHeading title="Flash sale" subtitle="Limited time premium offers." />
            <div className="mt-6 grid gap-4">
              {products.slice(2, 5).map((product) => (
                <div key={product.id} className="flex items-center gap-4 rounded-3xl border border-slate-200/60 p-4">
                  <img src={product.image} alt={product.name} className="h-20 w-20 rounded-3xl object-cover" />
                  <div>
                    <p className="font-semibold">{product.name}</p>
                    <p className="text-sm text-slate-500">{product.category}</p>
                  </div>
                  <p className="ml-auto text-lg font-semibold">${product.price}</p>
                </div>
              ))}
            </div>
          </article>
          <article className="card-glow p-6">
            <SectionHeading title="Testimonials" subtitle="Trusted by premium shoppers." />
            <div className="mt-6 space-y-4">
              <blockquote className="rounded-3xl bg-slate-50 p-6 text-slate-700 shadow-sm">
                <p className="text-lg leading-8">“Aipai delivers a polished experience with fast browsing and beautiful products.”</p>
                <footer className="mt-4 text-sm text-slate-500">— Jordan M.</footer>
              </blockquote>
              <blockquote className="rounded-3xl bg-slate-50 p-6 text-slate-700 shadow-sm">
                <p className="text-lg leading-8">“The shop UI feels modern and premium, exactly what I expect from an Apple-inspired store."</p>
                <footer className="mt-4 text-sm text-slate-500">— Ava L.</footer>
              </blockquote>
            </div>
          </article>
        </section>
        <section className="rounded-[2rem] bg-slate-950 p-10 text-slate-50 shadow-xl shadow-slate-900/20">
          <div className="mx-auto flex max-w-5xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.4em] text-slate-400">Newsletter</p>
              <h2 className="mt-3 text-3xl font-semibold">Get updates on new product launches</h2>
            </div>
            <form className="grid gap-3 sm:grid-cols-[1fr_auto]">
              <input
                type="email"
                placeholder="Enter your email"
                className="rounded-3xl border border-slate-700/80 bg-slate-900/90 px-5 py-4 text-slate-100 outline-none placeholder:text-slate-500 focus:border-slate-500"
              />
              <button type="submit" className="rounded-3xl bg-white px-6 py-4 text-slate-950 transition hover:bg-slate-100">
                Subscribe
              </button>
            </form>
          </div>
        </section>
        <section className="space-y-6">
          <SectionHeading title="Trusted brands" subtitle="Premium partners and collaborators." />
          <div className="grid gap-5 sm:grid-cols-3 xl:grid-cols-5">
            {brands.map((brand) => (
              <div key={brand} className="flex h-20 items-center justify-center rounded-3xl bg-white/90 shadow-sm">{brand}</div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
