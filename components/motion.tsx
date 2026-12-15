"use client";
// Motion building blocks. Everything respects prefers-reduced-motion.
import { useLayoutEffect, useRef, ViewTransition, type ReactNode } from "react";

/**
 * Page transition around a screen's scroll area. The area keeps its size, so the old and new screens
 * are clipped to it: links tagged "nav-forward" slide left, "nav-back" slide right, anything else crossfades.
 */
export function PageTransition({ name, children }: { name: string; children: ReactNode }) {
  return (
    <ViewTransition name={name} update={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "page-cross" }} default="none">
      {children}
    </ViewTransition>
  );
}

/** Shared element: the same photo grows from a card into the next screen's hero. */
export function Morph({ name, children }: { name: string; children: ReactNode }) {
  return (
    <ViewTransition name={name} share="morph" default="none">
      {children}
    </ViewTransition>
  );
}

function reducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Counts up to a number when it first appears. Writes to the DOM directly, so it never re-renders. */
export function CountUp({ value, duration = 900, className }: { value: string | number; duration?: number; className?: string }) {
  const text = String(value);
  const ref = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    const m = text.match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/);
    if (!el || !m || reducedMotion()) return;
    const target = parseFloat(m[2]);
    const decimals = m[2].includes(".") ? m[2].split(".")[1].length : 0;
    const show = (v: number) => (el.textContent = `${m[1]}${v.toFixed(decimals)}${m[3]}`);
    show(0);
    let raf = 0;
    let start = 0;
    const tick = (t: number) => {
      start ||= t;
      const p = Math.min(1, (t - start) / duration);
      show(target * (1 - Math.pow(1 - p, 4)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      raf = requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      el.textContent = text;
    };
  }, [text, duration]);

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span ref={ref} aria-hidden="true">{text}</span>
    </span>
  );
}

/** A tick that draws itself in. */
export function DrawTick({ size = 24, stroke = "white", width = 2.5 }: { size?: number; stroke?: string; width?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path className="draw" style={{ ["--len" as string]: 24 }} d="M5 12.5L10 17.5L19 7" stroke={stroke} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
