"use client";
import { useBack } from "@/lib/back";
import { Photo } from "@/components/photo";
import { photos } from "@/data/photos";
// 07 Live results (Figma 29:1076). Rows are revealed one by one over ~3 s to simulate a live feed.
import { useEffect, useState } from "react";
import { IconButton, LivePill, Screen } from "@/components/ui";
import { medalColor, mens100mFinal as r } from "@/data/results";

export function LiveResults() {
  const back = useBack("/app");
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const t = setTimeout(() => setShown(r.rows.length), 0);
      return () => clearTimeout(t);
    }
    const id = setInterval(() => setShown((n) => (n >= r.rows.length ? (clearInterval(id), n) : n + 1)), 3000 / r.rows.length);
    return () => clearInterval(id);
  }, []);

  return (
    <Screen gap={20}>
      <div className="flex justify-between">
        <IconButton icon="back" label="Back" onClick={back} />
        <IconButton icon="share" label="Share results" onClick={() => navigator.share?.({ title: "Men's 100m Final", url: location.href }).catch(() => {})} />
      </div>
      <header className="flex flex-col items-start gap-1.5">
        <LivePill label={r.status} />
        <h1 className="t-display-m">Men&apos;s 100m Final</h1>
        <p className="t-subhead text-ink-2">JLN Stadium · Wind {r.wind}</p>
      </header>
      <Photo photo={photos.athleticsAerial} sizes="(max-width: 500px) 100vw, 370px" priority className="h-[132px] shrink-0 rounded-[20px]" />
      <div
        className={`flex items-center gap-3.5 rounded-[20px] bg-brand px-4 py-3.5 text-[var(--text-on-brand)] transition-opacity duration-250 ease-out ${shown >= 3 ? "opacity-100" : "opacity-0"}`}
        aria-hidden={shown < 3}
      >
        <div className="flex-1">
          <p className="t-headline">{r.highlight.title}</p>
          <p className="t-footnote">{r.highlight.sub}</p>
        </div>
        <p className="t-title-1 tabular-nums">{r.highlight.value}</p>
      </div>
      <div className="overflow-hidden rounded-[20px] bg-surface">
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
        <tbody className="[&>tr+tr]:border-t [&>tr+tr]:border-subtle">
          {r.rows.map((row, i) => {
            const ind = row.noc === "IND";
            const visible = i < shown;
            return (
              <tr key={row.pos} className={`transition-[opacity,transform] duration-200 ease-out ${visible ? "opacity-100" : "translate-y-1 opacity-0"}`}>
                <td className="w-[52px] py-[11px] pl-4">
                  <span
                    className="t-footnote flex size-7 items-center justify-center rounded-full font-semibold"
                    style={{ background: medalColor[row.pos] ?? "var(--bg-sunken)" }}
                  >
                    {row.pos}
                  </span>
                </td>
                <th scope="row" className={`text-left ${ind ? "t-subhead-strong" : "t-subhead"}`}>{row.name}</th>
                <td className="t-footnote w-12 text-right text-ink-2">{row.noc}</td>
                <td className="t-subhead-strong w-[76px] pr-4 text-right tabular-nums">{row.time}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      </div>
    </Screen>
  );
}
