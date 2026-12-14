import type { Sport } from "@/components/pictograms";

export type Ticket = { gate: number; sector: number; row: number; seat: number };

export type GamesEvent = {
  id: string;
  sport: Sport;
  title: string;
  /** ISO date, Games run Tue 27 Jul – Sun 1 Aug 2032 */
  date: string;
  start: string;
  end?: string;
  venue: string;
  venueShort?: string;
  note?: string;
  gatesOpen?: string;
  leaveBy?: string;
  ticket?: Ticket;
  following?: boolean;
  about?: string;
  accessibleEntry?: string;
  live?: { score: string; period: string; clock?: string };
};

export const FAN_NAME = "Aarav Mehta";
/** The demo's "today" — Friday 30 July 2032. */
export const TODAY = "2032-07-30";

export const events: GamesEvent[] = [
  // Friday 30 July — exactly as in Figma (Today 27:706, Schedule 27:705)
  {
    id: "mens-100m-final", sport: "athletics", title: "Men's 100m Final", date: "2032-07-30", start: "19:30", end: "20:15",
    venue: "Jawaharlal Nehru Stadium", venueShort: "JLN Stadium", gatesOpen: "18:00", leaveBy: "17:40",
    ticket: { gate: 4, sector: 13, row: 8, seat: 3 }, following: true, accessibleEntry: "Step-free via Gate 4",
    about: "Eight finalists race for the title of fastest man at the Games, under lights at the national stadium.",
  },
  { id: "womens-marathon", sport: "athletics", title: "Women's marathon", date: "2032-07-30", start: "09:00", end: "11:45", venue: "Kartavya Path", following: true },
  {
    id: "mens-singles-qf", sport: "badminton", title: "Men's singles quarter-final", date: "2032-07-30", start: "10:30", end: "11:45",
    venue: "IG Arena", note: "India v Denmark", following: true,
  },
  { id: "womens-57kg-semis", sport: "wrestling", title: "Women's 57 kg semi-finals", date: "2032-07-30", start: "14:00", end: "15:30", venue: "KD Jadhav Hall", following: true },
  {
    id: "womens-200m-free-final", sport: "swimming", title: "Women's 200m freestyle final", date: "2032-07-30", start: "16:30", end: "16:50",
    venue: "SPM Aquatics Centre", following: true,
  },
  {
    id: "hockey-ind-aus", sport: "hockey", title: "India v Australia", date: "2032-07-30", start: "17:00", end: "18:30", venue: "Major Dhyan Chand Stadium",
    note: "Men's pool A", live: { score: "2–1", period: "3rd quarter", clock: "38:12" },
  },
  {
    id: "womens-200m-free-semi", sport: "swimming", title: "Women's 200m freestyle", date: "2032-07-30", start: "17:10", venue: "SPM Aquatics Centre",
    note: "Semi-final 2 · Lane 4", live: { score: "1:56.20", period: "Semi-final 2 · Lane 4" },
  },
  { id: "womens-400mh-semi", sport: "athletics", title: "Women's 400m hurdles", date: "2032-07-30", start: "20:10", end: "20:30", venue: "Jawaharlal Nehru Stadium", venueShort: "JLN Stadium", note: "Semi-final 1" },

  // Other days — illustrative content so the date strip has something to switch to
  { id: "mens-100m-heats", sport: "athletics", title: "Men's 100m heats", date: "2032-07-28", start: "10:00", venue: "Jawaharlal Nehru Stadium", venueShort: "JLN Stadium", following: true },
  { id: "hockey-ind-bel", sport: "hockey", title: "India v Belgium", date: "2032-07-27", start: "18:00", end: "19:30", venue: "Major Dhyan Chand Stadium", note: "Men's pool A", following: true, ticket: { gate: 2, sector: 5, row: 14, seat: 22 }, accessibleEntry: "Step-free via Gate 2" },
  { id: "womens-200m-free-heats", sport: "swimming", title: "Women's 200m freestyle heats", date: "2032-07-29", start: "10:30", venue: "SPM Aquatics Centre" },
  { id: "mens-100m-semis", sport: "athletics", title: "Men's 100m semi-finals", date: "2032-07-29", start: "20:30", venue: "Jawaharlal Nehru Stadium", venueShort: "JLN Stadium", following: true },
  { id: "womens-57kg-final", sport: "wrestling", title: "Women's 57 kg final", date: "2032-07-31", start: "19:00", end: "20:00", venue: "KD Jadhav Hall", following: true, ticket: { gate: 1, sector: 7, row: 3, seat: 11 }, accessibleEntry: "Step-free via Gate 1" },
  { id: "womens-singles-sf", sport: "badminton", title: "Women's singles semi-final", date: "2032-07-31", start: "11:00", venue: "IG Arena", note: "India v Korea", following: true },
  { id: "hockey-mens-qf", sport: "hockey", title: "Men's quarter-final", date: "2032-08-01", start: "17:30", venue: "Major Dhyan Chand Stadium", following: true },
  { id: "mens-marathon", sport: "athletics", title: "Men's marathon", date: "2032-08-01", start: "07:00", venue: "Kartavya Path" },
];

export const scheduleDays = [
  { id: "2032-07-27", day: "Tue", date: "27" },
  { id: "2032-07-28", day: "Wed", date: "28" },
  { id: "2032-07-29", day: "Thu", date: "29" },
  { id: "2032-07-30", day: "Fri", date: "30" },
  { id: "2032-07-31", day: "Sat", date: "31" },
  { id: "2032-08-01", day: "Sun", date: "1" },
];

export const getEvent = (id: string) => events.find((e) => e.id === id);
export const ticketedEvents = () => events.filter((e) => e.ticket).sort((a, b) => (a.id === "mens-100m-final" ? -1 : b.id === "mens-100m-final" ? 1 : 0));

export function longDate(iso: string) {
  return new Date(iso + "T12:00:00").toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
}
export function shortDate(iso: string) {
  return new Date(iso + "T12:00:00").toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "long" });
}
