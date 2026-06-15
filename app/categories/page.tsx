import SectionHeading from "@/components/SectionHeading";
import { categories } from "@/data/store";

export default function CategoriesPage() {
  return (
    <main className="px-4 pb-20 pt-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-10">
        <section className="space-y-4">
          <SectionHeading title="Categories" subtitle="Shop by collection." />
          <p className="max-w-2xl text-slate-600">Explore curated groups of premium products for every lifestyle.</p>
        </section>
        <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {categories.map((item) => (
            <div key={item.name} className="card-glow p-6 text-slate-950">
              <p className="text-sm uppercase tracking-[0.35em] text-slate-400">{item.name}</p>
              <p className="mt-6 text-4xl font-semibold">{item.count}</p>
              <p className="mt-3 text-slate-600">Items available</p>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}
