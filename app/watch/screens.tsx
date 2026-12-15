"use client";
// Apple Watch screens, 208×248 (Figma 29:1293–29:1296, 29:1429, 29:1430).
// Each opens on the moment shown in Figma and then runs live; buttons have pressed and done states.
import { useEffect, useState, type ReactNode } from "react";
import { WatchFrame } from "@/components/device-frames";
import { ATHLETE, callRoom, formatCountdown, istClock, readinessToday, WATCH_NOW } from "@/data/athlete";
import { useMockClock } from "@/lib/clock";
import { Photo } from "@/components/photo";
import { photos } from "@/data/photos";

const sf = "font-sans font-semibold leading-[1.1]";
const grey = "font-sans text-[15px] leading-[1.1] text-[#9e9e9e]";

function Top({ label, time, tone = "brand" }: { label: string; time: string; tone?: "brand" | "live" }) {
  return (
    <div className={`absolute top-[14px] left-4 flex h-5 w-[176px] items-center justify-between text-[15px] ${sf}`}>
      <span className={tone === "live" ? "text-live" : "text-brand"}>{label}</span>
      <span className="text-white tabular-nums">{time}</span>
    </div>
  );
}

function WatchButton({ children, done, onClick, pressed }: { children: ReactNode; done?: boolean; onClick: () => void; pressed?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={pressed}
      className={`absolute top-[188px] left-4 flex h-11 w-[176px] items-center justify-center gap-1.5 rounded-full text-[16px] transition-[background-color,transform] duration-150 ease-out active:scale-95 ${sf} ${
        done ? "bg-success text-white" : "bg-brand text-ink"
      }`}
    >
      {children}
    </button>
  );
}

function useReducedMotion() {
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduce(m.matches);
    const t = setTimeout(update, 0);
    m.addEventListener("change", update);
    return () => {
      clearTimeout(t);
      m.removeEventListener("change", update);
    };
  }, []);
  return reduce;
}

const at = (hhmm: string) => `2032-07-30T${hhmm}:00+05:30`;

/* W1 Call room — live countdown to Call room 2. */
function CallRoom() {
  const now = useMockClock(WATCH_NOW);
  const [sent, setSent] = useState(false);
  return (
    <WatchFrame label="Call room countdown">
      <Photo photo={photos.athleticsBlocks} sizes="208px" decorative tint="#000" tintOpacity={0.68} className="absolute inset-0" />
      <Top label="Call room" time={istClock(now)} />
      <div className="absolute top-[46px] left-4 flex flex-col leading-[1.1]">
        <p className="text-[44px] font-bold tabular-nums" aria-live="polite" aria-atomic="true">
          {formatCountdown(Date.parse(callRoom.opens) - now)}
        </p>
        <p className={grey}>{callRoom.name} · Lane {ATHLETE.lane}</p>
      </div>
      <WatchButton pressed={sent} done={sent} onClick={() => setSent(!sent)}>
        {sent ? "Coach notified" : "I’m on my way"}
      </WatchButton>
    </WatchFrame>
  );
}

/* W2 Bus — live countdown to bus A12. */
function Bus() {
  const now = useMockClock(at("16:10"));
  const [sent, setSent] = useState(false);
  useEffect(() => {
    if (!sent) return;
    const t = setTimeout(() => setSent(false), 2000);
    return () => clearTimeout(t);
  }, [sent]);
  return (
    <WatchFrame label="Athlete bus">
      <Photo photo={photos.bus} sizes="208px" decorative tint="#000" tintOpacity={0.68} className="absolute inset-0" />
      <Top label="Travel" time={istClock(now)} />
      <div className="absolute top-[46px] left-4 flex flex-col gap-[2px] leading-[1.1]">
        <p className={`text-[17px] ${sf}`}>Bus A12</p>
        <p className="text-[44px] font-bold tabular-nums" aria-live="polite" aria-atomic="true">
          {formatCountdown(Date.parse(at("16:15")) - now)}
        </p>
        <p className={grey}>Stop B4 · 3 min walk</p>
      </div>
      <WatchButton done={sent} onClick={() => setSent(true)}>
        {sent ? "Opened on iPhone" : "Directions"}
      </WatchButton>
    </WatchFrame>
  );
}

/* W3 Readiness — ring fills to 82 on open; tap to replay. */
function Readiness() {
  const reduce = useReducedMotion();
  const [run, setRun] = useState(0);
  const [fill, setFill] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setFill(readinessToday.score), reduce ? 0 : 60);
    return () => clearTimeout(t);
  }, [run, reduce]);
  const c = 2 * Math.PI * 58;
  return (
    <WatchFrame label="Readiness">
      <button
        type="button"
        className="absolute inset-0 rounded-[44px]"
        aria-label={`Readiness ${readinessToday.score}, ready to race. Tap to replay.`}
        onClick={() => {
          setFill(0);
          setRun((r) => r + 1);
        }}
      >
        <Top label="Readiness" time="07:02" />
        <svg className="absolute inset-0" width="208" height="248" viewBox="0 0 208 248" aria-hidden="true">
          <circle cx="104" cy="128" r="58" fill="none" stroke="#1F2A20" strokeWidth="14" />
          <circle
            cx="104" cy="128" r="58" fill="none" stroke="var(--accent-success)" strokeWidth="14" strokeLinecap="round"
            strokeDasharray={c}
            strokeDashoffset={c * (1 - fill / 100)}
            transform="rotate(-90 104 128)"
            style={{ transition: fill && !reduce ? "stroke-dashoffset 900ms cubic-bezier(.2,.7,.2,1)" : "none" }}
          />
        </svg>
        <span className="absolute top-[104px] left-0 w-full text-center text-[40px] leading-[1.1] font-bold">{readinessToday.score}</span>
        <span className={`absolute top-[206px] left-0 w-full text-center ${grey}`}>Ready to race</span>
      </button>
    </WatchFrame>
  );
}

/* W4 Checked in — success state after the call room check-in. */
function CheckedIn() {
  return (
    <WatchFrame label="Checked in">
      <Top label="Call room" time="18:56" />
      <svg className="watch-pop absolute top-14 left-[72px]" width="64" height="64" viewBox="0 0 64 64" aria-hidden="true">
        <circle cx="32" cy="32" r="32" fill="var(--accent-success)" />
        <path d="M19 33L28 42L45 22" stroke="white" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
      <p className="absolute top-[134px] left-0 w-full text-center text-[22px] leading-[1.1] font-bold" role="status">Checked in</p>
      <p className={`absolute top-[166px] left-0 w-full text-center ${grey}`}>Lane {ATHLETE.lane} · Race at {ATHLETE.race}</p>
      <p className={`absolute top-[188px] left-0 w-full text-center ${grey}`}>Stay in {callRoom.name}</p>
    </WatchFrame>
  );
}

/* W5 To your seat (spectator) — distance counts down as you walk. */
function ToYourSeat() {
  const now = useMockClock(at("18:12"));
  const walked = Math.floor((now - Date.parse(at("18:12"))) / 1000);
  const metres = Math.max(10, 120 - walked);
  return (
    <WatchFrame label="Directions to your seat">
      <Photo photo={photos.seats} sizes="208px" decorative tint="#000" tintOpacity={0.72} className="absolute inset-0" />
      <Top label="To your seat" time={istClock(now)} />
      <svg className="absolute top-12 left-4" width="64" height="64" viewBox="0 0 64 64" aria-hidden="true">
        <circle cx="32" cy="32" r="32" fill="var(--accent-brand)" />
        <path d="M32 16V48M43 27L32 16L21 27" stroke="#1A1712" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
      <div className="absolute top-[124px] left-4 flex flex-col gap-[2px] leading-[1.1]">
        <p className="text-[34px] font-bold tabular-nums">{metres} m</p>
        <p className={grey}>Straight to Gate 4</p>
        <p className={grey}>Taps when you turn</p>
      </div>
    </WatchFrame>
  );
}

/* W6 Live score (spectator) — match clock runs. */
function LiveScore() {
  const now = useMockClock(at("18:12"));
  const s = 38 * 60 + 12 + Math.floor((now - Date.parse(at("18:12"))) / 1000);
  const clock = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  return (
    <WatchFrame label="Live hockey score">
      <Photo photo={photos.hockey} sizes="208px" decorative tint="#000" tintOpacity={0.72} className="absolute inset-0" />
      <Top label="Hockey" time={istClock(now)} tone="live" />
      <dl className="absolute top-[50px] left-4 flex w-[176px] flex-col gap-2.5 leading-[1.1]">
        <div className="flex items-center justify-between text-white">
          <dt className={`text-[20px] ${sf}`}>India</dt>
          <dd className="text-[38px] font-bold">2</dd>
        </div>
        <div className="flex items-center justify-between text-[#9e9e9e]">
          <dt className={`text-[20px] ${sf}`}>Australia</dt>
          <dd className="text-[38px] font-bold">1</dd>
        </div>
      </dl>
      <p className={`absolute top-[196px] left-4 tabular-nums ${grey}`}>3rd quarter · {clock}</p>
    </WatchFrame>
  );
}

export function WatchScreens() {
  return (
    <>
      <section aria-labelledby="w-athlete">
        <h2 id="w-athlete" className="t-title-2 mx-auto max-w-[1700px]">Athlete</h2>
        <div className="flex snap-x snap-mandatory gap-10 overflow-x-auto pt-[156px] pb-[156px]">
          <CallRoom />
          <Bus />
          <Readiness />
          <CheckedIn />
        </div>
      </section>
      <section aria-labelledby="w-fan">
        <h2 id="w-fan" className="t-title-2 mx-auto max-w-[1700px]">Spectator</h2>
        <div className="flex snap-x snap-mandatory gap-10 overflow-x-auto pt-[156px] pb-[156px]">
          <ToYourSeat />
          <LiveScore />
        </div>
      </section>
    </>
  );
}
