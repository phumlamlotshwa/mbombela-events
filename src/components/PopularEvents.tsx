import type { Event } from "@/lib/events";
import EventCard from "./EventCard";
import SectionHeading from "./SectionHeading";

export default function PopularEvents({ events }: { events: Event[] }) {
  return (
    <section className="mx-auto flex w-full max-w-7xl flex-col gap-7 px-5 sm:px-8">
      <SectionHeading title="Popular Events" href="/events?sort=popular" />
      <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-4">
        {events.map((event) => (
          <EventCard key={event.slug} event={event} />
        ))}
      </div>
    </section>
  );
}