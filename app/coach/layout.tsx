import { IPadFrame } from "@/components/device-frames";

export const metadata = { title: "Coach" };

export default function CoachLayout({ children }: { children: React.ReactNode }) {
  return <IPadFrame>{children}</IPadFrame>;
}
