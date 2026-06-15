import Breadcrumb from "@/components/Breadcrumb";
import SectionHeading from "@/components/SectionHeading";
import { products } from "@/data/store";

export default async function ProductPage({ params }: { params?: Promise<{ id: string | string[] | undefined }> }) {
  const resolved = params ? await params : { id: "" };
  const id = Array.isArray(resolved.id) ? resolved.id[0] ?? "" : resolved.id ?? "";
  const product = products.find((item) => item.id === id);
  if (!product) {
    return (
      <main className="px-4 pb-20 pt-8 sm:px-6 lg:px-8">
        <SectionHeading title="Product not found" subtitle="Try another item." />
      </main>
    );
  }

  return (
    <main className="px-4 pb-20 pt-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-10">
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Product", href: "/product" }, { label: product.name, href: `#` }]} />
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-8 rounded-[2rem] bg-white p-8 shadow-sm">
            <img src={product.image} alt={product.name} className="h-[520px] w-full rounded-[2rem] object-cover" />
            <div className="grid gap-4 sm:grid-cols-3">
              {[1, 2, 3].map((index) => (
                <div key={index} className="h-28 rounded-[1.5rem] bg-slate-100" />
              ))}
            </div>
          </div>
          <aside className="space-y-6 rounded-[2rem] bg-white p-8 shadow-sm">
            <div className="space-y-3">
              <p className="text-sm uppercase tracking-[0.35em] text-slate-400">{product.category}</p>
              <h1 className="text-3xl font-semibold text-slate-950">{product.name}</h1>
              <p className="text-3xl font-semibold text-slate-950">${product.price}</p>
            </div>
            <p className="text-slate-600">A premium product with clean aesthetics, designed for everyday comfort and stylish use.</p>
            <div className="space-y-4">
              <button className="w-full rounded-3xl bg-slate-950 px-6 py-4 text-white transition hover:bg-slate-800">Add to cart</button>
              <button className="w-full rounded-3xl border border-slate-200 px-6 py-4 text-slate-950 transition hover:bg-slate-50">Add to wishlist</button>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
