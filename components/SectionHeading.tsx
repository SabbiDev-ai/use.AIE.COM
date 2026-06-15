type Props = {
  title: string;
  subtitle: string;
};

export default function SectionHeading({ title, subtitle }: Props) {
  return (
    <div className="space-y-2">
      <p className="text-sm uppercase tracking-[0.35em] text-slate-400">{subtitle}</p>
      <h2 className="text-2xl font-semibold text-slate-950 sm:text-3xl">{title}</h2>
    </div>
  );
}
