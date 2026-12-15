"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Icon } from "@/components/icons";

export const siteNav = [
  { href: "/schedule", label: "Schedule" },
  { href: "/#sports", label: "Sports" },
  { href: "/tickets", label: "Tickets" },
  { href: "/#visit", label: "Visit Delhi" },
  { href: "/paralympics", label: "Paralympics" },
];

const brandBtn =
  "press t-headline inline-flex h-11 items-center justify-center rounded-[12px] bg-brand px-5 text-[var(--text-on-brand)] whitespace-nowrap";

/** Website header: emblem, five links, search and Buy tickets. Collapses to a menu below 1024px. */
export function SiteHeader() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setOpen(false), 0);
    return () => clearTimeout(t);
  }, [path]);

  return (
    <header style={{ viewTransitionName: "site-header" }} className="sticky top-3 z-40 px-3 md:px-6">
      <div className="mx-auto max-w-[1360px] rounded-[22px] bg-surface shadow-[0_10px_30px_rgba(29,29,31,0.08),0_1px_3px_rgba(29,29,31,0.06)]">
      <div className="flex items-center justify-between gap-6 py-2 pr-2 pl-4 md:pl-5">
        <Link href="/" className="flex min-h-11 items-center gap-3 rounded-[12px]" aria-label="Delhi 2032 home">
          <Image src="/brand/emblem-olympic.svg" alt="" width={30} height={40} priority className="h-10 w-auto" />
          <span className="t-title-2 whitespace-nowrap">Delhi 2032</span>
        </Link>
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex gap-1 xl:gap-2">
            {siteNav.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  aria-current={path === n.href ? "page" : undefined}
                  className="t-subhead-strong inline-flex min-h-11 items-center rounded-[12px] px-3 whitespace-nowrap text-ink-2 transition-colors duration-200 ease-[var(--ease)] hover:bg-canvas hover:text-ink aria-[current=page]:bg-canvas aria-[current=page]:text-ink"
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2 lg:gap-5">
          <Link href="/schedule?search=1" aria-label="Search events" className="press flex size-11 items-center justify-center rounded-full hover:bg-canvas">
            <Icon name="search" size={22} />
          </Link>
          <Link href="/tickets" className={`${brandBtn} max-sm:hidden`}>Buy tickets</Link>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen((o) => !o)}
            className="press t-subhead-strong flex h-11 items-center rounded-[12px] bg-sunken px-4 lg:hidden"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
      {open && (
        <nav id="site-menu" aria-label="Main" className="rise px-4 pb-4 md:px-5 lg:hidden">
          <ul className="flex flex-col">
            {siteNav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} onClick={() => setOpen(false)} className="t-headline flex min-h-14 items-center">{n.label}</Link>
              </li>
            ))}
          </ul>
          <Link href="/tickets" onClick={() => setOpen(false)} className={`${brandBtn} mt-4 h-14! w-full sm:hidden`}>Buy tickets</Link>
        </nav>
      )}
      </div>
    </header>
  );
}
