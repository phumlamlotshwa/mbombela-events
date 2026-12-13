"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Lock, Minus, Plus } from "lucide-react";
import type { TicketType } from "@/data/eventDetails";
import { BOOKING_FEE } from "@/lib/orders";

const MAX_PER_ORDER = 10;

function rand(amount: number) {
  return amount === 0 ? "Free" : `R${amount.toLocaleString("en-ZA")}`;
}

export default function TicketSelector({
  eventSlug,
  tickets,
}: {
  eventSlug: string;
  tickets: TicketType[];
}) {
  const router = useRouter();
  const [quantities, setQuantities] = useState<Record<string, number>>({});

  const soldOut = tickets.every((t) => t.remaining === 0);
  const count = tickets.reduce((sum, t) => sum + (quantities[t.id] ?? 0), 0);
  const total = tickets.reduce((sum, t) => sum + (quantities[t.id] ?? 0) * t.price, 0);

  function limitFor(ticket: TicketType) {
    const inOtherTypes = count - (quantities[ticket.id] ?? 0);
    return Math.min(ticket.remaining, MAX_PER_ORDER - inOtherTypes);
  }

  function change(ticket: TicketType, by: number) {
    const limit = limitFor(ticket);
    setQuantities((q) => ({
      ...q,
      [ticket.id]: Math.max(0, Math.min(limit, (q[ticket.id] ?? 0) + by)),
    }));
  }

  function checkout() {
    const selected = tickets
      .filter((t) => quantities[t.id])
      .map((t) => `${t.id}:${quantities[t.id]}`)
      .join(",");
    router.push(`/checkout?event=${eventSlug}&tickets=${selected}`);
  }

  const buttonLabel =
    count === 0 ? "Get Tickets" : `Get ${count} ${count === 1 ? "ticket" : "tickets"} · ${rand(total)}`;

  return (
    <>
      <section
        id="tickets"
        aria-labelledby="tickets-heading"
        className="flex flex-col gap-5 rounded-3xl border border-line bg-white p-5 sm:p-6"
      >
        <h2 id="tickets-heading" className="text-2xl font-extrabold">
          Tickets
        </h2>

        {soldOut ? (
          <p className="rounded-2xl bg-cream p-5 text-center font-semibold text-muted">
            This event is sold out.
          </p>
        ) : (
          <ul className="flex flex-col divide-y divide-line">
            {tickets.map((ticket) => {
              const qty = quantities[ticket.id] ?? 0;
              const unavailable = ticket.remaining === 0;
              const atLimit = qty >= limitFor(ticket);
              const fewLeft = ticket.remaining > 0 && ticket.remaining <= 20;

              return (
                <li key={ticket.id} className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0">
                  <div className={`flex min-w-0 flex-col gap-0.5 ${unavailable ? "text-muted" : ""}`}>
                    <span className="font-bold">{ticket.name}</span>
                    {ticket.description && (
                      <span className="text-sm text-muted">{ticket.description}</span>
                    )}
                    <span className="mt-0.5 text-sm font-semibold">
                      {unavailable ? "Sold out" : rand(ticket.price)}
                      {fewLeft && (
                        <span className="text-[#B4480C]"> · Only {ticket.remaining} left</span>
                      )}
                    </span>
                  </div>

                  {!unavailable && (
                    <div className="flex shrink-0 items-center gap-1" role="group" aria-label={`${ticket.name} quantity`}>
                      <button
                        type="button"
                        onClick={() => change(ticket, -1)}
                        disabled={qty === 0}
                        aria-label={`Remove one ${ticket.name} ticket`}
                        className="grid size-11 place-items-center rounded-full border border-line hover:border-ink disabled:opacity-30 disabled:hover:border-line"
                      >
                        <Minus size={18} strokeWidth={2.2} />
                      </button>
                      <span className="w-8 text-center text-lg font-bold tabular-nums" aria-live="polite">
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => change(ticket, 1)}
                        disabled={atLimit}
                        aria-label={`Add one ${ticket.name} ticket`}
                        className="grid size-11 place-items-center rounded-full border border-line hover:border-ink disabled:opacity-30 disabled:hover:border-line"
                      >
                        <Plus size={18} strokeWidth={2.2} />
                      </button>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        )}

        {!soldOut && (
          <div className="flex flex-col gap-4 border-t border-line pt-5">
            {count >= MAX_PER_ORDER && (
              <p className="text-sm font-semibold text-muted">
                You can get up to {MAX_PER_ORDER} tickets per order.
              </p>
            )}
            <div className="flex flex-col gap-1">
              <div className="flex items-baseline justify-between">
                <span className="font-semibold text-muted">Total</span>
                <span className="text-2xl font-extrabold tabular-nums">{rand(total)}</span>
              </div>
              {total > 0 && (
                <p className="text-right text-sm text-muted">Plus R{BOOKING_FEE} booking fee per ticket</p>
              )}
            </div>
            <button
              type="button"
              onClick={checkout}
              disabled={count === 0}
              className="h-14 w-full rounded-full bg-accent text-lg font-bold text-ink transition hover:brightness-95 disabled:cursor-not-allowed disabled:bg-sand disabled:text-muted"
            >
              {buttonLabel}
            </button>
            <p className="flex items-start gap-2 text-sm text-muted">
              <Lock size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
              You&apos;ll see the full amount, fees included, before you pay.
            </p>
          </div>
        )}
      </section>

      {count > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-white/95 px-5 py-3 backdrop-blur lg:hidden">
          <button
            type="button"
            onClick={checkout}
            className="h-14 w-full rounded-full bg-accent text-lg font-bold text-ink"
          >
            {buttonLabel}
          </button>
        </div>
      )}
    </>
  );
}