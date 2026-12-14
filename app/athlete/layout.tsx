import { PhoneFrame } from "@/components/device-frames";
import { athleteTabs, TabBar } from "@/components/tab-bar";

export const metadata = { title: "Athlete app" };

export default function AthleteLayout({ children }: { children: React.ReactNode }) {
  return <PhoneFrame overlay={<TabBar tabs={athleteTabs} label="Athlete app" />}>{children}</PhoneFrame>;
}
