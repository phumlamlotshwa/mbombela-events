import Categories from "@/components/Categories";
import FeaturedEvent from "@/components/FeaturedEvent";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import PopularEvents from "@/components/PopularEvents";
import UpcomingEvents from "@/components/UpcomingEvents";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex flex-col gap-20 pb-24 sm:gap-24">
        <Hero />
        <Categories />
        <FeaturedEvent />
        <PopularEvents />
        <UpcomingEvents />
      </main>
      <Footer />
    </>
  );
}
