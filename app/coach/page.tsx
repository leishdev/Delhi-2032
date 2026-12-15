import Link from "next/link";

export const metadata = { title: "Coach dashboard" };

// Squad dashboard (Figma 29:1334) is the next build phase; this keeps the Welcome "Coach" choice from dead-ending.
export default function Squad() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 p-10 text-center">
      <h1 className="t-display-l">Coach dashboard</h1>
      <p className="t-body max-w-md text-ink-2">The squad overview and athlete debrief are coming in the next update.</p>
      <div className="mt-4 flex gap-3">
        <Link href="/app/welcome" className="t-headline inline-flex h-[52px] items-center rounded-full bg-sunken px-6">Choose another role</Link>
        <Link href="/prototype" className="t-headline inline-flex h-[52px] items-center rounded-full bg-brand px-6 text-[var(--text-on-brand)]">Prototype hub</Link>
      </div>
    </div>
  );
}
