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
      <header>
        <p className="t-subhead text-ink-2">Friday, 30 July</p>
        <h1 className="t-display-l">Schedule</h1>
      </header>
      <ol className="flex flex-col overflow-hidden rounded-[20px] bg-surface">
        {rows.map((a, i) => (
          <li key={a.id} className={i < rows.length - 1 ? "border-b border-subtle" : ""}>
            <Link href={`/coach/athletes/${a.id}`} className="flex min-h-[72px] items-center gap-4 px-5 py-3 transition-colors duration-150 ease-out hover:bg-canvas">
              <span className="t-headline w-[88px] shrink-0 narrow:w-[52px] tabular-nums">{a.slot.split(" · ")[1]}</span>
              <Photo photo={photos[a.photo]} sizes="48px" decorative className="size-12 shrink-0 rounded-[12px]" />
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="t-subhead-strong">{a.event}</span>
                <span className="t-footnote text-ink-2">{a.name} · {a.status}</span>
              </span>
              <Icon name="chevron" size={20} className="text-ink-2" />
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
