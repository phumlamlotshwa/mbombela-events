import Link from "next/link";
import { availability, type Event, formatDate, formatPrice } from "@/data/events";
import EventImage from "./EventImage";

const toneStyles = {
  ok: "text-muted",
  low: "text-[#B4480C]",
  soldOut: "text-muted line-through decoration-1",
};

export default function EventCard({
  event,
  showAvailability = false,
}: {
  event: Event;
  showAvailability?: boolean;
}) {
  const status = availability(event);
  const soldOut = status.tone === "soldOut";

  return (
    <Link href={`/events/${event.slug}`} className="group flex flex-col gap-3.5">
      <div className="relative">
        <EventImage
          src={event.image}
          alt={event.title}
          sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className={`aspect-[4/3] rounded-2xl transition-transform duration-200 group-hover:-translate-y-1 ${
            soldOut ? "opacity-60 grayscale-[40%]" : ""
          }`}
        />
        <span className="absolute left-3.5 top-3.5 rounded-full bg-white px-3 py-1 text-sm font-semibold">
          {event.category}
        </span>
        {showAvailability && soldOut && (
          <span className="absolute right-3.5 top-3.5 rounded-full bg-ink px-3 py-1 text-sm font-semibold text-white">
            Sold out
          </span>
        )}
      </div>
      <div className="flex flex-col gap-1 px-1">
        <h3 className="text-lg font-bold">{event.title}</h3>
        <p className="text-sm font-medium text-muted">
          {formatDate(event.date)} ·{" "}
          {showAvailability ? `${event.time} · ${event.venue}, ${event.city}` : event.venue}
        </p>
        <div className="mt-0.5 flex flex-wrap items-baseline gap-x-2 text-sm">
          <span className={`font-bold ${soldOut ? "text-muted" : ""}`}>{formatPrice(event.price)}</span>
          {showAvailability && !soldOut && status.label && (
            <span className={`font-semibold ${toneStyles[status.tone]}`}>· {status.label}</span>
          )}
        </div>
      </div>
    </Link>
  );
}