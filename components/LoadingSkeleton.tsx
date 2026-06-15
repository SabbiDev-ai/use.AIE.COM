export default function LoadingSkeleton() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, index) => (
        <div key={index} className="animate-pulse rounded-[2rem] bg-white p-6 shadow-sm">
          <div className="h-48 w-full rounded-[1.75rem] bg-slate-200" />
          <div className="mt-4 h-4 w-3/4 rounded-full bg-slate-200" />
          <div className="mt-3 flex h-4 w-1/2 rounded-full bg-slate-200" />
        </div>
      ))}
    </div>
  );
}
