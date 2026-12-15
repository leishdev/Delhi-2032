import type { Metadata } from "next";
import { Suspense } from "react";
import { IPadFrame } from "@/components/device-frames";
import { CoachShell } from "@/components/coach/shell";

export const metadata: Metadata = { title: { default: "Coach", template: "%s · Coach · Delhi 2032" } };

export default function CoachLayout({ children }: { children: React.ReactNode }) {
  return (
    <IPadFrame>
      <Suspense>
        <CoachShell>{children}</CoachShell>
      </Suspense>
    </IPadFrame>
  );
}
