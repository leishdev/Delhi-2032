import { WatchFrame } from "@/components/device-frames";

export const metadata = { title: "Apple Watch" };

const screens = ["Call room", "Bus", "Readiness", "Checked in", "To your seat", "Live score"];

// Placeholder frames — watch screens are built in Phase 4.
export default function Watch() {
  return (
    <main className="min-h-dvh bg-sunken px-6 py-16">
      <h1 className="t-display-l mx-auto max-w-[1700px]">Apple Watch</h1>
      <div className="mx-auto mt-4 flex max-w-[1700px] snap-x snap-mandatory gap-10 overflow-x-auto pt-[156px] pb-[156px]">
        {screens.map((s) => (
          <WatchFrame key={s} label={s}>
            <p className="p-5 text-[17px] font-semibold">{s}</p>
          </WatchFrame>
        ))}
      </div>
    </main>
  );
}
