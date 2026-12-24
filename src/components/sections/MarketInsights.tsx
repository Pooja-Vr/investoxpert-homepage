import InsightsCarousel from "@/components/sections/InsightsCarousel";
import SectionHeading from "@/components/ui/SectionHeading";
import { insights } from "@/lib/data";

export default function MarketInsights() {
  return (
    <section className="border-t border-[#eff4f7] px-4 py-14 lg:py-[100px]">
      <div className="mx-auto max-w-[1120px]">
        <SectionHeading
          eyebrow="Market Intelligence"
          title="Insights That Move Markets"
          description="Stay ahead with expert perspectives, industry developments, and market analysis shaping the future of real estate."
        />
        <InsightsCarousel articles={insights} />
      </div>
    </section>
  );
}
