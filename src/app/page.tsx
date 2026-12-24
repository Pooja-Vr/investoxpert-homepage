import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import Awards from "@/components/sections/Awards";
import ExploreMarkets from "@/components/sections/ExploreMarkets";
import FeaturedProjects from "@/components/sections/FeatureProjects";
import Hero from "@/components/sections/Hero";
import MarketInsights from "@/components/sections/MarketInsights";
import TrustedDevelopers from "@/components/sections/TrustedDevelopers";
import ConsultationBanner from "@/components/sections/ConsultationBanner";
import Faq from "@/components/sections/Faq";
import Journey from "@/components/sections/Journey";
import PastEvents from "@/components/sections/PastEvents";
import Presence from "@/components/sections/Presence";
import Testimonials from "@/components/sections/Testimonials";
import Values from "@/components/sections/Values";
import WhyUs from "@/components/sections/WhyUs";
import DreamHomeCta from "@/components/sections/DreamHomeCta";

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
        <Awards />
        <ConsultationBanner />
        <WhyUs />
        <Presence />
        <Testimonials />
        <PastEvents />
        <Journey />
        <Values />
        <DreamHomeCta />
        <Faq />
        {/* <ExploreMarkets /> */}
      </main>
      <Footer />
    </>
  );
}
