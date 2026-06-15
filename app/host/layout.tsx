import type { Metadata } from "next";
import { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Host area",
};

export default function HostLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
