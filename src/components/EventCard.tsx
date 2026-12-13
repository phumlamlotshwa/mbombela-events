import Link from "next/link";
import { type Event, formatDate, formatPrice } from "@/data/events";
import EventImage from "./EventImage";

export default function EventCard({ event }: { event: Event }) {
  return (
    <Link href={`/events/${event.slug}`} className="group flex flex-col gap-3.5">
      <div className="relative">
        <EventImage
          src={event.image}
          alt={event.title}
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="aspect-[4/3] rounded-2xl transition-transform duration-200 group-hover:-translate-y-1"
        />
        <span className="absolute left-3.5 top-3.5 rounded-full bg-white px-3 py-1 text-sm font-semibold">
          {event.category}
        </span>
      </div>
      <div className="flex flex-col gap-1 px-1">
        <h3 className="text-lg font-bold">{event.title}</h3>
        <p className="text-sm font-medium text-muted">
          {formatDate(event.date)} · {event.venue}
        </p>
        <p className="text-sm font-bold">{formatPrice(event.price)}</p>
      </div>
    </Link>
  );
}
