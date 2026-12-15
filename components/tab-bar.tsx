"use client";
// Floating tab bar (fan 4:268, athlete 20:807): 370×64, white 86% + blur 24, active = red on sunken pill.
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon, type IconName } from "./icons";

type Tab = { href: string; label: string; icon: IconName; match: (p: string) => boolean };

export const fanTabs: Tab[] = [
  { href: "/app", label: "Today", icon: "home", match: (p) => p === "/app" || p.startsWith("/app/results") },
  { href: "/app/schedule", label: "Schedule", icon: "calendar", match: (p) => p.startsWith("/app/schedule") || p.startsWith("/app/events") },
  { href: "/app/tickets", label: "Tickets", icon: "ticket", match: (p) => p.startsWith("/app/tickets") },
  { href: "/app/map", label: "Map", icon: "map", match: (p) => p.startsWith("/app/map") },
  { href: "/app/me", label: "Me", icon: "person", match: (p) => p.startsWith("/app/me") },
];

export const athleteTabs: Tab[] = [
  { href: "/athlete", label: "Today", icon: "home", match: (p) => p === "/athlete" },
  { href: "/athlete/competition", label: "Events", icon: "calendar", match: (p) => p.startsWith("/athlete/competition") },
  { href: "/athlete/travel", label: "Travel", icon: "metro", match: (p) => p.startsWith("/athlete/travel") },
  { href: "/athlete/village", label: "Village", icon: "gate", match: (p) => p.startsWith("/athlete/village") },
  { href: "/athlete/me", label: "Me", icon: "person", match: (p) => p.startsWith("/athlete/me") },
];

export function TabBar({ tabs, label }: { tabs: Tab[]; label: string }) {
  const path = usePathname() ?? "";
  return (
    <nav
      aria-label={label}
      className="absolute inset-x-4 bottom-[calc(8px+var(--home-indicator,0px))] z-20 mx-auto flex h-16 max-w-[370px] items-center justify-between rounded-full border border-white/90 bg-white/86 px-1.5 shadow-[0_8px_14px_rgba(26,20,13,0.12)] backdrop-blur-[24px]"
    >
      {tabs.map((t) => {
        const on = t.match(path);
        return (
          <Link
            key={t.href}
            href={t.href}
            aria-current={on ? "page" : undefined}
            className={`flex h-[52px] w-[68px] flex-col items-center justify-center gap-[2px] rounded-full text-[12px] leading-4 transition-colors duration-200 ease-out ${
              on ? "bg-sunken font-semibold text-live-ink" : "font-medium text-ink"
            }`}
          >
            <Icon name={t.icon} />
            {t.label}
          </Link>
        );
      })}
    </nav>
  );
}
