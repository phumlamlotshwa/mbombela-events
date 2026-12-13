import { cacheLife, cacheTag } from "next/cache";
import { type Event, type Organiser, type TicketType, toSATime } from "@/lib/events";
import { publicClient } from "@/lib/supabase/public";

type ListingRow = {
  slug: string;
  title: string;
  category: string;
  starts_at: string;
  venue: string;
  city: string;
  cover_image_url: string | null;
  is_featured: boolean;
  from_price_cents: number | null;
  tickets_left: number;
  capacity: number;
};

type TicketRow = {
  code: string;
  name: string;
  description: string | null;
  price_cents: number;
  quantity: number;
  sold: number;
  sort_order: number;
};

type EventRow = {
  slug: string;
  title: string;
  category: string;
  description: string | null;
  good_to_know: string[];
  starts_at: string;
  venue: string;
  city: string;
  cover_image_url: string | null;
  organiser_id: string;
  ticket_types: TicketRow[];
};

const LISTING_COLUMNS =
  "slug, title, category, starts_at, venue, city, cover_image_url, is_featured, from_price_cents, tickets_left, capacity";

const EVENT_COLUMNS =
  "slug, title, category, description, good_to_know, starts_at, venue, city, cover_image_url, organiser_id, ticket_types(code, name, description, price_cents, quantity, sold, sort_order)";

function listingToEvent(row: ListingRow): Event {
  const { date, time } = toSATime(row.starts_at);
  return {
    slug: row.slug,
    title: row.title,
    category: row.category,
    date,
    time,
    venue: row.venue,
    city: row.city,
    price: (row.from_price_cents ?? 0) / 100,
    capacity: row.capacity,
    ticketsLeft: row.tickets_left,
    image: row.cover_image_url ?? undefined,
  };
}

function toTicketTypes(rows: TicketRow[]): TicketType[] {
  return [...rows]
    .sort((a, b) => a.sort_order - b.sort_order)
    .map((t) => ({
      id: t.code,
      name: t.name,
      description: t.description ?? undefined,
      price: t.price_cents / 100,
      remaining: t.quantity - t.sold,
    }));
}

function eventRowToEvent(row: EventRow, tickets: TicketType[]): Event {
  const { date, time } = toSATime(row.starts_at);
  const available = tickets.filter((t) => t.remaining > 0);
  const prices = (available.length ? available : tickets).map((t) => t.price);
  return {
    slug: row.slug,
    title: row.title,
    category: row.category,
    date,
    time,
    venue: row.venue,
    city: row.city,
    price: prices.length ? Math.min(...prices) : 0,
    capacity: row.ticket_types.reduce((sum, t) => sum + t.quantity, 0),
    ticketsLeft: tickets.reduce((sum, t) => sum + t.remaining, 0),
    image: row.cover_image_url ?? undefined,
    description: row.description ?? undefined,
  };
}

// All upcoming published events, soonest first. Cached for about a minute.
export async function getUpcomingEvents() {
  "use cache";
  cacheLife("minutes");
  cacheTag("events");

  const { data, error } = await publicClient()
    .from("event_listings")
    .select(LISTING_COLUMNS)
    .gte("starts_at", new Date().toISOString())
    .order("starts_at");

  if (error) throw new Error(`Couldn't load events: ${error.message}`);
  return { rows: data as ListingRow[], events: (data as ListingRow[]).map(listingToEvent) };
}

export async function getHomepageEvents() {
  "use cache";
  cacheLife("minutes");
  cacheTag("events");

  const { rows, events } = await getUpcomingEvents();
  const featuredRow = rows.find((e) => e.is_featured) ?? rows[0];
  const featured = featuredRow ? events.find((e) => e.slug === featuredRow.slug) : undefined;

  if (featured) {
    const { data } = await publicClient()
      .from("events")
      .select("description")
      .eq("slug", featured.slug)
      .single();
    featured.description = data?.description ?? undefined;
  }

  // Popular = most tickets sold. Coming Up = the soonest of the rest.
  const rest = events.filter((e) => e.slug !== featured?.slug);
  const popular = [...rest]
    .sort((a, b) => b.capacity - b.ticketsLeft - (a.capacity - a.ticketsLeft))
    .slice(0, 4);
  const upcoming = rest.filter((e) => !popular.includes(e)).slice(0, 4);

  return { featured, popular, upcoming };
}

export async function getPublishedEventSlugs() {
  "use cache";
  cacheLife("minutes");
  cacheTag("events");

  const { data, error } = await publicClient().from("events").select("slug");
  if (error) throw new Error(`Couldn't load events: ${error.message}`);
  return (data as { slug: string }[]).map((r) => r.slug);
}

// Everything the event page needs. Cached for about a minute, so the
// ticket counts here are for display only. Checkout always re-checks.
export async function getEventPage(slug: string) {
  "use cache";
  cacheLife("minutes");
  cacheTag("events", `event:${slug}`);

  const supabase = publicClient();
  const { data, error } = await supabase
    .from("events")
    .select(EVENT_COLUMNS)
    .eq("slug", slug)
    .maybeSingle();

  if (error) throw new Error(`Couldn't load event: ${error.message}`);
  if (!data) return null;

  const row = data as unknown as EventRow;
  const tickets = toTicketTypes(row.ticket_types);

  const [{ data: organiserRow }, { count }] = await Promise.all([
    supabase.from("organisers").select("slug, name, bio, verified").eq("id", row.organiser_id).single(),
    supabase.from("events").select("id", { count: "exact", head: true }).eq("organiser_id", row.organiser_id),
  ]);

  const organiser: Organiser = {
    id: organiserRow?.slug ?? row.organiser_id,
    name: organiserRow?.name ?? "Organiser",
    bio: organiserRow?.bio ?? "",
    verified: organiserRow?.verified ?? false,
  };

  return {
    event: eventRowToEvent(row, tickets),
    goodToKnow: row.good_to_know,
    tickets,
    organiser,
    organiserEventCount: count ?? 1,
  };
}

// Fresh, uncached read for checkout, so availability is always current.
export async function getEventForCheckout(slug: string) {
  const { data, error } = await publicClient()
    .from("events")
    .select(EVENT_COLUMNS)
    .eq("slug", slug)
    .maybeSingle();

  if (error) throw new Error(`Couldn't load event: ${error.message}`);
  if (!data) return null;

  const row = data as unknown as EventRow;
  const tickets = toTicketTypes(row.ticket_types);
  return { event: eventRowToEvent(row, tickets), tickets };
}
