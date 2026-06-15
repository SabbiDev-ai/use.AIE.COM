import ProductCard from "@/components/ProductCard";
import SectionHeading from "@/components/SectionHeading";
import { products } from "@/data/store";

export default function ShopPage() {
  return (
    <main className="px-4 pb-20 pt-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-10">
        <section className="space-y-4">
          <SectionHeading title="Shop" subtitle="Browse all available products." />
          <p className="max-w-2xl text-slate-600">Find premium products across categories with fast load and smooth browsing.</p>
        </section>
        <section className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </section>
      </div>
    </main>
  );
}
