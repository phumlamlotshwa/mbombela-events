import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowLeft } from "lucide-react";
import CheckoutForm from "@/components/checkout/CheckoutForm";
import OrderSummary from "@/components/checkout/OrderSummary";
import Navbar from "@/components/Navbar";
import { readCart } from "@/lib/queries/cart";

export const metadata: Metadata = {
  title: "Checkout | Plato",
  robots: { index: false },
};

export default function CheckoutPage({ searchParams }: PageProps<"/checkout">) {
  return (
    <>
      <Navbar />
      <main className="mx-auto w-full max-w-7xl px-5 pb-24 pt-2 sm:px-8">
        <Suspense fallback={<p className="py-20 text-center text-muted">Loading your order...</p>}>
          {searchParams.then((params) => (
            <Checkout
              eventSlug={typeof params.event === "string" ? params.event : undefined}
              tickets={typeof params.tickets === "string" ? params.tickets : undefined}
            />
          ))}
        </Suspense>
      </main>
    </>
  );
}

async function Checkout({ eventSlug, tickets }: { eventSlug?: string; tickets?: string }) {
  const cart = await readCart(eventSlug, tickets);

  if (!cart.ok) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center gap-4 py-20 text-center">
        <h1 className="text-3xl font-extrabold">Let&apos;s try that again</h1>
        <p className="text-muted">{cart.reason}</p>
        <Link
          href={cart.eventSlug ? `/events/${cart.eventSlug}#tickets` : "/events"}
          className="flex h-12 items-center rounded-full bg-ink px-6 font-bold text-white hover:bg-black"
        >
          {cart.eventSlug ? "Back to tickets" : "Browse events"}
        </Link>
      </div>
    );
  }

  const { event, lines } = cart;
  const orderEvent = {
    slug: event.slug,
    title: event.title,
    date: event.date,
    time: event.time,
    venue: event.venue,
    city: event.city,
    image: event.image,
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4">
        <Link
          href={`/events/${event.slug}`}
          className="flex w-fit items-center gap-2 font-semibold text-muted hover:text-ink"
        >
          <ArrowLeft size={18} strokeWidth={2.2} aria-hidden="true" />
          Back to event
        </Link>
        <h1 className="text-4xl font-extrabold tracking-[-0.03em]">Checkout</h1>
      </div>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_420px] lg:gap-16">
        <div className="lg:sticky lg:top-6 lg:col-start-2 lg:row-start-1 lg:self-start">
          <OrderSummary event={orderEvent} lines={lines} />
        </div>
        <div className="lg:col-start-1 lg:row-start-1">
          <CheckoutForm event={orderEvent} lines={lines} />
        </div>
      </div>
    </div>
  );
}