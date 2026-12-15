"use client";
// Delhi 2032 components, v2. Flat white cards on a grey canvas, no borders or dividers,
// rounded-rectangle buttons, solid colours, opacity-only motion.
import Link from "next/link";
import { useEffect, useState, type ComponentProps, type ReactNode } from "react";
import { Icon } from "./icons";
import { Pictogram, type Sport } from "./pictograms";
import { Morph } from "./motion";
import { Photo } from "./photo";
import type { PhotoDef } from "@/data/photos";

export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");

/* Button: 56 high, radius 16, full words. Saffron is the main action. */
type ButtonKind = "brand" | "primary" | "secondary" | "inverse";
const buttonKinds: Record<ButtonKind, string> = {
  brand: "bg-brand text-[var(--text-on-brand)]",
  primary: "bg-inverse text-white",
  secondary: "bg-sunken text-ink",
  inverse: "bg-inverse text-white",
};
const buttonBase =
  "press t-headline inline-flex h-14 items-center justify-center gap-2 rounded-[16px] px-6 whitespace-nowrap disabled:cursor-not-allowed disabled:bg-sunken disabled:text-ink-2";

export function Button({ kind = "brand", className, ...rest }: { kind?: ButtonKind } & ComponentProps<"button">) {
  return <button type="button" className={cx(buttonBase, buttonKinds[kind], className)} {...rest} />;
}
export function ButtonLink({ kind = "brand", className, ...rest }: { kind?: ButtonKind } & ComponentProps<typeof Link>) {
  return <Link className={cx(buttonBase, buttonKinds[kind], className)} {...rest} />;
}

/* Sport tile: the only place sport colour appears. */
export const sportColor: Record<Sport, string> = {
  athletics: "var(--sport-athletics)",
  swimming: "var(--sport-swimming)",
  badminton: "var(--sport-badminton)",
  hockey: "var(--sport-hockey)",
  wrestling: "var(--sport-wrestling)",
};
export function SportTile({ sport, size = 44, className }: { sport: Sport; size?: number; className?: string }) {
  return (
    <span
      className={cx("relative inline-flex shrink-0 items-center justify-center", className)}
      style={{ width: size, height: size, borderRadius: size * 0.25, background: sportColor[sport], color: "var(--accent-brand)" }}
    >
      <Pictogram sport={sport} style={{ width: size * 0.716, height: size * 0.716 }} />
    </span>
  );
}

/* Card: white, radius 24, no border, no shadow. */
export function Card({ children, className, as: As = "div" }: { children: ReactNode; className?: string; as?: "div" | "section" | "article" }) {
  return <As className={cx("overflow-hidden rounded-[24px] bg-surface", className)}>{children}</As>;
}

/* Grouped list: one white card, rows separated by space rather than lines. */
export function GroupedList({ children, className, as: As = "ul" }: { children: ReactNode; className?: string; as?: "ul" | "div" }) {
  return <As className={cx("flex flex-col overflow-hidden rounded-[24px] bg-surface py-2", className)}>{children}</As>;
}

/* Event row: photo, title, one line of detail, trailing value. */
export function EventRow({
  sport, title, subtitle, trailing, href, dimmed, live, photo, morph,
}: { sport: Sport; title: string; subtitle?: string; trailing?: ReactNode; href?: string; dimmed?: boolean; live?: boolean; photo?: PhotoDef; morph?: string }) {
  const inner = (
    <>
      {photo ? (
        morph ? (
          <Morph name={morph}><Photo photo={photo} sizes="56px" decorative className="size-14 shrink-0 rounded-[14px]" /></Morph>
        ) : (
          <Photo photo={photo} sizes="56px" decorative className="size-14 shrink-0 rounded-[14px]" />
        )
      ) : <SportTile sport={sport} size={56} />}
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className={cx("t-headline line-clamp-2", dimmed && "text-ink-2")}>{title}</span>
        {subtitle && <span className="t-subhead truncate text-ink-2">{subtitle}</span>}
        {live && <LivePill />}
      </span>
      {trailing != null && <span className="t-headline shrink-0 tabular-nums">{trailing}</span>}
    </>
  );
  const cls = "flex min-h-[72px] items-center gap-3.5 px-4 py-2";
  return (
    <li className="list-none">
      {href ? <Link href={href} transitionTypes={["nav-forward"]} className={cx(cls, "press active:bg-canvas")}>{inner}</Link> : <div className={cls}>{inner}</div>}
    </li>
  );
}

/* Live: a red dot and the word, no container. */
export function LivePill({ label = "Live" }: { label?: string }) {
  return (
    <span className="t-footnote-strong inline-flex shrink-0 items-center gap-1.5 text-live-ink">
      <span className="live-dot size-2 rounded-full bg-live" aria-hidden="true" />
      {label}
    </span>
  );
}

/* Filter button: rounded rectangle, filled when selected. */
export function Chip({ selected, className, ...rest }: { selected?: boolean } & ComponentProps<"button">) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      className={cx(
        "press t-subhead-strong inline-flex min-h-11 items-center rounded-[12px] px-4",
        selected ? "bg-inverse text-white" : "bg-surface text-ink",
        className,
      )}
      {...rest}
    />
  );
}

/* Segmented control: white segment on a grey track. */
export function SegmentedControl<T extends string>({
  options, value, onChange, label,
}: { options: { value: T; label: string }[]; value: T; onChange: (v: T) => void; label: string }) {
  return (
    <div role="radiogroup" aria-label={label} className="relative flex rounded-[14px] bg-sunken p-1">
      <span
        aria-hidden="true"
        className="slider-thumb absolute inset-y-1 left-1 rounded-[10px] bg-surface shadow-[0_1px_3px_rgba(29,29,31,0.10)]"
        style={{ width: `calc((100% - 8px) / ${options.length})`, transform: `translateX(${Math.max(0, options.findIndex((o) => o.value === value)) * 100}%)` }}
      />
      {options.map((o) => {
        const on = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => onChange(o.value)}
            className={cx(
              "t-subhead-strong relative min-h-10 flex-1 rounded-[10px] px-2 transition-colors duration-200 ease-[var(--ease)]",
              on ? "text-ink" : "text-ink-2",
            )}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

/* Toggle: iOS switch, green when on. */
export function Toggle({
  checked, onChange, label, size = "md",
}: { checked: boolean; onChange: (v: boolean) => void; label: string; size?: "md" | "sm" }) {
  const sm = size === "sm";
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cx(
        "relative inline-flex shrink-0 items-center rounded-full p-[2px] transition-colors duration-200 ease-[var(--ease)]",
        sm ? "h-7 w-[46px]" : "h-[31px] w-[51px]",
        checked ? "bg-success" : "bg-[#d1d1d6]",
      )}
    >
      <span
        className={cx(
          "slider-thumb rounded-full bg-white shadow-[0_2px_4px_rgba(0,0,0,0.12)]",
          sm ? "size-6" : "size-[27px]",
          checked && (sm ? "translate-x-[18px]" : "translate-x-5"),
        )}
      />
    </button>
  );
}

/* Day picker: the selected day is filled. */
export function DateStrip({
  days, value, onChange,
}: { days: { id: string; day: string; date: string }[]; value: string; onChange: (id: string) => void }) {
  return (
    <div role="radiogroup" aria-label="Choose a day" className="relative flex justify-between gap-1 rounded-[18px] bg-surface p-1">
      <span
        aria-hidden="true"
        className="slider-thumb absolute inset-y-1 left-1 rounded-[14px] bg-inverse"
        style={{ width: `calc((100% - 8px - ${(days.length - 1) * 4}px) / ${days.length})`, transform: `translateX(calc(${Math.max(0, days.findIndex((d) => d.id === value))} * (100% + 4px)))` }}
      />
      {days.map((d) => {
        const on = d.id === value;
        return (
          <button
            key={d.id}
            type="button"
            role="radio"
            aria-checked={on}
            aria-label={`${d.day} ${d.date}`}
            onClick={() => onChange(d.id)}
            className={cx(
              "relative flex h-[60px] flex-1 flex-col items-center justify-center gap-0.5 rounded-[14px] transition-colors duration-200 ease-[var(--ease)]",
              on ? "text-white" : "text-ink",
            )}
          >
            <span className={cx("t-footnote", !on && "text-ink-2")}>{d.day}</span>
            <span className="t-headline tabular-nums">{d.date}</span>
          </button>
        );
      })}
    </div>
  );
}

/* Bottom sheet: white, top radius 28. */
export function Sheet({ children, className }: { children: ReactNode; className?: string }) {
  return <section className={cx("rounded-t-[28px] bg-surface px-5 pt-6 pb-6", className)}>{children}</section>;
}

/* Navigation row (title + chevron). */
export function NavRow({ href, icon, title, value }: { href: string; icon?: ReactNode; title: string; value?: string }) {
  return (
    <li className="list-none">
      <Link href={href} className="press flex min-h-[52px] items-center gap-3.5 px-4 active:bg-canvas">
        {icon}
        <span className="t-body flex-1">{title}</span>
        {value && <span className="t-body text-ink-2">{value}</span>}
        <Icon name="chevron" size={18} className="text-ink-2" />
      </Link>
    </li>
  );
}

/* Large-title screen header. */
export function LargeTitle({ children, trailing }: { children: ReactNode; trailing?: ReactNode }) {
  return (
    <header className="flex min-h-11 items-center justify-between">
      <h1 className="t-display-l">{children}</h1>
      {trailing}
    </header>
  );
}

/* Section header with an optional "See all" link. */
export function SectionHeader({ title, href, linkLabel = "See all" }: { title: string; href?: string; linkLabel?: string }) {
  return (
    <div className="flex items-center justify-between">
      <h2 className="t-title-2">{title}</h2>
      {href && <Link href={href} className="t-subhead-strong flex min-h-11 items-center text-ink-2">{linkLabel}</Link>}
    </div>
  );
}

/* Round icon button: 44 circle. */
export function IconButton({
  icon, label, href, onClick, size = 44, tone = "surface",
}: { icon: Parameters<typeof Icon>[0]["name"]; label: string; href?: string; onClick?: () => void; size?: number; tone?: "surface" | "sunken" }) {
  const cls = "press inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-full";
  const inner = (
    <span className={cx("flex items-center justify-center rounded-full text-ink", tone === "sunken" ? "bg-sunken" : "bg-surface")} style={{ width: size, height: size }}>
      <Icon name={icon} size={20} />
    </span>
  );
  return href ? (
    <Link href={href} aria-label={label} transitionTypes={icon === "back" ? ["nav-back"] : undefined} className={cls}>{inner}</Link>
  ) : (
    <button type="button" aria-label={label} onClick={onClick} className={cls}>{inner}</button>
  );
}

/* Screen body: 16 side margins, sections 24 apart, fades in once. */
export function Screen({ children, gap = 24, className }: { children: ReactNode; gap?: number; className?: string }) {
  return <div className={cx("stagger flex flex-col px-4 pt-2", className)} style={{ gap }}>{children}</div>;
}
export function Section({ title, href, linkLabel, children }: { title: string; href?: string; linkLabel?: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-2">
      <SectionHeader title={title} href={href} linkLabel={linkLabel} />
      {children}
    </section>
  );
}

/* Toast: just above the tab bar. */
export function Toast({ message }: { message: string | null }) {
  return (
    <div aria-live="polite" className="pointer-events-none absolute inset-x-0 bottom-[var(--tab-space,96px)] z-30 flex justify-center">
      {message && <span className="rise t-subhead-strong rounded-[14px] bg-inverse px-4 py-3 text-white">{message}</span>}
    </div>
  );
}

/** Show a short message in a Toast for 2 s. */
export function useToast() {
  const [toast, setToast] = useState<string | null>(null);
  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 2000);
    return () => clearTimeout(id);
  }, [toast]);
  return [toast, setToast] as const;
}
