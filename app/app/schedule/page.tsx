"use client";
// 03 Schedule (Figma 27:705)
import { useState } from "react";
import { DateStrip, EventRow, GroupedList, IconButton, Screen, Section, SegmentedControl } from "@/components/ui";
import { eventPhoto } from "@/data/photos";
import { events, scheduleDays, TODAY, type GamesEvent } from "@/data/events";

type Filter = "all" | "following" | "mine";
const parts = [
  { title: "Morning", test: (t: string) => t < "12:00" },
  { title: "Afternoon", test: (t: string) => t >= "12:00" && t < "18:00" },
  { title: "Evening", test: (t: string) => t >= "18:00" },
];

function subtitle(e: GamesEvent) {
  if (e.ticket) return `${e.venueShort ?? e.venue} · You have a ticket`;
  return e.note ? `${e.venue} · ${e.note}` : e.venue;
}

export default function Schedule() {
  const [day, setDay] = useState(TODAY);
  const [filter, setFilter] = useState<Filter>("following");
  const list = events
    .filter((e) => e.date === day && !(e.live && !e.end))
    .filter((e) => (filter === "following" ? e.following : filter === "mine" ? !!e.ticket : true))
    .sort((a, b) => a.start.localeCompare(b.start));

  return (
    <Screen gap={20}>
      <header className="flex items-center justify-between">
        <h1 className="t-display-l">Schedule</h1>
        <IconButton icon="search" label="Search the schedule" />
      </header>
      <DateStrip days={scheduleDays} value={day} onChange={setDay} />
      <SegmentedControl
        label="Filter events"
        value={filter}
        onChange={setFilter}
        options={[{ value: "all", label: "All events" }, { value: "following", label: "Following" }, { value: "mine", label: "My tickets" }]}
      />
      {parts.map((p) => {
        const rows = list.filter((e) => p.test(e.start));
        if (!rows.length) return null;
        return (
          <Section key={p.title} title={p.title}>
            <GroupedList>
              {rows.map((e) => (
                <EventRow key={e.id} photo={eventPhoto(e)} sport={e.sport} title={e.title} subtitle={subtitle(e)} trailing={e.start} href={`/app/events/${e.id}`} />
              ))}
            </GroupedList>
          </Section>
        );
      })}
      {!list.length && (
        <p className="t-subhead rounded-[20px] bg-surface px-4 py-6 text-center text-ink-2">
          {filter === "mine" ? "No tickets on this day." : "Nothing you follow on this day."}
        </p>
      )}
    </Screen>
  );
}
