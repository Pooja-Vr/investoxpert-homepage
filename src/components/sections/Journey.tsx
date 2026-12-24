import Image from "next/image";
import { HandCoins, Handshake, Headset, Building2, Search, UserRound } from "lucide-react";
import { steps } from "@/lib/data";

const icons = [Search, UserRound, Building2, HandCoins, Handshake, Headset];

export default function Journey() {
  return (
    <section className="px-4 py-12">
      <h2 className="mx-auto w-fit border-b border-brand pb-3 text-center text-base">OUR COMMITMENT. YOUR GROWTH.</h2>
      <p className="mx-auto mt-4 max-w-[420px] text-center text-[13px]">
        Our experts guide you through every stage with clear advice, honest support, and complete transparency.
      </p>

      <ol className="relative mx-auto mt-8 max-w-[1040px] space-y-10 md:space-y-7">
        {/* Vertical timeline line (tablet and desktop) */}
        <span aria-hidden className="absolute inset-y-0 left-1/2 hidden w-px bg-black md:block" />

        {steps.map(([title, subtitle, text], i) => {
          const Icon = icons[i];
          const textFirst = i % 2 === 1; // steps 02, 04, 06 have text on the left

          return (
            <li key={title} className="relative grid items-center gap-4 md:grid-cols-2 md:gap-x-16 lg:gap-x-[120px]">
              <span aria-hidden className="absolute left-1/2 top-9 hidden h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-black md:block" />

              <div className={`relative aspect-[450/222] ${textFirst ? "md:order-2" : ""}`}>
                <Image src={`/journey/step-${i + 1}.png`} alt={title} fill sizes="(min-width: 768px) 450px, 100vw" className="rounded-md object-cover" />
              </div>

              <div className={`flex items-start gap-3 lg:gap-5 ${textFirst ? "md:flex-row-reverse" : ""}`}>
                <div className="flex flex-1 gap-4 pt-2 lg:gap-6">
                  <span className="text-3xl lg:text-4xl">0{i + 1}</span>
                  <div>
                    <h3 className="text-lg lg:text-[22px]">{title}</h3>
                    <span aria-hidden className="my-2 block h-px w-6 bg-black" />
                    <p className="text-xs font-semibold">{subtitle}</p>
                    <p className="mt-2 text-xs leading-5">{text}</p>
                  </div>
                </div>
                <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#f9d0da] text-brand lg:h-[120px] lg:w-[120px]">
                  <Icon aria-hidden className="h-7 w-7 lg:h-12 lg:w-12" />
                </span>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
