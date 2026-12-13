import type { Event } from "@/lib/events";

export const dateOptions = [
  { value: "", label: "Any date" },
  { value: "today", label: "Today" },
  { value: "tomorrow", label: "Tomorrow" },
  { value: "weekend", label: "This weekend" },
  { value: "week", label: "Next 7 days" },
  { value: "month", label: "This month" },
] as const;

export type Filters = {
  q: string;
  category: string;
  location: string;
  date: string;
};

export function filterOptions(events: Event[]) {
  return {
    categories: [...new Set(events.map((e) => e.category))].sort(),
    locations: [...new Set(events.map((e) => e.city))].sort(),
  };
}

function pick(value: string | string[] | undefined) {
  return (Array.isArray(value) ? value[0] : value)?.trim() ?? "";
}

export function readFilters(
  params: Record<string, string | string[] | undefined>,
  options: { categories: string[]; locations: string[] },
): Filters {
  const category = pick(params.category).toLowerCase();
  const location = pick(params.location).toLowerCase();
  const date = pick(params.date);

  return {
    q: pick(params.q),
    category: options.categories.find((c) => c.toLowerCase() === category) ?? "",
    location: options.locations.find((l) => l.toLowerCase() === location) ?? "",
    date: dateOptions.some((d) => d.value === date) ? date : "",
  };
}

// Dates are compared as YYYY-MM-DD strings in South African time.
function todayInSA() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Johannesburg" }).format(new Date());
}

function addDays(iso: string, days: number) {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

function dateRange(option: string, today: string): [string, string] | null {
  const weekday = new Date(`${today}T00:00:00Z`).getUTCDay();

  switch (option) {
    case "today":
      return [today, today];
    case "tomorrow":
      return [addDays(today, 1), addDays(today, 1)];
    case "weekend": {
      // Friday to Sunday. If the weekend has started, count from today.
      if (weekday === 0) return [today, today];
      const friday = weekday >= 5 ? today : addDays(today, 5 - weekday);
      return [friday, addDays(today, 7 - weekday)];
    }
    case "week":
      return [today, addDays(today, 6)];
    case "month": {
      const [y, m] = today.split("-").map(Number);
      const lastDay = new Date(Date.UTC(y, m, 0)).toISOString().slice(0, 10);
      return [today, lastDay];
    }
    default:
      return null;
  }
}

export function findEvents(events: Event[], filters: Filters): Event[] {
  const today = todayInSA();
  const range = dateRange(filters.date, today);
  const query = filters.q.toLowerCase();

  return events
    .filter((e) => e.date >= today)
    .filter((e) => !filters.category || e.category === filters.category)
    .filter((e) => !filters.location || e.city === filters.location)
    .filter((e) => !range || (e.date >= range[0] && e.date <= range[1]))
    .filter(
      (e) =>
        !query ||
        [e.title, e.venue, e.city, e.category].some((field) =>
          field.toLowerCase().includes(query),
        ),
    )
    .sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`));
}