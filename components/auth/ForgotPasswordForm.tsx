"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAuth } from "@/components/auth/AuthContext";

const forgotSchema = z.object({
  email: z.string().email("Please enter a valid email."),
});

type ForgotFormValues = z.infer<typeof forgotSchema>;

export default function ForgotPasswordForm() {
  const [success, setSuccess] = useState(false);
  const { sendPasswordReset } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotFormValues>({ resolver: zodResolver(forgotSchema) });

  const onSubmit = async (values: ForgotFormValues) => {
    try {
      await sendPasswordReset(values.email);
      setSuccess(true);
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
        <label className="block text-sm font-medium text-slate-700">Email</label>
        <input
          type="email"
          {...register("email")}
          className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-5 py-4 outline-none transition focus:border-slate-400"
        />
        {errors.email && <p className="mt-2 text-sm text-rose-600">{errors.email.message}</p>}
      </div>
      {success ? (
        <div className="rounded-3xl bg-emerald-50 p-4 text-sm text-emerald-700">
          If that email exists, a reset link has been sent.
        </div>
      ) : null}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-3xl bg-slate-950 px-5 py-4 text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? "Sending…" : "Send reset link"}
      </button>
    </motion.form>
  );
}
