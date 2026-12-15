"use client";
// Live results: the Indian result first, then the field. Rows fade in as they arrive; nothing moves.
import { useEffect, useState } from "react";
import { Photo } from "@/components/photo";
import { cx, IconButton, LivePill, Screen } from "@/components/ui";
import { photos } from "@/data/photos";
import { mens100mFinal as r } from "@/data/results";
import { useBack } from "@/lib/back";

export function LiveResults() {
  const back = useBack("/app");
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const t = setTimeout(() => setShown(r.rows.length), 0);
      return () => clearTimeout(t);
    }
    const id = setInterval(() => setShown((n) => (n >= r.rows.length ? (clearInterval(id), n) : n + 1)), 2400 / r.rows.length);
    return () => clearInterval(id);
  }, []);

  return (
    <Screen gap={16}>
      <div className="flex justify-between">
        <IconButton icon="back" label="Back" onClick={back} />
        <IconButton icon="share" label="Share results" onClick={() => navigator.share?.({ title: "Men's 100m Final", url: location.href }).catch(() => {})} />
      </div>
      <header className="flex flex-col gap-1 px-1">
        <h1 className="t-display-m">Men&apos;s 100m Final</h1>
        <p className="flex items-center gap-3">
          <LivePill label="Provisional" />
          <span className="t-subhead text-ink-2">Wind {r.wind}</span>
        </p>
      </header>

      <div className="flex items-center gap-4 rounded-[24px] bg-brand p-3 pr-5 text-[var(--text-on-brand)]">
        <Photo photo={photos.athleticsRunner} sizes="64px" decorative className="size-16 shrink-0 rounded-[16px]" />
        <div className="min-w-0 flex-1">
          <p className="t-headline">{r.highlight.title}</p>
          <p className="t-subhead">{r.highlight.sub}</p>
        </div>
        <p className="t-title-1 tabular-nums">{r.highlight.value}</p>
      </div>

      <div className="overflow-hidden rounded-[24px] bg-surface py-2">
        <table className="w-full" aria-live="polite" aria-busy={shown < r.rows.length}>
          <caption className="sr-only">Provisional results, men&apos;s 100m final</caption>
          <thead className="sr-only">
            <tr>
              <th scope="col">Position</th>
              <th scope="col">Athlete</th>
              <th scope="col">Country</th>
              <th scope="col">Time</th>
            </tr>
          </thead>
          <tbody>
            {r.rows.map((row, i) => {
              const ind = row.noc === "IND";
              return (
                <tr key={row.pos} className={cx("h-11 transition-[opacity,translate] duration-500 ease-[var(--ease-out-expo)]", i < shown ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0")}>
                  <td className="t-headline w-12 pl-5 tabular-nums text-ink-2">{row.pos}</td>
                  <th scope="row" className={cx("text-left", ind ? "t-headline" : "t-body font-normal")}>{row.name}</th>
                  <td className="t-subhead w-12 text-right text-ink-2">{row.noc}</td>
                  <td className="t-headline w-[84px] pr-5 text-right tabular-nums">{row.time}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Screen>
  );
}
