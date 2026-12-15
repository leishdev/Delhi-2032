"use client";
// 01 Welcome (Figma 29:1073)
import Image from "next/image";
import { Photo } from "@/components/photo";
import { photos } from "@/data/photos";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Icon, type IconName } from "@/components/icons";
import { Button } from "@/components/ui";
import { useSettings, type Role } from "@/lib/settings";

const roles: { id: Role; icon: IconName; title: string; sub: string; href: string }[] = [
  { id: "spectator", icon: "ticket", title: "Spectator", sub: "Tickets, schedule and directions", href: "/app" },
  { id: "athlete", icon: "star", title: "Athlete", sub: "Your competition day and transport", href: "/athlete" },
  { id: "coach", icon: "person", title: "Coach or team official", sub: "Your squad and live results", href: "/coach" },
];

export default function Welcome() {
  const [settings, set] = useSettings();
  const [picked, setPicked] = useState<Role | null>(null);
  const role = picked ?? settings.role;
  const router = useRouter();

  return (
    <div className="flex min-h-full flex-col bg-surface px-4 pt-2 pb-[max(34px,var(--home-indicator))]">
      <Image src="/brand/emblem-olympic.svg" alt="Delhi 2032" width={47} height={64} priority />
      <h1 className="t-display-l mt-7">
        Welcome to
        <br />
        Delhi 2032
      </h1>
      <p className="t-body mt-3 max-w-[350px] text-ink-2">Choose how you’re taking part. You can change this anytime in your profile.</p>
      <Photo photo={photos.indiaGate} sizes="(max-width: 500px) 100vw, 402px" priority className="mt-6 h-[188px] shrink-0 rounded-[24px]" />
      <div className="min-h-6 flex-1" />
      <div role="radiogroup" aria-label="How you’re taking part" className="flex flex-col gap-2.5">
        {roles.map((r) => {
          const on = r.id === role;
          return (
            <button
              key={r.id}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => setPicked(r.id)}
              className={`flex items-center gap-3.5 rounded-[18px] bg-canvas px-4 py-3.5 text-left transition-[border-color] duration-150 ${
                on ? "border-2 border-ink" : "border-2 border-canvas"
              }`}
            >
              <Icon name={r.icon} />
              <span className="flex min-w-0 flex-1 flex-col gap-[2px]">
                <span className="t-headline">{r.title}</span>
                <span className="t-footnote text-ink-2">{r.sub}</span>
              </span>
              <span
                aria-hidden="true"
                className={`flex size-[22px] items-center justify-center rounded-full ${on ? "bg-white" : "border-[1.5px] border-[#d5d1c8]"}`}
              >
                {on && <span className="size-2.5 rounded-full bg-ink" />}
              </span>
            </button>
          );
        })}
      </div>
      <Button
        className="mt-5 w-full"
        onClick={() => {
          set({ role });
          router.push(roles.find((r) => r.id === role)!.href);
        }}
      >
        Continue
      </Button>
      <Link href="/app/me" className="t-subhead-strong mt-2 flex min-h-11 items-center justify-center py-3">
        Accessibility settings
      </Link>
    </div>
  );
}
