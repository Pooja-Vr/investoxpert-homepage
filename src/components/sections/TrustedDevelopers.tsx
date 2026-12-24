import Image from "next/image";
import { developers } from "@/lib/data";

export default function TrustedDevelopers() {
  return (
    <section aria-label="Our trusted developers" className="bg-surface px-4 py-8 lg:py-[37px]">
      <div className="mx-auto flex max-w-[1130px] flex-col items-center gap-6 lg:flex-row lg:justify-between lg:gap-4">
        <h2 className="text-center text-xs font-medium uppercase leading-5 lg:border-r lg:border-black/60 lg:py-0.5 lg:pr-10 lg:text-left">
          Our trusted <br className="hidden lg:block" />
          developers
        </h2>
        <ul className="flex flex-wrap items-center justify-center gap-6 lg:flex-1 lg:flex-nowrap lg:justify-between">
          {developers.map(({ name, logo }) => (
            <li key={name} className="relative h-[45px] w-[88px]">
              <Image src={logo} alt={name} fill sizes="88px" className="object-contain" />
            </li>
          ))}
        </ul>
        <button type="button" className="h-10 w-[98px] shrink-0 rounded-[7px] border border-black text-xs">
          &amp; 50+ More
        </button>
      </div>
    </section>
  );
}
