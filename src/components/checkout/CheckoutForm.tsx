"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Loader2, Lock } from "lucide-react";
import {
  type CartLine,
  formatRand,
  isValidEmail,
  normaliseSAMobile,
  type Order,
  type OrderEvent,
  priceLines,
} from "@/lib/orders";
import {
  findOrderForAttempt,
  getCheckoutAttempt,
  placeTestOrder,
  startNewCheckoutAttempt,
} from "@/lib/payments/simulated";

type Fields = { name: string; email: string; mobile: string };
type Errors = Partial<Record<keyof Fields, string>>;

function validate(fields: Fields): Errors {
  const errors: Errors = {};
  if (fields.name.trim().length < 2) errors.name = "Please enter your full name.";
  if (!isValidEmail(fields.email)) errors.email = "Please enter a valid email address.";
  if (!normaliseSAMobile(fields.mobile)) {
    errors.mobile = "Please enter a South African mobile number, e.g. 082 123 4567.";
  }
  return errors;
}

export default function CheckoutForm({ event, lines }: { event: OrderEvent; lines: CartLine[] }) {
  const router = useRouter();
  const { total } = priceLines(lines);
  const isFree = total === 0;
  const cartSignature = `${event.slug}|${lines.map((l) => `${l.ticketTypeId}:${l.quantity}`).join(",")}`;

  const [fields, setFields] = useState<Fields>({ name: "", email: "", mobile: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [attemptKey, setAttemptKey] = useState<string | null>(null);
  const [previousOrder, setPreviousOrder] = useState<Order | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const submittingRef = useRef(false);

  useEffect(() => {
    const key = getCheckoutAttempt(cartSignature);
    // Reading browser storage after mount, so this runs once on the client.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setAttemptKey(key);
    setPreviousOrder(findOrderForAttempt(key));
  }, [cartSignature]);

  function update(field: keyof Fields, value: string) {
    setFields((f) => ({ ...f, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (submittingRef.current || !attemptKey) return;

    const found = validate(fields);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const first = Object.keys(found)[0];
      document.getElementById(`checkout-${first}`)?.focus();
      return;
    }

    submittingRef.current = true;
    setSubmitting(true);
    const order = await placeTestOrder({
      idempotencyKey: attemptKey,
      event,
      lines,
      customer: {
        name: fields.name.trim(),
        email: fields.email.trim(),
        mobile: normaliseSAMobile(fields.mobile)!,
      },
    });
    // replace, not push, so pressing back doesn't land on a filled-in checkout.
    router.replace(`/checkout/confirmed/${order.id}`);
  }

  if (previousOrder) {
    return (
      <div className="flex flex-col gap-4 rounded-3xl border border-line bg-white p-6">
        <h2 className="text-xl font-extrabold">You&apos;ve already placed this order</h2>
        <p className="text-muted">
          Order {previousOrder.id} for these tickets is already done, so we won&apos;t charge you twice.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href={`/checkout/confirmed/${previousOrder.id}`}
            className="flex h-12 items-center rounded-full bg-ink px-6 font-bold text-white hover:bg-black"
          >
            View my tickets
          </Link>
          <button
            type="button"
            onClick={() => {
              setAttemptKey(startNewCheckoutAttempt(cartSignature));
              setPreviousOrder(null);
            }}
            className="flex h-12 items-center rounded-full border border-line px-6 font-bold hover:border-ink"
          >
            Buy more tickets
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-8">
      <section aria-labelledby="details-heading" className="flex flex-col gap-5">
        <div>
          <h2 id="details-heading" className="text-xl font-extrabold">
            Your details
          </h2>
          <p className="mt-1 text-muted">We&apos;ll send your tickets to this email and WhatsApp number.</p>
        </div>

        <Field
          id="checkout-name"
          label="Full name"
          autoComplete="name"
          value={fields.name}
          onChange={(v) => update("name", v)}
          error={errors.name}
        />
        <Field
          id="checkout-email"
          label="Email"
          type="email"
          inputMode="email"
          autoComplete="email"
          value={fields.email}
          onChange={(v) => update("email", v)}
          error={errors.email}
        />
        <Field
          id="checkout-mobile"
          label="Mobile number"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="082 123 4567"
          value={fields.mobile}
          onChange={(v) => update("mobile", v)}
          error={errors.mobile}
        />
      </section>

      <section aria-labelledby="payment-heading" className="flex flex-col gap-5 border-t border-line pt-8">
        <h2 id="payment-heading" className="text-xl font-extrabold">
          {isFree ? "Confirm" : "Payment"}
        </h2>

        {!isFree && (
          <div className="rounded-2xl border border-dashed border-[#B4480C] bg-[#FDF1E8] p-4 text-sm">
            <p className="font-bold">Test mode</p>
            <p className="mt-1 text-ink/80">
              Payments aren&apos;t connected yet. Tapping the button below simulates a successful
              payment. No card details are asked for and no money is taken.
            </p>
          </div>
        )}

        <div className="flex items-baseline justify-between">
          <span className="font-semibold text-muted">{isFree ? "Total" : "Amount to pay"}</span>
          <span className="text-3xl font-extrabold tabular-nums">{formatRand(total)}</span>
        </div>

        <button
          type="submit"
          disabled={submitting || !attemptKey}
          className="flex h-14 w-full items-center justify-center gap-2 rounded-full bg-accent text-lg font-bold text-ink transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {submitting ? (
            <>
              <Loader2 size={20} className="animate-spin" aria-hidden="true" />
              {isFree ? "Reserving..." : "Processing payment..."}
            </>
          ) : isFree ? (
            "Reserve my spot"
          ) : (
            `Pay ${formatRand(total)}`
          )}
        </button>

        <p className="flex items-start gap-2 text-sm text-muted">
          <Lock size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
          {isFree
            ? "Your free tickets will arrive by email and WhatsApp straight away."
            : "When payments go live, you'll pay on our payment partner's secure page. We never see or store your card details."}
        </p>
      </section>
    </form>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  ...input
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, "value" | "onChange" | "id">) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="font-semibold">
        {label}
      </label>
      <input
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`h-13 rounded-2xl border bg-white px-4 text-base outline-none placeholder:text-muted/70 focus:border-ink ${
          error ? "border-[#B42318]" : "border-line"
        }`}
        {...input}
      />
      {error && (
        <p id={`${id}-error`} className="text-sm font-medium text-[#B42318]">
          {error}
        </p>
      )}
    </div>
  );
}