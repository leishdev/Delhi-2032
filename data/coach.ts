// Coach iPad mock data (Figma 29:1334 Squad, 29:1335 Athlete live view). Athletes are fictional.
import { readiness as rathoreWeek } from "./athlete";
import type { PhotoKey } from "./photos";

export type Tone = "success" | "default" | "muted";

export type Split = { label: string; time: string; best: string; diff: string };

export type SquadAthlete = {
  id: string;
  name: string;
  initials: string;
  event: string;
  /** Short event and time, as in the squad table. */
  slot: string;
  status: string;
  tone: Tone;
  ready: number | null;
  photo: PhotoKey;
  /** Result once the event is done; otherwise the next start. */
  result?: { place: number; mark: string; note: string };
  next?: { when: string; note: string };
  week: { day: string; score: number }[];
  splits?: { title: string; best: string; rows: Split[] };
  note: string;
};

const week = (...s: number[]) => ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"].map((day, i) => ({ day, score: s[i] }));

export const squad: SquadAthlete[] = [
  {
    id: "rathore", name: "A. Rathore", initials: "AR", event: "Men's 100m final · Lane 6", slot: "100m final · 19:30",
    status: "Checked in", tone: "success", ready: 82, photo: "athleticsBlocks",
    result: { place: 3, mark: "9.88", note: "Bronze · national record · wind +0.6" },
    week: rathoreWeek,
    splits: {
      title: "Splits", best: "Season best",
      rows: [
        { label: "Reaction", time: "0.142", best: "0.151", diff: "−0.009" },
        { label: "30 m", time: "3.86", best: "3.92", diff: "−0.06" },
        { label: "60 m", time: "6.46", best: "6.55", diff: "−0.09" },
        { label: "80 m", time: "8.22", best: "8.33", diff: "−0.11" },
        { label: "100 m", time: "9.88", best: "10.02", diff: "−0.14" },
      ],
    },
    note: "Strong drive phase. Work on top-end speed from 80 m.",
  },
  {
    id: "kaur", name: "N. Kaur", initials: "NK", event: "Women's 400m hurdles semi-final · Lane 4", slot: "400mH semi · 20:10",
    status: "On bus A14", tone: "default", ready: 76, photo: "athleticsRunner",
    next: { when: "20:10", note: "Semi-final 2 · lane 4 · top two and two fastest go through" },
    week: week(78, 75, 77, 74, 79, 77, 76),
    note: "",
  },
  {
    id: "singh", name: "V. Singh", initials: "VS", event: "Men's javelin final", slot: "Javelin final · 20:45",
    status: "Warm-up", tone: "default", ready: 81, photo: "athleticsTrack",
    next: { when: "20:45", note: "Final · throws 7th of 12 · qualified with 84.10 m" },
    week: week(76, 79, 80, 78, 82, 80, 81),
    note: "",
  },
  {
    id: "menon", name: "P. Menon", initials: "PM", event: "Women's marathon", slot: "Marathon · 09:00",
    status: "Finished 14th", tone: "muted", ready: null, photo: "athleticsRunner",
    result: { place: 14, mark: "2:26:41", note: "14th of 82 · season best · 27 °C at the finish" },
    week: week(80, 82, 79, 81, 83, 80, 78),
    splits: {
      title: "Splits", best: "Plan",
      rows: [
        { label: "10 km", time: "34:12", best: "34:30", diff: "−0:18" },
        { label: "21.1 km", time: "1:12:48", best: "1:12:50", diff: "−0:02" },
        { label: "30 km", time: "1:43:55", best: "1:43:20", diff: "+0:35" },
        { label: "42.2 km", time: "2:26:41", best: "2:25:40", diff: "+1:01" },
      ],
    },
    note: "Paced well to halfway. Heat cost a minute after 30 km; review fuelling plan.",
  },
  {
    id: "das", name: "S. Das", initials: "SD", event: "Men's 4×400m relay heat", slot: "4×400m heat · Sat",
    status: "Rest day", tone: "muted", ready: 77, photo: "athleticsTrack",
    next: { when: "Sat 10:40", note: "Heat 1 · second leg" },
    week: week(79, 76, 78, 75, 77, 78, 77),
    note: "",
  },
];

export const squadStats = [
  { value: "4", label: "Competing today" },
  { value: "3", label: "Checked in or travelling" },
  { value: "79", label: "Average readiness" },
  { value: "1", label: "Medal so far" },
];

export const nextRace = { athleteId: "rathore", title: "Men's 100m final", sub: "A. Rathore · Lane 6", start: "19:30", seasonBest: "10.02", readiness: 82 };

export const findAthlete = (id: string) => squad.find((a) => a.id === id);
