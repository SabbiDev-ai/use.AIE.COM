"use client";

import { ReactNode } from "react";
import AuthGuard from "@/components/auth/AuthGuard";

export default function ProtectedRoute({ children }: { children: ReactNode }) {
  return <AuthGuard>{children}</AuthGuard>;
}
