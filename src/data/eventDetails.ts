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

type EventDetails = {
  organiserId: string;
  about: string;
  goodToKnow: string[];
  tickets: TicketType[];
};

export const organisers: Record<string, Organiser> = {
  "zoo-lake-events": {
    id: "zoo-lake-events",
    name: "Zoo Lake Events Co.",
    bio: "Open-air parties and concerts around Joburg's parks since 2019.",
    verified: true,
  },
  "afro-pulse": {
    id: "afro-pulse",
    name: "Afro Pulse Live",
    bio: "Bringing the biggest Afrobeats and amapiano names to South African stages.",
    verified: true,
  },
  "jozi-food-collective": {
    id: "jozi-food-collective",
    name: "Jozi Food Collective",
    bio: "A group of independent chefs, bakers and coffee roasters.",
    verified: true,
  },
  "rosebank-galleries": {
    id: "rosebank-galleries",
    name: "Rosebank Galleries Collective",
    bio: "Monthly late-night openings across Rosebank's independent galleries.",
    verified: false,
  },
  "golden-hour": {
    id: "golden-hour",
    name: "Golden Hour Picnics",
    bio: "Styled picnics with live music in the prettiest gardens in KZN.",
    verified: true,
  },
  "lowveld-makers": {
    id: "lowveld-makers",
    name: "Lowveld Makers Market",
    bio: "Local farmers, crafters and food stalls from across Mpumalanga.",
    verified: true,
  },
  "kasi-sundays": {
    id: "kasi-sundays",
    name: "Kasi Sundays",
    bio: "Afternoon sessions with the best DJs from Soweto and beyond.",
    verified: true,
  },
  "pretoria-jazz-society": {
    id: "pretoria-jazz-society",
    name: "Pretoria Jazz Society",
    bio: "Live jazz in gardens and courtyards around the capital.",
    verified: false,
  },
  "cape-sundowners": {
    id: "cape-sundowners",
    name: "Cape Sundowners",
    bio: "Sunset sets by the water, all summer long.",
    verified: true,
  },
};

const details: Record<string, EventDetails> = {
  "new-years-eve-zoo-lake": {
    organiserId: "zoo-lake-events",
    about:
      "Say goodbye to 2026 by the water. Three DJs take you from sunset to midnight, with food trucks, a full bar and a countdown over the lake. Bring a blanket, bring your crew and stay for the first sunrise of the year if you like.",
    goodToKnow: ["18+ only, ID required", "No glass or cooler boxes", "Gates open at 17:00"],
    tickets: [
      { id: "general", name: "General", price: 350, remaining: 540 },
      {
        id: "vip",
        name: "VIP Deck",
        description: "Raised deck with a private bar and a welcome drink",
        price: 850,
        remaining: 80,
      },
    ],
  },
  "afro-beats-festival": {
    organiserId: "afro-pulse",
    about:
      "A full day of Afrobeats, amapiano and Afro-house across two stages. Expect big headline sets, local up-and-comers and food from some of Joburg's best street vendors.",
    goodToKnow: ["18+ only, ID required", "Cashless venue, cards and tap only", "Free parking on site"],
    tickets: [
      { id: "early-bird", name: "Early Bird", price: 350, remaining: 0 },
      { id: "general", name: "General", price: 450, remaining: 30 },
      {
        id: "golden-circle",
        name: "Golden Circle",
        description: "Standing area right in front of the main stage",
        price: 950,
        remaining: 8,
      },
    ],
  },
  "urban-food-market": {
    organiserId: "jozi-food-collective",
    about:
      "Over 40 stalls under the trees at Melrose Arch: wood-fired pizza, bunny chow, vegan bites, craft coffee and plenty of dessert. Entry is free, you only pay for what you eat.",
    goodToKnow: ["All ages welcome", "Dogs on leads are welcome", "Most stalls take card"],
    tickets: [{ id: "entry", name: "Free entry", price: 0, remaining: 900 }],
  },
  "gallery-night": {
    organiserId: "rosebank-galleries",
    about:
      "Walk between six galleries that stay open late for one night only. Meet the artists, see new work before anyone else and end the night with a drink on the rooftop.",
    goodToKnow: ["Ticket includes one welcome drink", "Walking between venues, wear comfy shoes"],
    tickets: [{ id: "general", name: "General", price: 80, remaining: 74 }],
  },
  "sunset-picnic": {
    organiserId: "golden-hour",
    about:
      "We set up the blankets, cushions and fairy lights, you bring the people. An acoustic duo plays as the sun goes down over the gardens.",
    goodToKnow: ["Picnic baskets available to pre-order", "Moves indoors if it rains"],
    tickets: [
      { id: "single", name: "Picnic spot", price: 190, remaining: 18 },
      {
        id: "for-two",
        name: "Picnic for two",
        description: "Includes a filled basket with snacks and drinks",
        price: 520,
        remaining: 4,
      },
    ],
  },
  "sunday-drum-circle": {
    organiserId: "zoo-lake-events",
    about:
      "Bring a drum or just come and listen. A relaxed Sunday afternoon on the grass with drummers of all levels. A few drums are available to borrow.",
    goodToKnow: ["All ages welcome", "Bring something to sit on"],
    tickets: [{ id: "entry", name: "Free entry", price: 0, remaining: 150 }],
  },
  "lowveld-summer-market": {
    organiserId: "lowveld-makers",
    about:
      "Fresh produce from Lowveld farms, handmade crafts, plants and a big breakfast section. Come early for the best pick of the avocados and litchis.",
    goodToKnow: ["All ages welcome", "Some stalls are cash only"],
    tickets: [{ id: "entry", name: "Free entry", price: 0, remaining: 800 }],
  },
  "amapiano-sundays": {
    organiserId: "kasi-sundays",
    about: "An afternoon of amapiano with resident DJs and a surprise guest. Dress to dance.",
    goodToKnow: ["18+ only, ID required"],
    tickets: [
      { id: "general", name: "General", price: 120, remaining: 0 },
      { id: "vip", name: "VIP", price: 300, remaining: 0 },
    ],
  },
  "jazz-on-the-lawn": {
    organiserId: "pretoria-jazz-society",
    about:
      "Two sets of live jazz in a garden in Brooklyn. Pack a picnic or book a table and let the band do the rest.",
    goodToKnow: ["Picnics welcome", "Chairs not provided with general tickets"],
    tickets: [
      { id: "general", name: "General", price: 200, remaining: 150 },
      {
        id: "table",
        name: "Table for four",
        description: "Reserved table and chairs near the stage",
        price: 1000,
        remaining: 40,
      },
    ],
  },
  "mbombela-night-market": {
    organiserId: "lowveld-makers",
    about:
      "Street food, live music and local makers under the lights. A good Friday night out for the whole family.",
    goodToKnow: ["All ages welcome", "Parking at the mall"],
    tickets: [{ id: "entry", name: "Free entry", price: 0, remaining: 1000 }],
  },
  "rooftop-house-party": {
    organiserId: "kasi-sundays",
    about: "House music on a Braamfontein rooftop with views over the city.",
    goodToKnow: ["18+ only, ID required"],
    tickets: [{ id: "general", name: "General", price: 180, remaining: 0 }],
  },
  "sundowner-sessions": {
    organiserId: "cape-sundowners",
    about:
      "Deep house and soul by the water as the sun sets behind the harbour. Arrive early to grab a good spot.",
    goodToKnow: ["18+ only, ID required", "Last entry at 20:00"],
    tickets: [
      { id: "early-bird", name: "Early Bird", price: 200, remaining: 0 },
      { id: "general", name: "General", price: 250, remaining: 380 },
      {
        id: "vip",
        name: "VIP",
        description: "Lounge area with table service",
        price: 600,
        remaining: 30,
      },
    ],
  },
};

export function getEventDetails(slug: string) {
  const d = details[slug];
  if (!d) return null;
  return { ...d, organiser: organisers[d.organiserId] };
}