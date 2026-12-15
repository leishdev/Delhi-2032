"use client";
import { useState } from "react";
import { IconButton } from "@/components/ui";
import { useBack } from "@/lib/back";
import { usePersisted } from "@/lib/settings";

export function CoachBack() {
  const back = useBack("/coach");
  return <IconButton icon="back" label="Back to squad" onClick={back} size={44} />;
}

/** Debrief note (Figma 24:240), editable and kept on this device. */
export function DebriefNote({ athleteId, initial }: { athleteId: string; initial: string }) {
  const [note, setNote] = usePersisted(`d2032.coach.note.${athleteId}`, initial);
  const [edited, setEdited] = useState(false);
  return (
    <section className="flex flex-col gap-3 rounded-[20px] bg-surface p-5">
      <div className="flex items-baseline justify-between">
        <h2 className="t-title-2">
          <label htmlFor={`note-${athleteId}`}>Debrief note</label>
        </h2>
        <p className="t-footnote text-ink-2" aria-live="polite">{edited ? "Saved on this iPad" : ""}</p>
      </div>
      <textarea
        id={`note-${athleteId}`}
        value={note}
        onChange={(e) => { setNote(e.target.value); setEdited(true); }}
        rows={2}
        placeholder="Add a note for the debrief."
        className="t-body w-full resize-none rounded-[14px] bg-canvas px-4 py-3.5 outline-none placeholder:text-ink-2"
      />
    </section>
  );
}
