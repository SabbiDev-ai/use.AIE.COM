"use client";

type PasswordInputProps = {
  label: string;
  value: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
};

export default function PasswordInput({ label, value, onChange }: PasswordInputProps) {
  return (
    <label className="block text-sm font-medium text-slate-700">
      <span>{label}</span>
      <input
        type="password"
        value={value}
        onChange={onChange}
        className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-5 py-4 outline-none transition focus:border-slate-400"
      />
    </label>
  );
}