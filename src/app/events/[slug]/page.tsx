import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BadgeCheck, CalendarDays, Check, MapPin } from "lucide-react";
import EventImage from "@/components/EventImage";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import TicketSelector from "@/components/TicketSelector";
import { allEvents } from "@/data/events";
import { getEventDetails } from "@/data/eventDetails";

export function generateStaticParams() {
  return allEvents.map((event) => ({ slug: event.slug }));
}

function findEvent(slug: string) {
  const event = allEvents.find((e) => e.slug === slug);
  const details = getEventDetails(slug);
  return event && details ? { event, details } : null;
}

export async function generateMetadata({ params }: PageProps<"/events/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const found = findEvent(slug);
  if (!found) return {};
  return {
    title: `${found.event.title} | Plato`,
    description: found.details.about,
  };
}

function longDate(iso: string) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString("en-ZA", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default async function EventPage({ params }: PageProps<"/events/[slug]">) {
  const { slug } = await params;
  const found = findEvent(slug);
  if (!found) notFound();

  const { event, details } = found;
  const { organiser } = details;
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${event.venue}, ${event.city}`,
  )}`;
  const organiserEventCount = allEvents.filter(
    (e) => getEventDetails(e.slug)?.organiserId === organiser.id,
  ).length;

  return (
    <>
      <Navbar />
      <main className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-5 pb-32 pt-2 sm:px-8 lg:pb-24">
        <Link href="/events" className="flex w-fit items-center gap-2 font-semibold text-muted hover:text-ink">
          <ArrowLeft size={18} strokeWidth={2.2} aria-hidden="true" />
          All events
        </Link>

        <EventImage
          src={event.image}
          alt={event.title}
          sizes="(min-width: 1280px) 1216px, 100vw"
          eager
          className="aspect-4/3 rounded-3xl sm:aspect-video lg:aspect-21/9"
        />

        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-x-16 lg:gap-y-12">
          <header className="flex flex-col gap-5 lg:col-start-1">
            <span className="w-fit rounded-full border border-line bg-white px-3 py-1 text-sm font-semibold">
              {event.category}
            </span>
            <h1 className="text-4xl font-extrabold leading-tight tracking-[-0.03em] sm:text-5xl">
              {event.title}
            </h1>
            <div className="flex flex-col gap-3 text-lg">
              <p className="flex items-start gap-3">
                <CalendarDays size={22} strokeWidth={1.8} className="mt-0.5 shrink-0" aria-hidden="true" />
                <span>
                  <span className="font-semibold">{longDate(event.date)}</span>
                  <span className="block text-base text-muted">Starts at {event.time}</span>
                </span>
              </p>
              <p className="flex items-start gap-3">
                <MapPin size={22} strokeWidth={1.8} className="mt-0.5 shrink-0" aria-hidden="true" />
                <span>
                  <span className="font-semibold">{event.venue}</span>
                  <span className="block text-base text-muted">
                    {event.city} ·{" "}
                    <a href={mapsUrl} target="_blank" rel="noreferrer" className="font-semibold text-ink underline underline-offset-4">
                      Open in Maps
                    </a>
                  </span>
                </span>
              </p>
            </div>
          </header>

          <div className="lg:sticky lg:top-6 lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:self-start">
            <TicketSelector eventSlug={event.slug} tickets={details.tickets} />
          </div>

          <section aria-labelledby="about-heading" className="flex flex-col gap-4 lg:col-start-1">
            <h2 id="about-heading" className="text-2xl font-extrabold">
              About this event
            </h2>
            <p className="max-w-2xl text-lg leading-relaxed text-muted">{details.about}</p>
            {details.goodToKnow.length > 0 && (
              <ul className="mt-2 flex flex-col gap-2">
                {details.goodToKnow.map((item) => (
                  <li key={item} className="flex items-center gap-3 font-medium">
                    <Check size={18} strokeWidth={2.4} className="shrink-0 text-accent" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section aria-labelledby="organiser-heading" className="flex flex-col gap-4 lg:col-start-1">
            <h2 id="organiser-heading" className="text-2xl font-extrabold">
              Organiser
            </h2>
            <div className="flex items-start gap-4 rounded-3xl border border-line bg-white p-5">
              <div
                aria-hidden="true"
                className="grid size-14 shrink-0 place-items-center rounded-full bg-sand text-lg font-extrabold"
              >
                {organiser.name
                  .split(" ")
                  .slice(0, 2)
                  .map((w) => w[0])
                  .join("")}
              </div>
              <div className="flex min-w-0 flex-col gap-1">
                <p className="flex flex-wrap items-center gap-2 text-lg font-bold">
                  {organiser.name}
                  {organiser.verified && (
                    <span className="flex items-center gap-1 text-sm font-semibold text-muted">
                      <BadgeCheck size={18} className="text-accent" aria-hidden="true" />
                      Verified
                    </span>
                  )}
                </p>
                <p className="text-muted">{organiser.bio}</p>
                <p className="text-sm font-semibold text-muted">
                  {organiserEventCount} {organiserEventCount === 1 ? "event" : "events"} on Plato
                </p>
              </div>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}