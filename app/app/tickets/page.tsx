"use client";
// Tickets: one big ticket card at a time; swipe or use the dots to move between them.
import { QRCodeSVG } from "qrcode.react";
import { useEffect, useRef, useState } from "react";
import { Photo } from "@/components/photo";
import { Button, cx, IconButton, Screen, Toast, useToast } from "@/components/ui";
import { shortDate, ticketedEvents } from "@/data/events";
import { eventPhoto } from "@/data/photos";

const tickets = ticketedEvents();

export default function Tickets() {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [toast, setToast] = useToast();

  useEffect(() => {
    const el = track.current!;
    const onScroll = () => setIndex(Math.round(el.scrollLeft / el.clientWidth));
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  const go = (i: number) => track.current?.scrollTo({ left: i * track.current.clientWidth, behavior: "smooth" });

  return (
    <>
      <Screen gap={16}>
        <header className="flex min-h-11 items-center">
          <h1 className="t-display-l">Tickets</h1>
        </header>

        <div
          ref={track}
          tabIndex={0}
          aria-label="Your tickets, swipe to see the next one"
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") go(Math.min(index + 1, tickets.length - 1));
            if (e.key === "ArrowLeft") go(Math.max(index - 1, 0));
          }}
          className="-mx-4 flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] focus-visible:outline-offset-[-2px]"
        >
          {tickets.map((e) => {
            const t = e.ticket!;
            return (
              <section key={e.id} aria-label={`Ticket for ${e.title}`} className="ticket-focus w-full shrink-0 snap-center px-4">
                <article className="overflow-hidden rounded-[24px] bg-surface">
                  <Photo photo={eventPhoto(e)} sizes="(max-width: 500px) 100vw, 370px" decorative className="h-[132px]" />
                  <div className="flex flex-col gap-4 px-5 pt-4 pb-5">
                    <div>
                      <h2 className="t-title-1 truncate">{e.title}</h2>
                      <p className="t-subhead text-ink-2">
                        {shortDate(e.date)}, {e.start}, {e.venueShort ?? e.venue}
                      </p>
                    </div>
                    <dl className="grid grid-cols-4 rounded-[16px] bg-canvas py-3">
                      {[
                        [t.gate, "Gate"],
                        [t.sector, "Sector"],
                        [t.row, "Row"],
                        [t.seat, "Seat"],
                      ].map(([v, l]) => (
                        <div key={l} className="flex flex-col-reverse items-center">
                          <dt className="t-footnote text-ink-2">{l}</dt>
                          <dd className="t-title-1 tabular-nums">{v}</dd>
                        </div>
                      ))}
                    </dl>
                    <div className="flex flex-col items-center gap-2">
                      <QRCodeSVG
                        value={`D2032-DEMO|${e.id}|G${t.gate}-S${t.sector}-R${t.row}-${t.seat}`}
                        size={152}
                        level="M"
                        fgColor="#1D1D1F"
                        title={`Ticket QR code for ${e.title} (demo)`}
                      />
                      <p className="t-footnote text-ink-2">Scan at the gate, works offline</p>
                    </div>
                  </div>
                </article>
              </section>
            );
          })}
        </div>

        <div className="flex justify-center gap-1" role="group" aria-label="Choose a ticket">
          {tickets.map((e, i) => (
            <button key={e.id} type="button" aria-label={`Ticket ${i + 1} of ${tickets.length}`} aria-current={i === index} onClick={() => go(i)} className="flex size-6 items-center justify-center">
              <span className={cx("size-2 rounded-full transition-colors duration-150 ease-[var(--ease)]", i === index ? "bg-ink" : "bg-[#c7c7cc]")} />
            </button>
          ))}
        </div>

        <div className="flex gap-2.5">
          <Button kind="inverse" className="flex-1" onClick={() => setToast("Demo only")}>Add to Apple Wallet</Button>
          <IconButton icon="share" label="Share ticket" size={56} tone="sunken" onClick={() => setToast("Demo only")} />
        </div>
      </Screen>
      <Toast message={toast} />
    </>
  );
}
