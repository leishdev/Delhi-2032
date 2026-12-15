import type { Metadata } from "next";
import { Suspense } from "react";
import { EventList, EventListStatic } from "@/components/site/event-list";

export const metadata: Metadata = { title: "Schedule", description: "Every session at Delhi 2032, by sport and day." };

export default function Schedule() {
  return (
    <div className="mx-auto flex max-w-[1440px] flex-col gap-8 px-5 pt-10 pb-24 md:px-10 lg:px-20 lg:pt-12">
      <header className="flex flex-col gap-2">
        <h1 className="t-web-display">Schedule</h1>
        <p className="t-web-body text-ink-2">27 July to 1 August in this prototype</p>
      </header>
      <Suspense fallback={<EventListStatic mode="schedule" />}>
        <EventList mode="schedule" />
      </Suspense>
    </div>
  );
}
