import Image from "next/image";
import Link from "next/link";
import { Photo } from "@/components/photo";
import { photos, type PhotoKey } from "@/data/photos";

export const metadata = { title: "Prototype hub" };

const experiences: { href: string; title: string; device: string; photo: PhotoKey }[] = [
  { href: "/app/welcome", title: "Fan app", device: "iPhone", photo: "indiaGate" },
  { href: "/athlete", title: "Athlete app", device: "iPhone", photo: "athleticsBlocks" },
  { href: "/watch", title: "Apple Watch", device: "Watch", photo: "athleticsRunner" },
  { href: "/coach", title: "Coach dashboard", device: "iPad", photo: "athleticsAerial" },
  { href: "/", title: "Website", device: "Desktop and mobile", photo: "seats" },
  { href: "/prototype/components", title: "Components", device: "Design system", photo: "athleticsTrack" },
];

export default function PrototypeHub() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-14 md:px-12 md:py-20">
      <Image src="/brand/emblem-olympic.svg" alt="Delhi 2032 emblem" width={44} height={60} priority className="h-[60px] w-auto" />
      <h1 className="t-web-display mt-8">Delhi 2032</h1>
      <p className="t-web-body mt-3 max-w-2xl text-ink-2">One Games for fans, athletes and coaches. Everything is clickable, and your choices are saved in this browser.</p>
      <ul className="stagger mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {experiences.map((e, i) => (
          <li key={e.title}>
            <Link href={e.href} className="press zoom-img flex h-full flex-col overflow-hidden rounded-[24px] bg-surface">
              <Photo photo={photos[e.photo]} sizes="(max-width: 640px) 100vw, 380px" decorative priority={i < 3} className="aspect-[16/10]" />
              <span className="flex flex-col gap-0.5 p-5">
                <span className="t-web-h3">{e.title}</span>
                <span className="t-body text-ink-2">{e.device}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <details className="t-footnote mt-16 text-ink-2">
        <summary className="t-subhead-strong min-h-11 cursor-pointer py-3 text-ink">Photo credits</summary>
        <p className="mb-2">Photos from Unsplash, used under the <a className="underline" href="https://unsplash.com/license">Unsplash licence</a>.</p>
        <ul className="grid gap-x-6 gap-y-1 sm:grid-cols-2">
          {Object.values(photos).map((p) => (
            <li key={p.id}>
              <a className="underline-offset-2 hover:underline" href={`https://unsplash.com/photos/${p.id}`}>{p.alt}</a>, {p.by}
            </li>
          ))}
        </ul>
      </details>
      <footer className="t-footnote mt-8 text-ink-2">Speculative concept, not affiliated with the IOC. Design by Leishemba Kanglei.</footer>
    </main>
  );
}
