"use client";
// 06 Wayfinding (Figma 29:1075). The step-free toggle is the same setting as Profile.
import { useRouter } from "next/navigation";
import { Icon } from "@/components/icons";
import { Button, IconButton, Toggle } from "@/components/ui";
import { VenueMap } from "@/components/venue-map";
import { useSettings } from "@/lib/settings";

export default function Wayfinding() {
  const router = useRouter();
  const [{ stepFree }, set] = useSettings();
  const minutes = stepFree ? 6 : 5;
  const steps = ["Enter at Gate 4", stepFree ? "Take the lift beside Ramp B to Level 2" : "Take Stairs B to Level 2", "Sector 13, Row 8, Seat 3"];

  return (
    <div className="bleed-top relative min-h-full bg-sunken">
      <div className="relative h-[520px] overflow-hidden">
        <VenueMap className="absolute top-0 left-1/2 -translate-x-1/2" />
        <span className="t-footnote absolute top-[318px] left-[calc(50%-105px)] rounded-full bg-surface px-2.5 py-1.5 font-semibold shadow-[0_2px_8px_rgba(0,0,0,0.12)]">
          Gate 4
        </span>
        <span className="t-footnote absolute top-[176px] left-[calc(50%+99px)] rounded-full bg-brand px-2.5 py-1.5 font-semibold text-[var(--text-on-brand)] shadow-[0_2px_8px_rgba(0,0,0,0.12)]">
          Your seat
        </span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/fan/you.svg" alt="You are here" width={20} height={20} className="absolute top-[392px] left-[calc(50%-135px)]" />
        <div className="absolute top-[calc(var(--status-h)+4px)] left-4 flex items-center gap-2.5">
          <IconButton icon="back" label="Back" size={44} onClick={() => router.back()} />
          <label className="flex h-11 items-center gap-2.5 rounded-full bg-surface pr-2 pl-3.5">
            <Icon name="access" size={20} />
            <span className="t-subhead-strong">Step-free route</span>
            <Toggle size="sm" label="Step-free route" checked={stepFree} onChange={(v) => set({ stepFree: v })} />
          </label>
        </div>
      </div>

      <section
        aria-label="Route to your seat"
        className="relative -mt-[93px] mb-[calc(-96px-var(--home-indicator))] flex flex-col gap-4 rounded-t-[28px] bg-surface px-5 pt-2.5 pb-[calc(124px-34px+var(--home-indicator))] shadow-[0_-8px_24px_rgba(26,20,13,0.06)]"
      >
        <div className="mx-auto h-[5px] w-9 rounded-[3px] bg-subtle" aria-hidden="true" />
        <div aria-live="polite">
          <h1 className="t-title-1">{minutes} min to your seat</h1>
          <p className="t-subhead text-ink-2">450 m · Sector 13, Row 8, Seat 3</p>
        </div>
        <ol className="flex flex-col [&>*+*]:border-t [&>*+*]:border-subtle">
          {steps.map((s, i) => (
            <li key={i} className="flex items-center gap-3.5 py-3">
              <span className="t-footnote flex size-7 shrink-0 items-center justify-center rounded-full bg-sunken font-semibold">{i + 1}</span>
              <span className="t-subhead-strong">{s}</span>
            </li>
          ))}
        </ol>
        <Button className="w-full">Start</Button>
      </section>
    </div>
  );
}
