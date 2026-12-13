import type { Event } from "@/lib/events";
import { type CartLine, MAX_TICKETS_PER_ORDER } from "@/lib/orders";
import { getEventForCheckout } from "@/lib/queries/events";

type CartResult =
  | { ok: true; event: Event; lines: CartLine[] }
  | { ok: false; reason: string; eventSlug?: string };

// Reads a cart from the URL, e.g. ?event=afro-beats-festival&tickets=general:2,vip:1
// and checks it against what is actually still available.
export async function readCart(
  eventSlug: string | undefined,
  ticketsParam: string | undefined,
): Promise<CartResult> {
  const found = eventSlug ? await getEventForCheckout(eventSlug) : null;
  if (!found) return { ok: false, reason: "We couldn't find that event." };
  const { event, tickets } = found;

  const wanted = new Map<string, number>();
  for (const part of (ticketsParam ?? "").split(",")) {
    const [id, qty] = part.split(":");
    const quantity = Number(qty);
    if (!id || !Number.isInteger(quantity) || quantity < 1) continue;
    wanted.set(id, (wanted.get(id) ?? 0) + quantity);
  }

  const lines: CartLine[] = [];
  for (const [id, quantity] of wanted) {
    const ticket = tickets.find((t) => t.id === id);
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