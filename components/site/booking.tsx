"use client";
import { useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";
import { SeatingPlan } from "@/components/site/seating-plan";
import { CART_KEY, rupees, type Cart, type Category, type CategoryId } from "@/data/web";

/** Event page body (Figma 26:69): details and seating plan on the left, the "Choose seats" panel on the right. */
export function Booking({
  eventId, details, categories, oval, field, metroDay, initial,
}: {
  eventId: string; details: ReactNode; categories: Category[]; oval: boolean; field: string; metroDay: string; initial?: Cart | null;
}) {
  const router = useRouter();
  const [cat, setCat] = useState<CategoryId>(initial?.category ?? "B");
  const [qty, setQty] = useState(initial?.qty ?? 2);
  const chosen = categories.find((c) => c.id === cat)!;
  const max = cat === "ACC" ? 4 : 8;
  const total = chosen.price * Math.min(qty, max);

  const go = () => {
    const cart: Cart = { eventId, category: cat, qty: Math.min(qty, max) };
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    router.push("/checkout");
  };

  const step = "flex size-11 items-center justify-center rounded-full bg-surface t-headline disabled:opacity-40 transition-transform duration-150 active:scale-95";

  return (
    <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-12">
      <div className="flex min-w-0 flex-1 flex-col gap-8">
        {details}
        <section aria-labelledby="plan-h" className="flex flex-col gap-4 rounded-[24px] bg-surface px-5 py-6 md:px-7">
          <h2 id="plan-h" className="t-web-h3">Seating plan</h2>
          <SeatingPlan selected={cat} oval={oval} field={field} label={`Venue plan with ${chosen.name}, ${chosen.sub.toLowerCase()}, highlighted`} />
          <ul className="flex flex-wrap gap-6" aria-hidden="true">
            <li className="t-footnote flex items-center gap-2"><span className="size-3.5 rounded-[4px] bg-brand" />{chosen.name} · selected</li>
            <li className="t-footnote flex items-center gap-2"><span className="size-3.5 rounded-[4px] bg-subtle" />Other categories</li>
          </ul>
        </section>
      </div>

      <section aria-labelledby="seats-h" className="flex w-full shrink-0 flex-col gap-5 rounded-[28px] bg-surface p-6 shadow-[0_12px_32px_rgba(0,0,0,0.06)] md:p-7 lg:sticky lg:top-28 lg:w-[440px]">
        <h2 id="seats-h" className="t-web-h3">Choose seats</h2>
        <fieldset className="flex flex-col gap-2.5">
          <legend className="sr-only">Seat category</legend>
          {categories.map((c) => (
            <label
              key={c.id}
              className={`flex cursor-pointer items-center gap-3.5 rounded-[16px] bg-canvas px-4 py-3.5 outline-offset-2 transition-shadow duration-150 ease-out has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-ink ${cat === c.id ? "shadow-[inset_0_0_0_2px_var(--text-primary)]" : "hover:shadow-[inset_0_0_0_1px_var(--border-subtle)]"}`}
            >
              <input type="radio" name="category" value={c.id} aria-label={`${c.name}, ${c.sub}, ${rupees(c.price)}`} checked={cat === c.id} onChange={() => setCat(c.id)} className="sr-only" />
              <span className="flex min-w-0 flex-1 flex-col gap-[2px]">
                <span className="t-headline">{c.name}</span>
                <span className="t-footnote text-ink-2">{c.sub}</span>
              </span>
              <span className="t-headline">{rupees(c.price)}</span>
            </label>
          ))}
        </fieldset>
        <div className="flex items-center justify-between">
          <span className="t-headline" id="qty-l">Tickets</span>
          <div className="flex items-center gap-4 rounded-full bg-canvas p-1.5" role="group" aria-labelledby="qty-l">
            <button type="button" className={step} aria-label="One fewer ticket" disabled={qty <= 1} onClick={() => setQty((q) => Math.max(1, Math.min(q, max) - 1))}>−</button>
            <output className="t-headline w-5 text-center" aria-live="polite">{Math.min(qty, max)}</output>
            <button type="button" className={step} aria-label="One more ticket" disabled={qty >= max} onClick={() => setQty((q) => Math.min(max, q + 1))}>+</button>
          </div>
        </div>
        <div className="flex items-center justify-between border-t border-subtle pt-4">
          <span className="t-headline">Total</span>
          <span className="t-title-1" aria-live="polite">{rupees(total)}</span>
        </div>
        <button type="button" onClick={go} className="t-headline h-[52px] w-full rounded-full bg-brand text-[var(--text-on-brand)] transition-transform duration-150 ease-out active:scale-[0.98]">
          Continue
        </button>
        <p className="t-footnote text-ink-2">
          {cat === "ACC" ? `Each space includes a free companion seat. ` : ""}Includes free metro travel on {metroDay}.
        </p>
      </section>
    </div>
  );
}
