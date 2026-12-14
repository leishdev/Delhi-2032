import type { GamesEvent } from "@/data/events";

// Delhi is UTC+5:30; build a floating-free UTC stamp.
function stamp(date: string, time: string) {
  const d = new Date(`${date}T${time}:00+05:30`);
  return d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

export function downloadIcs(e: GamesEvent) {
  const end = e.end ?? e.start;
  const body = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Delhi 2032 concept//EN",
    "BEGIN:VEVENT",
    `UID:${e.id}@delhi2032.example`,
    `DTSTAMP:${stamp("2032-07-01", "00:00")}`,
    `DTSTART:${stamp(e.date, e.start)}`,
    `DTEND:${stamp(e.date, end)}`,
    `SUMMARY:${e.title}`,
    `LOCATION:${e.venue}`,
    e.ticket ? `DESCRIPTION:Gate ${e.ticket.gate} · Sector ${e.ticket.sector} · Row ${e.ticket.row} · Seat ${e.ticket.seat}` : "",
    "END:VEVENT",
    "END:VCALENDAR",
  ]
    .filter(Boolean)
    .join("\r\n");
  const url = URL.createObjectURL(new Blob([body], { type: "text/calendar" }));
  const a = Object.assign(document.createElement("a"), { href: url, download: `${e.id}.ics` });
  a.click();
  URL.revokeObjectURL(url);
}
