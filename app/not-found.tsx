import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

/** Branded 404 for every part of the prototype (website, apps, watch, coach). */
export default function NotFound() {
  const btn = "press t-headline inline-flex h-14 items-center justify-center rounded-[16px] px-7 whitespace-nowrap";
  return (
    <main className="flex min-h-dvh flex-col bg-canvas">
      <div className="mx-auto flex w-full max-w-[960px] flex-1 flex-col items-start justify-center gap-6 px-5 py-16 md:px-10">
        <Image src="/brand/emblem-olympic.svg" alt="Delhi 2032" width={44} height={60} priority className="h-[60px] w-auto" />
        <h1 className="t-web-display">We can’t find that page</h1>
        <p className="t-web-body max-w-[560px] text-ink-2">
          The link may be old, or the page isn’t part of this prototype.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href="/" className={`${btn} bg-brand text-[var(--text-on-brand)]`}>Website home</Link>
          <Link href="/schedule" className={`${btn} bg-sunken`}>Schedule</Link>
          <Link href="/prototype" className={`${btn} bg-sunken`}>All prototypes</Link>
        </div>
      </div>
      <p className="t-footnote px-5 pb-8 text-center text-ink-2">Delhi 2032 is a speculative concept, not affiliated with the IOC.</p>
    </main>
  );
}
