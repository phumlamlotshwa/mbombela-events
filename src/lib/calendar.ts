import type { OrderEvent } from "@/lib/orders";

const EVENT_LENGTH_HOURS = 4;

// South Africa is UTC+2 all year (no daylight saving), so we can convert directly.
function toUTCStamp(date: string, time: string, addHours = 0) {
  const d = new Date(`${date}T${time}:00+02:00`);
  d.setUTCHours(d.getUTCHours() + addHours);
  return d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

export function googleCalendarUrl(event: OrderEvent) {
  const start = toUTCStamp(event.date, event.time);
  const end = toUTCStamp(event.date, event.time, EVENT_LENGTH_HOURS);
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: event.title,
    dates: `${start}/${end}`,
    location: `${event.venue}, ${event.city}`,
  });
  return `https://calendar.google.com/calendar/render?${params}`;
}

export function icsFile(event: OrderEvent, orderId: string) {
  const escape = (s: string) => s.replace(/[\\,;]/g, (c) => `\\${c}`);
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Plato//Tickets//EN",
    "BEGIN:VEVENT",
    `UID:${orderId}@plato`,
    `DTSTAMP:${toUTCStamp(event.date, event.time)}`,
    `DTSTART:${toUTCStamp(event.date, event.time)}`,
    `DTEND:${toUTCStamp(event.date, event.time, EVENT_LENGTH_HOURS)}`,
    `SUMMARY:${escape(event.title)}`,
    `LOCATION:${escape(`${event.venue}, ${event.city}`)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}