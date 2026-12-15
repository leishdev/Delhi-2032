"use client";
// Website schedule and tickets list (not in Figma): filters by sport, day and search, links to each event page.
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef } from "react";
import { Icon } from "@/components/icons";
import type { Sport } from "@/components/pictograms";
import { Photo } from "@/components/photo";
import { SportTile } from "@/components/ui";
import { scheduleDays } from "@/data/events";
import { eventPhoto } from "@/data/photos";
import { fromPrice, rupees, sportNames, webEvents } from "@/data/web";

const chip = "t-subhead-strong inline-flex min-h-11 items-center rounded-full px-4 transition-colors duration-150 ease-out";

type Mode = "schedule" | "tickets";

/** Interactive list: reads filters from the URL. */
export function EventList({ mode }: { mode: Mode }) {
  const params = useSearchParams();
  const router = useRouter();
  const search = useRef<HTMLInputElement>(null);
  const sport = params.get("sport") as Sport | null;
  const day = params.get("day");
  const q = params.get("q") ?? "";

  useEffect(() => {
    if (params.get("search")) search.current?.focus();
  }, [params]);

  const setParam = (k: string, v: string | null) => {
    const p = new URLSearchParams(params.toString());
    p.delete("search");
    if (v) p.set(k, v);
    else p.delete(k);
    router.replace(`?${p.toString()}`, { scroll: false });
  };

  return <EventListView mode={mode} sport={sport} day={day} q={q} setParam={setParam} searchRef={search} onClear={() => router.replace("?", { scroll: false })} />;
}

/** First paint before the URL is read (Suspense fallback): the unfiltered list, same layout, so nothing shifts. */
export function EventListStatic({ mode }: { mode: Mode }) {
  return <EventListView mode={mode} sport={null} day={null} q="" />;
}

function EventListView({ mode, sport, day, q, setParam = () => {}, searchRef, onClear }: {
  mode: Mode; sport: Sport | null; day: string | null; q: string;
  setParam?: (k: string, v: string | null) => void; searchRef?: React.RefObject<HTMLInputElement | null>; onClear?: () => void;
}) {
  const list = useMemo(
    () =>
      webEvents().filter(
        (e) =>
          (!sport || e.sport === sport) &&
          (!day || e.date === day) &&
          (!q || `${e.title} ${e.venue} ${e.note ?? ""} ${sportNames[e.sport]}`.toLowerCase().includes(q.toLowerCase())),
      ),
    [sport, day, q],
  );
  const days = scheduleDays.filter((d) => list.some((e) => e.date === d.id));

  return (
    <div className="flex flex-col gap-6">
      <label className="flex h-[52px] max-w-[560px] items-center gap-3 rounded-full bg-surface px-5 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-ink">
        <Icon name="search" size={20} className="text-ink-2" />
        <span className="sr-only">Search events</span>
        <input
          ref={searchRef}
          type="search"
          defaultValue={q}
          placeholder="Search events, venues or sports"
          onChange={(ev) => setParam("q", ev.target.value || null)}
          className="t-body h-full flex-1 bg-transparent outline-none placeholder:text-ink-2"
        />
      </label>
      <div className="flex flex-col gap-3">
        <div role="group" aria-label="Sport" className="flex flex-wrap gap-2">
          <button type="button" aria-pressed={!sport} onClick={() => setParam("sport", null)} className={`${chip} ${!sport ? "bg-inverse text-white" : "bg-surface"}`}>All sports</button>
          {(Object.keys(sportNames) as Sport[]).map((s) => (
            <button key={s} type="button" aria-pressed={sport === s} onClick={() => setParam("sport", sport === s ? null : s)} className={`${chip} ${sport === s ? "bg-inverse text-white" : "bg-surface"}`}>
              {sportNames[s]}
            </button>
          ))}
        </div>
        <div role="group" aria-label="Day" className="flex flex-wrap gap-2">
          <button type="button" aria-pressed={!day} onClick={() => setParam("day", null)} className={`${chip} ${!day ? "bg-inverse text-white" : "bg-surface"}`}>All days</button>
          {scheduleDays.map((d) => (
            <button key={d.id} type="button" aria-pressed={day === d.id} onClick={() => setParam("day", day === d.id ? null : d.id)} className={`${chip} ${day === d.id ? "bg-inverse text-white" : "bg-surface"}`}>
              {d.day} {d.date}
            </button>
          ))}
        </div>
      </div>
      <p className="t-subhead text-ink-2" aria-live="polite">{list.length} {list.length === 1 ? "event" : "events"}</p>
      {days.map((d) => (
        <section key={d.id} aria-labelledby={`d-${d.id}`} className="flex flex-col gap-3">
          <h2 id={`d-${d.id}`} className="t-web-h3">
            {new Date(d.id + "T12:00:00").toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })}
          </h2>
          <ul className="flex flex-col overflow-hidden rounded-[24px] bg-surface">
            {list.filter((e) => e.date === d.id).map((e, i, a) => (
              <li key={e.id} className={i < a.length - 1 ? "border-b border-subtle" : ""}>
                <Link href={`/events/${e.id}`} className="flex min-h-[84px] items-center gap-4 px-4 py-3 transition-colors duration-150 ease-out hover:bg-canvas md:px-6">
                  <span className="t-headline w-12 shrink-0 tabular-nums">{e.start}</span>
                  <span className="relative shrink-0 max-sm:hidden">
                    <Photo photo={eventPhoto(e)} sizes="64px" decorative className="size-14 rounded-[14px]" />
                    <span className="absolute -right-1.5 -bottom-1.5 flex rounded-[6px] ring-2 ring-white"><SportTile sport={e.sport} size={24} /></span>
                  </span>
                  <SportTile sport={e.sport} size={44} className="sm:hidden" />
                  <span className="flex min-w-0 flex-1 flex-col gap-[2px]">
                    <span className="t-headline">{e.title}</span>
                    <span className="t-subhead text-ink-2">{[e.note, e.venue].filter(Boolean).join(" · ")}</span>
                  </span>
                  {mode === "tickets" ? (
                    <span className="flex shrink-0 flex-col items-end gap-1">
                      <span className="t-footnote text-ink-2">From</span>
                      <span className="t-headline">{rupees(fromPrice(e))}</span>
                    </span>
                  ) : (
                    <Icon name="chevron" size={20} className="shrink-0 text-ink-2" />
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
      {list.length === 0 && (
        <div className="flex flex-col items-start gap-3 rounded-[24px] bg-surface p-6">
          <p className="t-headline">No events match.</p>
          <button type="button" onClick={onClear} className={`${chip} bg-sunken`}>Clear filters</button>
        </div>
      )}
    </div>
  );
}
