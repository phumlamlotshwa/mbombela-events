import Link from "next/link";
import {
  Ellipsis,
  Image as ArtsIcon,
  Martini,
  Music,
  Trophy,
  Ticket,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";
import { categories } from "@/data/events";

const icons: Record<(typeof categories)[number], LucideIcon> = {
  Music: Music,
  Food: UtensilsCrossed,
  Events: Ticket,
  Nightlife: Martini,
  Sports: Trophy,
  Arts: ArtsIcon,
  More: Ellipsis,
};

export default function Categories() {
  return (
    <section aria-label="Browse by category" className="mx-auto w-full max-w-7xl px-5 sm:px-8">
      <ul className="grid grid-cols-4 gap-y-6 border-y border-line py-6 sm:grid-cols-7 sm:divide-x sm:divide-line">
        {categories.map((name) => {
          const Icon = icons[name];
          return (
            <li key={name}>
              <Link
                href={`/events?category=${name.toLowerCase()}`}
                className="flex flex-col items-center gap-2.5 py-1 font-semibold hover:text-muted"
              >
                <Icon size={28} strokeWidth={1.6} aria-hidden="true" />
                {name}
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
