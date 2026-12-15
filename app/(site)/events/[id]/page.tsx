// 02 Event (Figma 29:1427): breadcrumb, title, details, seating plan and the ticket panel.
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon, type IconName } from "@/components/icons";
import { SportTile } from "@/components/ui";
import { Booking } from "@/components/site/booking";
import { events, getEvent } from "@/data/events";
import { categories, gatesOpen, sportNames, tagline, venueInfo } from "@/data/web";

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
    { icon: "calendar", label: "Date and time", value: `${day(e.date, { weekday: "long", day: "numeric", month: "long", year: "numeric" }).replace(",", "")} · ${e.start}${e.end ? ` – ${e.end}` : ""}` },
    { icon: "map", label: "Venue", value: `${v.address} · ${v.metro}` },
    { icon: "access", label: "Accessibility", value: `Step-free entry at ${v.gate}, wheelchair spaces in every sector, audio description` },
    { icon: "clock", label: "Gates open", value: `${gatesOpen(e)}, allow 30 minutes for security` },
  ];
  const oval = e.sport === "athletics";

  const details = (
    <>
      <nav aria-label="Breadcrumb">
        <ol className="t-subhead flex items-center gap-2 text-ink-2">
          <li><Link href={`/schedule?sport=${e.sport}`} className="inline-flex min-h-11 items-center hover:underline">{sportNames[e.sport]}</Link></li>
          <li aria-hidden="true"><Icon name="chevron" size={14} /></li>
          <li><Link href={`/schedule?day=${e.date}`} className="inline-flex min-h-11 items-center hover:underline">{day(e.date, { weekday: "long", day: "numeric", month: "long" }).replace(",", "")}</Link></li>
        </ol>
      </nav>
      <div className="-mt-4 flex flex-col gap-5 md:flex-row md:items-center md:gap-6">
        <SportTile sport={e.sport} size={112} className="max-md:hidden" />
        <SportTile sport={e.sport} size={72} className="md:hidden" />
        <div className="flex flex-col gap-1.5">
          <h1 className="t-web-display">{e.title}</h1>
          <p className="t-web-body text-ink-2">{tagline(e)}</p>
        </div>
      </div>
      <ul className="flex flex-col overflow-hidden rounded-[24px] bg-surface" aria-label="Event details">
        {rows.map((r, i) => (
          <li key={r.label} className={`flex items-center gap-5 px-5 py-5 md:px-7 ${i < rows.length - 1 ? "border-b border-subtle" : ""}`}>
            <Icon name={r.icon} size={24} className="shrink-0" />
            <div className="flex min-w-0 flex-col gap-[2px]">
              <p className="t-subhead text-ink-2">{r.label}</p>
              <p className="t-headline">{r.value}</p>
            </div>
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
