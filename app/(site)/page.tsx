// Home: a photo-led hero, the five sports as big photo cards, and three ways to plan a visit.
import type { Metadata } from "next";
import Link from "next/link";
import { Photo } from "@/components/photo";
import { SportTile } from "@/components/ui";
import { photos, type PhotoKey } from "@/data/photos";
import { rupees, sportCards, sportNames } from "@/data/web";

export const metadata: Metadata = {
  title: { absolute: "Delhi 2032 · The Games come to Delhi" },
  description: "Seventeen days of sport across 28 venues, with step-free access at every one. Tickets from ₹500. Speculative concept, not affiliated with the IOC.",
};

const sportPhoto: Record<string, PhotoKey> = {
  athletics: "athleticsTrack", swimming: "swimming", badminton: "badminton", hockey: "hockey", wrestling: "wrestling",
};

const visit: { title: string; body: string; photo: PhotoKey; href: string }[] = [
  { title: "Getting around", body: "Your ticket includes free metro travel on the day.", photo: "metro", href: "/app/map" },
  { title: "Accessible Games", body: "Step-free routes and accessible seats at every venue.", photo: "seats", href: "/accessibility" },
  { title: "Fan zones", body: "Big screens and food at India Gate, free every day.", photo: "indiaGate", href: "/schedule" },
];

const pad = "mx-auto max-w-[1440px] px-5 md:px-10 lg:px-20";
const btn = "press t-headline inline-flex h-14 items-center justify-center rounded-[16px] px-7 whitespace-nowrap";

export default function Home() {
  return (
    <>
      <section aria-labelledby="hero-h" className={`${pad} grid items-center gap-10 py-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:py-16`}>
        <div className="stagger flex flex-col items-start gap-6">
          <h1 id="hero-h" className="t-web-display max-w-[620px]">The Games come to Delhi</h1>
          <p className="t-web-body max-w-[520px] text-ink-2">
            Seventeen days of sport across 28 venues, 23 July to 8 August 2032. Tickets from ₹500.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/tickets" className={`${btn} bg-brand text-[var(--text-on-brand)]`}>Buy tickets</Link>
            <Link href="/schedule" className={`${btn} bg-sunken`}>See the schedule</Link>
          </div>
        </div>
        <Photo photo={photos.indiaGate} sizes="(max-width: 1024px) 100vw, 680px" priority className="settle-img aspect-[4/3] w-full rounded-[32px]" />
      </section>

      <section id="sports" aria-labelledby="sports-h" className={`${pad} flex scroll-mt-24 flex-col gap-8 pt-12 pb-16`}>
        <div className="flex items-center justify-between gap-4">
          <h2 id="sports-h" className="t-web-h2">Find your sport</h2>
          <Link href="/schedule" className="t-headline inline-flex min-h-11 items-center text-ink-2 hover:text-ink">All sports</Link>
        </div>
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5 lg:gap-5">
          {sportCards.map(({ sport, from }) => (
            <li key={sport} className="reveal">
              <Link href={`/schedule?sport=${sport}`} className="press zoom-img flex h-full flex-col overflow-hidden rounded-[24px] bg-surface">
                <Photo photo={photos[sportPhoto[sport]]} sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 260px" decorative className="aspect-[4/5]" />
                <span className="flex items-center gap-3 p-4">
                  <SportTile sport={sport} size={40} />
                  <span className="flex min-w-0 flex-col">
                    <span className="t-headline">{sportNames[sport]}</span>
                    <span className="t-subhead text-ink-2">From {rupees(from)}</span>
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="visit" aria-labelledby="visit-h" className={`${pad} flex scroll-mt-24 flex-col gap-8 pt-12 pb-24`}>
        <h2 id="visit-h" className="t-web-h2">Plan your visit</h2>
        <ul className="grid gap-5 md:grid-cols-3">
          {visit.map((v) => (
            <li key={v.title} className="reveal">
              <Link href={v.href} className="press zoom-img flex h-full flex-col overflow-hidden rounded-[24px] bg-surface">
                <Photo photo={photos[v.photo]} sizes="(max-width: 768px) 100vw, 430px" decorative className="aspect-[16/10]" />
                <span className="flex flex-col gap-1 p-6">
                  <span className="t-web-h3">{v.title}</span>
                  <span className="t-body text-ink-2">{v.body}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
