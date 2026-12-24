import Image from "next/image";
import type { Market } from "@/types/index";

export default function MarketCard({ city, avgPrice, image }: Market) {
  return (
    <article className="h-full overflow-hidden rounded-lg bg-white shadow-card">
      <div className="relative aspect-[216/124]">
        <Image src={image} alt={`${city} skyline`} fill className="object-cover"
          sizes="(min-width: 1024px) 216px, (min-width: 768px) 33vw, 50vw" />
      </div>
      <div className="px-3 pb-3 pt-2 sm:px-4">
        <h3 className="text-base font-medium">{city}</h3>
        <p className="mt-2 text-[11px] text-gray-400">
          Avg Price <span className="ml-1 text-gray-800">₹ {avgPrice.toLocaleString("en-IN")}/</span> sq. ft.
        </p>
        <a href="#" className="mt-2 flex h-[30px] items-center justify-between rounded border border-gray-200 px-3 text-[11px] text-gray-400 transition-colors hover:border-brand hover:text-brand">
          Explore {city} <span aria-hidden className="text-sm">→</span>
        </a>
      </div>
    </article>
  );
}
