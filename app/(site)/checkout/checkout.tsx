"use client";
// Checkout: your details, then payment, then confirmation. Seats are chosen on the event page.
// Payment is a prototype step: it asks only for a method and never collects card or bank details.
import Link from "next/link";
import { useEffect, useId, useRef, useState, type ComponentProps } from "react";
import { DrawTick } from "@/components/motion";
import { SportTile } from "@/components/ui";
import { getEvent } from "@/data/events";
import { CART_KEY, ORDERS_KEY, categories, rupees, venueInfo, type Cart, type Order } from "@/data/web";
import { usePersisted } from "@/lib/settings";

type Step = "details" | "payment" | "done";
type Details = { first: string; last: string; email: string; mobile: string; stepFree: boolean };
const NONE: Cart | null = null;
const NO_ORDERS: Order[] = [];

const pad = "mx-auto max-w-[1440px] px-5 md:px-10 lg:px-20";
const brand = "press t-headline inline-flex h-14 items-center justify-center rounded-[16px] bg-brand px-7 text-[var(--text-on-brand)] whitespace-nowrap";
const quiet = "press t-headline inline-flex h-14 items-center justify-center rounded-[16px] bg-sunken px-7 whitespace-nowrap";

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
          <Confirmation order={order} eventTitle={e.title} when={`${short}, ${e.start}`} venue={e.venueShort ?? e.venue} gate={v.gate} headingRef={heading} />
        ) : (
          <>
            <h1 className="t-web-h2 outline-none" ref={step === "payment" ? undefined : heading} tabIndex={-1}>{step === "details" ? "Your details" : "Payment"}</h1>
            {step === "details" ? (
              <DetailsForm value={details} onChange={setDetails} onNext={() => { setStep("payment"); window.scrollTo({ top: 0 }); }} />
            ) : (
              <section aria-labelledby="pay-h" className="flex w-full flex-col items-start gap-7">
                <div className="flex w-full flex-col gap-5 rounded-[24px] bg-surface p-5 md:p-7">
                  <h2 id="pay-h" ref={heading} tabIndex={-1} className="sr-only">Payment method</h2>
                  <p className="t-body text-ink-2">This is a prototype: choose a method to finish. No payment is taken.</p>
                  <fieldset className="flex flex-col gap-2.5">
                    <legend className="sr-only">Pay with</legend>
                    {[
                      ["upi", "UPI", "Approve in your UPI app"],
                      ["card", "Debit or credit card", "Visa, Mastercard, RuPay"],
                      ["netbanking", "Net banking", "All major Indian banks"],
                    ].map(([id, name, sub]) => (
                      <label key={id} className={`press flex min-h-[68px] cursor-pointer items-center gap-4 rounded-[16px] px-4 transition-colors duration-150 ease-[var(--ease)] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink ${method === id ? "bg-inverse text-white" : "bg-canvas"}`}>
                        <input type="radio" name="method" value={id} checked={method === id} onChange={() => setMethod(id)} className="sr-only" />
                        <span className="flex flex-col">
                          <span className="t-headline">{name}</span>
                          <span className={`t-subhead ${method === id ? "text-white" : "text-ink-2"}`}>{sub}</span>
                        </span>
                      </label>
                    ))}
                  </fieldset>
                </div>
                <div className="flex flex-wrap gap-3">
                  <button type="button" onClick={pay} className={brand}>Pay {rupees(total)}</button>
                  <button type="button" onClick={() => setStep("details")} className={quiet}>Back</button>
                </div>
              </section>
            )}
          </>
        )}
      </div>

      <aside aria-labelledby="order-h" className="flex w-full shrink-0 flex-col gap-5 rounded-[28px] bg-surface p-6 md:p-7 lg:sticky lg:top-28 lg:w-[440px]">
        <div className="flex items-center justify-between">
          <h2 id="order-h" className="t-web-h3">Your order</h2>
          {step !== "done" && <Link href={`/events/${e.id}`} className="t-subhead-strong inline-flex min-h-11 items-center text-ink-2 hover:text-ink">Change seats</Link>}
        </div>
        <div className="flex items-center gap-3.5">
          <SportTile sport={e.sport} size={52} />
          <div className="flex min-w-0 flex-col gap-[2px]">
            <p className="t-headline">{e.title}</p>
            <p className="t-subhead text-ink-2">{short}, {e.start}, {e.venueShort ?? e.venue}</p>
          </div>
        </div>
        <dl className="t-body flex flex-col gap-2.5 rounded-[16px] bg-canvas p-4">
          <div className="flex justify-between"><dt>{cat.name} × {shown.qty}</dt><dd>{rupees(total)}</dd></div>
          <div className="flex justify-between"><dt>Booking fee</dt><dd>₹0</dd></div>
          <div className="flex justify-between"><dt>Metro travel</dt><dd>Included</dd></div>
        </dl>
        <div className="flex items-center justify-between">
          <span className="t-headline">Total</span>
          <span className="t-title-1">{rupees(total)}</span>
        </div>
      </aside>
    </div>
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
        className={`t-body h-14 w-full rounded-[14px] bg-canvas px-4 ${error ? "shadow-[inset_0_0_0_2px_#c8161d]" : ""}`}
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
        <label className="flex cursor-pointer items-center gap-4 rounded-[16px] bg-canvas px-4 py-4 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink">
          <input type="checkbox" checked={value.stepFree} onChange={set("stepFree")} className="peer sr-only" />
          <span aria-hidden="true" className={`t-footnote-strong flex size-6 shrink-0 items-center justify-center rounded-[6px] ${value.stepFree ? "bg-inverse text-white" : "bg-[#d1d1d6]"}`}>
            {value.stepFree ? "✓" : ""}
          </span>
          <span className="flex flex-col gap-[2px]">
            <span className="t-headline">I need step-free access</span>
            <span className="t-subhead text-ink-2">We route you through a step-free gate and seat you near a lift</span>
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
    <section aria-labelledby="done-h" className="stagger flex w-full flex-col items-start gap-6">
      <span aria-hidden="true" className="pop flex size-14 items-center justify-center rounded-full bg-success"><DrawTick size={30} /></span>
      <div className="flex flex-col gap-2">
        <h1 id="done-h" ref={headingRef} tabIndex={-1} className="t-web-h2 outline-none">You’re going to the {eventTitle}</h1>
        <p className="t-web-body text-ink-2">{when}, {venue}</p>
      </div>
      <dl className="flex w-full flex-col rounded-[24px] bg-surface py-3">
        {[
          ["Booking reference", order.ref],
          ["Name on tickets", order.name],
          ["Tickets", `${order.qty}, in the Delhi 2032 app`],
          ["Entry", order.stepFree ? `Step-free via ${gate}` : "Any gate"],
          ["Total", `${rupees(order.total)}, demo only`],
        ].map(([k, v]) => (
          <div key={k} className="flex items-center justify-between gap-4 px-5 py-3 md:px-7">
            <dt className="t-body text-ink-2">{k}</dt>
            <dd className="t-headline text-right">{v}</dd>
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
