import type { Metadata } from "next";
import { Suspense } from "react";
import { io } from "next/cache";
import DiscoverFilters from "@/components/DiscoverFilters";
import EventCard from "@/components/EventCard";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { filterOptions, findEvents, readFilters } from "@/lib/discover";
import { getUpcomingEvents } from "@/lib/queries/events";

export const metadata: Metadata = {
  title: "Discover events | Plato",
  description: "Browse upcoming events near you and get your tickets.",
};

export default function EventsPage({ searchParams }: PageProps<"/events">) {
  return (
    <>
      <Navbar />
      <main className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-5 pb-24 pt-6 sm:px-8">
        <div className="flex flex-col gap-3">
          <h1 className="text-4xl font-extrabold tracking-[-0.03em] sm:text-5xl">
            Discover events<span className="text-accent">.</span>
          </h1>
          <p className="max-w-lg text-lg text-muted">
            Concerts, markets, parties and more. Pick what you&apos;re in the mood for.
          </p>
        </div>

        <Suspense fallback={<ResultsSkeleton />}>
          {searchParams.then((params) => (
            <Results params={params} />
          ))}
        </Suspense>
      </main>
      <Footer />
    </>
  );
}

async function Results({
  params,
}: {
  params: Record<string, string | string[] | undefined>;
}) {
  const { events: upcoming } = await getUpcomingEvents();
  // Events are filtered against today's date, so this part runs on every request.
  await io();
  const options = filterOptions(upcoming);
  const filters = readFilters(params, options);
  const events = findEvents(upcoming, filters);

  return (
    <>
      <DiscoverFilters
        filters={filters}
        categories={options.categories}
        locations={options.locations}
      />

      <section aria-live="polite" className="flex flex-col gap-6">
        <p className="font-semibold text-muted">
          {events.length === 1 ? "1 event" : `${events.length} events`}
          {filters.location && ` in ${filters.location}`}
        </p>

        {events.length > 0 ? (
          <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {events.map((event) => (
              <EventCard key={event.slug} event={event} showAvailability />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center gap-3 rounded-3xl border border-line bg-white px-6 py-16 text-center">
            <h2 className="text-2xl font-extrabold">Nothing here yet</h2>
            <p className="max-w-sm text-muted">
              No events match those filters. Try a different date or location, or clear the
              filters to see everything.
            </p>
          </div>
        )}
      </section>
    </>
  );
}

function ResultsSkeleton() {
  return (
    <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" aria-hidden="true">
      {Array.from({ length: 8 }, (_, i) => (
        <div key={i} className="flex flex-col gap-3.5">
          <div className="aspect-[4/3] animate-pulse rounded-2xl bg-sand" />
          <div className="h-5 w-2/3 rounded bg-sand" />
          <div className="h-4 w-1/2 rounded bg-sand" />
        </div>
      ))}
    </div>
  );
}