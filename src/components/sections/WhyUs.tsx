import Image from "next/image";
import { reasons } from "@/lib/data";

export default function WhyUs() {
  return (
    <section className="bg-[#f3f2f0] px-4 py-14 lg:py-[100px]">
      <div className="mx-auto grid max-w-[1120px] gap-8 lg:grid-cols-[250px_1fr] lg:gap-[100px]">
        <div>
          <p className="text-xs uppercase text-brand">Why InvestoXpert</p>
          <h2 className="mt-2 text-[22px] font-medium">Why Thousands Trust InvestoXpert</h2>
          <p className="mt-3 text-xs leading-[18px] text-gray-600">Backed by market expertise, trusted partnerships, and a client-first approach, we help investors make informed real estate decisions with confidence.</p>
          <a href="#" className="mt-4 inline-block text-[11px] font-medium">Know more about us <span className="ml-2 text-brand">→</span></a>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map(([icon, title, text]) => (
            <li key={icon} className="rounded-lg bg-white p-4 shadow-card">
              <Image src={`/icons/${icon}.png`} alt="" width={48} height={48} />
              <h3 className="mt-4 text-[13px] font-semibold">{title}</h3>
              <p className="mt-2 text-xs leading-[18px] text-gray-600">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
