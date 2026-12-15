"use client";
// Floating tab bar: a solid white card above the home indicator; a highlight slides to the current tab.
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
  const active = tabs.findIndex((t) => t.match(path));
  return (
    <nav
      aria-label={label}
      style={{ viewTransitionName: "app-nav" }}
      className="absolute inset-x-3 bottom-[max(12px,calc(var(--home-indicator,0px)-6px))] z-20 rounded-[26px] bg-surface p-1.5 shadow-[0_10px_30px_rgba(29,29,31,0.12),0_1px_3px_rgba(29,29,31,0.08)]"
    >
      <div className="relative flex">
        {active >= 0 && (
          <span
            aria-hidden="true"
            className="slider-thumb absolute inset-y-0 left-0 rounded-[20px] bg-canvas"
            style={{ width: `${100 / tabs.length}%`, transform: `translateX(${active * 100}%)` }}
          />
        )}
        {tabs.map((t, i) => {
          const on = i === active;
          return (
            <Link
              key={t.href}
              href={t.href}
              aria-current={on ? "page" : undefined}
              className={`relative flex h-[52px] flex-1 flex-col items-center justify-center gap-0.5 text-[11px] leading-[13px] transition-colors duration-200 ease-[var(--ease)] ${
                on ? "font-semibold text-ink" : "font-medium text-ink-2"
              }`}
            >
              <span key={on ? "on" : "off"} className={on ? "pop" : ""}>
                <Icon name={t.icon} size={24} />
              </span>
              {t.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
