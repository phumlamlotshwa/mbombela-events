import EventImage from "./EventImage";
import SearchBar from "./SearchBar";

// Temporary Pexels photo until we have our own event photography.
const heroImage =
  "https://images.pexels.com/photos/853168/pexels-photo-853168.jpeg?auto=compress&cs=tinysrgb&w=1600";

export default function Hero() {
  return (
    <section className="mx-auto grid w-full max-w-7xl items-center gap-10 px-5 pt-4 sm:px-8 lg:grid-cols-2 lg:gap-12">
      <div className="flex flex-col gap-6">
        <h1 className="text-5xl font-extrabold leading-[1.02] tracking-[-0.04em] sm:text-6xl lg:text-7xl">
          Find your next good time<span className="text-accent">.</span>
        </h1>
        <p className="max-w-md text-lg leading-relaxed text-muted sm:text-xl">
          Discover the best events, experiences and things to do near you.
        </p>
        <div className="mt-2">
          <SearchBar />
        </div>
      </div>

      <EventImage
        src={heroImage}
        alt="Friends celebrating outdoors at sunset"
        sizes="(min-width: 1024px) 50vw, 100vw"
        eager
        className="aspect-[4/3] rounded-3xl lg:aspect-auto lg:h-[480px] lg:rounded-tl-none lg:[clip-path:polygon(20%_0,100%_0,100%_100%,0_100%)]"
      />
    </section>
  );
}