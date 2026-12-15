// 01 Home (Figma 29:1426): hero, Find your sport, Plan your visit.
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Icon, type IconName } from "@/components/icons";
import { Photo } from "@/components/photo";
import { Pictogram } from "@/components/pictograms";
import { sportColor } from "@/components/ui";
import { photos, type PhotoKey } from "@/data/photos";
import { rupees, sportCards, sportNames } from "@/data/web";

export const metadata: Metadata = {
  title: { absolute: "Delhi 2032 · The Games come to Delhi" },
  description: "Seventeen days of sport across 28 venues, with step-free access at every one. Tickets from ₹500. Speculative concept, not affiliated with the IOC.",
};

const sportPhoto: Record<string, PhotoKey> = {
  athletics: "athleticsTrack", swimming: "swimming", badminton: "badminton", hockey: "hockey", wrestling: "wrestling",
};

const visit: { icon: IconName; title: string; body: string; photo: PhotoKey; href: string }[] = [
  { icon: "metro", title: "Getting around", body: "Free metro travel on match days with your ticket. Every venue is within 10 minutes of a station.", photo: "metro", href: "/app/map" },
  { icon: "access", title: "Accessible Games", body: "Step-free routes, accessible seating and audio description at every venue. Set your needs once in the app.", photo: "seats", href: "/accessibility" },
  { icon: "star", title: "Fan zones", body: "Big screens, food and music at India Gate and Nehru Park, free to enter every day of the Games.", photo: "indiaGate", href: "/schedule" },
];

const pad = "mx-auto max-w-[1440px] px-5 md:px-10 lg:px-20";
const btn = "t-headline inline-flex h-[52px] items-center justify-center rounded-full px-6 whitespace-nowrap transition-transform duration-150 ease-out active:scale-[0.98]";

export default function Home() {
  return (
    <>
      <section aria-labelledby="hero-h" className={`${pad} flex flex-col items-center gap-10 py-12 lg:flex-row lg:gap-16 lg:py-20`}>
        <div className="flex flex-1 flex-col items-start gap-6">
          <p className="t-headline text-ink-2">23 July – 8 August 2032</p>
          <h1 id="hero-h" className="t-web-display max-w-[620px]">The Games come to&nbsp;Delhi.</h1>
          <p className="t-web-body max-w-[520px] text-ink-2">
            Seventeen days of sport across 28 venues, with step-free access at every one. Tickets from ₹500.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/tickets" className={`${btn} bg-brand text-[var(--text-on-brand)]`}>Buy tickets</Link>
            <Link href="/schedule" className={`${btn} bg-sunken`}>See the schedule</Link>
          </div>
        </div>
        <div className="flex aspect-[560/520] w-full max-w-[560px] shrink-0 items-center justify-center rounded-[40px] bg-brand lg:w-[560px]">
          <Image src="/brand/emblem-olympic.svg" alt="Delhi 2032 emblem" width={221} height={300} priority className="h-[58%] w-auto" />
        </div>
      </section>

      <section id="sports" aria-labelledby="sports-h" className={`${pad} flex scroll-mt-24 flex-col gap-8 pt-10 pb-20`}>
        <div className="flex items-end justify-between gap-4">
          <h2 id="sports-h" className="t-web-h2">Find your sport</h2>
          <Link href="/schedule" className="t-headline inline-flex min-h-11 items-center text-live-ink hover:underline">All 32 sports</Link>
        </div>
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5 lg:gap-5">
          {sportCards.map(({ sport, from }) => (
            <li key={sport}>
              <Link
                href={`/schedule?sport=${sport}`}
                className="group flex h-full flex-col overflow-hidden rounded-[24px] bg-surface transition-transform duration-200 ease-out hover:-translate-y-0.5"
              >
                <span className="relative flex h-[150px] items-center justify-center md:h-[200px]" style={{ background: sportColor[sport], color: "var(--accent-brand)" }}>
                  <Photo photo={photos[sportPhoto[sport]]} sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 260px" decorative tint={sportColor[sport]} tintOpacity={0.78} className="absolute inset-0" />
                  <Pictogram sport={sport} className="relative size-[78px] md:size-[105px]" />
                </span>
                <span className="flex flex-col gap-1 px-5 pt-4 pb-5">
                  <span className="t-web-h3">{sportNames[sport]}</span>
                  <span className="t-subhead text-ink-2">From {rupees(from)}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="visit" aria-labelledby="visit-h" className={`${pad} flex scroll-mt-24 flex-col gap-8 pt-10 pb-24`}>
        <h2 id="visit-h" className="t-web-h2">Plan your visit</h2>
        <ul className="grid gap-5 md:grid-cols-3">
          {visit.map((v) => (
            <li key={v.title}>
              <Link href={v.href} className="flex h-full flex-col overflow-hidden rounded-[24px] bg-surface transition-transform duration-200 ease-out hover:-translate-y-0.5">
                <Photo photo={photos[v.photo]} sizes="(max-width: 768px) 100vw, 430px" decorative className="h-[160px]" />
                <span className="flex flex-col gap-4 p-7">
                  <span className="flex size-12 items-center justify-center rounded-[14px] bg-sunken">
                    <Icon name={v.icon} size={24} />
                  </span>
                  <span className="t-web-h3">{v.title}</span>
                  <span className="t-subhead text-ink-2">{v.body}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
