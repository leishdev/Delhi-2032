"use client";
// Welcome: one photo, one question, three choices. Fits the screen without scrolling.
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Icon, type IconName } from "@/components/icons";
import { Photo } from "@/components/photo";
import { Button, cx } from "@/components/ui";
import { photos } from "@/data/photos";
import { useSettings, type Role } from "@/lib/settings";

const roles: { id: Role; icon: IconName; title: string; sub: string; href: string }[] = [
  { id: "spectator", icon: "ticket", title: "Spectator", sub: "Tickets, schedule and directions", href: "/app" },
  { id: "athlete", icon: "star", title: "Athlete", sub: "Your competition day", href: "/athlete" },
  { id: "coach", icon: "person", title: "Coach or team official", sub: "Your squad and results", href: "/coach" },
];

export default function Welcome() {
  const [settings, set] = useSettings();
  const [picked, setPicked] = useState<Role | null>(null);
  const role = picked ?? settings.role;
  const router = useRouter();

  return (
    <div className="bleed-top flex h-[calc(100%+var(--status-h))] flex-col bg-surface" data-hero-dark>
      <Photo photo={photos.indiaGate} sizes="(max-width: 500px) 100vw, 402px" priority className="settle-img min-h-[140px] flex-1" />
      <div className="stagger flex flex-col px-5 pt-6 pb-[max(24px,var(--home-indicator))]">
        <h1 className="t-display-l">Welcome to Delhi 2032</h1>
        <p className="t-body mt-2 text-ink-2">How are you taking part?</p>
        <div role="radiogroup" aria-label="How you’re taking part" className="mt-5 flex flex-col gap-2">
          {roles.map((r) => {
            const on = r.id === role;
            return (
              <button
                key={r.id}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => setPicked(r.id)}
                className={cx(
                  "press flex min-h-[68px] items-center gap-4 rounded-[18px] px-4 text-left transition-colors duration-150 ease-[var(--ease)]",
                  on ? "bg-inverse text-white" : "bg-canvas text-ink",
                )}
              >
                <Icon name={r.icon} size={24} />
                <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <span className="t-headline">{r.title}</span>
                  <span className={cx("t-subhead", on ? "text-white" : "text-ink-2")}>{r.sub}</span>
                </span>
              </button>
            );
          })}
        </div>
        <Button
          className="mt-5 w-full"
          onClick={() => {
            set({ role });
            router.push(roles.find((r) => r.id === role)!.href, { transitionTypes: ["nav-forward"] });
          }}
        >
          Continue
        </Button>
        <Link href="/app/me" className="t-subhead-strong mt-1 flex min-h-11 items-center justify-center text-ink-2">
          Accessibility settings
        </Link>
      </div>
    </div>
  );
}
