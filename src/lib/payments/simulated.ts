// TEST MODE ONLY
//
// This file fakes the payment step so we can build and test the flow before
// a real payment provider is connected. Nothing here takes money, and the
// tickets it creates are not valid for entry.
//
// Orders are kept in this browser's localStorage. When the backend is ready,
// placeOrder() gets replaced by a call to the server, which will create the
// order, talk to the payment provider and issue the real tickets.

import type { CartLine, Order, OrderEvent } from "@/lib/orders";
import { priceLines } from "@/lib/orders";

const ORDERS_KEY = "plato:test-orders";
const ATTEMPTS_KEY = "plato:test-checkout-attempts";

function readJSON<T>(storage: Storage, key: string, fallback: T): T {
  try {
    const raw = storage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJSON(storage: Storage, key: string, value: unknown) {
  try {
    storage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage can be full or blocked (private browsing). The order still shows
    // on the confirmation page for this visit, it just won't survive a refresh.
  }
}

function randomCode(length: number) {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = crypto.getRandomValues(new Uint8Array(length));
  return Array.from(bytes, (b) => alphabet[b % alphabet.length]).join("");
}

export function getTestOrder(orderId: string): Order | null {
  return readJSON<Record<string, Order>>(localStorage, ORDERS_KEY, {})[orderId] ?? null;
}

// One checkout attempt per cart, per browser tab. Refreshing the page or
// pressing back keeps the same key, so the same order can't be placed twice.
export function getCheckoutAttempt(cartSignature: string) {
  const attempts = readJSON<Record<string, string>>(sessionStorage, ATTEMPTS_KEY, {});
  if (!attempts[cartSignature]) {
    attempts[cartSignature] = crypto.randomUUID();
    writeJSON(sessionStorage, ATTEMPTS_KEY, attempts);
  }
  return attempts[cartSignature];
}

export function startNewCheckoutAttempt(cartSignature: string) {
  const attempts = readJSON<Record<string, string>>(sessionStorage, ATTEMPTS_KEY, {});
  attempts[cartSignature] = crypto.randomUUID();
  writeJSON(sessionStorage, ATTEMPTS_KEY, attempts);
  return attempts[cartSignature];
}

export function findOrderForAttempt(idempotencyKey: string): Order | null {
  const orders = readJSON<Record<string, Order>>(localStorage, ORDERS_KEY, {});
  return Object.values(orders).find((o) => o.idempotencyKey === idempotencyKey) ?? null;
}

const inFlight = new Map<string, Promise<Order>>();

export function placeTestOrder(input: {
  idempotencyKey: string;
  event: OrderEvent;
  customer: Order["customer"];
  lines: CartLine[];
}): Promise<Order> {
  // Same attempt already finished: hand back the existing order and tickets.
  const existing = findOrderForAttempt(input.idempotencyKey);
  if (existing) return Promise.resolve(existing);

  // Same attempt still processing (double tap): wait for that one instead.
  const pending = inFlight.get(input.idempotencyKey);
  if (pending) return pending;

  const promise = new Promise<Order>((resolve) => {
    setTimeout(() => {
      const { subtotal, bookingFee, total } = priceLines(input.lines);
      const tickets = input.lines.flatMap((line) =>
        Array.from({ length: line.quantity }, () => ({
          id: `T-${randomCode(10)}`,
          ticketTypeName: line.name,
        })),
      );

      const order: Order = {
        id: `PL-${randomCode(8)}`,
        idempotencyKey: input.idempotencyKey,
        createdAt: new Date().toISOString(),
        status: total === 0 ? "reserved" : "paid",
        isTest: true,
        event: input.event,
        customer: input.customer,
        lines: input.lines,
        subtotal,
        bookingFee,
        total,
        tickets,
      };

      const orders = readJSON<Record<string, Order>>(localStorage, ORDERS_KEY, {});
      orders[order.id] = order;
      writeJSON(localStorage, ORDERS_KEY, orders);
      inFlight.delete(input.idempotencyKey);
      resolve(order);
    }, 1200);
  });

  inFlight.set(input.idempotencyKey, promise);
  return promise;
}