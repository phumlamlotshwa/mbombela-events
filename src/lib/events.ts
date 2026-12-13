// Shared event types and display helpers. The data itself lives in Supabase
// and is loaded through src/lib/queries/events.ts.

export type Event = {
  slug: string;
  title: string;
  category: string;
  date: string;
  time: string;
  venue: string;
  city: string;
  price: number;
  capacity: number;
  ticketsLeft: number;
  image?: string;
  description?: string;
};

export type TicketType = {
  id: string;
  name: string;
  description?: string;
  price: number;
  remaining: number;
};

export type Organiser = {
  id: string;
  name: string;
  bio: string;
  verified: boolean;
};

export const categories = [
  "Music",
  "Food",
  "Events",
  "Nightlife",
  "Sports",
  "Arts",
  "More",
] as const;

export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString("en-ZA", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}

export function formatPrice(price: number) {
  return price === 0 ? "Free" : `From R${price}`;
}

export function availability(event: Event) {
  if (event.ticketsLeft === 0) return { label: "Sold out", tone: "soldOut" as const };
  const fewLeft = event.ticketsLeft <= 50 || event.ticketsLeft / event.capacity <= 0.1;
  if (fewLeft) return { label: `Only ${event.ticketsLeft} left`, tone: "low" as const };
  return { label: event.price === 0 ? "" : "Tickets available", tone: "ok" as const };
}

// Event times are stored in UTC. Show them as South African date and time.
export function toSATime(iso: string) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-CA", {
      timeZone: "Africa/Johannesburg",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    })
      .formatToParts(new Date(iso))
      .map((p) => [p.type, p.value]),
  );
  return { date: `${parts.year}-${parts.month}-${parts.day}`, time: `${parts.hour}:${parts.minute}` };
}
