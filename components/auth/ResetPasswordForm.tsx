"use client";

import { motion } from "framer-motion";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAuth } from "@/components/auth/AuthContext";
import PasswordInput from "@/components/auth/PasswordInput";

const resetSchema = z
  .object({
    password: z.string().min(6, "Password must be at least 6 characters."),
    confirmPassword: z.string().min(6, "Confirm password is required."),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

type ResetFormValues = z.infer<typeof resetSchema>;

export default function ResetPasswordForm() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [success, setSuccess] = useState(false);
  const { resetPassword } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ResetFormValues>({ resolver: zodResolver(resetSchema) });

  const token = searchParams.get("token") ?? "demo-token";

  const onSubmit = async (values: ResetFormValues) => {
    try {
      await resetPassword(token, values.password);
      setSuccess(true);
      setTimeout(() => {
        router.push("/login");
      }, 1200);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-5"
    >
      <div>
        <PasswordInput label="New password" value="" onChange={() => {}} />
        <input type="password" {...register("password")} className="sr-only" />
        {errors.password && <p className="mt-2 text-sm text-rose-600">{errors.password.message}</p>}
      </div>
      <div>
        <PasswordInput label="Confirm password" value="" onChange={() => {}} />
        <input type="password" {...register("confirmPassword")} className="sr-only" />
        {errors.confirmPassword && <p className="mt-2 text-sm text-rose-600">{errors.confirmPassword.message}</p>}
      </div>
      {success ? (
        <div className="rounded-3xl bg-emerald-50 p-4 text-sm text-emerald-700">Password reset complete. Redirecting to login…</div>
      ) : null}
      <button
        type="submit"
        disabled={isSubmitting || success}
        className="w-full rounded-3xl bg-slate-950 px-5 py-4 text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? "Resetting…" : "Reset password"}
      </button>
    </motion.form>
  );
}
