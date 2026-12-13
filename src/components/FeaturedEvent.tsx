import Link from "next/link";
import { ArrowRight, CalendarDays, MapPin } from "lucide-react";
import { type Event, formatDate, formatPrice } from "@/lib/events";
import EventImage from "./EventImage";

export default function FeaturedEvent({ event }: { event: Event }) {
  return (
    <section className="mx-auto w-full max-w-7xl px-5 sm:px-8">
      <article className="grid overflow-hidden rounded-3xl border border-line bg-white md:grid-cols-[1.2fr_1fr]">
        <EventImage
          src={event.image}
          alt={event.title}
          sizes="(min-width: 768px) 55vw, 100vw"
          className="aspect-[4/3] md:aspect-auto md:min-h-[420px]"
        />

        <div className="flex flex-col justify-center gap-5 p-8 sm:p-12">
          <span className="w-fit rounded-full border border-line px-3 py-1 text-sm font-semibold">
            Featured
          </span>
          <h2 className="text-4xl font-extrabold leading-tight tracking-tight">
            {event.title}
          </h2>
          <p className="text-lg leading-relaxed text-muted">{event.description}</p>

          <div className="flex flex-col gap-2 font-medium text-muted">
            <span className="flex items-center gap-2">
              <CalendarDays size={18} strokeWidth={1.8} aria-hidden="true" />
              {formatDate(event.date)} · {event.time}
            </span>
            <span className="flex items-center gap-2">
              <MapPin size={18} strokeWidth={1.8} aria-hidden="true" />
              {event.venue}, {event.city}
            </span>
          </div>

          <div className="mt-2 flex flex-wrap items-center gap-5">
            <Link
              href={`/events/${event.slug}`}
              className="flex h-14 items-center gap-2 rounded-full bg-accent px-7 text-lg font-bold text-ink hover:brightness-95"
            >
              Get tickets <ArrowRight size={18} strokeWidth={2.2} />
            </Link>
            <span className="text-lg font-bold">{formatPrice(event.price)}</span>
          </div>
        </div>
      </article>
    </section>
  );
}