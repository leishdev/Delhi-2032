"use client";
import { useEffect, useId, useRef, useState } from "react";
import { Button } from "@/components/ui";
import { useSentMessages } from "@/lib/coach-messages";

/** "Message squad" / "Message athlete": opens a modal composer; sent messages are kept in localStorage. */
export function ComposeButton({ to, label }: { to: string; label: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [text, setText] = useState("");
  const [sent, setSent] = useState<string | null>(null);
  const [messages, setMessages] = useSentMessages();
  const id = useId();

  useEffect(() => {
    if (!sent) return;
    const t = setTimeout(() => setSent(null), 2200);
    return () => clearTimeout(t);
  }, [sent]);

  const send = () => {
    const body = text.trim();
    if (!body) return;
    setMessages([{ to, text: body, at: new Date().toISOString() }, ...messages]);
    setText("");
    ref.current?.close();
    setSent(`Sent to ${to}`);
  };

  return (
    <>
      <Button kind="secondary" className="h-12! px-5" onClick={() => ref.current?.showModal()}>
        {label}
      </Button>
      <dialog
        ref={ref}
        aria-labelledby={`${id}-t`}
        className="m-auto w-[480px] max-w-[calc(100%-32px)] rounded-[24px] bg-surface p-6 text-ink backdrop:bg-[rgba(26,23,18,0.4)]"
      >
        <form method="dialog" onSubmit={(e) => { e.preventDefault(); send(); }} className="flex flex-col gap-4">
          <h2 id={`${id}-t`} className="t-title-2">Message {to}</h2>
          <label className="flex flex-col gap-1.5">
            <span className="t-footnote text-ink-2">Message</span>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={4}
              autoFocus
              placeholder="Bus A14 leaves the village at 17:20."
              className="t-body resize-none rounded-[14px] bg-canvas px-4 py-3 outline-none"
            />
          </label>
          <div className="flex justify-end gap-3">
            <Button kind="secondary" className="h-12! px-5" onClick={() => ref.current?.close()}>Cancel</Button>
            <Button type="submit" className="h-12! px-5" disabled={!text.trim()}>Send</Button>
          </div>
        </form>
      </dialog>
      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-8 z-30 flex justify-center">
        {sent && <span className="t-subhead-strong rounded-full bg-inverse px-4 py-2.5 text-white shadow-[0_8px_24px_rgba(26,20,13,0.18)]">{sent}</span>}
      </div>
    </>
  );
}
