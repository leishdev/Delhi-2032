"use client";
// Village: today's readiness, then village services.
import { Icon } from "@/components/icons";
import { CountUp } from "@/components/motion";
import { Photo } from "@/components/photo";
import { Card, Screen, Section, Toast, useToast } from "@/components/ui";
import { readinessToday as r, villageServices } from "@/data/athlete";
import { photos } from "@/data/photos";

export function Village() {
  const [toast, setToast] = useToast();
  return (
    <>
      <Screen gap={20}>
        <header className="flex min-h-11 items-center">
          <h1 className="t-display-l">Village</h1>
        </header>

        <Card as="article">
          <Photo photo={photos.village} sizes="(max-width: 500px) 100vw, 370px" priority className="h-[118px]" />
          <div className="flex flex-col gap-4 p-5">
            <div className="flex items-end justify-between">
              <div className="flex flex-col gap-0.5">
                <h2 className="t-title-1">Readiness</h2>
                <p className="t-subhead text-ink-2">{r.note}</p>
              </div>
              <p className="t-num-xl"><CountUp value={r.score} /><span className="sr-only"> out of 100</span></p>
            </div>
            <div role="meter" aria-label="Readiness" aria-valuemin={0} aria-valuemax={100} aria-valuenow={r.score} className="h-2 overflow-hidden rounded-full bg-sunken">
              <div className="grow-x h-full rounded-full bg-success" style={{ width: `${r.score}%` }} />
            </div>
            <dl className="grid grid-cols-3">
              {[
                [r.sleep, "Sleep"],
                [r.restingHr, "Resting HR"],
                [r.hrv, "HRV"],
              ].map(([v, l]) => (
                <div key={l} className="flex flex-col-reverse gap-0.5">
                  <dt className="t-footnote text-ink-2">{l}</dt>
                  <dd className="t-headline">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Card>

        <Section title="Services">
          <ul className="flex flex-col rounded-[24px] bg-surface py-2">
            {villageServices.map((s) => (
              <li key={s.title}>
                <button type="button" onClick={() => setToast("Demo only")} className="press flex min-h-[60px] w-full items-center gap-4 px-4 text-left active:bg-canvas">
                  {"photo" in s ? (
                    <Photo photo={photos[s.photo]} sizes="48px" decorative className="size-12 shrink-0 rounded-[12px]" />
                  ) : (
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-[12px] bg-canvas">
                      <Icon name={s.icon} size={22} />
                    </span>
                  )}
                  <span className="flex flex-1 flex-col gap-0.5">
                    <span className="t-headline">{s.title}</span>
                    <span className="t-subhead text-ink-2">{s.sub}</span>
                  </span>
                  <Icon name="chevron" size={18} className="text-ink-2" />
                </button>
              </li>
            ))}
          </ul>
        </Section>
      </Screen>
      <Toast message={toast} />
    </>
  );
}
