// Not in Figma: squad schedule, built from the Squad table so the sidebar never dead-ends.
import Link from "next/link";
import { Icon } from "@/components/icons";
import { Photo } from "@/components/photo";
import { photos } from "@/data/photos";
import { squad } from "@/data/coach";

export const metadata = { title: "Schedule" };

const order = ["menon", "rathore", "kaur", "singh", "das"];

export default function CoachSchedule() {
  const rows = order.map((id) => squad.find((a) => a.id === id)!);
  return (
    <div className="flex flex-col gap-6">
      <header className="flex min-h-11 items-center">
        <h1 className="t-display-l">Schedule</h1>
      </header>
      <ol className="stagger flex flex-col overflow-hidden rounded-[24px] bg-surface py-2">
        {rows.map((a) => (
          <li key={a.id} >
            <Link href={`/coach/athletes/${a.id}`} transitionTypes={["nav-forward"]} className="flex min-h-[72px] items-center gap-4 px-5 py-3 transition-colors duration-150 ease-[var(--ease)] hover:bg-canvas">
              <span className="t-headline w-[88px] shrink-0 narrow:w-[52px] tabular-nums">{a.slot.split(", ").pop()}</span>
              <Photo photo={photos[a.photo]} sizes="48px" decorative className="size-12 shrink-0 rounded-[12px]" />
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="t-subhead-strong">{a.event}</span>
                <span className="t-footnote text-ink-2">{a.name}, {a.status}</span>
              </span>
              <Icon name="chevron" size={20} className="text-ink-2" />
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
