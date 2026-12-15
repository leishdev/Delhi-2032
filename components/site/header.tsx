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
  "t-headline inline-flex h-11 items-center justify-center rounded-full bg-brand px-6 text-[var(--text-on-brand)] whitespace-nowrap transition-transform duration-150 ease-out active:scale-[0.98]";

/** Website header (Figma 25:7): emblem, five links, search and Buy tickets. Collapses to a menu below 1024px. */
export function SiteHeader() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setOpen(false), 0);
    return () => clearTimeout(t);
  }, [path]);

  return (
    <header className="sticky top-0 z-40 bg-surface">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-5 py-3 md:px-10 lg:px-20 lg:py-5">
        <Link href="/" className="flex min-h-11 items-center gap-3 rounded-[12px]" aria-label="Delhi 2032 home">
          <Image src="/brand/emblem-olympic.svg" alt="" width={30} height={40} priority className="h-10 w-auto" />
          <span className="t-title-2 whitespace-nowrap">Delhi 2032</span>
        </Link>
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex gap-6 xl:gap-9">
            {siteNav.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  aria-current={path === n.href ? "page" : undefined}
                  className="t-subhead-strong inline-flex whitespace-nowrap min-h-11 items-center underline-offset-[6px] decoration-2 hover:underline aria-[current=page]:underline"
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2 lg:gap-5">
          <Link href="/schedule?search=1" aria-label="Search events" className="flex size-11 items-center justify-center rounded-full hover:bg-canvas">
            <Icon name="search" size={22} />
          </Link>
          <Link href="/tickets" className={`${brandBtn} max-sm:hidden`}>Buy tickets</Link>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen((o) => !o)}
            className="t-subhead-strong flex h-11 items-center rounded-full bg-sunken px-4 lg:hidden"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
      {open && (
        <nav id="site-menu" aria-label="Main" className="border-t border-subtle bg-surface px-5 pb-5 md:px-10 lg:hidden">
          <ul className="flex flex-col">
            {siteNav.map((n) => (
              <li key={n.href} className="border-b border-subtle">
                <Link href={n.href} onClick={() => setOpen(false)} className="t-headline flex min-h-14 items-center">{n.label}</Link>
              </li>
            ))}
          </ul>
          <Link href="/tickets" onClick={() => setOpen(false)} className={`${brandBtn} mt-4 h-[52px]! w-full sm:hidden`}>Buy tickets</Link>
        </nav>
      )}
    </header>
  );
}
