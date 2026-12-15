"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { Icon, type IconName } from "@/components/icons";
import { PageTransition } from "@/components/motion";
import { recordNavigation } from "@/lib/back";

const nav: { href: string; label: string; icon: IconName; match: (p: string) => boolean }[] = [
  { href: "/coach", label: "Squad", icon: "person", match: (p) => p === "/coach" },
  { href: "/coach/schedule", label: "Schedule", icon: "calendar", match: (p) => p.startsWith("/coach/schedule") },
  { href: "/coach/athletes/rathore", label: "Live results", icon: "clock", match: (p) => p.startsWith("/coach/athletes") },
  { href: "/coach/entries", label: "Entries", icon: "star", match: (p) => p.startsWith("/coach/entries") },
  { href: "/coach/messages", label: "Messages", icon: "bell", match: (p) => p.startsWith("/coach/messages") },
];

/** iPad shell for /coach: fixed 260px sidebar (Figma 23:3) and a scrolling main column. */
export function CoachShell({ children }: { children: ReactNode }) {
  const path = usePathname();
  const active = nav.findIndex((n) => n.match(path));
  useEffect(() => {
    document.getElementById("coach-main")?.scrollTo(0, 0);
    recordNavigation(path);
  }, [path]);

  return (
    <div className="flex h-full bg-canvas narrow:flex-col">
      <nav aria-label="Coach" style={{ viewTransitionName: "coach-nav" }} className="m-3 mr-0 flex w-[248px] shrink-0 flex-col gap-1 rounded-[24px] bg-surface px-3 pt-6 pb-4 shadow-[0_10px_30px_rgba(29,29,31,0.08),0_1px_3px_rgba(29,29,31,0.06)] narrow:mx-2 narrow:mt-[max(8px,env(safe-area-inset-top))] narrow:mb-0 narrow:w-auto narrow:rounded-[22px] narrow:pt-1.5 narrow:flex-row narrow:items-center narrow:px-1.5 narrow:pb-1.5">
        <Link href="/prototype" className="mb-6 flex shrink-0 items-center gap-2.5 rounded-[12px] pl-2 narrow:hidden" aria-label="Delhi 2032, Team India Athletics. Back to the prototype hub">
          <Image src="/brand/emblem-olympic.svg" alt="" width={24} height={32} className="h-8 w-auto" />
          <span className="flex flex-col narrow:hidden">
            <span className="t-headline">Delhi 2032</span>
            <span className="t-footnote text-ink-2">Team India, Athletics</span>
          </span>
        </Link>
        <ul className="relative flex flex-col gap-1 narrow:w-full narrow:flex-row narrow:justify-around narrow:gap-0" style={{ ["--i" as string]: active }}>
          {active >= 0 && (
            <li
              aria-hidden="true"
              className="slider-thumb absolute inset-x-0 top-0 h-11 translate-y-[calc(var(--i)*48px)] rounded-[12px] bg-canvas narrow:inset-x-auto narrow:inset-y-0 narrow:left-0 narrow:h-auto narrow:w-1/5 narrow:translate-x-[calc(var(--i)*100%)] narrow:translate-y-0 narrow:rounded-[16px]"
            />
          )}
          {nav.map((n) => {
            const on = n.match(path);
            return (
              <li key={n.href} className="narrow:flex-1">
                <Link
                  href={n.href}
                  aria-current={on ? "page" : undefined}
                  className={`relative flex min-h-11 items-center gap-3 rounded-[12px] px-3 py-2.5 whitespace-nowrap narrow:min-h-[52px] narrow:flex-col narrow:justify-center narrow:gap-0.5 narrow:px-1 narrow:py-1 narrow:text-[11px] narrow:leading-[13px] transition-colors duration-150 ease-[var(--ease)] ${on ? "t-subhead-strong text-ink" : "t-subhead text-ink-2 hover:text-ink"}`}
                >
                  <Icon name={n.icon} size={20} />
                  {n.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <PageTransition name="coach-page">
        <main id="coach-main" className="relative min-w-0 flex-1 overflow-y-auto p-6 narrow:p-4 narrow:pb-[max(16px,env(safe-area-inset-bottom))]">
          <div className="stagger-2">{children}</div>
        </main>
      </PageTransition>
    </div>
  );
}
