import type { CategoryId } from "@/data/web";

const ON = "var(--accent-brand)";
const OFF = "var(--border-subtle)";

/**
 * Illustrative seating plan (Figma 27:79). Oval for track and road events, rectangle for pools, courts and halls.
 * A = centre of the main stand, B = whole main stand, C = opposite (upper) stand, ACC = wheelchair bays at the main stand ends.
 */
export function SeatingPlan({ selected, oval, field, label }: { selected: CategoryId; oval: boolean; field: string; label: string }) {
  const main = selected === "B" ? ON : OFF;
  return (
    <svg viewBox="0 0 520 291" role="img" aria-label={label} className="h-auto w-full">
      {oval ? (
        <>
          <ellipse cx="260" cy="145.5" rx="246" ry="136" fill="var(--bg-sunken)" />
          <path d="M120 20.5 H400 L368 77.5 H152 Z" fill={selected === "C" ? ON : OFF} />
          <path d="M152 213.5 H368 L400 270.5 H120 Z" fill={main} />
          <ellipse cx="260" cy="145.5" rx="192" ry="87" fill={field} />
          <ellipse cx="260" cy="145.5" rx="157" ry="60" fill="#3a7d44" />
        </>
      ) : (
        <>
          <rect x="14" y="10" width="492" height="271" rx="36" fill="var(--bg-sunken)" />
          <rect x="110" y="22" width="300" height="50" rx="8" fill={selected === "C" ? ON : OFF} />
          <rect x="110" y="219" width="300" height="50" rx="8" fill={main} />
          <rect x="70" y="84" width="380" height="123" rx="14" fill={field} />
          <rect x="96" y="102" width="328" height="87" rx="6" fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth="3" />
        </>
      )}
      {selected === "A" && (oval ? <path d="M222 213.5 H298 L306 270.5 H214 Z" fill={ON} /> : <rect x="215" y="219" width="90" height="50" rx="8" fill={ON} />)}
      {selected === "ACC" && (
        <>
          <rect x={oval ? 150 : 110} y={oval ? 222 : 228} width="34" height="22" rx="6" fill={ON} />
          <rect x={oval ? 336 : 376} y={oval ? 222 : 228} width="34" height="22" rx="6" fill={ON} />
        </>
      )}
    </svg>
  );
}
