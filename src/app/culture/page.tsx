import type { Metadata } from "next";
import Careers from "@/components/culture/Careers";
import Different from "@/components/culture/Different";
import Highlights from "@/components/culture/Highlights";
import TeamMosaic from "@/components/culture/TeamMosaic";
import Voices from "@/components/culture/Voices";
import WhyJoin from "@/components/culture/WhyJoin";
import WorkTogether from "@/components/culture/WorkTogether";
import CultureHero from "@/components/culture/Hero";

export const metadata: Metadata = {
  title: "Culture | InvestoXpert Advisors",
  description: "Life, values and careers at InvestoXpert.",
};

export default function CulturePage() {
  return (
    <main>
      <CultureHero />
      <TeamMosaic />
      <WorkTogether />
      <Highlights />
      <WhyJoin />
      <Different />
      <Voices />
      <Careers />
    </main>
  );
}
