import { allEvents, type Event } from "@/data/events";
import { getEventDetails, type TicketType } from "@/data/eventDetails";

export const BOOKING_FEE = 15;
export const MAX_TICKETS_PER_ORDER = 10;

export type CartLine = {
  ticketTypeId: string;
  name: string;
  price: number;
  quantity: number;
};

export type OrderEvent = Pick<Event, "slug" | "title" | "date" | "time" | "venue" | "city" | "image">;

export type Order = {
  id: string;
  idempotencyKey: string;
  createdAt: string;
  status: "paid" | "reserved";
  isTest: true;
  event: OrderEvent;
  customer: { name: string; email: string; mobile: string };
  lines: CartLine[];
  subtotal: number;
  bookingFee: number;
  total: number;
  tickets: { id: string; ticketTypeName: string }[];
};

export function formatRand(amount: number) {
  return amount === 0 ? "Free" : `R${amount.toLocaleString("en-ZA")}`;
}

export function priceLines(lines: CartLine[]) {
  const subtotal = lines.reduce((sum, l) => sum + l.price * l.quantity, 0);
  const paidTickets = lines.filter((l) => l.price > 0).reduce((sum, l) => sum + l.quantity, 0);
  const bookingFee = paidTickets * BOOKING_FEE;
  return { subtotal, paidTickets, bookingFee, total: subtotal + bookingFee };
}

type CartResult =
  | { ok: true; event: Event; lines: CartLine[] }
  | { ok: false; reason: string; eventSlug?: string };

// Reads a cart from the URL, e.g. ?event=afro-beats-festival&tickets=general:2,vip:1
// and checks it against what is actually still available.
export function readCart(eventSlug: string | undefined, ticketsParam: string | undefined): CartResult {
  const event = allEvents.find((e) => e.slug === eventSlug);
  const details = eventSlug ? getEventDetails(eventSlug) : null;
  if (!event || !details) return { ok: false, reason: "We couldn't find that event." };

  const wanted = new Map<string, number>();
  for (const part of (ticketsParam ?? "").split(",")) {
    const [id, qty] = part.split(":");
    const quantity = Number(qty);
    if (!id || !Number.isInteger(quantity) || quantity < 1) continue;
    wanted.set(id, (wanted.get(id) ?? 0) + quantity);
  }

  const lines: CartLine[] = [];
  for (const [id, quantity] of wanted) {
    const ticket: TicketType | undefined = details.tickets.find((t) => t.id === id);
    if (!ticket) continue;
    if (quantity > ticket.remaining) {
      return {
        ok: false,
        reason:
          ticket.remaining === 0
            ? `${ticket.name} tickets have sold out.`
            : `Only ${ticket.remaining} ${ticket.name} tickets are left.`,
        eventSlug: event.slug,
      };
    }
    lines.push({ ticketTypeId: id, name: ticket.name, price: ticket.price, quantity });
  }

  const count = lines.reduce((sum, l) => sum + l.quantity, 0);
  if (count === 0) return { ok: false, reason: "You haven't picked any tickets yet.", eventSlug: event.slug };
  if (count > MAX_TICKETS_PER_ORDER) {
    return {
      ok: false,
      reason: `You can get up to ${MAX_TICKETS_PER_ORDER} tickets per order.`,
      eventSlug: event.slug,
    };
  }

  return { ok: true, event, lines };
}

// South African mobile numbers: 0821234567, 082 123 4567, +27 82 123 4567
export function normaliseSAMobile(input: string) {
  const digits = input.replace(/[\s\-()]/g, "");
  const match = digits.match(/^(?:\+?27|0)([6-8]\d{8})$/);
  return match ? `+27${match[1]}` : null;
}

export function isValidEmail(input: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(input.trim());
}