"use client";
// Travel: the next athlete bus as one big card, a reminder that is remembered, later buses.
import { Icon } from "@/components/icons";
import { Photo } from "@/components/photo";
import { Button, Card, Screen, Section, Toast, useToast } from "@/components/ui";
import { bus, laterDepartures } from "@/data/athlete";
import { photos } from "@/data/photos";
import { usePersisted } from "@/lib/settings";

export function Travel() {
  const [remind, setRemind] = usePersisted("d2032.athlete.remind", false);
  const [toast, setToast] = useToast();

  return (
    <>
      <Screen gap={20}>
        <header className="flex min-h-11 items-center">
          <h1 className="t-display-l">Travel</h1>
        </header>

        <Card as="article">
          <Photo photo={photos.bus} sizes="(max-width: 500px) 100vw, 370px" priority className="h-[110px]" />
          <div className="flex flex-col gap-5 p-5">
            <div className="flex flex-col gap-1">
              <h2 className="t-title-1">{bus.name}</h2>
              <p className="t-subhead text-ink-2">{bus.route}</p>
              <p className="t-subhead-strong mt-1 flex items-center gap-1.5 text-success-ink">
                <Icon name="clock" size={18} />
                {bus.status}
              </p>
            </div>
            <dl className="grid grid-cols-3">
              {[
                [bus.departs, "Departs"],
                [bus.stop, "From"],
                [bus.ride, "Ride"],
              ].map(([v, l]) => (
                <div key={l} className="flex flex-col-reverse gap-0.5">
                  <dt className="t-footnote text-ink-2">{l}</dt>
                  <dd className="t-num-m">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="flex gap-2.5">
              <Button kind="secondary" className="flex-1 px-3" onClick={() => setToast("Demo only")}>Directions</Button>
              <Button
                kind={remind ? "inverse" : "brand"}
                className="flex-1 px-3"
                aria-pressed={remind}
                onClick={() => {
                  setRemind(!remind);
                  setToast(remind ? "Reminder off" : `We'll remind you at ${bus.remindAt}`);
                }}
              >
                {remind ? "Reminder on" : "Remind me"}
              </Button>
            </div>
          </div>
        </Card>

        <Section title="Later buses">
          <ul className="flex flex-col rounded-[24px] bg-surface py-2">
            {laterDepartures.map((d) => (
              <li key={d.time} className="flex min-h-[60px] items-center gap-4 px-5">
                <span className="t-headline w-12 tabular-nums">{d.time}</span>
                <span className="t-subhead flex-1 text-ink-2">{d.bus}, {d.stop}</span>
                <span className={`t-subhead-strong ${d.full ? "text-live-ink" : "text-ink-2"}`}>{d.full ? "Full" : "Seats free"}</span>
              </li>
            ))}
          </ul>
        </Section>
      </Screen>
      <Toast message={toast} />
    </>
  );
}
