type Props = { title: string; description: string };

export default function EmptyState({ title, description }: Props) {
  return (
    <div className="rounded-[2rem] border border-dashed border-slate-200 bg-white/90 p-10 text-center">
      <p className="text-sm uppercase tracking-[0.35em] text-slate-400">{title}</p>
      <p className="mt-4 text-lg text-slate-600">{description}</p>
    </div>
  );
}
