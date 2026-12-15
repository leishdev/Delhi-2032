"use client";
import { usePathname } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { PhoneFrame } from "@/components/device-frames";
import { athleteTabs, fanTabs, TabBar } from "@/components/tab-bar";
import { recordNavigation } from "@/lib/back";

/** Phone shell for /app and /athlete. Hides the tab bar on screens that have their own bottom actions. */
export function AppShell({ children, app }: { children: ReactNode; app: "fan" | "athlete" }) {
  const path = usePathname() ?? "";
  const bare = path === "/app/welcome" || path.startsWith("/app/events/");
  useEffect(() => {
    document.getElementById("screen-scroll")?.scrollTo(0, 0);
    recordNavigation(path);
  }, [path]);
  const tabs = app === "fan" ? fanTabs : athleteTabs;
  return (
    <PhoneFrame bare={bare} overlay={bare ? null : <TabBar tabs={tabs} label={app === "fan" ? "Fan app" : "Athlete app"} />}>
      {children}
    </PhoneFrame>
  );
}
