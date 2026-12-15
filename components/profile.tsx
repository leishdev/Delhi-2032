"use client";
// Profile and accessibility, shared by the fan app and the athlete app.
// The access toggles are one settings store, so they change Directions and Checkout everywhere.
import Link from "next/link";
import { Icon, type IconName } from "@/components/icons";
import { Screen, Section, Toast, Toggle, useToast } from "@/components/ui";
import { useSettings, type Settings } from "@/lib/settings";

const access: { key: keyof Omit<Settings, "role">; label: string }[] = [
  { key: "stepFree", label: "Step-free routes" },
  { key: "vibrate", label: "Vibrate for alerts" },
  { key: "quietRooms", label: "Show quiet rooms" },
  { key: "audioDescription", label: "Audio description" },
];

export type Pref = { icon: IconName; label: string; value: string; href?: string };

export function ProfileScreen({
  name, subtitle, initials, avatarClass, prefs,
}: { name: string; subtitle: string; initials: string; avatarClass: string; prefs: Pref[] }) {
  const [s, set] = useSettings();
  const [toast, setToast] = useToast();

  return (
    <>
      <Screen gap={20}>
        <header className="flex min-h-11 items-center">
          <h1 className="t-display-l">Profile</h1>
        </header>
        <Link href="/app/welcome" className="press flex items-center gap-4 rounded-[24px] bg-surface p-4">
          <span className={`t-title-2 flex size-14 items-center justify-center rounded-full ${avatarClass}`}>{initials}</span>
          <span className="flex flex-1 flex-col gap-0.5">
            <span className="t-headline">{name}</span>
            <span className="t-subhead text-ink-2">{subtitle}</span>
          </span>
          <Icon name="chevron" size={18} className="text-ink-2" />
        </Link>

        <Section title="Accessibility">
          <ul className="flex flex-col rounded-[24px] bg-surface py-2">
            {access.map((a) => (
              <li key={a.key} className="flex min-h-[52px] items-center gap-3 px-4">
                <span className="t-body flex-1">{a.label}</span>
                <Toggle label={a.label} checked={s[a.key]} onChange={(v) => set({ [a.key]: v })} />
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Preferences">
          <ul className="flex flex-col rounded-[24px] bg-surface py-2">
            {prefs.map((p) => {
              const inner = (
                <>
                  <span className="t-body flex-1 text-left">{p.label}</span>
                  <span className="t-body truncate text-ink-2">{p.value}</span>
                  <Icon name="chevron" size={18} className="shrink-0 text-ink-2" />
                </>
              );
              const cls = "press flex min-h-[52px] w-full items-center gap-3 px-4 active:bg-canvas";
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
