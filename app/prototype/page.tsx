import Image from "next/image";
import Link from "next/link";
import { photos } from "@/data/photos";

export const metadata = { title: "Prototype hub" };

type Experience = { href: string; title: string; device: string; about: string; ready: boolean };

const experiences: Experience[] = [
  { href: "/app/welcome", title: "Fan app", device: "iPhone · 8 screens", about: "Today, schedule, event, ticket, wayfinding, live results and profile.", ready: true },
  { href: "/athlete", title: "Athlete app", device: "iPhone · 5 screens", about: "My day, call-room countdown and checklist, travel and village.", ready: true },
  { href: "/watch", title: "Apple Watch", device: "6 screens", about: "Call room, bus, readiness, check-in, directions and live score.", ready: true },
  { href: "/prototype/components", title: "Components", device: "Shared UI", about: "Buttons, tiles, rows, toggles and tab bars from the Figma library.", ready: true },
  { href: "/coach", title: "Coach dashboard", device: "iPad · 2 screens + 3 extras", about: "Squad overview, athlete live view and debrief, schedule, entries and messages.", ready: true },
  { href: "/", title: "Website", device: "Responsive · 3 screens + 5 extras", about: "Home, event page and ticket checkout, plus schedule, tickets, Paralympics, accessibility and privacy.", ready: true },
];

export default function PrototypeHub() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-14 md:px-20 md:py-20">
      <Image src="/brand/emblem-olympic.svg" alt="Delhi 2032 emblem" width={64} height={64} priority />
      <h1 className="t-web-display mt-8">Delhi 2032 prototype</h1>
      <p className="t-web-body mt-4 max-w-2xl text-ink-2">
        One product for fans, athletes and coaches. Everything is clickable; settings you change are saved in this browser.
      </p>
      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {experiences.map((e) => (
          <li key={e.title}>
            {e.ready ? (
              <Link
                href={e.href}
                className="flex h-full min-h-11 flex-col gap-1 rounded-3xl bg-surface p-6 transition-[background-color,transform] duration-200 ease-out hover:bg-sunken active:scale-[0.99]"
              >
                <span className="t-web-h3">{e.title}</span>
                <span className="t-subhead-strong text-ink-2">{e.device}</span>
                <span className="t-subhead mt-2 text-ink-2">{e.about}</span>
              </Link>
            ) : (
              <div className="flex h-full flex-col gap-1 rounded-3xl border border-dashed border-subtle p-6" aria-disabled="true">
                <span className="t-web-h3 text-ink-2">{e.title}</span>
                <span className="t-subhead-strong text-ink-3">{e.device} · coming next</span>
                <span className="t-subhead mt-2 text-ink-3">{e.about}</span>
              </div>
            )}
          </li>
        ))}
      </ul>
      <details className="t-footnote mt-16 text-ink-2">
        <summary className="t-subhead-strong min-h-11 cursor-pointer py-3 text-ink">Photo credits</summary>
        <p className="mb-2">Photos from Unsplash, used under the <a className="underline" href="https://unsplash.com/license">Unsplash licence</a>.</p>
        <ul className="grid gap-x-6 gap-y-1 sm:grid-cols-2">
          {Object.values(photos).map((p) => (
            <li key={p.id}>
              <a className="underline-offset-2 hover:underline" href={`https://unsplash.com/photos/${p.id}`}>{p.alt}</a> · {p.by}
            </li>
          ))}
        </ul>
      </details>
      <footer className="t-footnote mt-8 text-ink-2">
        Speculative concept, not affiliated with the IOC. Design by Leishemba Kanglei.
      </footer>
    </main>
  );
}
