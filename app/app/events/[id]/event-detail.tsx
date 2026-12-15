"use client";
// Event: a full-width photo, the facts in one card, two actions at the bottom.
import Link from "next/link";
import { Icon, type IconName } from "@/components/icons";
import { Morph } from "@/components/motion";
import { Photo } from "@/components/photo";
import { Button, ButtonLink, IconButton } from "@/components/ui";
import { longDate, type GamesEvent } from "@/data/events";
import { eventPhoto } from "@/data/photos";
import { useBack } from "@/lib/back";
import { downloadIcs } from "@/lib/ics";

function InfoRow({ icon, value, href }: { icon: IconName; value: string; href: string }) {
  return (
    <li className="list-none">
      <Link href={href} className="press flex min-h-14 items-center gap-4 px-4 active:bg-canvas">
        <Icon name={icon} size={22} />
        <span className="t-body min-w-0 flex-1">{value}</span>
        <Icon name="chevron" size={18} className="text-ink-2" />
      </Link>
    </li>
  );
}

export function EventDetail({ event: e }: { event: GamesEvent }) {
  const back = useBack("/app/schedule");
  const t = e.ticket;
  const day = longDate(e.date).replace(",", "");
  return (
    <div className="flex min-h-full flex-col">
      <div className="bleed-top relative h-[300px] shrink-0" data-hero-dark>
        <Morph name={`event-${e.id}`}>
          <Photo photo={eventPhoto(e)} sizes="(max-width: 500px) 100vw, 402px" priority className="hero-drift absolute inset-0" />
        </Morph>
        <div className="absolute inset-x-4 top-[calc(var(--status-h)+4px)] flex justify-between">
          <IconButton icon="back" label="Back" onClick={back} />
          <IconButton icon="share" label="Share" onClick={() => navigator.share?.({ title: e.title, url: location.href }).catch(() => {})} />
        </div>
      </div>
      <div className="stagger relative flex flex-1 flex-col gap-5 bg-canvas px-4 pt-6 pb-6">
        <div className="flex flex-col gap-1 px-1">
          <h1 className="t-display-m">{e.title}</h1>
          <p className="t-body text-ink-2">
            {day}, {e.start}
            {e.end ? `–${e.end}` : ""}
          </p>
        </div>
        <ul className="flex flex-col overflow-hidden rounded-[24px] bg-surface py-2">
          <InfoRow icon="map" value={e.venue} href="/app/map" />
          {t && <InfoRow icon="ticket" value={`Gate ${t.gate}, Sector ${t.sector}, Row ${t.row}, Seat ${t.seat}`} href="/app/tickets" />}
          <InfoRow icon="access" value={e.accessibleEntry ?? "Step-free via the main gate"} href="/app/me" />
        </ul>
        {e.about && <p className="t-body px-1">{e.about}</p>}
      </div>
      <div className="sticky bottom-0 z-10 flex gap-2.5 bg-canvas px-4 pt-3 pb-[max(24px,var(--home-indicator))]">
        <Button kind="secondary" className="flex-1" onClick={() => downloadIcs(e)}>Add to calendar</Button>
        <ButtonLink href="/app/tickets" className="flex-1">{t ? "View ticket" : "Get tickets"}</ButtonLink>
      </div>
    </div>
  );
}
