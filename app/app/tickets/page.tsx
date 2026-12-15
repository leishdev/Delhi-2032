"use client";
// 05 Ticket (Figma 27:707) — swipe between the fan's 3 tickets.
import Image from "next/image";
import { Photo } from "@/components/photo";
import { eventPhoto } from "@/data/photos";
import { QRCodeSVG } from "qrcode.react";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/icons";
import { Button, IconButton, Screen, sportColor, Toast } from "@/components/ui";
import { shortDate, ticketedEvents } from "@/data/events";

const tickets = ticketedEvents();

export default function Tickets() {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const el = track.current!;
    const onScroll = () => setIndex(Math.round(el.scrollLeft / el.clientWidth));
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 2000);
    return () => clearTimeout(id);
  }, [toast]);

  const go = (i: number) => track.current?.scrollTo({ left: i * track.current.clientWidth, behavior: "smooth" });

  return (
    <>
      <Screen gap={20}>
        <header className="flex items-center justify-between">
          <h1 className="t-display-l">Tickets</h1>
          <p className="t-subhead text-ink-2" aria-live="polite">
            {index + 1} of {tickets.length}
          </p>
        </header>

        <div
          ref={track}
          tabIndex={0}
          aria-label="Your tickets, swipe to see the next one"
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") go(Math.min(index + 1, tickets.length - 1));
            if (e.key === "ArrowLeft") go(Math.max(index - 1, 0));
          }}
          className="-mx-4 flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] focus-visible:outline-offset-[-2px]"
        >
          {tickets.map((e) => {
            const t = e.ticket!;
            return (
              <section key={e.id} aria-label={`Ticket for ${e.title}`} className="w-full shrink-0 snap-center px-4 pb-6">
                <article className="overflow-hidden rounded-[24px] bg-surface shadow-[0_8px_24px_rgba(0,0,0,0.06)]">
                  <div className="relative flex items-center gap-3.5 p-5 text-white" style={{ background: sportColor[e.sport] }}>
                    <Photo photo={eventPhoto(e)} sizes="(max-width: 500px) 100vw, 402px" decorative tint={sportColor[e.sport]} tintOpacity={0.72} className="absolute inset-0" />
                    <Image className="relative" src="/brand/emblem-olympic.svg" alt="" width={32} height={44} />
                    <div className="relative min-w-0">
                      <h2 className="t-title-1 truncate">{e.title}</h2>
                      <p className="t-subhead">
                        {shortDate(e.date).replace(/ (\w+)$/, " $1")} · {e.start}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col gap-4 p-5">
                    <p className="t-subhead-strong flex items-center gap-3">
                      <Icon name="map" size={20} />
                      {e.venue}
                    </p>
                    <dl className="flex rounded-[16px] bg-canvas py-3">
                      {[
                        [t.gate, "Gate"],
                        [t.sector, "Sector"],
                        [t.row, "Row"],
                        [t.seat, "Seat"],
                      ].map(([v, l]) => (
                        <div key={l} className="flex flex-1 flex-col-reverse items-center">
                          <dt className="t-footnote text-ink-2">{l}</dt>
                          <dd className="t-title-1 tabular-nums">{v}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                  <div className="flex flex-col items-center gap-3 pt-1 pb-6">
                    <QRCodeSVG
                      value={`D2032-DEMO|${e.id}|G${t.gate}-S${t.sector}-R${t.row}-${t.seat}`}
                      size={168}
                      level="M"
                      fgColor="#1A1712"
                      title={`Ticket QR code for ${e.title} (demo)`}
                    />
                    <p className="t-footnote text-ink-2">Scan at the gate. Works offline.</p>
                  </div>
                </article>
              </section>
            );
          })}
        </div>
      </Screen>
      <div className="-mt-6 flex gap-2.5 px-4">
        <Button className="flex-1" aria-disabled="true" onClick={() => setToast("Demo only")}>
          Add to Apple Wallet
        </Button>
        <IconButton icon="share" label="Share ticket" size={52} tone="sunken" onClick={() => setToast("Demo only")} />
      </div>
      <Toast message={toast} />
    </>
  );
}
