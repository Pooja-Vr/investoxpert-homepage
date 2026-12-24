import Image from "next/image";
import { values } from "@/lib/data";

export default function Values() {
  return (
    <section className="px-4 py-14">
      <div className="mx-auto max-w-[1120px]">
        <div className="grid gap-6 md:grid-cols-[1fr_640px]">
          <div>
            <h2 className="text-3xl font-medium">What We Stand For</h2>
            <p className="mt-6 max-w-[380px] text-sm text-gray-500">Guiding every interaction, every relationship, every outcome.</p>
          </div>
          <Image src="/banners/team.png" alt="InvestoXpert team" width={640} height={488} className="h-auto w-full" />
        </div>
        <ul className="relative grid rounded-lg bg-[#fefdfb] py-6 shadow-card sm:grid-cols-2 md:-mt-[70px] lg:grid-cols-4">
          {values.map(([icon, title, text]) => (
            <li key={icon} className="flex flex-col items-center border-gray-300 px-8 py-3 text-center lg:border-r lg:last:border-0">
              <Image src={`/icons/${icon}.png`} alt="" width={48} height={48} />
              <h3 className="mt-4 text-[13px] font-medium uppercase">{title}</h3>
              <p className="mt-3 text-[11px] leading-[17px]">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
