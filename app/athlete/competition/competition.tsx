"use client";
// Competition: countdown to the call room, a checklist that is remembered, and check-in.
import { Button, cx, IconButton, Screen, Section, Toast, useToast } from "@/components/ui";
import { ATHLETE, callRoom, checklist, formatCountdown, MOCK_NOW } from "@/data/athlete";
import { useMockClock } from "@/lib/clock";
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
        <div className="flex justify-between">
          <IconButton icon="back" label="Back to My day" href="/athlete" />
          <IconButton icon="share" label="Share" onClick={() => setToast("Demo only")} />
        </div>

        <header className="flex flex-col gap-1 px-1">
          <h1 className="t-display-m">{ATHLETE.event}</h1>
          <p className="t-body text-ink-2">Lane {ATHLETE.lane}, bib {ATHLETE.bib}, race at {ATHLETE.race}</p>
        </header>

        {checkedIn ? (
          <div key="in" className="fade-in flex min-h-[156px] flex-col items-center justify-center gap-2 rounded-[24px] bg-surface p-5 text-center" role="status">
            <span className="flex size-12 items-center justify-center rounded-full bg-success">
              <Tick size={24} />
            </span>
            <p className="t-title-2">Checked in</p>
            <p className="t-subhead text-ink-2">Stay in {callRoom.name}, {callRoom.window}</p>
          </div>
        ) : (
          <div key="out" className="fade-in flex min-h-[156px] flex-col items-center justify-center gap-1 rounded-[24px] bg-inverse p-5 text-center text-white">
            <p className="t-subhead" id="cr-label">Call room opens in</p>
            <p className="t-num-xl" aria-live="polite" aria-atomic="true" aria-describedby="cr-label">{formatCountdown(left)}</p>
            <p className="t-subhead">{callRoom.name}, {callRoom.window}</p>
          </div>
        )}

        <Section title="Bring to the call room">
          <ul className="flex flex-col rounded-[24px] bg-surface py-2">
            {checklist.map((c) => {
              const on = !!done[c.id];
              return (
                <li key={c.id}>
                  <label className="flex min-h-[52px] cursor-pointer items-center gap-4 px-4">
                    <input type="checkbox" className="peer sr-only" checked={on} onChange={(e) => setDone({ ...done, [c.id]: e.target.checked })} />
                    <span
                      aria-hidden="true"
                      className={cx(
                        "flex size-7 shrink-0 items-center justify-center rounded-full transition-colors duration-150 ease-[var(--ease)] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink",
                        on ? "bg-success" : "bg-sunken",
                      )}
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
          <Button kind="secondary" className="w-full" onClick={() => setCheckedIn(false)}>Undo check-in</Button>
        ) : (
          <Button className="w-full" onClick={() => setCheckedIn(true)}>Check in</Button>
        )}
      </Screen>
      <Toast message={toast} />
    </>
  );
}
