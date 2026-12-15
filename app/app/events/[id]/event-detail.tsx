"use client";
import Link from "next/link";
import { Photo } from "@/components/photo";
import { eventPhoto } from "@/data/photos";
import { useBack } from "@/lib/back";
// 04 Event detail (Figma 29:1074)
import { Icon, type IconName } from "@/components/icons";
import { Pictogram } from "@/components/pictograms";
import { Button, ButtonLink, IconButton, sportColor } from "@/components/ui";
import { longDate, type GamesEvent } from "@/data/events";
import { downloadIcs } from "@/lib/ics";

function InfoRow({ icon, label, value, href }: { icon: IconName; label: string; value: string; href: string }) {
  return (
    <li className="list-none">
      <Link href={href} className="flex items-center gap-3.5 px-4 py-3.5">
        <Icon name={icon} size={22} />
        <span className="flex min-w-0 flex-1 flex-col gap-[2px]">
          <span className="t-footnote text-ink-2">{label}</span>
          <span className="t-subhead-strong">{value}</span>
        </span>
        <Icon name="chevron" size={18} className="text-ink-3" />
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
      <div className="bleed-top relative h-[300px] shrink-0" style={{ background: sportColor[e.sport] }} data-hero-dark>
        <Photo photo={eventPhoto(e)} sizes="(max-width: 500px) 100vw, 402px" priority tint={sportColor[e.sport]} tintOpacity={0.7} className="absolute inset-0" />
        <Pictogram sport={e.sport} className="absolute top-[72px] left-1/2 size-[200px] -translate-x-1/2 p-[12.5px] text-brand" />
        <div className="absolute inset-x-4 top-[calc(var(--status-h)+4px)] flex justify-between">
          <IconButton icon="back" label="Back" onClick={back} />
          <IconButton
            icon="share"
            label="Share"
            onClick={() => navigator.share?.({ title: e.title, url: location.href }).catch(() => {})}
          />
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-6 px-4 pt-5 pb-6">
        <div className="flex flex-col gap-1">
          <h1 className="t-display-m">{e.title}</h1>
          <p className="t-subhead text-ink-2">
            {day} · {e.start}
            {e.end ? ` – ${e.end}` : ""}
          </p>
        </div>
        <ul className="overflow-hidden rounded-[20px] bg-surface [&>*+*]:border-t [&>*+*]:border-subtle">
          <InfoRow icon="map" label="Venue" value={e.venue} href="/app/map" />
          {t && <InfoRow icon="gate" label="Your seat" value={`Gate ${t.gate} · Sector ${t.sector} · Row ${t.row} · Seat ${t.seat}`} href="/app/tickets" />}
          <InfoRow icon="access" label="Accessible entry" value={e.accessibleEntry ?? "Step-free via the main gate"} href="/app/me" />
        </ul>
        {(e.about || e.note) && (
          <section className="flex flex-col gap-2.5">
            <h2 className="t-title-2 px-1">About this event</h2>
            <p className="t-body">{e.about ?? `${e.note}. ${e.venue}.`}</p>
          </section>
        )}
      </div>
      <div className="sticky bottom-0 z-10 flex gap-2.5 bg-canvas px-4 pt-3 pb-[max(34px,var(--home-indicator))]">
        <Button kind="secondary" className="flex-1" onClick={() => downloadIcs(e)}>Add to calendar</Button>
        <ButtonLink href="/app/tickets" className="flex-1">{t ? "View ticket" : "Get tickets"}</ButtonLink>
      </div>
    </div>
  );
}
