"use client";

import { usePathname, useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { ChevronDown, Search, X } from "lucide-react";
import { dateOptions, type Filters } from "@/lib/discover";

type Props = {
  filters: Filters;
  categories: string[];
  locations: string[];
};

export default function DiscoverFilters({ filters, categories, locations }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const [query, setQuery] = useState(filters.q);
  const [pending, startTransition] = useTransition();

  function update(changes: Partial<Filters>) {
    const next = { ...filters, ...changes };
    const params = new URLSearchParams();
    if (next.q) params.set("q", next.q);
    if (next.category) params.set("category", next.category.toLowerCase());
    if (next.location) params.set("location", next.location.toLowerCase());
    if (next.date) params.set("date", next.date);

    const url = params.size ? `${pathname}?${params}` : pathname;
    startTransition(() => router.replace(url, { scroll: false }));
  }

  return (
    <div className={`flex flex-col gap-5 transition-opacity ${pending ? "opacity-60" : ""}`}>
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          update({ q: query.trim() });
        }}
        className="relative w-full max-w-2xl"
      >
        <label htmlFor="event-search" className="sr-only">
          Search events
        </label>
        <Search
          size={20}
          className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2"
          aria-hidden="true"
        />
        <input
          id="event-search"
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            if (e.target.value === "" && filters.q) update({ q: "" });
          }}
          placeholder="Search by event name, venue or city"
          className="h-14 w-full rounded-full border border-line bg-white pl-14 pr-28 text-base font-medium outline-none placeholder:text-muted focus:border-ink"
        />
        <button
          type="submit"
          className="absolute right-1.5 top-1/2 h-11 -translate-y-1/2 rounded-full bg-ink px-5 font-bold text-white hover:bg-black"
        >
          Search
        </button>
      </form>

      <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
        {["", ...categories].map((category) => {
          const active = filters.category === category;
          return (
            <button
              key={category || "all"}
              type="button"
              aria-pressed={active}
              onClick={() => update({ category })}
              className={`h-11 shrink-0 rounded-full border px-5 font-semibold transition-colors ${
                active
                  ? "border-ink bg-ink text-white"
                  : "border-line bg-white hover:border-ink"
              }`}
            >
              {category || "All"}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:items-center">
        <Select
          label="Location"
          value={filters.location}
          onChange={(location) => update({ location })}
          options={[{ value: "", label: "All locations" }, ...locations.map((l) => ({ value: l, label: l }))]}
        />
        <Select
          label="Date"
          value={filters.date}
          onChange={(date) => update({ date })}
          options={dateOptions.map((d) => ({ value: d.value, label: d.label }))}
        />
        {(filters.q || filters.category || filters.location || filters.date) && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              update({ q: "", category: "", location: "", date: "" });
            }}
            className="col-span-2 flex h-11 items-center gap-1.5 justify-self-start rounded-full px-3 font-semibold text-muted hover:text-ink"
          >
            <X size={16} strokeWidth={2.2} aria-hidden="true" />
            Clear filters
          </button>
        )}
      </div>
    </div>
  );
}

function Select({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <label className="relative min-w-0">
      <span className="sr-only">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`h-11 w-full appearance-none rounded-full border bg-white pl-4 pr-10 font-semibold sm:w-auto sm:pl-5 sm:pr-11 outline-none focus:border-ink ${
          value ? "border-ink" : "border-line"
        }`}
      >
        {options.map((o) => (
          <option key={o.value || "any"} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <ChevronDown
        size={16}
        strokeWidth={2.2}
        className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2"
        aria-hidden="true"
      />
    </label>
  );
}