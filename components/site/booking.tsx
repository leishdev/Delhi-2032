"use client";
import { useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";
import { SeatingPlan } from "@/components/site/seating-plan";
import { CART_KEY, rupees, type Cart, type Category, type CategoryId } from "@/data/web";

/** Event page body: details and seating plan on the left, the seat panel on the right. */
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

  const step = "press flex size-11 items-center justify-center rounded-full bg-surface t-title-2 disabled:text-ink-2";

  return (
    <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-12">
      <div className="stagger flex min-w-0 flex-1 flex-col gap-8">
        {details}
        <section aria-labelledby="plan-h" className="flex flex-col gap-4 rounded-[24px] bg-surface px-5 py-6 md:px-7">
          <h2 id="plan-h" className="t-web-h3">Seating plan</h2>
          <SeatingPlan selected={cat} oval={oval} field={field} label={`Venue plan with ${chosen.name}, ${chosen.sub.toLowerCase()}, highlighted`} />
          <p className="t-subhead text-ink-2">Your seats are shown in saffron</p>
        </section>
      </div>

      <section aria-labelledby="seats-h" className="rise flex w-full shrink-0 flex-col gap-5 rounded-[28px] bg-surface p-6 md:p-7 lg:sticky lg:top-28 lg:w-[420px]">
        <h2 id="seats-h" className="t-web-h3">Choose seats</h2>
        <fieldset className="flex flex-col gap-2.5">
          <legend className="sr-only">Seat category</legend>
          {categories.map((c) => (
            <label
              key={c.id}
              className={`press flex min-h-[68px] cursor-pointer items-center gap-4 rounded-[16px] px-4 outline-offset-2 transition-colors duration-150 ease-[var(--ease)] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-ink ${cat === c.id ? "bg-inverse text-white" : "bg-canvas"}`}
            >
              <input type="radio" name="category" value={c.id} aria-label={`${c.name}, ${c.sub}, ${rupees(c.price)}`} checked={cat === c.id} onChange={() => setCat(c.id)} className="sr-only" />
              <span className="flex min-w-0 flex-1 flex-col gap-[2px]">
                <span className="t-headline">{c.name}</span>
                <span className={`t-subhead ${cat === c.id ? "text-white" : "text-ink-2"}`}>{c.sub}</span>
              </span>
              <span className="t-headline">{rupees(c.price)}</span>
            </label>
          ))}
        </fieldset>
        <div className="flex items-center justify-between">
          <span className="t-headline" id="qty-l">Tickets</span>
          <div className="flex items-center gap-4 rounded-[16px] bg-canvas p-1.5" role="group" aria-labelledby="qty-l">
            <button type="button" className={step} aria-label="One fewer ticket" disabled={qty <= 1} onClick={() => setQty((q) => Math.max(1, Math.min(q, max) - 1))}>−</button>
            <output className="t-headline w-5 text-center" aria-live="polite">{Math.min(qty, max)}</output>
            <button type="button" className={step} aria-label="One more ticket" disabled={qty >= max} onClick={() => setQty((q) => Math.min(max, q + 1))}>+</button>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <span className="t-headline">Total</span>
          <span className="t-title-1" aria-live="polite">{rupees(total)}</span>
        </div>
        <button type="button" onClick={go} className="press t-headline h-14 w-full rounded-[16px] bg-brand text-[var(--text-on-brand)]">
          Continue
        </button>
        <p className="t-subhead text-ink-2">
          {cat === "ACC" ? `Each space includes a free companion seat. ` : ""}Includes free metro travel on {metroDay}.
        </p>
      </section>
    </div>
  );
}
