// 01 Squad (Figma 29:1334): stats, today's squad table and the next race.
import Link from "next/link";
import { ButtonLink, SportTile } from "@/components/ui";
import { ComposeButton } from "@/components/coach/compose";
import { CountUp } from "@/components/motion";
import { Photo } from "@/components/photo";
import { photos } from "@/data/photos";
import { nextRace, squad, squadStats, type Tone } from "@/data/coach";

export const metadata = { title: "Squad" };

const toneClass: Record<Tone, string> = { success: "text-success-ink", default: "text-ink", muted: "text-ink-2" };

export default function Squad() {
  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="t-display-l">Squad</h1>
        <ComposeButton to="the squad" label="Message squad" />
      </header>

      <ul className="stagger flex gap-4 narrow:grid narrow:grid-cols-2 narrow:gap-3" aria-label="Today at a glance">
        {squadStats.map((s) => (
          <li key={s.label} className="flex flex-1 flex-col gap-[2px] rounded-[24px] bg-surface px-5 py-4">
            <CountUp className="t-display-m tabular-nums" value={s.value} />
            <span className="t-footnote text-ink-2">{s.label}</span>
          </li>
        ))}
      </ul>

      <div className="flex items-start gap-4 narrow:flex-col narrow:items-stretch">
        <section aria-labelledby="today-h" className="min-w-0 flex-1 overflow-x-auto rounded-[24px] bg-surface">
          <h2 id="today-h" className="sr-only">Today</h2>
          <table className="w-full min-w-[560px] narrow:min-w-0 border-collapse text-left">
            <thead>
              <tr className="t-footnote text-ink-2">
                <th scope="col" className="px-5 pt-4 pb-3 font-normal">Athlete</th>
                <th scope="col" className="pt-4 pb-3 font-normal narrow:hidden">Event</th>
                <th scope="col" className="pt-4 pb-3 font-normal">Status</th>
                <th scope="col" className="pt-4 pr-5 pb-3 text-right font-normal">Ready</th>
              </tr>
            </thead>
            <tbody>
              {squad.map((a) => (
                <tr
                  key={a.id}
                  className={`group relative transition-colors duration-150 ease-[var(--ease)] hover:bg-canvas focus-within:bg-canvas`}
                >
                  <th scope="row" className="px-5 py-3 font-normal">
                    <Link href={`/coach/athletes/${a.id}`} transitionTypes={["nav-forward"]} className="flex items-center gap-3 after:absolute after:inset-0 after:content-['']">
                      <span aria-hidden="true" className="t-footnote-strong flex size-9 shrink-0 items-center justify-center rounded-full bg-sunken">{a.initials}</span>
                      <span className="t-subhead-strong whitespace-nowrap">{a.name}</span>
                    </Link>
                  </th>
                  <td className="t-subhead py-3 whitespace-nowrap narrow:hidden">{a.slot}</td>
                  <td className={`t-subhead-strong py-3 whitespace-nowrap ${toneClass[a.tone]}`}>{a.status}</td>
                  <td className="t-subhead-strong py-3 pr-5 text-right">
                    {a.ready ?? <><span aria-hidden="true">—</span><span className="sr-only">No reading</span></>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section aria-labelledby="next-h" className="flex w-[260px] shrink-0 flex-col gap-4 overflow-hidden rounded-[24px] bg-surface p-5 narrow:w-full">
          <Photo photo={photos.athleticsBlocks} sizes="(max-width: 899px) 100vw, 260px" priority className="-mx-5 -mt-5 h-[112px] narrow:h-[160px]" />
          <h2 id="next-h" className="t-title-2">Next race</h2>
          <div className="flex items-center gap-3">
            <SportTile sport="athletics" size={44} />
            <div className="flex flex-col">
              <p className="t-subhead-strong">{nextRace.title}</p>
              <p className="t-footnote text-ink-2">{nextRace.sub}</p>
            </div>
          </div>
          <dl className="flex rounded-[14px] bg-canvas py-3 text-center">
            {[[nextRace.start, "Start"], [nextRace.seasonBest, "Season best"], [String(nextRace.readiness), "Readiness"]].map(([v, l]) => (
              <div key={l} className="flex flex-1 flex-col-reverse gap-[2px]">
                <dt className="t-footnote text-ink-2">{l}</dt>
                <dd className="t-headline">{v}</dd>
              </div>
            ))}
          </dl>
          <ButtonLink href={`/coach/athletes/${nextRace.athleteId}`} transitionTypes={["nav-forward"]} className="h-12! w-full">Open live view</ButtonLink>
        </section>
      </div>
    </div>
  );
}
