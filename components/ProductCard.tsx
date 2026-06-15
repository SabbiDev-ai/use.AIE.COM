import Link from "next/link";

type Product = {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
};

type Props = {
  product: Product;
  compact?: boolean;
};

export default function ProductCard({ product, compact }: Props) {
  return (
    <Link href={`/product/${product.id}`} className={`group block overflow-hidden rounded-[2rem] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl ${compact ? "p-4" : "p-6"}`}>
      <div className="relative overflow-hidden rounded-[1.75rem] bg-slate-100">
        <img src={product.image} alt={product.name} className="h-56 w-full object-cover transition duration-500 group-hover:scale-105" />
      </div>
      <div className="mt-5 space-y-3">
        <p className="text-sm uppercase tracking-[0.25em] text-slate-400">{product.category}</p>
        <h3 className="text-lg font-semibold text-slate-950">{product.name}</h3>
        <div className="flex items-center justify-between">
          <span className="text-xl font-semibold text-slate-950">${product.price}</span>
          <button className="rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800">
            Buy
          </button>
        </div>
      </div>
    </Link>
  );
}
