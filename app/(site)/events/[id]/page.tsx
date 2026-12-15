// Event: a big photo, the facts, the seating plan and the ticket panel.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Icon, type IconName } from "@/components/icons";
import { Morph } from "@/components/motion";
import { Photo } from "@/components/photo";
import { SportTile } from "@/components/ui";
import { eventPhoto } from "@/data/photos";
import { Booking } from "@/components/site/booking";
import { events, getEvent } from "@/data/events";
import { categories, gatesOpen, tagline, venueInfo } from "@/data/web";

export function generateStaticParams() {
  return events.map((e) => ({ id: e.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const e = getEvent((await params).id);
  return e ? { title: `${e.title} tickets`, description: tagline(e) } : { title: "Event" };
}

const day = (iso: string, o: Intl.DateTimeFormatOptions) => new Date(iso + "T12:00:00").toLocaleDateString("en-GB", o);

export default async function EventPage({ params }: { params: Promise<{ id: string }> }) {
  const e = getEvent((await params).id);
  if (!e) notFound();
  const v = venueInfo(e.venue);
  const rows: { icon: IconName; label: string; value: string }[] = [
    { icon: "calendar", label: "Date and time", value: `${day(e.date, { weekday: "long", day: "numeric", month: "long", year: "numeric" }).replace(",", "")}, ${e.start}${e.end ? `–${e.end}` : ""}` },
    { icon: "map", label: "Venue", value: `${v.address}, ${v.metro}` },
    { icon: "access", label: "Accessibility", value: `Step-free entry at ${v.gate}, wheelchair spaces in every sector` },
    { icon: "clock", label: "Gates open", value: `Gates open at ${gatesOpen(e)}` },
  ];
  const oval = e.sport === "athletics";

  const details = (
    <>
      <Morph name={`web-event-${e.id}`}>
        <Photo photo={eventPhoto(e)} sizes="(max-width: 1024px) 100vw, 860px" priority className="aspect-[16/9] w-full rounded-[32px]" />
      </Morph>
      <div className="flex items-start gap-5">
        <SportTile sport={e.sport} size={64} className="mt-1 max-md:hidden" />
        <div className="flex flex-col gap-2">
          <h1 className="t-web-display">{e.title}</h1>
          <p className="t-web-body text-ink-2">{tagline(e)}</p>
        </div>
      </div>
      <ul className="flex flex-col rounded-[24px] bg-surface py-3" aria-label="Event details">
        {rows.map((r) => (
          <li key={r.label} className="flex items-center gap-5 px-5 py-3 md:px-7">
            <Icon name={r.icon} size={24} className="shrink-0" />
            <p className="t-body"><span className="sr-only">{r.label}: </span>{r.value}</p>
          </li>
        ))}
      </ul>
    </>
  );

  return (
    <div className="mx-auto max-w-[1440px] px-5 pt-8 pb-24 md:px-10 lg:px-20 lg:pt-12">
      <Booking
        eventId={e.id}
        details={details}
        categories={categories(e)}
        oval={oval}
        field={e.sport === "athletics" ? "#9f383f" : e.sport === "swimming" ? "#3c84c4" : e.sport === "hockey" ? "#2f6db5" : e.sport === "badminton" ? "#2f7d4f" : "#c8463c"}
        metroDay={day(e.date, { day: "numeric", month: "long" })}
      />
    </div>
  );
}
