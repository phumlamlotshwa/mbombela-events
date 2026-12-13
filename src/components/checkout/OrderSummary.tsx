import Link from "next/link";
import { formatDate } from "@/data/events";
import { BOOKING_FEE, type CartLine, formatRand, type OrderEvent, priceLines } from "@/lib/orders";
import EventImage from "../EventImage";

export default function OrderSummary({
  event,
  lines,
  editable = true,
}: {
  event: OrderEvent;
  lines: CartLine[];
  editable?: boolean;
}) {
  const { paidTickets, bookingFee, total } = priceLines(lines);

  return (
    <section
      aria-labelledby="summary-heading"
      className="flex flex-col gap-5 rounded-3xl border border-line bg-white p-5 sm:p-6"
    >
      <div className="flex items-baseline justify-between gap-4">
        <h2 id="summary-heading" className="text-xl font-extrabold">
          Your order
        </h2>
        {editable && (
          <Link href={`/events/${event.slug}#tickets`} className="text-sm font-semibold text-muted underline underline-offset-4 hover:text-ink">
            Edit tickets
          </Link>
        )}
      </div>

      <div className="flex items-center gap-4">
        <EventImage src={event.image} alt="" sizes="96px" className="aspect-4/3 w-24 shrink-0 rounded-xl" />
        <div className="flex min-w-0 flex-col gap-0.5">
          <p className="font-bold leading-snug">{event.title}</p>
          <p className="text-sm text-muted">
            {formatDate(event.date)} · {event.time}
          </p>
          <p className="text-sm text-muted">
            {event.venue}, {event.city}
          </p>
        </div>
      </div>

      <dl className="flex flex-col gap-3 border-t border-line pt-5">
        {lines.map((line) => (
          <div key={line.ticketTypeId} className="flex justify-between gap-4">
            <dt>
              {line.quantity} × {line.name}
              {line.price > 0 && <span className="block text-sm text-muted">{formatRand(line.price)} each</span>}
            </dt>
            <dd className="font-semibold tabular-nums">{formatRand(line.price * line.quantity)}</dd>
          </div>
        ))}
        {paidTickets > 0 && (
          <div className="flex justify-between gap-4">
            <dt>
              Booking fee
              <span className="block text-sm text-muted">
                {paidTickets} × {formatRand(BOOKING_FEE)}
              </span>
            </dt>
            <dd className="font-semibold tabular-nums">{formatRand(bookingFee)}</dd>
          </div>
        )}
        <div className="flex items-baseline justify-between gap-4 border-t border-line pt-4">
          <dt className="text-lg font-bold">Total</dt>
          <dd className="text-2xl font-extrabold tabular-nums">{formatRand(total)}</dd>
        </div>
      </dl>
    </section>
  );
}