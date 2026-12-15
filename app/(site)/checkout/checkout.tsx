"use client";
// 03 Checkout (Figma 29:1428). Steps: Seats (done on the event page) → Your details → Payment → confirmation.
// Payment is a prototype step: it asks only for a method and never collects card or bank details.
import Link from "next/link";
import { useEffect, useId, useRef, useState, type ComponentProps } from "react";
import { SportTile } from "@/components/ui";
import { getEvent } from "@/data/events";
import { CART_KEY, ORDERS_KEY, categories, rupees, venueInfo, type Cart, type Order } from "@/data/web";
import { usePersisted } from "@/lib/settings";

type Step = "details" | "payment" | "done";
type Details = { first: string; last: string; email: string; mobile: string; stepFree: boolean };
const NONE: Cart | null = null;
const NO_ORDERS: Order[] = [];

const pad = "mx-auto max-w-[1440px] px-5 md:px-10 lg:px-20";
const brand = "t-headline inline-flex h-[52px] items-center justify-center rounded-full bg-brand px-6 text-[var(--text-on-brand)] whitespace-nowrap transition-transform duration-150 ease-out active:scale-[0.98]";
const quiet = "t-headline inline-flex h-[52px] items-center justify-center rounded-full bg-sunken px-6 whitespace-nowrap transition-transform duration-150 ease-out active:scale-[0.98]";

export function Checkout() {
  const [cart, setCart] = usePersisted<Cart | null>(CART_KEY, NONE);
  const [orders, setOrders] = usePersisted<Order[]>(ORDERS_KEY, NO_ORDERS);
  const [step, setStep] = useState<Step>("details");
  const [details, setDetails] = useState<Details>({ first: "Aarav", last: "Mehta", email: "aarav.mehta@example.com", mobile: "+91 98765 43210", stepFree: true });
  const [method, setMethod] = useState("upi");
  const [order, setOrder] = useState<Order | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (step !== "details") heading.current?.focus();
  }, [step]);

  const shown = order ?? cart;
  const e = shown ? getEvent(shown.eventId) : undefined;

  if (!shown || !e) {
    return (
      <div className={`${pad} flex flex-col items-start gap-4 pt-12 pb-24`}>
        <h1 className="t-web-h2">Checkout</h1>
        <p className="t-web-body text-ink-2">You haven’t chosen any seats yet.</p>
        <Link href="/tickets" className={brand}>Find tickets</Link>
      </div>
    );
  }

  const cat = categories(e).find((c) => c.id === shown.category)!;
  const total = cat.price * shown.qty;
  const v = venueInfo(e.venue);
  const short = new Date(e.date + "T12:00:00").toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "long" });

  const pay = () => {
    const ref = "D32-" + Math.random().toString(36).slice(2, 8).toUpperCase();
    const o: Order = { ...shown, ref, total, name: `${details.first} ${details.last}`, email: details.email, stepFree: details.stepFree, at: new Date().toISOString() };
    setOrders([o, ...orders]);
    setOrder(o);
    setCart(null);
    setStep("done");
    window.scrollTo({ top: 0 });
  };

  return (
    <div className={`${pad} flex flex-col gap-8 pt-8 pb-24 lg:flex-row lg:items-start lg:gap-12 lg:pt-12`}>
      <div className="flex min-w-0 flex-1 flex-col items-start gap-7">
        {step === "done" && order ? (
          <Confirmation order={order} eventTitle={e.title} when={`${short} · ${e.start}`} venue={e.venueShort ?? e.venue} gate={v.gate} headingRef={heading} />
        ) : (
          <>
            <h1 className="t-web-h2" ref={step === "payment" ? undefined : heading} tabIndex={-1}>Checkout</h1>
            <Steps step={step} eventId={e.id} />
            {step === "details" ? (
              <DetailsForm value={details} onChange={setDetails} onNext={() => { setStep("payment"); window.scrollTo({ top: 0 }); }} />
            ) : (
              <section aria-labelledby="pay-h" className="flex w-full flex-col items-start gap-7">
                <div className="flex w-full flex-col gap-5 rounded-[24px] bg-surface p-5 md:p-7">
                  <h2 id="pay-h" ref={heading} tabIndex={-1} className="t-web-h3 outline-none">Payment</h2>
                  <p className="t-subhead rounded-[16px] bg-canvas px-4 py-3.5 text-ink-2">
                    This is a prototype. Choose a method to finish the demo. No payment is taken and no card or bank details are asked for.
                  </p>
                  <fieldset className="flex flex-col gap-2.5">
                    <legend className="t-subhead-strong mb-2">Pay with</legend>
                    {[
                      ["upi", "UPI", "Approve in your UPI app"],
                      ["card", "Debit or credit card", "Visa, Mastercard, RuPay"],
                      ["netbanking", "Net banking", "All major Indian banks"],
                    ].map(([id, name, sub]) => (
                      <label key={id} className={`flex cursor-pointer items-center gap-3.5 rounded-[16px] bg-canvas px-4 py-3.5 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink ${method === id ? "shadow-[inset_0_0_0_2px_var(--text-primary)]" : ""}`}>
                        <input type="radio" name="method" value={id} checked={method === id} onChange={() => setMethod(id)} className="sr-only" />
                        <span aria-hidden="true" className={`flex size-5 items-center justify-center rounded-full border-2 ${method === id ? "border-ink" : "border-ink-3"}`}>
                          {method === id && <span className="size-2.5 rounded-full bg-ink" />}
                        </span>
                        <span className="flex flex-col">
                          <span className="t-headline">{name}</span>
                          <span className="t-footnote text-ink-2">{sub}</span>
                        </span>
                      </label>
                    ))}
                  </fieldset>
                </div>
                <div className="flex flex-wrap gap-3">
                  <button type="button" onClick={pay} className={brand}>Pay {rupees(total)}</button>
                  <button type="button" onClick={() => setStep("details")} className={quiet}>Back to your details</button>
                </div>
              </section>
            )}
          </>
        )}
      </div>

      <aside aria-labelledby="order-h" className="flex w-full shrink-0 flex-col gap-5 rounded-[28px] bg-surface p-6 md:p-7 lg:sticky lg:top-28 lg:w-[440px]">
        <h2 id="order-h" className="t-web-h3">Your order</h2>
        <div className="flex items-center gap-3.5">
          <SportTile sport={e.sport} size={52} />
          <div className="flex min-w-0 flex-col gap-[2px]">
            <p className="t-headline">{e.title}</p>
            <p className="t-subhead text-ink-2">{short} · {e.start} · {e.venueShort ?? e.venue}</p>
          </div>
        </div>
        <dl className="t-body flex flex-col gap-2.5 border-t border-subtle pt-4">
          <div className="flex justify-between"><dt>{cat.name} × {shown.qty}</dt><dd>{rupees(total)}</dd></div>
          <div className="flex justify-between"><dt>Booking fee</dt><dd>₹0</dd></div>
          <div className="flex justify-between"><dt>Metro travel</dt><dd>Included</dd></div>
        </dl>
        <div className="flex items-center justify-between border-t border-subtle pt-4">
          <span className="t-headline">Total</span>
          <span className="t-title-1">{rupees(total)}</span>
        </div>
      </aside>
    </div>
  );
}

function Steps({ step, eventId }: { step: Step; eventId: string }) {
  const items = [
    { id: "seats", label: "Seats" },
    { id: "details", label: "Your details" },
    { id: "payment", label: "Payment" },
  ];
  const at = step === "details" ? 1 : 2;
  return (
    <ol className="flex flex-wrap gap-3" aria-label="Checkout steps">
      {items.map((s, i) => {
        const done = i < at;
        const current = i === at;
        const pill = `flex items-center gap-2.5 rounded-full py-1.5 pr-4 pl-1.5 ${current ? "bg-surface" : "bg-canvas"}`;
        const dot = `t-footnote-strong flex size-7 items-center justify-center rounded-full ${done ? "bg-success text-white" : current ? "bg-inverse text-white" : "bg-sunken"}`;
        const inner = (
          <>
            <span className={dot} aria-hidden="true">{done ? "✓" : i + 1}</span>
            <span className={`t-subhead-strong ${!done && !current ? "text-ink-2" : ""}`}>
              {s.label}<span className="sr-only">{done ? ", done" : current ? ", current step" : ""}</span>
            </span>
          </>
        );
        return (
          <li key={s.id} aria-current={current ? "step" : undefined}>
            {s.id === "seats" ? <Link href={`/events/${eventId}`} className={`${pill} min-h-11 hover:bg-surface`}>{inner}</Link> : <span className={pill}>{inner}</span>}
          </li>
        );
      })}
    </ol>
  );
}

function Field({ label, error, ...rest }: { label: string; error?: string } & ComponentProps<"input">) {
  const id = useId();
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-2">
      <label htmlFor={id} className="t-subhead-strong">{label}</label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-e` : undefined}
        className={`t-body w-full rounded-[12px] border bg-canvas px-4 py-3.5 ${error ? "border-live" : "border-subtle"}`}
        {...rest}
      />
      {error && <p id={`${id}-e`} className="t-footnote text-live-ink">{error}</p>}
    </div>
  );
}

function DetailsForm({ value, onChange, onNext }: { value: Details; onChange: (d: Details) => void; onNext: () => void }) {
  const [errors, setErrors] = useState<Partial<Record<keyof Details, string>>>({});
  const set = (k: keyof Details) => (ev: React.ChangeEvent<HTMLInputElement>) => {
    onChange({ ...value, [k]: k === "stepFree" ? ev.target.checked : ev.target.value });
    if (errors[k]) setErrors({ ...errors, [k]: undefined });
  };

  const submit = (ev: React.FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const next: typeof errors = {};
    if (!value.first.trim()) next.first = "Enter your first name.";
    if (!value.last.trim()) next.last = "Enter your last name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.email.trim())) next.email = "Enter an email address like name@example.com.";
    if (value.mobile.replace(/\D/g, "").replace(/^91/, "").length !== 10) next.mobile = "Enter a 10-digit mobile number.";
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) {
      ev.currentTarget.querySelectorAll<HTMLInputElement>("input")[["first", "last", "email", "mobile"].indexOf(first)]?.focus();
      return;
    }
    onNext();
  };

  return (
    <form noValidate onSubmit={submit} className="flex w-full flex-col items-start gap-7" aria-label="Your details">
      <div className="flex w-full flex-col gap-5 rounded-[24px] bg-surface p-5 md:p-7">
        <div className="flex flex-col gap-5 sm:flex-row sm:gap-4">
          <Field label="First name" autoComplete="given-name" value={value.first} onChange={set("first")} error={errors.first} />
          <Field label="Last name" autoComplete="family-name" value={value.last} onChange={set("last")} error={errors.last} />
        </div>
        <Field label="Email" type="email" autoComplete="email" inputMode="email" value={value.email} onChange={set("email")} error={errors.email} />
        <Field label="Mobile number" type="tel" autoComplete="tel" inputMode="tel" value={value.mobile} onChange={set("mobile")} error={errors.mobile} />
        <label className="flex cursor-pointer items-center gap-3.5 rounded-[16px] bg-canvas px-4 py-3.5 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink">
          <input type="checkbox" checked={value.stepFree} onChange={set("stepFree")} className="peer sr-only" />
          <span aria-hidden="true" className={`t-footnote-strong flex size-6 shrink-0 items-center justify-center rounded-[6px] ${value.stepFree ? "bg-inverse text-white" : "border-2 border-ink-3 bg-surface"}`}>
            {value.stepFree ? "✓" : ""}
          </span>
          <span className="flex flex-col gap-[2px]">
            <span className="t-headline">I need step-free access</span>
            <span className="t-subhead text-ink-2">We’ll route you via Gate 4 and seat you near a lift.</span>
          </span>
        </label>
      </div>
      <button type="submit" className={brand}>Continue to payment</button>
    </form>
  );
}

function Confirmation({ order, eventTitle, when, venue, gate, headingRef }: {
  order: Order; eventTitle: string; when: string; venue: string; gate: string; headingRef: React.RefObject<HTMLHeadingElement | null>;
}) {
  return (
    <section aria-labelledby="done-h" className="flex w-full flex-col items-start gap-6">
      <span aria-hidden="true" className="flex size-14 items-center justify-center rounded-full bg-success text-[26px] text-white">✓</span>
      <div className="flex flex-col gap-2">
        <h1 id="done-h" ref={headingRef} tabIndex={-1} className="t-web-h2 outline-none">You’re going to the {eventTitle}</h1>
        <p className="t-web-body text-ink-2">{when} · {venue}</p>
      </div>
      <dl className="flex w-full flex-col overflow-hidden rounded-[24px] bg-surface">
        {[
          ["Booking reference", order.ref],
          ["Name on tickets", order.name],
          ["Tickets", `${order.qty} · in the Delhi 2032 app and sent to ${order.email} (demo: nothing is sent)`],
          ["Entry", order.stepFree ? `Step-free via ${gate}; your seats are near a lift` : `Any gate; ${gate} is step-free`],
          ["Paid", `${rupees(order.total)} (demo: no payment was taken)`],
        ].map(([k, v], i, a) => (
          <div key={k} className={`flex flex-col gap-[2px] px-5 py-4 md:px-7 ${i < a.length - 1 ? "border-b border-subtle" : ""}`}>
            <dt className="t-subhead text-ink-2">{k}</dt>
            <dd className="t-headline">{v}</dd>
          </div>
        ))}
      </dl>
      <div className="flex flex-wrap gap-3">
        <Link href="/app/tickets" className={brand}>Open tickets in the app</Link>
        <Link href="/" className={quiet}>Back to home</Link>
      </div>
    </section>
  );
}
