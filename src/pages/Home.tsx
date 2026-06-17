import Hero from "@/sections/Hero";
import FeaturedCarousel from "@/sections/FeaturedCarousel";
import Categories from "@/sections/Categories";
import NewReleases from "@/sections/NewReleases";
import SpecialOffers from "@/sections/SpecialOffers";
import Newsletter from "@/sections/Newsletter";
import Footer from "@/sections/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0D0D0D]">
      <Hero />
      <FeaturedCarousel />
      <Categories />
      <NewReleases />
      <SpecialOffers />
      <Newsletter />
      <Footer />
    </div>
  );
}
