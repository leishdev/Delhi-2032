"use client";
// Not in Figma: messages the coach sent from "Message squad" or "Message athlete", kept on this device.
import { ComposeButton } from "@/components/coach/compose";
import { useSentMessages } from "@/lib/coach-messages";

const received = [
  { from: "N. Kaur", text: "On bus A14, at the stadium by 17:45.", at: "17:21" },
  { from: "Team doctor", text: "Physio slots free at 21:00 and 21:30 for anyone racing tonight.", at: "15:02" },
];

const hhmm = (iso: string) => new Date(iso).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });

export function Messages() {
  const [sent] = useSentMessages();
  return (
    <div className="flex flex-col gap-6">
      <header className="flex items-end justify-between">
        <div>
          <p className="t-subhead text-ink-2">Team India · Athletics</p>
          <h1 className="t-display-l">Messages</h1>
        </div>
        <ComposeButton to="the squad" label="Message squad" />
      </header>
      <section aria-labelledby="sent-h" className="flex flex-col gap-2.5">
        <h2 id="sent-h" className="t-title-2">Sent</h2>
        {sent.length === 0 ? (
          <p className="t-subhead rounded-[20px] bg-surface px-5 py-4 text-ink-2">Nothing sent yet. Messages you send from Squad or an athlete page show here.</p>
        ) : (
          <ul className="flex flex-col overflow-hidden rounded-[20px] bg-surface">
            {sent.map((m, i) => (
              <li key={m.at + i} className={`flex gap-4 px-5 py-3.5 ${i < sent.length - 1 ? "border-b border-subtle" : ""}`}>
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="t-footnote text-ink-2">To {m.to}</span>
                  <span className="t-subhead">{m.text}</span>
                </span>
                <span className="t-footnote text-ink-2 tabular-nums">{hhmm(m.at)}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
      <section aria-labelledby="in-h" className="flex flex-col gap-2.5">
        <h2 id="in-h" className="t-title-2">Received</h2>
        <ul className="flex flex-col overflow-hidden rounded-[20px] bg-surface">
          {received.map((m, i) => (
            <li key={m.from} className={`flex gap-4 px-5 py-3.5 ${i < received.length - 1 ? "border-b border-subtle" : ""}`}>
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="t-subhead-strong">{m.from}</span>
                <span className="t-subhead text-ink-2">{m.text}</span>
              </span>
              <span className="t-footnote text-ink-2 tabular-nums">{m.at}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
