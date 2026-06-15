"use client";

type Props = {
  checked: boolean;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
};

export default function RememberMe({ checked, onChange }: Props) {
  return (
    <label className="inline-flex items-center gap-3 text-sm text-slate-600">
      <input type="checkbox" checked={checked} onChange={onChange} className="h-4 w-4 rounded border-slate-300 text-slate-950" />
      Remember me
    </label>
  );
}