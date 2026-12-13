import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { formatPrice, upcomingEvents } from "@/data/events";
import EventImage from "./EventImage";
import SectionHeading from "./SectionHeading";

function dayParts(iso: string) {
  const d = new Date(`${iso}T00:00:00`);
  return {
    weekday: d.toLocaleDateString("en-ZA", { weekday: "short" }),
    day: d.getDate(),
    month: d.toLocaleDateString("en-ZA", { month: "short" }),
  };
}

export default function UpcomingEvents() {
  return (
    <section className="mx-auto flex w-full max-w-7xl flex-col gap-7 px-5 sm:px-8">
      <SectionHeading title="Coming Up" href="/events?sort=date" />
      <ul className="grid gap-4 lg:grid-cols-2">
        {[...upcomingEvents]
          .sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`))
          .map((event) => {
          const { weekday, day, month } = dayParts(event.date);
          return (
            <li key={event.slug} className="min-w-0">
              <Link
                href={`/events/${event.slug}`}
                className="group flex items-center gap-4 rounded-2xl border border-line bg-white p-3 transition-colors hover:border-ink sm:gap-5"
              >
                <EventImage
                  src={event.image}
                  alt={event.title}
                  sizes="132px"
                  className="hidden aspect-[4/3] w-32 shrink-0 rounded-xl sm:block"
                />
                <div className="w-14 shrink-0 text-center leading-tight">
                  <div className="text-sm font-semibold text-muted">{weekday}</div>
                  <div className="text-2xl font-extrabold">{day}</div>
                  <div className="text-sm font-semibold text-muted">{month}</div>
                </div>
                <div className="flex min-w-0 flex-1 flex-col gap-1">
                  <h3 className="truncate text-lg font-bold">{event.title}</h3>
                  <p className="truncate text-sm font-medium text-muted">
                    {event.venue}, {event.city}
                  </p>
                  <p className="text-sm font-bold">
                    {event.time} · {formatPrice(event.price)}
                  </p>
                </div>
                <span className="mr-1 grid size-11 shrink-0 place-items-center rounded-full border border-line group-hover:border-ink">
                  <ArrowRight size={18} strokeWidth={2.2} />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}