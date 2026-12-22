import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import ExploreMarkets from "@/components/sections/ExploreMarkets";
import FeaturedProjects from "@/components/sections/FeaturedProjects";
import Hero from "@/components/sections/Hero";
import MarketInsights from "@/components/sections/MarketInsights";
import TrustedDevelopers from "@/components/sections/TrustedDevelopers";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustedDevelopers />
        <FeaturedProjects />
        <ExploreMarkets />
        <MarketInsights />
      </main>
      <Footer />
    </>
  );
}
