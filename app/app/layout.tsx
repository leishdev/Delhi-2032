import { PhoneFrame } from "@/components/device-frames";
import { fanTabs, TabBar } from "@/components/tab-bar";

export const metadata = { title: "Fan app" };

export default function FanLayout({ children }: { children: React.ReactNode }) {
  return <PhoneFrame overlay={<TabBar tabs={fanTabs} label="Fan app" />}>{children}</PhoneFrame>;
}
