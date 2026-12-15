import { WatchScreens } from "./screens";

export const metadata = { title: "Apple Watch" };

export default function Watch() {
  return (
    <main className="min-h-dvh bg-sunken px-6 py-16">
      <h1 className="t-display-l mx-auto max-w-[1700px]">Apple Watch</h1>
      <p className="t-subhead mx-auto mt-1 max-w-[1700px] text-ink-2">Glanceable moments for athletes and spectators. Tap a screen to try it.</p>
      <div className="mx-auto mt-8 max-w-[1700px]">
        <WatchScreens />
      </div>
    </main>
  );
}
