"use client";
// 02 Competition (Figma 29:1290): live countdown to the call room, a checklist that persists,
// and a check-in success state.
import { Button, IconButton, Screen, Section, Toast, useToast } from "@/components/ui";
import { ATHLETE, callRoom, checklist, formatCountdown, MOCK_NOW } from "@/data/athlete";
import { useMockClock } from "@/lib/clock";
import { Photo } from "@/components/photo";
import { photos } from "@/data/photos";
import { usePersisted } from "@/lib/settings";

function Tick({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M2.5 7.5L5.5 10.5L11.5 3.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Competition() {
  const now = useMockClock(MOCK_NOW, 15000);
  const left = Date.parse(callRoom.opens) - now;
  const [done, setDone] = usePersisted<Record<string, boolean>>(
    "d2032.athlete.checklist",
    Object.fromEntries(checklist.map((c) => [c.id, c.done])),
  );
  const [checkedIn, setCheckedIn] = usePersisted("d2032.athlete.checkedIn", false);
  const [toast, setToast] = useToast();

  return (
    <>
      <Screen gap={20}>
        <div className="-mx-0.5 flex items-start justify-between">
          <IconButton icon="back" label="Back to My day" href="/athlete" />
          <IconButton icon="share" label="Share" onClick={() => setToast("Demo only")} />
        </div>

        <header className="flex flex-col gap-1">
          <h1 className="t-display-m">{ATHLETE.event}</h1>
          <p className="t-subhead text-ink-2">Lane {ATHLETE.lane} · Bib {ATHLETE.bib} · Race at {ATHLETE.race}</p>
        </header>

        {checkedIn ? (
          <div className="flex flex-col items-center gap-1 rounded-[24px] bg-surface p-4 text-center" role="status">
            <span className="mb-1 flex size-12 items-center justify-center rounded-full bg-success">
              <Tick size={24} />
            </span>
            <p className="t-title-2">Checked in</p>
            <p className="t-footnote text-ink-2">Stay in {callRoom.name} · {callRoom.window}</p>
          </div>
        ) : (
          <div className="relative flex flex-col items-center gap-1 overflow-hidden rounded-[24px] bg-inverse p-4 text-center text-white">
            <Photo photo={photos.athleticsTrack} sizes="(max-width: 500px) 100vw, 370px" decorative priority tint="#1A1712" tintOpacity={0.62} className="absolute inset-0" />
            <p className="t-subhead relative text-white/80" id="cr-label">Call room opens in</p>
            <p className="t-num-xl relative" aria-live="polite" aria-atomic="true" aria-describedby="cr-label">
              {formatCountdown(left)}
            </p>
            <p className="t-footnote relative text-white/80">{callRoom.name} · {callRoom.window}</p>
          </div>
        )}

        <Section title="Bring to the call room">
          <ul className="overflow-hidden rounded-[20px] bg-surface [&>*+*]:border-t [&>*+*]:border-subtle">
            {checklist.map((c) => {
              const on = !!done[c.id];
              return (
                <li key={c.id}>
                  <label className="flex min-h-12 cursor-pointer items-center gap-3.5 px-4 py-[13px]">
                    <input
                      type="checkbox"
                      className="peer sr-only"
                      checked={on}
                      onChange={(e) => setDone({ ...done, [c.id]: e.target.checked })}
                    />
                    <span
                      aria-hidden="true"
                      className={`flex size-6 shrink-0 items-center justify-center rounded-[7px] transition-colors duration-150 ease-out peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink ${
                        on ? "bg-success" : "border-2 border-subtle"
                      }`}
                    >
                      {on && <Tick />}
                    </span>
                    <span className="t-body flex-1">{c.label}</span>
                  </label>
                </li>
              );
            })}
          </ul>
        </Section>

        {checkedIn ? (
          <Button kind="secondary" className="w-full" onClick={() => setCheckedIn(false)}>
            Undo check-in
          </Button>
        ) : (
          <Button className="w-full" onClick={() => setCheckedIn(true)}>
            Check in with accreditation
          </Button>
        )}
      </Screen>
      <Toast message={toast} />
    </>
  );
}
