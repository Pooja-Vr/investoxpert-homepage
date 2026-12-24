import MarketCard from "@/components/ui/MarketCard";
import { markets } from "@/lib/data";

export default function ExploreMarkets() {
  return (
    <section className="px-4 pb-16 lg:pb-[90px]">
      <div className="mx-auto max-w-[1121px]">
        <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-base text-brand">Explore Market</p>
            <h2 className="mt-1 text-xl font-medium">Fastest Growing Real Estate Markets in India</h2>
          </div>
          <p className="max-w-[440px] text-base text-gray-400">
            Explore high potential cities driving India’s real estate growth and investment returns.
          </p>
        </div>
        <ul className="grid grid-cols-2 gap-2.5 md:grid-cols-3 lg:grid-cols-5">
          {markets.map((market) => (
            <li key={market.city}>
              <MarketCard {...market} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
