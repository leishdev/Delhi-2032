// Athlete mock data (brief §8). Times are IST (+05:30) on Friday 30 July 2032.
// The athlete is fictional; the name matches the designs and the results data.

export const ATHLETE = {
  id: "a-rathore",
  name: "A. Rathore",
  initials: "AR",
  team: "Team India",
  event: "Men's 100m Final",
  eventId: "mens-100m-final",
  lane: 6,
  bib: 2147,
  venue: "JLN Stadium",
  race: "19:30",
};

/** The prototype's "now": the Competition screen in Figma shows 3 h 40 min until the call room opens at 18:55. */
export const MOCK_NOW = "2032-07-30T15:15:00+05:30";
/** The watch screens are a later moment in the same day (W1 shows 18:41, 14 min before the call room). */
export const WATCH_NOW = "2032-07-30T18:41:00+05:30";

export const callRoom = {
  name: "Call room 2",
  opens: "2032-07-30T18:55:00+05:30",
  window: "18:55 – 19:15",
};

/** Timeline on the My day card. */
export const dayTimeline = [
  { time: "16:15", label: "Bus" },
  { time: "18:00", label: "Warm-up" },
  { time: "18:55", label: "Call room" },
  { time: "19:30", label: "Race" },
];

export const daySchedule = [
  { time: "13:00", title: "Lunch", place: "Village dining hall", done: true },
  { time: "15:00", title: "Physio", place: "Team India medical centre" },
  { time: "16:15", title: "Bus to JLN Stadium", place: "Stop B4 · 25 min ride" },
  { time: "18:00", title: "Warm-up", place: "Track 2, beside the stadium" },
];

export const checklist = [
  { id: "accreditation", label: "Accreditation card", done: true },
  { id: "bib", label: "Race bib 2147, front and back", done: true },
  { id: "spikes", label: "Spikes, 9 mm or shorter", done: false },
  { id: "kit", label: "Approved kit, no extra branding", done: false },
];

export const bus = {
  name: "Athlete bus A12",
  route: "Village → JLN Stadium",
  departs: "16:15",
  stop: "Stop B4",
  ride: "25 min",
  status: "On time · 6 min walk to Stop B4",
  remindAt: "16:05",
};

export const laterDepartures = [
  { time: "16:35", bus: "Bus A14", stop: "Stop B4", full: false },
  { time: "16:55", bus: "Bus A12", stop: "Stop B4", full: false },
  { time: "17:20", bus: "Bus A16", stop: "Stop B2", full: true },
];

/** Readiness for the last 7 days, oldest first. Today is 82 (Village card, watch, coach). */
export const readiness = [
  { day: "Sat", score: 74 },
  { day: "Sun", score: 77 },
  { day: "Mon", score: 79 },
  { day: "Tue", score: 76 },
  { day: "Wed", score: 80 },
  { day: "Thu", score: 81 },
  { day: "Fri", score: 82 },
];
export const readinessToday = {
  score: 82,
  note: "Good to race. Shared with your coach.",
  sleep: "7 h 32 m",
  restingHr: "48 bpm",
  hrv: "71 ms",
};

export const villageServices = [
  { icon: "food", title: "Dining hall", sub: "Open until 23:00 · 5 min walk", photo: "dining" },
  { icon: "heart", title: "Physio and recovery", sub: "Next free slot 21:00", photo: "physio" },
  { icon: "person", title: "Team India office", sub: "Block C, ground floor" },
  { icon: "access", title: "Quiet room", sub: "Block A, level 2" },
] as const;

/** "3 h 40 min", "14 min", "Now". */
export function formatCountdown(ms: number) {
  if (ms <= 0) return "Now";
  const mins = Math.ceil(ms / 60000);
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return h ? `${h} h ${m} min` : `${m} min`;
}

/** HH:MM in IST for a timestamp. */
export function istClock(t: number) {
  return new Date(t).toLocaleTimeString("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit" });
}
