"use client";
// 03 Travel (Figma 29:1291): next athlete bus, a "Remind me" toggle that persists, later departures ("Full" in red).
import { Icon } from "@/components/icons";
import { Button, Screen, Section, Toast, useToast } from "@/components/ui";
import { bus, laterDepartures } from "@/data/athlete";
import { Photo } from "@/components/photo";
import { photos } from "@/data/photos";
import { usePersisted } from "@/lib/settings";

export function Travel() {
  const [remind, setRemind] = usePersisted("d2032.athlete.remind", false);
  const [toast, setToast] = useToast();

  return (
    <>
      <Screen>
        <h1 className="t-display-l">Travel</h1>

        <article className="flex flex-col gap-4 overflow-hidden rounded-[24px] bg-surface p-4" aria-labelledby="bus-name">
          <Photo photo={photos.bus} sizes="(max-width: 500px) 100vw, 402px" priority className="-mx-4 -mt-4 h-[128px]" />
          <div className="flex items-center gap-3">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-[12px] bg-sunken">
              <Icon name="metro" size={26} />
            </span>
            <div className="flex flex-col gap-[2px]">
              <h2 id="bus-name" className="t-headline">{bus.name}</h2>
              <p className="t-footnote text-ink-2">{bus.route}</p>
            </div>
          </div>
          <dl className="flex rounded-[16px] bg-canvas py-3">
            {[
              [bus.departs, "Departs"],
              [bus.stop, "From"],
              [bus.ride, "Ride"],
            ].map(([v, l]) => (
              <div key={l} className="flex flex-1 flex-col-reverse items-center gap-[2px]">
                <dt className="t-footnote text-ink-2">{l}</dt>
                <dd className="t-headline tabular-nums">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="t-footnote-strong flex items-center gap-2 rounded-[14px] bg-sunken px-3 py-2.5 text-success-ink">
            <Icon name="clock" size={18} />
            {bus.status}
          </p>
          <div className="flex gap-2.5">
            <Button kind="secondary" className="flex-1 px-3" onClick={() => setToast("Demo only")}>
              Directions to stop
            </Button>
            <Button
              className={`flex-1 px-3 ${remind ? "!bg-success !text-white" : ""}`}
              aria-pressed={remind}
              onClick={() => {
                setRemind(!remind);
                setToast(remind ? "Reminder off" : `We'll remind you at ${bus.remindAt}`);
              }}
            >
              {remind ? "Reminder on" : "Remind me"}
            </Button>
          </div>
        </article>

        <Section title="Later departures">
          <ul className="overflow-hidden rounded-[20px] bg-surface [&>*+*]:border-t [&>*+*]:border-subtle">
            {laterDepartures.map((d) => (
              <li key={d.time} className="flex items-center gap-3.5 px-4 py-[13px]">
                <span className="flex flex-1 flex-col gap-[2px]">
                  <span className="t-subhead-strong tabular-nums">{d.time}</span>
                  <span className="t-footnote text-ink-2">{d.bus} · {d.stop}</span>
                </span>
                <span className={`t-subhead-strong ${d.full ? "text-live-ink" : ""}`}>{d.full ? "Full" : "Seats free"}</span>
              </li>
            ))}
          </ul>
        </Section>
      </Screen>
      <Toast message={toast} />
    </>
  );
}
