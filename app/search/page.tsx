import SectionHeading from "@/components/SectionHeading";

export default function SearchPage() {
  return (
    <main className="px-4 pb-20 pt-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl space-y-10">
        <SectionHeading title="Search" subtitle="Find products fast." />
        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
          <label className="block text-sm font-medium text-slate-700">Search products</label>
          <input type="search" placeholder="Search by name or category" className="mt-4 w-full rounded-3xl border border-slate-200 bg-slate-50 px-5 py-4 outline-none transition focus:border-slate-400" />
        </div>
      </div>
    </main>
  );
}
