"use client";
// Directions: the map fills the top, the route sits in a sheet. Fits the screen; nothing scrolls.
import { Icon, type IconName } from "@/components/icons";
import { Button, IconButton, Toggle } from "@/components/ui";
import { VenueMap } from "@/components/venue-map";
import { useBack } from "@/lib/back";
import { useSettings } from "@/lib/settings";

export default function Wayfinding() {
  const back = useBack("/app");
  const [{ stepFree }, set] = useSettings();
  const minutes = stepFree ? 6 : 5;
  const steps: { icon: IconName; text: string }[] = [
    { icon: "gate", text: "Enter at Gate 4" },
    { icon: stepFree ? "access" : "person", text: stepFree ? "Lift beside Ramp B to Level 2" : "Stairs B to Level 2" },
    { icon: "ticket", text: "Sector 13, Row 8, Seat 3" },
  ];

  return (
    <div
      className="bleed-top fade-in flex flex-col bg-sunken"
      style={{ height: "calc(100% + var(--status-h) + 74px + var(--home-indicator))", marginBottom: "calc(-74px - var(--home-indicator))" }}
    >
      <div className="relative min-h-0 flex-1 overflow-hidden">
        <VenueMap className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[48%]" />
        <div className="absolute top-[calc(var(--status-h)+4px)] left-4">
          <IconButton icon="back" label="Back" onClick={back} />
        </div>
      </div>

      <section aria-label="Route to your seat" className="flex flex-col gap-4 rounded-t-[28px] bg-surface px-5 pt-6 pb-[calc(74px+var(--home-indicator))]">
        <div aria-live="polite">
          <h1 className="t-title-1">{minutes} min to your seat</h1>
          <p className="t-subhead text-ink-2">450 m from where you are</p>
        </div>
        <ul className="flex flex-col gap-3">
          {steps.map((s) => (
            <li key={s.text} className="flex items-center gap-3.5">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-canvas">
                <Icon name={s.icon} size={20} />
              </span>
              <span className="t-body">{s.text}</span>
            </li>
          ))}
        </ul>
        <label className="flex min-h-11 items-center justify-between gap-3">
          <span className="t-body">Step-free route</span>
          <Toggle label="Step-free route" checked={stepFree} onChange={(v) => set({ stepFree: v })} />
        </label>
        <Button className="w-full">Start</Button>
      </section>
    </div>
  );
}
