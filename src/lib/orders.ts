import type { Event } from "@/lib/events";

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

// South African mobile numbers: 0821234567, 082 123 4567, +27 82 123 4567
export function normaliseSAMobile(input: string) {
  const digits = input.replace(/[\s\-()]/g, "");
  const match = digits.match(/^(?:\+?27|0)([6-8]\d{8})$/);
  return match ? `+27${match[1]}` : null;
}

export function isValidEmail(input: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(input.trim());
}