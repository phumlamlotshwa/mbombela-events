import Categories from "@/components/Categories";
import FeaturedEvent from "@/components/FeaturedEvent";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import PopularEvents from "@/components/PopularEvents";
import UpcomingEvents from "@/components/UpcomingEvents";
import { getHomepageEvents } from "@/lib/queries/events";

export default async function Home() {
  const { featured, popular, upcoming } = await getHomepageEvents();

  return (
    <>
      <Navbar />
      <main className="flex flex-col gap-20 pb-24 sm:gap-24">
        <Hero />
        <Categories />
        {featured && <FeaturedEvent event={featured} />}
        {popular.length > 0 && <PopularEvents events={popular} />}
        {upcoming.length > 0 && <UpcomingEvents events={upcoming} />}
      </main>
      <Footer />
    </>
  );
}
