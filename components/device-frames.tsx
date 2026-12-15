"use client";
// Device frames from Figma "Device mockups" (30:196). Bezel SVGs are rings with a transparent screen,
// so the live screen sits underneath at the offsets given in each component's Figma description.
import { useEffect, useState, type ReactNode } from "react";
import { PageTransition } from "./motion";

/** Scale factor so a w×h device fits the viewport (never upscales). */
function useFit(w: number, h: number, pad = 48) {
  const [s, setS] = useState(1);
  useEffect(() => {
    const f = () => setS(Math.min(1, (window.innerWidth - pad) / w, (window.innerHeight - pad) / h));
    f();
    window.addEventListener("resize", f);
    return () => window.removeEventListener("resize", f);
  }, [w, h, pad]);
  return s;
}

/* iOS status bar (4:69) — only drawn inside desktop frames. */
export function StatusBar({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <div
      aria-hidden="true"
      className={`status-bar device-chrome pointer-events-none absolute inset-x-0 top-0 z-30 flex h-[54px] items-center justify-between pt-[14px] pr-8 pl-10 ${tone === "light" ? "invert" : ""}`}
    >
      <span className="t-headline">9:41</span>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/devices/status-system.svg" alt="" width={74} height={13} />
    </div>
  );
}

/* Home indicator (4:80) */
export function HomeIndicator() {
  return (
    <div aria-hidden="true" className="device-chrome pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[34px]">
      <div className="absolute bottom-2 left-1/2 h-[5px] w-[140px] -translate-x-1/2 rounded-[3px] bg-ink" />
    </div>
  );
}

/**
 * iPhone 16 Pro (30:197): 426×898 bezel, 402×874 screen at (12,12), radius 55.
 * Under 500px wide the frame disappears and the screen fills the real phone.
 */
export function PhoneFrame({ children, overlay, bare }: { children: ReactNode; overlay?: ReactNode; bare?: boolean }) {
  const s = useFit(426, 898);
  return (
    <div className="phone-stage">
      <div className="phone-scale" style={{ ["--s" as string]: s }}>
        <div className="phone-device">
          <div className="phone-screen">
            <StatusBar />
            <PageTransition name="phone-page">
              <main className="phone-scroll" id="screen-scroll" data-bare={bare || undefined}>{children}</main>
            </PageTransition>
            {overlay}
            <HomeIndicator />
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/devices/iphone-16-pro.svg" alt="" aria-hidden="true" className="phone-bezel" width={432} height={898} />
        </div>
      </div>
    </div>
  );
}

/** iPad Pro 11 landscape (30:218): 1242×882 bezel, 1194×834 screen at (24,24), radius 20. Full-screen on real tablets. */
export function IPadFrame({ children }: { children: ReactNode }) {
  const s = useFit(1242, 882);
  return (
    <div className="ipad-stage">
      <div className="ipad-scale" style={{ ["--s" as string]: s }}>
        <div className="ipad-device">
          <div className="ipad-screen">{children}</div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/devices/ipad-pro-11.svg" alt="" aria-hidden="true" className="ipad-bezel" width={1242} height={882} />
        </div>
      </div>
    </div>
  );
}

/** Apple Watch 46mm (30:207): 248×298 case, 208×248 screen at (20,25), radius 44. Bands overflow top and bottom. */
export function WatchFrame({ children, label }: { children: ReactNode; label: string }) {
  return (
    <figure className="relative h-[378px] w-[256px] shrink-0 overflow-hidden" aria-label={label}>
      {/* The bands are cropped 40px above and below the case so watches can sit in a grid. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/devices/apple-watch-46.svg" alt="" aria-hidden="true" width={256} height={598} className="pointer-events-none absolute top-[-110px] left-0 max-w-none" />
      <div className="absolute top-[65px] left-5 h-[248px] w-[208px] overflow-hidden rounded-[44px] bg-black font-rounded text-white">{children}</div>
    </figure>
  );
}
