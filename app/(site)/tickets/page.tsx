import type { Metadata } from "next";
import { Suspense } from "react";
import { EventList, EventListStatic } from "@/components/site/event-list";

export const metadata: Metadata = { title: "Tickets", description: "Tickets for Delhi 2032 from ₹500, with free metro travel on the day." };

export default function Tickets() {
  return (
    <div className="mx-auto flex max-w-[1440px] flex-col gap-8 px-5 pt-10 pb-24 md:px-10 lg:px-20 lg:pt-12">
      <header className="flex flex-col gap-2">
        <h1 className="t-web-display">Tickets</h1>
        <p className="t-web-body text-ink-2">Every ticket includes free metro travel on the day</p>
      </header>
      <Suspense fallback={<EventListStatic mode="tickets" />}>
        <EventList mode="tickets" />
      </Suspense>
    </div>
  );
}
