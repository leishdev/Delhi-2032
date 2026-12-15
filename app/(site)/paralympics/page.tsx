import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = { title: "Paralympics", description: "The Delhi 2032 Paralympic Games. Speculative concept, not affiliated with the IPC or IOC." };

export default function Paralympics() {
  return (
    <div className="mx-auto flex max-w-[1440px] flex-col items-center gap-10 px-5 py-12 md:px-10 lg:flex-row lg:gap-16 lg:px-20 lg:py-20">
      <div className="flex flex-1 flex-col items-start gap-6">
        <p className="t-headline text-ink-2">24 August – 5 September 2032</p>
        <h1 className="t-web-display max-w-[620px]">The Paralympic Games, same city, same venues.</h1>
        <p className="t-web-body max-w-[560px] text-ink-2">
          Twenty-two sports at the venues you know from the summer, with the same step-free routes, accessible seating and audio description. Tickets go on sale after the Olympic Games.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href="/accessibility" className="t-headline inline-flex h-[52px] items-center rounded-full bg-brand px-6 text-[var(--text-on-brand)]">How we make the Games accessible</Link>
          <Link href="/schedule" className="t-headline inline-flex h-[52px] items-center rounded-full bg-sunken px-6">Olympic schedule</Link>
        </div>
      </div>
      <div className="flex aspect-[560/520] w-full max-w-[560px] shrink-0 items-center justify-center rounded-[40px] bg-surface lg:w-[560px]">
        <Image src="/brand/emblem-paralympic.svg" alt="Delhi 2032 Paralympic emblem" width={221} height={300} className="h-[58%] w-auto" />
      </div>
    </div>
  );
}
