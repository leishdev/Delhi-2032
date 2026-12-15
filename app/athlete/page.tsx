// My day: your race as one big card, then the day in time order.
import Link from "next/link";
import { Photo } from "@/components/photo";
import { ButtonLink, Card, Screen, Section } from "@/components/ui";
import { ATHLETE, dayTimeline, daySchedule } from "@/data/athlete";
import { photos } from "@/data/photos";

export const metadata = { title: "My day" };

export default function MyDay() {
  return (
    <Screen gap={20}>
      <header className="flex items-center justify-between">
        <h1 className="t-display-l">My day</h1>
        <Link href="/athlete/me" aria-label={`Profile, ${ATHLETE.name}`} className="press flex size-11 items-center justify-center">
          <span className="t-subhead-strong flex size-11 items-center justify-center rounded-full bg-inverse text-white">{ATHLETE.initials}</span>
        </Link>
      </header>

      <Card as="article">
        <Photo photo={photos.athleticsBlocks} sizes="(max-width: 500px) 100vw, 370px" priority className="h-[112px]" />
        <div className="flex flex-col gap-4 p-5">
          <div className="flex flex-col gap-1">
            <h2 className="t-title-1">{ATHLETE.event}</h2>
            <p className="t-subhead text-ink-2">Lane {ATHLETE.lane}, {ATHLETE.venue}</p>
          </div>
          <dl className="grid grid-cols-4">
            {dayTimeline.map((t) => (
              <div key={t.label} className="flex flex-col-reverse gap-0.5">
                <dt className="t-footnote text-ink-2">{t.label}</dt>
                <dd className="t-num-m">{t.time}</dd>
              </div>
            ))}
          </dl>
          <ButtonLink href="/athlete/competition" transitionTypes={["nav-forward"]} className="w-full">Competition details</ButtonLink>
        </div>
      </Card>

      <Section title="Schedule">
        <ul className="flex flex-col rounded-[24px] bg-surface py-2">
          {daySchedule.map((s) => (
            <li key={s.time} className="flex min-h-[54px] items-center gap-4 px-5">
              <span className={`t-headline w-12 tabular-nums ${s.done ? "text-ink-2" : ""}`}>{s.time}</span>
              <span className="flex flex-1 flex-col gap-0.5">
                <span className={`t-headline ${s.done ? "text-ink-2" : ""}`}>
                  {s.title}
                  {s.done && <span className="sr-only"> (done)</span>}
                </span>
                <span className="t-subhead text-ink-2">{s.place}</span>
              </span>
            </li>
          ))}
        </ul>
      </Section>
    </Screen>
  );
}
