import type { MetadataRoute } from "next";
import { squad } from "@/data/coach";
import { events } from "@/data/events";

const base = "https://delhi-2032.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const site = ["", "/schedule", "/tickets", "/paralympics", "/accessibility", "/privacy", "/prototype", "/prototype/components"];
  const fan = ["/app/welcome", "/app", "/app/schedule", "/app/tickets", "/app/map", "/app/me", "/app/results/mens-100m-final"];
  const athlete = ["/athlete", "/athlete/competition", "/athlete/travel", "/athlete/village", "/athlete/me", "/watch"];
  const coach = ["/coach", "/coach/schedule", "/coach/entries", "/coach/messages", ...squad.map((a) => `/coach/athletes/${a.id}`)];
  return [
    ...site,
    ...events.map((e) => `/events/${e.id}`),
    ...fan,
    ...events.map((e) => `/app/events/${e.id}`),
    ...athlete,
    ...coach,
  ].map((p) => ({ url: base + p, changeFrequency: "monthly", priority: p === "" ? 1 : 0.6 }));
}
