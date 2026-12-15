// Website mock data (Figma 29:1426 Home, 29:1427 Event, 29:1428 Checkout).
import type { Sport } from "@/components/pictograms";
import { events, type GamesEvent } from "./events";

export const sportNames: Record<Sport, string> = {
  athletics: "Athletics", swimming: "Swimming", badminton: "Badminton", hockey: "Hockey", wrestling: "Wrestling",
};

/** "Find your sport" cards, in Figma order. */
export const sportCards: { sport: Sport; from: number }[] = [
  { sport: "athletics", from: 800 },
  { sport: "swimming", from: 1200 },
  { sport: "badminton", from: 600 },
  { sport: "hockey", from: 500 },
  { sport: "wrestling", from: 500 },
];

export type CategoryId = "A" | "B" | "C" | "ACC";
export type Category = { id: CategoryId; name: string; sub: string; price: number };

const ladders: Record<Sport, [number, number, number]> = {
  athletics: [6000, 3500, 1500],
  swimming: [5000, 2500, 1200],
  badminton: [3000, 1500, 600],
  hockey: [2500, 1200, 500],
  wrestling: [2500, 1200, 500],
};
const tiers: Record<Sport, [string, string, string]> = {
  athletics: ["Lower tier, finish line", "Lower tier, home straight", "Upper tier"],
  swimming: ["Poolside, finish end", "Lower tier, side of pool", "Upper tier"],
  badminton: ["Courtside", "Lower tier", "Upper tier"],
  hockey: ["Lower tier, halfway line", "Lower tier, behind the goal", "Upper tier"],
  wrestling: ["Matside", "Lower tier", "Upper tier"],
};

/** Ticket categories for an event (Figma 26:120). Road events get grandstand seats. */
export function categories(e: GamesEvent): Category[] {
  const [a, b, c] = ladders[e.sport];
  const [ta, tb, tc] = e.venue === "Kartavya Path" ? ["Grandstand, finish line", "Grandstand, final kilometre", "Route seating, India Gate"] as const : tiers[e.sport];
  return [
    { id: "A", name: "Category A", sub: ta, price: a },
    { id: "B", name: "Category B", sub: tb, price: b },
    { id: "C", name: "Category C", sub: tc, price: c },
    { id: "ACC", name: "Accessible seating", sub: "Wheelchair space + companion", price: c },
  ];
}

const venues: Record<string, { address: string; metro: string; gate: string }> = {
  "Jawaharlal Nehru Stadium": { address: "Jawaharlal Nehru Stadium, Lodhi Road", metro: "5 min from JLN metro", gate: "Gate 4" },
  "Kartavya Path": { address: "Kartavya Path, India Gate", metro: "4 min from Central Secretariat metro", gate: "Grandstand entrance 2" },
  "IG Arena": { address: "Indira Gandhi Arena, IP Estate", metro: "6 min from Pragati Maidan metro", gate: "Gate 3" },
  "KD Jadhav Hall": { address: "KD Jadhav Hall, IG Sports Complex", metro: "7 min from Pragati Maidan metro", gate: "Gate 1" },
  "SPM Aquatics Centre": { address: "SPM Aquatics Centre, Talkatora Road", metro: "8 min from RK Ashram Marg metro", gate: "Gate 2" },
  "Major Dhyan Chand Stadium": { address: "Major Dhyan Chand National Stadium, India Gate", metro: "6 min from Khan Market metro", gate: "Gate 2" },
};
export const venueInfo = (v: string) => venues[v] ?? { address: v, metro: "near a metro station", gate: "the main gate" };

const taglines: Record<string, string> = {
  "mens-100m-final": "The fastest race of the Games, under lights at the national stadium.",
  "womens-marathon": "42.2 km through the heart of the capital, finishing at India Gate.",
  "mens-marathon": "The last morning of the Games, along Kartavya Path.",
  "hockey-ind-aus": "India and Australia, under lights at the home of Indian hockey.",
  "womens-57kg-final": "A medal on the line in one of India's strongest weight classes.",
};
export const tagline = (e: GamesEvent) =>
  taglines[e.id] ?? e.about ?? (e.note ? `${e.note} at ${e.venueShort ?? e.venue}.` : `Live at ${e.venueShort ?? e.venue}.`);

/** "18:00" from "19:30" minus 90 minutes, when the event has no gates time. */
export function gatesOpen(e: GamesEvent) {
  if (e.gatesOpen) return e.gatesOpen;
  const [h, m] = e.start.split(":").map(Number);
  const t = h * 60 + m - 90;
  return `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
}

export const fromPrice = (e: GamesEvent) => Math.min(...categories(e).map((c) => c.price));
export const rupees = (n: number) => "₹" + n.toLocaleString("en-IN");

export const webEvents = () => [...events].sort((a, b) => (a.date + a.start).localeCompare(b.date + b.start));

export type Cart = { eventId: string; category: CategoryId; qty: number };
export const CART_KEY = "d2032.web.cart";
export const ORDERS_KEY = "d2032.web.orders";
export type Order = Cart & { ref: string; total: number; name: string; email: string; stepFree: boolean; at: string };
