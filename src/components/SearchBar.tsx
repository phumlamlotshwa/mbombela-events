import Form from "next/form";
import { ArrowRight, Search } from "lucide-react";

export default function SearchBar() {
  return (
    <Form action="/events" className="relative w-full max-w-xl">
      <label htmlFor="search" className="sr-only">
        Search events
      </label>
      <Search
        size={20}
        strokeWidth={2}
        className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2"
        aria-hidden="true"
      />
      <input
        id="search"
        name="q"
        type="search"
        placeholder="Search events, e.g. concerts, markets..."
        className="h-15 w-full rounded-full border border-line bg-white pl-14 pr-16 text-base font-medium shadow-[0_8px_30px_rgba(17,17,17,0.06)] outline-none placeholder:text-muted focus:border-ink"
      />
      <button
        type="submit"
        aria-label="Search"
        className="absolute right-1.5 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-ink text-white hover:bg-black"
      >
        <ArrowRight size={20} strokeWidth={2.2} />
      </button>
    </Form>
  );
}
