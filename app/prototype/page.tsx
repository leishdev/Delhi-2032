import Image from "next/image";
import Link from "next/link";

export const metadata = { title: "Prototype hub" };

const experiences = [
  { href: "/app/welcome", title: "Fan app", sub: "iPhone · 8 screens" },
  { href: "/athlete", title: "Athlete app", sub: "iPhone · 4 screens" },
  { href: "/watch", title: "Apple Watch", sub: "6 screens" },
  { href: "/coach", title: "Coach dashboard", sub: "iPad · 2 screens" },
  { href: "/", title: "Website", sub: "Home, event and checkout" },
  { href: "/prototype/components", title: "Components", sub: "Shared UI from Figma" },
];

export default function PrototypeHub() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16 md:px-20">
      <Image src="/brand/emblem-olympic.svg" alt="Delhi 2032 emblem" width={64} height={64} priority />
      <h1 className="t-web-display mt-8">Delhi 2032 prototype</h1>
      <p className="t-web-body mt-4 text-ink-2">One product for fans, athletes and coaches.</p>
      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {experiences.map((e) => (
          <li key={e.href}>
            <Link
              href={e.href}
              className="block min-h-11 rounded-3xl bg-surface p-6 transition-colors duration-200 hover:bg-sunken"
            >
              <span className="t-web-h3 block">{e.title}</span>
              <span className="t-subhead block text-ink-2">{e.sub}</span>
            </Link>
          </li>
        ))}
      </ul>
      <footer className="t-footnote mt-16 text-ink-2">
        Speculative concept, not affiliated with the IOC. Design by Leishemba Kanglei.
      </footer>
    </main>
  );
}
