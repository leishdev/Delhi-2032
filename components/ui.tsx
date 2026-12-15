"use client";
// Shared components built from Figma "02 — Components" (page 2:3).
import Link from "next/link";
import { useEffect, useState, type ComponentProps, type ReactNode } from "react";
import { Icon } from "./icons";
import { Pictogram, type Sport } from "./pictograms";
import { Photo } from "./photo";
import type { PhotoDef } from "@/data/photos";

const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");

/* Button (4:98) — height 52, pill. Brand (saffron) is the primary action per the brief. */
type ButtonKind = "brand" | "primary" | "secondary" | "inverse";
const buttonKinds: Record<ButtonKind, string> = {
  brand: "bg-brand text-[var(--text-on-brand)]",
  primary: "bg-live text-white",
  secondary: "bg-sunken text-ink",
  inverse: "bg-inverse text-white",
};
const buttonBase =
  "t-headline inline-flex h-[52px] items-center justify-center gap-2 rounded-full px-[22px] whitespace-nowrap transition-[opacity,transform] duration-150 ease-out active:scale-[0.98] disabled:opacity-50";

export function Button({ kind = "brand", className, ...rest }: { kind?: ButtonKind } & ComponentProps<"button">) {
  return <button type="button" className={cx(buttonBase, buttonKinds[kind], className)} {...rest} />;
}
export function ButtonLink({ kind = "brand", className, ...rest }: { kind?: ButtonKind } & ComponentProps<typeof Link>) {
  return <Link className={cx(buttonBase, buttonKinds[kind], className)} {...rest} />;
}

/* Sport tile (4:142) — pictogram on sport colour, radius 25% of size, glyph inset 9.09%. */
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
      {/* pictogram frame = 81.82% of tile; longest art edge = 87.5% of frame → 71.6% of tile, aspect preserved */}
      <Pictogram sport={sport} style={{ width: size * 0.716, height: size * 0.716 }} />
    </span>
  );
}

/* Grouped list — white container, radius 20, hairline separators inset past the tile. */
export function GroupedList({ children, className, as: As = "ul" }: { children: ReactNode; className?: string; as?: "ul" | "div" }) {
  return (
    <As className={cx("overflow-hidden rounded-[20px] bg-surface [&>*+*]:border-t [&>*+*]:border-subtle", className)}>{children}</As>
  );
}

/* Event row (16:1186) — tile 40 (radius 10), title Subhead strong, one line footnote, trailing value. */
export function EventRow({
  sport, title, subtitle, trailing, href, dimmed, live, photo,
}: { sport: Sport; title: string; subtitle?: string; trailing?: ReactNode; href?: string; dimmed?: boolean; live?: boolean; photo?: PhotoDef }) {
  const inner = (
    <>
      {photo ? (
        // Photo thumbnail; the sport tile rides on its corner so sport colour still only appears on the tile.
        <span className="relative size-10 shrink-0">
          <Photo photo={photo} sizes="40px" decorative className="size-10 rounded-[10px]" />
          <span className="absolute -right-1 -bottom-1 flex rounded-[6px] ring-2 ring-white">
            <SportTile sport={sport} size={20} />
          </span>
        </span>
      ) : (
        <SportTile sport={sport} size={40} />
      )}
      <span className="flex min-w-0 flex-1 flex-col gap-[2px]">
        <span className="t-subhead-strong truncate">{title}</span>
        {subtitle && <span className="t-footnote truncate text-ink-2">{subtitle}</span>}
      </span>
      {live && <LivePill />}
      {trailing != null && <span className="t-subhead-strong shrink-0 tabular-nums">{trailing}</span>}
    </>
  );
  const cls = cx("flex min-h-16 items-center gap-3 bg-surface px-4 py-3", dimmed && "opacity-50");
  return (
    <li className="list-none">
      {href ? <Link href={href} className={cx(cls, "transition-colors duration-150 hover:bg-[#faf9f7]")}>{inner}</Link> : <div className={cls}>{inner}</div>}
    </li>
  );
}

/* Live pill (4:82) */
export function LivePill({ label = "Live" }: { label?: string }) {
  return (
    <span className="inline-flex shrink-0 items-center gap-[5px] rounded-full bg-live py-1 pr-[9px] pl-2 text-[11px] leading-[13px] font-semibold tracking-[0.6px] text-white uppercase">
      <span className="size-1.5 rounded-full bg-white" aria-hidden="true" />
      {label}
    </span>
  );
}

/* Chip (4:89) */
export function Chip({ selected, className, ...rest }: { selected?: boolean } & ComponentProps<"button">) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      className={cx(
        "t-subhead-strong inline-flex min-h-9 items-center rounded-full px-[14px] py-2 transition-colors duration-150",
        selected ? "bg-inverse text-white" : "border border-subtle bg-surface text-ink",
        className,
      )}
      {...rest}
    />
  );
}

/* Segmented control — radius 12, segments radius 9, on --bg-sunken. */
export function SegmentedControl<T extends string>({
  options, value, onChange, label,
}: { options: { value: T; label: string }[]; value: T; onChange: (v: T) => void; label: string }) {
  return (
    <div role="radiogroup" aria-label={label} className="flex rounded-[12px] bg-sunken p-[3px]">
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
              "t-footnote min-h-[34px] flex-1 rounded-[9px] px-2 py-2 transition-[background,box-shadow] duration-200 ease-out",
              on ? "bg-surface font-semibold shadow-[0_1px_3px_rgba(0,0,0,0.08)]" : "text-ink",
            )}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

/* Toggle — iOS switch, green when on. */
export function Toggle({
  checked, onChange, label, size = "md",
}: { checked: boolean; onChange: (v: boolean) => void; label: string; size?: "md" | "sm" }) {
  const sm = size === "sm"; // 46×28 in the Wayfinding chip, 51×31 elsewhere
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cx(
        "relative inline-flex shrink-0 items-center rounded-full p-[2px] transition-colors duration-200 ease-out",
        sm ? "h-7 w-[46px]" : "h-[31px] w-[51px]",
        checked ? "bg-success" : "bg-[#e2dfd8]",
      )}
    >
      <span
        className={cx(
          "rounded-full bg-white shadow-[0_3px_8px_rgba(0,0,0,0.15)] transition-transform duration-200 ease-out",
          sm ? "size-6" : "size-[27px]",
          checked && (sm ? "translate-x-[18px]" : "translate-x-5"),
        )}
      />
    </button>
  );
}

/* Date chip (6:256) + date strip */
export function DateStrip({
  days, value, onChange,
}: { days: { id: string; day: string; date: string }[]; value: string; onChange: (id: string) => void }) {
  return (
    <div role="radiogroup" aria-label="Choose a day" className="flex justify-between gap-1">
      {days.map((d) => {
        const on = d.id === value;
        return (
          <button
            key={d.id}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => onChange(d.id)}
            className={cx(
              "flex h-[62px] w-[54px] flex-col items-center justify-center gap-[2px] rounded-[16px] transition-colors duration-200",
              on ? "bg-inverse text-white" : "text-ink",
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

/* Bottom sheet — white, top radius 24, soft shadow, grabber. */
export function Sheet({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <section className={cx("rounded-t-[24px] bg-surface px-4 pt-2 pb-6 shadow-[0_-8px_24px_rgba(26,20,13,0.10)]", className)}>
      <div className="mx-auto mb-3 h-[5px] w-9 rounded-full bg-subtle" aria-hidden="true" />
      {children}
    </section>
  );
}

/* Navigation row (title + chevron) used in grouped settings lists. */
export function NavRow({ href, icon, title, value }: { href: string; icon?: ReactNode; title: string; value?: string }) {
  return (
    <li className="list-none">
      <Link href={href} className="flex min-h-[52px] items-center gap-3 px-4 py-3">
        {icon}
        <span className="t-body flex-1">{title}</span>
        {value && <span className="t-body text-ink-2">{value}</span>}
        <Icon name="chevron" size={20} className="text-ink-3" />
      </Link>
    </li>
  );
}

/* Large-title screen header. */
export function LargeTitle({ children, trailing }: { children: ReactNode; trailing?: ReactNode }) {
  return (
    <header className="flex items-end justify-between px-4 pt-2 pb-2">
      <h1 className="t-display-l">{children}</h1>
      {trailing}
    </header>
  );
}

/* Section header (Title 2) with optional "See all" link in red. */
export function SectionHeader({ title, href, linkLabel = "See all" }: { title: string; href?: string; linkLabel?: string }) {
  return (
    <div className="flex items-center justify-between px-1">
      <h2 className="t-title-2">{title}</h2>
      {href && <Link href={href} className="t-subhead text-live-ink">{linkLabel}</Link>}
    </div>
  );
}

/* Round icon button — 40px white circle, 20px icon (back, share, search); 44px hit area. */
export function IconButton({
  icon, label, href, onClick, size = 40, tone = "surface",
}: { icon: Parameters<typeof Icon>[0]["name"]; label: string; href?: string; onClick?: () => void; size?: number; tone?: "surface" | "sunken" }) {
  const cls = "inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-full transition-transform duration-150 active:scale-95";
  const inner = (
    <span className={cx("flex items-center justify-center rounded-full text-ink", tone === "sunken" ? "bg-sunken" : "bg-surface")} style={{ width: size, height: size }}>
      <Icon name={icon} size={20} />
    </span>
  );
  return href ? (
    <Link href={href} aria-label={label} className={cls}>{inner}</Link>
  ) : (
    <button type="button" aria-label={label} onClick={onClick} className={cls}>{inner}</button>
  );
}

/* Screen body — 16px side margins, 8px top, sections 24px apart. */
export function Screen({ children, gap = 24, className }: { children: ReactNode; gap?: number; className?: string }) {
  return <div className={cx("flex flex-col px-4 pt-2", className)} style={{ gap }}>{children}</div>;
}
export function Section({ title, href, linkLabel, children }: { title: string; href?: string; linkLabel?: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-2.5">
      <SectionHeader title={title} href={href} linkLabel={linkLabel} />
      {children}
    </section>
  );
}

/* Toast — appears just above the tab bar. */
export function Toast({ message }: { message: string | null }) {
  return (
    <div aria-live="polite" className="pointer-events-none absolute inset-x-0 bottom-[calc(96px+var(--home-indicator,0px))] z-30 flex justify-center">
      {message && <span className="t-subhead-strong rounded-full bg-inverse px-4 py-2.5 text-white shadow-[0_8px_24px_rgba(26,20,13,0.18)]">{message}</span>}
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
