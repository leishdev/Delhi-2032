"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

/** Website footer (Figma 25:138). The disclaimer is required on every page. */
export function SiteFooter() {
  const [hindi, setHindi] = useState(false);
  useEffect(() => {
    if (!hindi) return;
    const t = setTimeout(() => setHindi(false), 3000);
    return () => clearTimeout(t);
  }, [hindi]);

  const link = "t-footnote-strong inline-flex min-h-11 items-center hover:underline underline-offset-4";
  return (
    <footer className="bg-surface">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-4 px-5 py-8 md:flex-row md:items-center md:justify-between md:px-10 lg:px-20 lg:py-10">
        <p className="t-footnote text-ink-2">
          Delhi 2032 · speculative concept, not affiliated with the IOC ·{" "}
          <Link href="/prototype" className="underline underline-offset-2">All prototypes</Link>
        </p>
        <ul className="flex flex-wrap gap-x-7">
          <li><Link href="/accessibility" className={link}>Accessibility</Link></li>
          <li><a href="mailto:hello@delhi2032.example" className={link}>Contact</a></li>
          <li><Link href="/privacy" className={link}>Privacy</Link></li>
          <li>
            <button type="button" className={link} onClick={() => setHindi(true)} aria-describedby="hindi-note">
              <span lang="en">Hindi</span>
            </button>
          </li>
        </ul>
      </div>
      <p id="hindi-note" aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center">
        {hindi && (
          <span className="t-subhead-strong rounded-full bg-inverse px-4 py-2.5 text-white shadow-[0_8px_24px_rgba(26,20,13,0.18)]">
            <span lang="hi">हिन्दी संस्करण</span> is not part of this prototype yet
          </span>
        )}
      </p>
    </footer>
  );
}
