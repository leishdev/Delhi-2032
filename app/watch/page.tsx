import { WatchScreens } from "./screens";

export const metadata = { title: "Apple Watch" };

export default function Watch() {
  return (
    <main className="fade-in min-h-dvh bg-canvas px-6 py-14 md:px-16">
      <div className="mx-auto max-w-[1200px]">
        <h1 className="t-display-l">Apple Watch</h1>
        <p className="t-body mt-1 text-ink-2">Tap a watch to try it</p>
        <div className="mt-10">
          <WatchScreens />
        </div>
      </div>
    </main>
  );
}
