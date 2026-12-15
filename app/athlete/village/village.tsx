"use client";
// 04 Village (Figma 29:1292): readiness card (82, shared with the coach) and village services.
import { Icon } from "@/components/icons";
import { Screen, Section, Toast, useToast } from "@/components/ui";
import { readinessToday as r, villageServices } from "@/data/athlete";
import { Photo } from "@/components/photo";
import { photos } from "@/data/photos";

export function Village() {
  const [toast, setToast] = useToast();
  return (
    <>
      <Screen>
        <h1 className="t-display-l">Village</h1>
        <Photo photo={photos.village} sizes="(max-width: 500px) 100vw, 370px" priority className="-mt-2 h-[150px] shrink-0 rounded-[24px]" />

        <article className="flex flex-col gap-3.5 rounded-[24px] bg-surface p-4" aria-labelledby="readiness">
          <div className="flex items-center justify-between">
            <div className="flex flex-col gap-[2px]">
              <h2 id="readiness" className="t-headline">Readiness</h2>
              <p className="t-footnote text-ink-2">{r.note}</p>
            </div>
            <p className="t-num-xl" aria-label={`${r.score} out of 100`}>{r.score}</p>
          </div>
          <div
            role="meter"
            aria-label="Readiness"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={r.score}
            className="h-2 overflow-hidden rounded-[4px] bg-sunken"
          >
            <div className="h-full rounded-[4px] bg-success" style={{ width: `${r.score}%` }} />
          </div>
          <dl className="flex rounded-[16px] bg-canvas py-3">
            {[
              [r.sleep, "Sleep"],
              [r.restingHr, "Resting HR"],
              [r.hrv, "HRV"],
            ].map(([v, l]) => (
              <div key={l} className="flex flex-1 flex-col-reverse items-center gap-[2px]">
                <dt className="t-footnote text-ink-2">{l}</dt>
                <dd className="t-headline">{v}</dd>
              </div>
            ))}
          </dl>
        </article>

        <Section title="Services">
          <ul className="overflow-hidden rounded-[20px] bg-surface [&>*+*]:border-t [&>*+*]:border-subtle">
            {villageServices.map((s) => (
              <li key={s.title}>
                <button type="button" onClick={() => setToast("Demo only")} className="flex w-full items-center gap-3.5 px-4 py-[13px] text-left">
                  {"photo" in s ? (
                    <Photo photo={photos[s.photo]} sizes="40px" decorative className="size-10 shrink-0 rounded-[10px]" />
                  ) : (
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-sunken">
                      <Icon name={s.icon} size={22} />
                    </span>
                  )}
                  <span className="flex flex-1 flex-col gap-[2px]">
                    <span className="t-subhead-strong">{s.title}</span>
                    <span className="t-footnote text-ink-2">{s.sub}</span>
                  </span>
                  <Icon name="chevron" size={18} className="text-ink-3" />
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
