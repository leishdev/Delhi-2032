import { notFound } from "next/navigation";
import { events, getEvent } from "@/data/events";
import { EventDetail } from "./event-detail";

// Params come from generateStaticParams, so every event page is prerendered; a blocking navigation is fine.
export const instant = false;

export function generateStaticParams() {
  return events.map((e) => ({ id: e.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const e = getEvent((await params).id);
  return { title: e?.title ?? "Event" };
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const e = getEvent((await params).id);
  if (!e) notFound();
  return <EventDetail event={e} />;
}
