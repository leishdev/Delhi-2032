import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = { title: "Paralympics", description: "The Delhi 2032 Paralympic Games. Speculative concept, not affiliated with the IPC or IOC." };

export default function Paralympics() {
  return (
    <div className="fade-in mx-auto flex max-w-[1440px] flex-col items-center gap-10 px-5 py-12 md:px-10 lg:flex-row lg:gap-16 lg:px-20 lg:py-20">
      <div className="stagger flex flex-1 flex-col items-start gap-6">
        <h1 className="t-web-display max-w-[620px]">The Paralympic Games</h1>
        <p className="t-web-body max-w-[560px] text-ink-2">
          Twenty-two sports, 24 August to 5 September 2032, at the same venues with the same step-free routes. Tickets go on sale after the Olympic Games.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href="/accessibility" className="press t-headline inline-flex h-14 items-center rounded-[16px] bg-brand px-7 text-[var(--text-on-brand)]">Accessibility</Link>
          <Link href="/schedule" className="press t-headline inline-flex h-14 items-center rounded-[16px] bg-sunken px-7">Olympic schedule</Link>
        </div>
      </div>
      <div className="flex aspect-[560/520] w-full max-w-[560px] shrink-0 items-center justify-center rounded-[32px] bg-surface lg:w-[560px]">
        <Image src="/brand/emblem-paralympic.svg" alt="Delhi 2032 Paralympic emblem" width={221} height={300} className="h-[58%] w-auto" />
      </div>
    </div>
  );
}
