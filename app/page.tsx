import Link from "next/link";

// Placeholder until Phase 6 (website Home from Figma node 29:1426).
export default function Home() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16 md:px-20">
      <h1 className="t-web-display">The Games come to Delhi.</h1>
      <p className="t-web-body mt-4 text-ink-2">
        Website in progress. <Link className="text-live underline" href="/prototype">Open the prototype hub</Link>.
      </p>
      <footer className="t-footnote mt-16 text-ink-2">Speculative concept, not affiliated with the IOC.</footer>
    </main>
  );
}
