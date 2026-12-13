import Link from "next/link";
import { ChevronDown, MapPin } from "lucide-react";

export default function Navbar() {
  return (
    <header className="mx-auto flex w-full max-w-7xl items-center justify-between gap-6 px-5 py-6 sm:px-8">
      <Link href="/" className="text-3xl font-extrabold tracking-tight">
        plato<span className="text-accent">.</span>
      </Link>

      <nav aria-label="Main" className="hidden items-center gap-9 font-semibold md:flex">
        <Link href="/events" className="hover:text-muted">
          Discover
        </Link>
        <Link href="/categories" className="flex items-center gap-1.5 hover:text-muted">
          Categories <ChevronDown size={16} strokeWidth={2.2} />
        </Link>
        <Link href="/about" className="hover:text-muted">
          About
        </Link>
      </nav>

      <div className="flex items-center gap-2">
        <Link href="/events" className="flex h-11 items-center px-3 font-semibold md:hidden">
          Discover
        </Link>
        <button
          type="button"
          className="hidden h-11 items-center gap-2 rounded-full px-3 font-semibold hover:bg-white sm:flex"
        >
          <MapPin size={18} strokeWidth={1.8} />
          Johannesburg
          <ChevronDown size={16} strokeWidth={2.2} />
        </button>
        <Link
          href="/sign-in"
          className="flex h-11 items-center rounded-full bg-ink px-5 font-bold text-white hover:bg-black"
        >
          Sign In
        </Link>
      </div>
    </header>
  );
}