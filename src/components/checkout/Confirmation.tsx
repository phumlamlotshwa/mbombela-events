"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { CalendarPlus, CheckCircle2, Download, MapPin } from "lucide-react";
import { formatDate } from "@/data/events";
import { googleCalendarUrl, icsFile } from "@/lib/calendar";
import { formatRand, type Order } from "@/lib/orders";
import { getTestOrder } from "@/lib/payments/simulated";
import OrderSummary from "./OrderSummary";

type State = { status: "loading" } | { status: "missing" } | { status: "ready"; order: Order };

export default function Confirmation({ orderId }: { orderId: string }) {
  const [state, setState] = useState<State>({ status: "loading" });

  useEffect(() => {
    const order = getTestOrder(orderId);
    // Test orders live in this browser's storage, so they can only be read after mount.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setState(order ? { status: "ready", order } : { status: "missing" });
  }, [orderId]);

  if (state.status === "loading") {
    return <p className="py-20 text-center text-muted">Loading your tickets...</p>;
  }

  if (state.status === "missing") {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center gap-4 py-20 text-center">
        <h1 className="text-3xl font-extrabold">We can&apos;t find that order</h1>
        <p className="text-muted">
          Test orders are only saved in the browser they were made in. Try opening this link on the
          same device, or browse events to start a new order.
        </p>
        <Link href="/events" className="flex h-12 items-center rounded-full bg-ink px-6 font-bold text-white hover:bg-black">
          Browse events
        </Link>
      </div>
    );
  }

  const { order } = state;
  const { event } = order;

  function downloadCalendarFile() {
    const blob = new Blob([icsFile(event, order.id)], { type: "text/calendar" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${event.slug}.ics`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="flex flex-col gap-10">
      <div
        role="note"
        className="rounded-2xl border border-dashed border-[#B4480C] bg-[#FDF1E8] p-4 text-sm print:border-solid"
      >
        <p className="font-bold">Test order: these tickets are not valid for entry</p>
        <p className="mt-1 text-ink/80">
          This order was made with simulated payment. No money was taken, nothing was sent to your
          email or WhatsApp, and the QR codes below can&apos;t be scanned in at an event.
        </p>
      </div>

      <header className="flex flex-col gap-4 print:hidden">
        <CheckCircle2 size={44} strokeWidth={1.8} className="text-accent" aria-hidden="true" />
        <h1 className="text-4xl font-extrabold tracking-[-0.03em] sm:text-5xl">You&apos;re going!</h1>
        <p className="max-w-xl text-lg text-muted">
          {order.tickets.length === 1 ? "Your ticket" : `Your ${order.tickets.length} tickets`} for{" "}
          <span className="font-semibold text-ink">{event.title}</span>{" "}
          {order.tickets.length === 1 ? "is" : "are"} below. Show the QR code at the door.
        </p>
        <p className="text-sm text-muted">
          Order {order.id} · {order.status === "paid" ? `Paid ${formatRand(order.total)}` : "Free reservation"}
        </p>

        <div className="mt-2 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => window.print()}
            className="flex h-12 items-center gap-2 rounded-full bg-ink px-5 font-bold text-white hover:bg-black"
          >
            <Download size={18} aria-hidden="true" />
            Download tickets
          </button>
          <a
            href={googleCalendarUrl(event)}
            target="_blank"
            rel="noreferrer"
            className="flex h-12 items-center gap-2 rounded-full border border-line bg-white px-5 font-bold hover:border-ink"
          >
            <CalendarPlus size={18} aria-hidden="true" />
            Google Calendar
          </a>
          <button
            type="button"
            onClick={downloadCalendarFile}
            className="flex h-12 items-center gap-2 rounded-full border border-line bg-white px-5 font-bold hover:border-ink"
          >
            <CalendarPlus size={18} aria-hidden="true" />
            Apple / Outlook
          </button>
        </div>
        <p className="text-sm text-muted">
          Download opens your print window. Choose &ldquo;Save as PDF&rdquo; to keep a copy on your phone.
        </p>
      </header>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-12">
        <ol className="flex flex-col gap-5 lg:col-start-1 lg:row-start-1" aria-label="Your tickets">
          {order.tickets.map((ticket, i) => (
            <li
              key={ticket.id}
              className="flex flex-col overflow-hidden rounded-3xl border border-line bg-white sm:flex-row print:break-inside-avoid"
            >
              <div className="flex flex-1 flex-col gap-3 p-6">
                <p className="text-sm font-semibold text-muted">
                  Ticket {i + 1} of {order.tickets.length} · {ticket.ticketTypeName}
                </p>
                <p className="text-2xl font-extrabold leading-tight">{event.title}</p>
                <p className="font-semibold">
                  {formatDate(event.date)} · {event.time}
                </p>
                <p className="flex items-center gap-1.5 text-muted">
                  <MapPin size={16} aria-hidden="true" />
                  {event.venue}, {event.city}
                </p>
                <p className="mt-auto pt-2 text-sm text-muted">
                  {order.customer.name} · <span className="font-mono">{ticket.id}</span>
                </p>
              </div>
              <div className="flex flex-col items-center justify-center gap-2 border-t border-dashed border-line p-6 sm:border-l sm:border-t-0">
                <QRCodeSVG
                  value={`PLATO-TEST|${order.id}|${ticket.id}`}
                  size={148}
                  marginSize={1}
                  title={`Sample QR code for ticket ${ticket.id}`}
                />
                <span className="rounded-full bg-cream px-3 py-1 text-xs font-bold uppercase tracking-wide text-[#B4480C]">
                  Sample, not valid
                </span>
              </div>
            </li>
          ))}
        </ol>

        <div className="flex flex-col gap-6 lg:col-start-2 lg:row-start-1 print:hidden">
          <OrderSummary event={event} lines={order.lines} editable={false} />
          <div className="rounded-3xl border border-line bg-white p-5 text-sm text-muted">
            <p className="font-semibold text-ink">Booked by</p>
            <p className="mt-1">{order.customer.name}</p>
            <p>{order.customer.email}</p>
            <p>{order.customer.mobile}</p>
          </div>
          <Link href="/events" className="font-semibold text-muted underline underline-offset-4 hover:text-ink">
            Find more events
          </Link>
        </div>
      </div>
    </div>
  );
}