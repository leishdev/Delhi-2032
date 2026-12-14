import type { Metadata } from "next";
import { Suspense } from "react";
import { AppShell } from "@/components/fan/shell";

export const metadata: Metadata = { title: "Athlete app" };

export default function AthleteLayout({ children }: { children: React.ReactNode }) {
  // The shell reads the pathname, so it renders on the client for not-yet-known dynamic segments.
  return (
    <Suspense>
      <AppShell app="athlete">{children}</AppShell>
    </Suspense>
  );
}
