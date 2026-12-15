// 01 My day (Figma 29:1289)
import Link from "next/link";
import { ButtonLink, Screen, Section, SportTile } from "@/components/ui";
import { ATHLETE, dayTimeline, daySchedule } from "@/data/athlete";
import { Photo } from "@/components/photo";
import { photos } from "@/data/photos";

export const metadata = { title: "My day" };

export default function MyDay() {
  return (
    <Screen>
      <header className="flex items-center justify-between">
        <div>
          <p className="t-subhead text-ink-2">Friday, 30 July</p>
          <h1 className="t-display-l">My day</h1>
        </div>
        <Link href="/athlete/me" aria-label={`Profile, ${ATHLETE.name}`} className="flex size-11 items-center justify-center">
          <span className="t-footnote-strong flex size-10 items-center justify-center rounded-full bg-[var(--sport-athletics)] text-white">
            {ATHLETE.initials}
          </span>
        </Link>
      </header>

      <article className="flex flex-col gap-4 overflow-hidden rounded-[24px] bg-surface p-4" aria-labelledby="my-event">
        <Photo photo={photos.athleticsBlocks} sizes="(max-width: 500px) 100vw, 402px" priority className="-mx-4 -mt-4 h-[140px]" />
        <div className="flex items-center gap-3">
          <SportTile sport="athletics" size={48} />
          <div className="flex flex-col gap-[2px]">
            <h2 id="my-event" className="t-headline">{ATHLETE.event}</h2>
            <p className="t-footnote text-ink-2">Lane {ATHLETE.lane} · {ATHLETE.venue}</p>
          </div>
        </div>
        <dl className="flex rounded-[16px] bg-canvas py-3">
          {dayTimeline.map((t) => (
            <div key={t.label} className="flex flex-1 flex-col-reverse items-center gap-[2px]">
              <dt className="t-footnote text-ink-2">{t.label}</dt>
              <dd className="t-headline tabular-nums">{t.time}</dd>
            </div>
          ))}
        </dl>
        <ButtonLink href="/athlete/competition" className="w-full">Competition details</ButtonLink>
      </article>

      <Section title="Schedule">
        <ul className="overflow-hidden rounded-[20px] bg-surface [&>*+*]:border-t [&>*+*]:border-subtle">
          {daySchedule.map((s) => (
            <li key={s.time} className="flex items-center gap-3.5 px-4 py-[13px]">
              <span className={`t-subhead-strong w-12 tabular-nums ${s.done ? "text-ink-3" : ""}`}>{s.time}</span>
              <span className="flex flex-1 flex-col gap-[2px]">
                <span className={`t-subhead-strong ${s.done ? "text-ink-3" : ""}`}>
                  {s.title}
                  {s.done && <span className="sr-only"> (done)</span>}
                </span>
                <span className="t-footnote text-ink-2">{s.place}</span>
              </span>
            </li>
          ))}
        </ul>
      </Section>
    </Screen>
  );
}
