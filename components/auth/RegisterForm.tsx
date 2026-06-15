"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAuth } from "@/components/auth/AuthContext";
import PasswordInput from "@/components/auth/PasswordInput";
import RememberMe from "@/components/auth/RememberMe";
import SocialLoginButtons from "@/components/auth/SocialLoginButtons";

const registerSchema = z.object({
  name: z.string().min(2, "Enter your name."),
  email: z.string().email("Please enter a valid email."),
  password: z.string().min(6, "Password must be at least 6 characters."),
  remember: z.boolean().optional(),
});

type RegisterFormValues = z.infer<typeof registerSchema>;

export default function RegisterForm() {
  const router = useRouter();
  const { register: registerUser } = useAuth();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({ resolver: zodResolver(registerSchema), defaultValues: { remember: false } });
  const remember = watch("remember");
  const rememberRegister = register("remember");

  const onSubmit = async (values: RegisterFormValues) => {
    try {
      await registerUser(values.name, values.email, values.password, values.remember ?? false);
      router.push("/verify-email");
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
      <SocialLoginButtons />
      <div>
        <label className="block text-sm font-medium text-slate-700">Name</label>
        <input
          {...register("name")}
          className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-5 py-4 outline-none transition focus:border-slate-400"
        />
        {errors.name && <p className="mt-2 text-sm text-rose-600">{errors.name.message}</p>}
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700">Email</label>
        <input
          type="email"
          {...register("email")}
          className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-5 py-4 outline-none transition focus:border-slate-400"
        />
        {errors.email && <p className="mt-2 text-sm text-rose-600">{errors.email.message}</p>}
      </div>
      <PasswordInput label="Password" register={register("password")} error={errors.password?.message} />
      <div className="flex items-center justify-between gap-4 text-sm text-slate-600">
        <RememberMe checked={remember ?? false} onChange={rememberRegister.onChange} />
      </div>
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-3xl bg-slate-950 px-5 py-4 text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? "Creating account…" : "Create account"}
      </button>
    </motion.form>
  );
}
