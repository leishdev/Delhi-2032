import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Accessibility", description: "Step-free routes, accessible seating and audio description at every Delhi 2032 venue." };

const items = [
  ["Step-free routes", "Every venue has at least one step-free gate. Your ticket and the app show which one, and the walking route from the metro."],
  ["Accessible seating", "Wheelchair spaces in every sector, each with a free companion seat. Choose “Accessible seating” when you buy tickets."],
  ["Audio description", "Live audio description for every session, on the app or on headsets from the information desk."],
  ["Quiet rooms", "Every venue has a quiet room near the main concourse, open from gates-open until the last session ends."],
  ["Set it once", "Set your needs in the app’s Profile and we use them for directions, seats and reminders across the Games."],
];

export default function Accessibility() {
  return (
    <div className="mx-auto flex max-w-[960px] flex-col gap-8 px-5 pt-10 pb-24 md:px-10 lg:pt-16">
      <header className="flex flex-col gap-3">
        <h1 className="t-web-display">Accessible Games</h1>
        <p className="t-web-body text-ink-2">Delhi 2032 is designed so everyone can get to their seat, follow the action and get home.</p>
      </header>
      <ul className="flex flex-col overflow-hidden rounded-[24px] bg-surface">
        {items.map(([t, b], i) => (
          <li key={t} className={`flex flex-col gap-1 px-6 py-5 md:px-7 ${i < items.length - 1 ? "border-b border-subtle" : ""}`}>
            <h2 className="t-web-h3">{t}</h2>
            <p className="t-body text-ink-2">{b}</p>
          </li>
        ))}
      </ul>
      <section className="flex flex-col gap-2 rounded-[24px] bg-surface px-6 py-5 md:px-7">
        <h2 className="t-web-h3">This prototype</h2>
        <p className="t-body text-ink-2">
          Built to WCAG 2.2 AA: keyboard access with a visible focus ring, 44&nbsp;px touch targets, text contrast of at least 4.5:1, and reduced motion when your device asks for it.
          Something not working? <a className="underline" href="mailto:hello@delhi2032.example">Tell us</a>.
        </p>
      </section>
      <Link href="/tickets" className="t-headline inline-flex h-[52px] items-center self-start rounded-full bg-brand px-6 text-[var(--text-on-brand)]">Find accessible seats</Link>
    </div>
  );
}
