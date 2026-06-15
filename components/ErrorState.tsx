type Props = { title: string; message: string };

export default function ErrorState({ title, message }: Props) {
  return (
    <div className="rounded-[2rem] border border-red-200 bg-red-50 p-10 text-center text-slate-800">
      <p className="text-sm uppercase tracking-[0.35em] text-red-500">{title}</p>
      <p className="mt-4 text-lg">{message}</p>
    </div>
  );
}
