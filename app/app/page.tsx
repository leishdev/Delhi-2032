// Today: the next event as one big card, then what is live and what is later.
import Link from "next/link";
import { Photo } from "@/components/photo";
import { Morph } from "@/components/motion";
import { ButtonLink, Card, EventRow, GroupedList, LivePill, Screen, Section } from "@/components/ui";
import { getEvent } from "@/data/events";
import { eventPhoto, photos, type PhotoDef } from "@/data/photos";

function LiveCard({ href, photo, title, detail, score }: { href: string; photo: PhotoDef; title: string; detail: string; score: string }) {
  return (
    <Link href={href} transitionTypes={["nav-forward"]} className="press zoom-img flex flex-col overflow-hidden rounded-[24px] bg-surface">
      <Photo photo={photo} sizes="(max-width: 500px) 50vw, 190px" decorative className="h-[112px]" />
      <span className="flex flex-col gap-1 p-4">
        <span className="t-headline line-clamp-2">{title}</span>
        <span className="t-subhead text-ink-2">{detail}</span>
        <span className="mt-1 flex items-center justify-between">
          <LivePill />
          <span className="t-headline tabular-nums">{score}</span>
        </span>
      </span>
    </Link>
  );
}

export default function Today() {
  const next = getEvent("mens-100m-final")!;
  return (
    <Screen>
      <header className="flex items-center justify-between">
        <h1 className="t-display-l">Today</h1>
        <Link href="/app/me" aria-label="Profile, Aarav Mehta" className="press flex size-11 items-center justify-center">
          <span className="t-headline flex size-11 items-center justify-center rounded-full bg-brand text-[var(--text-on-brand)]">A</span>
        </Link>
      </header>

      <Card as="article">
        <Link href={`/app/events/${next.id}`} transitionTypes={["nav-forward"]} tabIndex={-1} aria-hidden="true" className="block">
          <Morph name={`event-${next.id}`}>
            <Photo photo={eventPhoto(next)} sizes="(max-width: 500px) 100vw, 370px" priority className="h-[180px]" />
          </Morph>
        </Link>
        <div className="flex flex-col gap-5 p-5">
          <Link href={`/app/events/${next.id}`} transitionTypes={["nav-forward"]} className="flex flex-col gap-1">
            <h2 className="t-title-1">{next.title}</h2>
            <p className="t-subhead text-ink-2">{next.venueShort}, starts in 2 h 15 min</p>
          </Link>
          <dl className="grid grid-cols-3">
            {[
              [next.leaveBy, "Leave"],
              [next.gatesOpen, "Gates open"],
              [next.start, "Starts"],
            ].map(([v, l]) => (
              <div key={l} className="flex flex-col-reverse gap-0.5">
                <dt className="t-footnote text-ink-2">{l}</dt>
                <dd className="t-num-m">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="flex gap-2.5">
            <ButtonLink href="/app/map" kind="secondary" className="flex-1">Directions</ButtonLink>
            <ButtonLink href="/app/tickets" className="flex-1">Ticket</ButtonLink>
          </div>
        </div>
      </Card>

      <Section title="Live now" href="/app/schedule">
        <div className="grid grid-cols-2 gap-3">
          <LiveCard href="/app/results/mens-100m-final" photo={photos.hockey} title="India v Australia" detail="3rd quarter" score="2–1" />
          <LiveCard href="/app/results/mens-100m-final" photo={photos.swimming} title="Women's 200m freestyle" detail="Semi-final 2" score="1:56.20" />
        </div>
      </Section>

      <Section title="Later today">
        <GroupedList>
          <EventRow photo={eventPhoto({ id: "womens-400mh-semi", sport: "athletics" })} sport="athletics" title="Women's 400m hurdles" subtitle="Semi-final 1, JLN Stadium" trailing="20:10" href="/app/events/womens-400mh-semi" morph="event-womens-400mh-semi" />
        </GroupedList>
      </Section>
    </Screen>
  );
}
