"use client";
// 08 Profile and accessibility (Figma 29:1077). Toggles persist and change Wayfinding and Checkout.
import Link from "next/link";
import { useEffect, useState } from "react";
import { Icon, type IconName } from "@/components/icons";
import { Screen, Section, Toast, Toggle } from "@/components/ui";
import { useSettings, type Settings } from "@/lib/settings";

const access: { key: keyof Omit<Settings, "role">; icon: IconName; label: string }[] = [
  { key: "stepFree", icon: "access", label: "Step-free routes" },
  { key: "vibrate", icon: "bell", label: "Vibrate for alerts" },
  { key: "quietRooms", icon: "heart", label: "Show quiet rooms" },
  { key: "audioDescription", icon: "person", label: "Audio description" },
];

export default function Profile() {
  const [s, set] = useSettings();
  const [toast, setToast] = useState<string | null>(null);
  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 2000);
    return () => clearTimeout(id);
  }, [toast]);

  const prefs: { icon: IconName; label: string; value: string; href?: string }[] = [
    { icon: "star", label: "Following", value: "India, Athletics, Hockey", href: "/app/schedule" },
    { icon: "bell", label: "Notifications", value: "On" },
    { icon: "map", label: "Language", value: "English" },
  ];

  return (
    <>
      <Screen>
        <h1 className="t-display-l">Profile</h1>
        <Link href="/app/welcome" className="flex items-center gap-3.5 rounded-[20px] bg-surface px-4 py-3.5">
          <span className="t-title-2 flex size-[52px] items-center justify-center rounded-full bg-brand text-[var(--text-on-brand)]">A</span>
          <span className="flex flex-1 flex-col gap-[2px]">
            <span className="t-headline">Aarav Mehta</span>
            <span className="t-footnote text-ink-2">Spectator · 3 tickets</span>
          </span>
          <Icon name="chevron" size={18} className="text-ink-3" />
        </Link>

        <Section title="Accessibility">
          <ul className="overflow-hidden rounded-[20px] bg-surface [&>*+*]:border-t [&>*+*]:border-subtle">
            {access.map((a) => (
              <li key={a.key} className="flex items-center gap-3.5 px-4 py-3">
                <Icon name={a.icon} size={22} />
                <span className="t-body flex-1" id={`lbl-${a.key}`}>{a.label}</span>
                <Toggle label={a.label} checked={s[a.key]} onChange={(v) => set({ [a.key]: v })} />
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Preferences">
          <ul className="overflow-hidden rounded-[20px] bg-surface [&>*+*]:border-t [&>*+*]:border-subtle">
            {prefs.map((p) => {
              const inner = (
                <>
                  <Icon name={p.icon} size={22} />
                  <span className="t-body flex-1 text-left">{p.label}</span>
                  <span className="t-body truncate text-ink-2">{p.value}</span>
                  <Icon name="chevron" size={18} className="shrink-0 text-ink-3" />
                </>
              );
              const cls = "flex w-full items-center gap-3.5 px-4 py-3.5";
              return (
                <li key={p.label}>
                  {p.href ? (
                    <Link href={p.href} className={cls}>{inner}</Link>
                  ) : (
                    <button type="button" className={cls} onClick={() => setToast("Demo only")}>{inner}</button>
                  )}
                </li>
              );
            })}
          </ul>
        </Section>
      </Screen>
      <Toast message={toast} />
    </>
  );
}
