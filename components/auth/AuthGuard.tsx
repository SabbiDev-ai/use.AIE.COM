"use client";

import { ReactNode, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/auth/AuthContext";

type AuthGuardProps = {
  children: ReactNode;
  role?: "user" | "host";
  redirectTo?: string;
};

export default function AuthGuard({ children, role, redirectTo = "/login" }: AuthGuardProps) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading) {
      if (!user) {
        router.replace(redirectTo);
      } else if (role && user.role !== role) {
        router.replace(user.role === "host" ? "/host/login" : "/login");
      }
    }
  }, [loading, user, role, redirectTo, router]);

  if (loading || !user || (role && user.role !== role)) {
    return (
      <div className="flex min-h-[calc(100vh-6rem)] items-center justify-center px-4 py-10">
        <div className="animate-pulse rounded-3xl bg-slate-100 p-10 text-center text-slate-500 shadow-sm">Checking access...</div>
      </div>
    );
  }

  return <>{children}</>;
}
