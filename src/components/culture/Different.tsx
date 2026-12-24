import Image from "next/image";
import { Building2, Compass, Handshake, Send, TrendingUp } from "lucide-react";
import { perks, traits } from "@/lib/culture-data";

const icons = [Compass, Building2, TrendingUp, Handshake, Send];

export default function Different() {
  return (
    <section className="mx-auto max-w-[1120px] px-4 py-14">
      <div className="grid gap-6 md:grid-cols-[1fr_2.3fr]">
        <h2 className="max-w-[200px] text-[28px] font-semibold text-[#cf7614]">What makes InvestoXpert Different</h2>
        <p className="text-lg font-medium">A workplace where ambition is matched with opportunity, excellence is recognized, and every individual is empowered to build a meaningful career.</p>
      </div>
      <div className="mt-8 grid items-center gap-10 lg:grid-cols-[390px_1fr]">
        <ul>
          {perks.map(([title, text], i) => {
            const Icon = icons[i];
            return (
              <li key={title} className="flex gap-4 rounded-xl p-4 hover:bg-gray-100">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#cf7614] text-white"><Icon aria-hidden className="h-5 w-5" /></span>
                <div>
                  <h3 className="font-semibold">{title}</h3>
                  <p className="mt-2 text-[13px]">{text}</p>
                </div>
              </li>
            );
          })}
        </ul>
        <Image src="/culture/different.png" alt="InvestoXpert team at a property event" width={496} height={547} className="h-auto w-full max-w-[496px] justify-self-center rounded-3xl" />
      </div>

      <div className="mt-20 grid gap-2 lg:grid-cols-[1fr_1.5fr_0.9fr]">
        <div className="bg-[#f8f8f8] p-5">
          <p className="text-xs font-semibold">THE PURPOSE BEHIND IX</p>
          <h2 className="text-2xl font-semibold">People. Passion. Purpose.</h2>
          <span className="my-3 block h-1 w-[60px] bg-[#cf7614]" />
          <p className="text-xs">We’re a team of curious minds, ambitious thinkers, and collaborative professionals united by a shared commitment to build the future of real estate.</p>
        </div>
        <div className="relative min-h-[234px]">
          <Image src="/culture/purpose.png" alt="The InvestoXpert team" fill sizes="(min-width: 1024px) 450px, 100vw" className="rounded-md object-cover" />
        </div>
        <ul className="space-y-3 bg-[#f8f8f8] p-5 text-xs">
          {traits.map((trait) => (
            <li key={trait} className="flex items-center gap-4"><span aria-hidden className="h-7 w-7 rounded-full bg-[#333]" />{trait}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
