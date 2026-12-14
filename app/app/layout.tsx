import type { Metadata } from "next";
import { Suspense } from "react";
import { AppShell } from "@/components/fan/shell";

export const metadata: Metadata = { title: "Fan app" };

export default function FanLayout({ children }: { children: React.ReactNode }) {
  // The shell reads the pathname, so it renders on the client for not-yet-known dynamic segments.
  return (
    <Suspense>
      <AppShell app="fan">{children}</AppShell>
    </Suspense>
  );
}
