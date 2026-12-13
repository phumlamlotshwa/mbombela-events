const pexels = (id: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1600`;

export const heroImage = pexels(853168);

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

export const featuredEvent: Event = {
  slug: "new-years-eve-zoo-lake",
  image: pexels(33736010),
  title: "New Year's Eve at Zoo Lake",
  category: "Music",
  date: "2026-12-31",
  time: "18:00",
  venue: "Zoo Lake",
  city: "Johannesburg",
  price: 350,
  capacity: 3000,
  ticketsLeft: 620,
  description:
    "Live DJs, food trucks and a midnight countdown by the water. Bring a blanket and your crew.",
};

export const popularEvents: Event[] = [
  {
    slug: "afro-beats-festival",
    image: pexels(2990835),
    title: "Afro Beats Festival",
    category: "Music",
    date: "2026-12-19",
    time: "14:00",
    venue: "Ticketpro Dome",
    city: "Johannesburg",
    price: 450,
    capacity: 2000,
    ticketsLeft: 38,
  },
  {
    slug: "urban-food-market",
    image: pexels(2089712),
    title: "The Urban Food Market",
    category: "Food",
    date: "2026-12-20",
    time: "10:00",
    venue: "Melrose Arch",
    city: "Johannesburg",
    price: 0,
    capacity: 1500,
    ticketsLeft: 900,
  },
  {
    slug: "gallery-night",
    image: "https://images.pexels.com/photos/34633/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=1600",
    title: "Gallery Night",
    category: "Arts",
    date: "2026-12-17",
    time: "18:30",
    venue: "Rosebank",
    city: "Johannesburg",
    price: 80,
    capacity: 200,
    ticketsLeft: 74,
  },
  {
    slug: "sunset-picnic",
    image: pexels(5490339),
    title: "Sunset Picnic",
    category: "Lifestyle",
    date: "2026-12-26",
    time: "16:00",
    venue: "Durban Botanic Gardens",
    city: "Durban",
    price: 190,
    capacity: 400,
    ticketsLeft: 22,
  },
];

export const upcomingEvents: Event[] = [
  {
    slug: "sunday-drum-circle",
    image: pexels(33165130),
    title: "Sunday Drum Circle",
    category: "Music",
    date: "2026-12-20",
    time: "16:00",
    venue: "Emmarentia Dam",
    city: "Johannesburg",
    price: 0,
    capacity: 150,
    ticketsLeft: 150,
  },
  {
    slug: "lowveld-summer-market",
    image: pexels(3213283),
    title: "Lowveld Summer Market",
    category: "Food",
    date: "2026-12-19",
    time: "08:00",
    venue: "Lowveld Botanical Garden",
    city: "Mbombela",
    price: 0,
    capacity: 800,
    ticketsLeft: 800,
  },
  {
    slug: "amapiano-sundays",
    image: pexels(1047443),
    title: "Amapiano Sundays",
    category: "Nightlife",
    date: "2026-12-20",
    time: "14:00",
    venue: "Vilakazi Street",
    city: "Soweto",
    price: 120,
    capacity: 600,
    ticketsLeft: 0,
  },
  {
    slug: "jazz-on-the-lawn",
    image: pexels(12004626),
    title: "Jazz on the Lawn",
    category: "Music",
    date: "2027-01-02",
    time: "16:00",
    venue: "Brooklyn",
    city: "Pretoria",
    price: 200,
    capacity: 350,
    ticketsLeft: 190,
  },
];

export const moreEvents: Event[] = [
  {
    slug: "mbombela-night-market",
    image: pexels(29416189),
    title: "Mbombela Night Market",
    category: "Food",
    date: "2026-12-18",
    time: "17:00",
    venue: "Riverside Mall",
    city: "Mbombela",
    price: 0,
    capacity: 1000,
    ticketsLeft: 1000,
  },
  {
    slug: "rooftop-house-party",
    image: pexels(1105666),
    title: "Rooftop House Party",
    category: "Nightlife",
    date: "2026-12-26",
    time: "20:00",
    venue: "Braamfontein",
    city: "Johannesburg",
    price: 180,
    capacity: 250,
    ticketsLeft: 0,
  },
  {
    slug: "sundowner-sessions",
    image: pexels(1763068),
    title: "Sundowner Sessions",
    category: "Music",
    date: "2027-01-09",
    time: "17:30",
    venue: "V&A Waterfront",
    city: "Cape Town",
    price: 250,
    capacity: 800,
    ticketsLeft: 410,
  },
];

export const allEvents: Event[] = [
  featuredEvent,
  ...popularEvents,
  ...upcomingEvents,
  ...moreEvents,
];

export function availability(event: Event) {
  if (event.ticketsLeft === 0) return { label: "Sold out", tone: "soldOut" as const };
  const fewLeft = event.ticketsLeft <= 50 || event.ticketsLeft / event.capacity <= 0.1;
  if (fewLeft) return { label: `Only ${event.ticketsLeft} left`, tone: "low" as const };
  return { label: event.price === 0 ? "" : "Tickets available", tone: "ok" as const };
}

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