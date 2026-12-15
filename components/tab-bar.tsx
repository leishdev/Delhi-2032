"use client";
// Docked tab bar: solid white, icon over label, the current tab in ink and bold.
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
      className="absolute inset-x-0 bottom-0 z-20 flex justify-around bg-surface px-2 pt-1.5 pb-[max(6px,var(--home-indicator,0px))]"
    >
      {tabs.map((t) => {
        const on = t.match(path);
        return (
          <Link
            key={t.href}
            href={t.href}
            aria-current={on ? "page" : undefined}
            className={`flex h-[52px] flex-1 flex-col items-center justify-center gap-0.5 text-[11px] leading-[13px] transition-colors duration-150 ease-[var(--ease)] ${
              on ? "font-semibold text-ink" : "font-medium text-ink-2"
            }`}
          >
            <Icon name={t.icon} size={24} />
            {t.label}
          </Link>
        );
      })}
    </nav>
  );
}
