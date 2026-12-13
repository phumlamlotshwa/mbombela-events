export type Event = {
  slug: string;
  title: string;
  category: string;
  date: string;
  time: string;
  venue: string;
  city: string;
  price: number;
  image?: string;
  description?: string;
};

export const featuredEvent: Event = {
  slug: "new-years-eve-zoo-lake",
  title: "New Year's Eve at Zoo Lake",
  category: "Music",
  date: "2026-12-31",
  time: "18:00",
  venue: "Zoo Lake",
  city: "Johannesburg",
  price: 350,
  description:
    "Live DJs, food trucks and a midnight countdown by the water. Bring a blanket and your crew.",
};

export const popularEvents: Event[] = [
  {
    slug: "afro-beats-festival",
    title: "Afro Beats Festival",
    category: "Music",
    date: "2026-12-19",
    time: "14:00",
    venue: "Ticketpro Dome",
    city: "Johannesburg",
    price: 450,
  },
  {
    slug: "urban-food-market",
    title: "The Urban Food Market",
    category: "Food",
    date: "2026-12-20",
    time: "10:00",
    venue: "Melrose Arch",
    city: "Johannesburg",
    price: 0,
  },
  {
    slug: "gallery-night",
    title: "Gallery Night",
    category: "Arts",
    date: "2026-12-17",
    time: "18:30",
    venue: "Rosebank",
    city: "Johannesburg",
    price: 80,
  },
  {
    slug: "sunset-picnic",
    title: "Sunset Picnic",
    category: "Lifestyle",
    date: "2026-12-26",
    time: "16:00",
    venue: "Durban Botanic Gardens",
    city: "Durban",
    price: 190,
  },
];

export const upcomingEvents: Event[] = [
  {
    slug: "comedy-club-night",
    title: "Comedy Club Night",
    category: "Comedy",
    date: "2026-12-18",
    time: "19:30",
    venue: "Maboneng",
    city: "Johannesburg",
    price: 150,
  },
  {
    slug: "lowveld-summer-market",
    title: "Lowveld Summer Market",
    category: "Food",
    date: "2026-12-19",
    time: "08:00",
    venue: "Lowveld Botanical Garden",
    city: "Mbombela",
    price: 0,
  },
  {
    slug: "amapiano-sundays",
    title: "Amapiano Sundays",
    category: "Nightlife",
    date: "2026-12-20",
    time: "14:00",
    venue: "Vilakazi Street",
    city: "Soweto",
    price: 120,
  },
  {
    slug: "jazz-on-the-lawn",
    title: "Jazz on the Lawn",
    category: "Music",
    date: "2027-01-02",
    time: "16:00",
    venue: "Brooklyn",
    city: "Pretoria",
    price: 200,
  },
];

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
