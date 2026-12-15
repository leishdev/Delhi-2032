// 02 Today (Figma 27:706)
import Link from "next/link";
import { ButtonLink, EventRow, GroupedList, Screen, Section, SportTile } from "@/components/ui";
import { getEvent } from "@/data/events";
import { Photo } from "@/components/photo";
import { eventPhoto, photos } from "@/data/photos";

export default function Today() {
  const next = getEvent("mens-100m-final")!;
  return (
    <Screen>
      <header className="flex items-center justify-between">
        <div>
          <p className="t-subhead text-ink-2">Friday, 30 July</p>
          <h1 className="t-display-l">Today</h1>
        </div>
        <Link href="/app/me" aria-label="Profile, Aarav Mehta" className="t-headline flex size-11 items-center justify-center">
          <span className="flex size-10 items-center justify-center rounded-full bg-brand text-[var(--text-on-brand)]">A</span>
        </Link>
      </header>

      <Section title="Next up">
        <article className="flex flex-col gap-[18px] overflow-hidden rounded-[24px] bg-surface p-4">
          <Photo photo={photos.stadiumNight} sizes="(max-width: 500px) 100vw, 402px" priority className="-mx-4 -mt-4 h-[136px]" />
          <Link href={`/app/events/${next.id}`} className="flex items-center gap-3">
            <SportTile sport={next.sport} size={48} />
            <span className="flex flex-col gap-[2px]">
              <span className="t-headline">{next.title}</span>
              <span className="t-footnote text-ink-2">{next.venueShort} · Starts in 2 h 15 min</span>
            </span>
          </Link>
          <dl className="flex rounded-[16px] bg-canvas py-3">
            {[
              [next.leaveBy, "Leave"],
              [next.gatesOpen, "Gates open"],
              [next.start, "Starts"],
            ].map(([v, l]) => (
              <div key={l} className="flex flex-1 flex-col-reverse items-center gap-[2px]">
                <dt className="t-footnote text-ink-2">{l}</dt>
                <dd className="t-num-m">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="flex gap-2.5">
            <ButtonLink href="/app/map" kind="secondary" className="flex-1">Directions</ButtonLink>
            <ButtonLink href="/app/tickets" className="flex-1">Ticket</ButtonLink>
          </div>
        </article>
      </Section>

      <Section title="Live now" href="/app/schedule">
        <GroupedList>
          <EventRow photo={photos.hockey} sport="hockey" title="India v Australia" subtitle="Men's pool A · 3rd quarter" trailing="2–1" href="/app/results/mens-100m-final" />
          <EventRow photo={photos.swimming} sport="swimming" title="Women's 200m freestyle" subtitle="Semi-final 2 · Lane 4" trailing="1:56.20" href="/app/results/mens-100m-final" />
        </GroupedList>
      </Section>

      <Section title="Later today">
        <GroupedList>
          <EventRow photo={eventPhoto({ id: "womens-400mh-semi", sport: "athletics" })} sport="athletics" title="Women's 400m hurdles" subtitle="Semi-final 1 · JLN Stadium" trailing="20:10" href="/app/events/womens-400mh-semi" />
        </GroupedList>
      </Section>
    </Screen>
  );
}
