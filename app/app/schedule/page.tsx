"use client";
// Schedule: pick a day, pick a filter, one list in time order.
import { useState } from "react";
import { DateStrip, EventRow, GroupedList, IconButton, Screen, SegmentedControl } from "@/components/ui";
import { eventPhoto } from "@/data/photos";
import { events, scheduleDays, TODAY, type GamesEvent } from "@/data/events";

type Filter = "all" | "following" | "mine";

function subtitle(e: GamesEvent) {
  if (e.ticket) return "You have a ticket";
  return e.venueShort ?? e.venue;
}

export default function Schedule() {
  const [day, setDay] = useState(TODAY);
  const [filter, setFilter] = useState<Filter>("following");
  const list = events
    .filter((e) => e.date === day && !(e.live && !e.end))
    .filter((e) => (filter === "following" ? e.following : filter === "mine" ? !!e.ticket : true))
    .sort((a, b) => a.start.localeCompare(b.start));

  return (
    <Screen gap={16}>
      <header className="flex items-center justify-between">
        <h1 className="t-display-l">Schedule</h1>
        <IconButton icon="search" label="Search the schedule" />
      </header>
      <DateStrip days={scheduleDays} value={day} onChange={setDay} />
      <SegmentedControl
        label="Filter events"
        value={filter}
        onChange={setFilter}
        options={[{ value: "all", label: "All" }, { value: "following", label: "Following" }, { value: "mine", label: "My tickets" }]}
      />
      {list.length ? (
        <GroupedList key={`${day}-${filter}`} className="stagger">
          {list.map((e) => (
            <EventRow key={e.id} photo={eventPhoto(e)} sport={e.sport} title={e.title} subtitle={subtitle(e)} trailing={e.start} href={`/app/events/${e.id}`} morph={`event-${e.id}`} />
          ))}
        </GroupedList>
      ) : (
        <p className="t-body rise rounded-[24px] bg-surface px-5 py-8 text-center text-ink-2">
          {filter === "mine" ? "No tickets on this day" : "Nothing you follow on this day"}
        </p>
      )}
    </Screen>
  );
}
