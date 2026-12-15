// 02 Athlete live view (Figma 29:1335): result, readiness for 7 days, splits and a debrief note.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CoachBack, DebriefNote } from "@/components/coach/bits";
import { ComposeButton } from "@/components/coach/compose";
import { CountUp } from "@/components/motion";
import { Photo } from "@/components/photo";
import { photos } from "@/data/photos";
import { medalColor } from "@/data/results";
import { findAthlete, squad } from "@/data/coach";

export function generateStaticParams() {
  return squad.map((a) => ({ id: a.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const a = findAthlete((await params).id);
  return { title: a ? a.name : "Athlete" };
}

const medalName: Record<number, string> = { 1: "Gold", 2: "Silver", 3: "Bronze" };

export default async function AthleteLiveView({ params }: { params: Promise<{ id: string }> }) {
  const a = findAthlete((await params).id);
  if (!a) notFound();
  const today = a.week.length - 1;

  return (
    <div className="flex flex-col gap-5">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-4">
          <CoachBack />
          <div>
            <h1 className="t-display-m">{a.name}</h1>
            <p className="t-subhead text-ink-2">{a.event}</p>
          </div>
        </div>
        <ComposeButton to={a.name} label="Message athlete" />
      </header>

      <div className="flex items-stretch gap-4 narrow:flex-col">
        <section aria-labelledby="result-h" className="relative flex min-w-0 flex-1 flex-col gap-4 overflow-hidden rounded-[24px] bg-surface p-5">
          <h2 id="result-h" className="t-title-2">{a.result ? "Result" : "Next start"}</h2>
          {a.result ? (
            <div className="flex items-center gap-4">
              <span
                className={`pop t-title-1 flex size-14 shrink-0 items-center justify-center rounded-full ${medalColor[a.result.place] ? "text-white" : "bg-sunken text-ink"}`}
                style={{ background: medalColor[a.result.place] }}
              >
                <span aria-hidden="true">{a.result.place}</span>
                <span className="sr-only">{medalName[a.result.place] ? `${medalName[a.result.place]}, place ${a.result.place}` : `Place ${a.result.place}`}</span>
              </span>
              <div>
                <p className="t-num-xl"><CountUp value={a.result.mark} /></p>
                <p className="t-subhead text-ink-2">{a.result.note}</p>
              </div>
            </div>
          ) : (
            <div>
              <p className="t-num-xl">{a.next?.when}</p>
              <p className="t-subhead text-ink-2">{a.next?.note}</p>
            </div>
          )}
          <Photo photo={photos[a.photo]} sizes="140px" decorative className="absolute top-5 right-5 size-[72px] rounded-[16px] narrow:hidden" />
        </section>

        <section aria-labelledby="ready-h" className="flex w-[380px] shrink-0 flex-col gap-4 rounded-[24px] bg-surface p-5 narrow:w-full">
          <h2 id="ready-h" className="t-title-2">Readiness, last 7 days</h2>
          <ol className="flex h-[112px] items-end gap-3.5">
            {a.week.map((d, i) => (
              <li key={d.day} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
                <span className={`t-caption ${i === today ? "text-ink" : "text-ink-2"}`}>
                  <span className="sr-only">{d.day}: </span>{d.score}
                </span>
                <span
                  aria-hidden="true"
                  className={`grow-y w-7 rounded-[6px] ${i === today ? "bg-success" : "bg-sunken"}`}
                  style={{ height: Math.max(8, (d.score - 60) * 3.6), animationDelay: `${i * 60}ms` }}
                />
                <span aria-hidden="true" className="t-caption text-ink-2">{d.day}</span>
              </li>
            ))}
          </ol>
        </section>
      </div>

      <section aria-labelledby="splits-h" className="rounded-[24px] bg-surface px-5 pt-5 pb-2">
        <h2 id="splits-h" className="t-title-2 pb-3">Splits</h2>
        {a.splits ? (
          <table className="w-full border-collapse">
            <thead>
              <tr className="t-footnote text-ink-2">
                <th scope="col" className="w-[300px] py-2 text-left font-normal narrow:w-auto">Split</th>
                <th scope="col" className="w-[150px] py-2 text-right font-normal narrow:w-auto">Time</th>
                <th scope="col" className="w-[150px] py-2 text-right font-normal narrow:w-auto">{a.splits.best}</th>
                <th scope="col" className="py-2 text-right font-normal">Diff<span className="narrow:hidden">erence</span></th>
              </tr>
            </thead>
            <tbody>
              {a.splits.rows.map((s) => (
                <tr key={s.label} className={`t-subhead`}>
                  <th scope="row" className="t-subhead-strong py-2.5 text-left">{s.label}</th>
                  <td className="t-subhead-strong py-2.5 text-right tabular-nums">{s.time}</td>
                  <td className="py-2.5 text-right text-ink-2 tabular-nums">{s.best}</td>
                  <td className={`t-subhead-strong py-3 text-right tabular-nums ${s.diff.startsWith("−") ? "text-success-ink" : "text-ink-2"}`}>{s.diff}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="t-subhead pb-4 text-ink-2">Splits appear here as soon as the race starts.</p>
        )}
      </section>

      <DebriefNote athleteId={a.id} initial={a.note} />
    </div>
  );
}
