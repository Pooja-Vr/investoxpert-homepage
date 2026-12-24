import Image from "next/image";
import { teamTiles } from "@/lib/culture-data";

export default function TeamMosaic() {
  return (
    <section aria-label="Our team" className="px-4 py-14 lg:px-[50px] lg:py-[115px]">
      <ul className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8">
        {teamTiles.map((tile, i) => (
          <li key={i} className="relative flex aspect-[167/196] items-center justify-center p-2 text-center">
            {typeof tile === "number" ? (
              <Image src={`/culture/team-${tile}.png`} alt="InvestoXpert team member" fill sizes="(min-width: 1024px) 12vw, 50vw" className="object-cover" />
            ) : tile === "logo" ? (
              <Image src="/logo.png" alt="" width={110} height={46} />
            ) : (
              <p className="text-sm font-bold lg:text-[clamp(11px,1.2vw,18px)]"><span className="block text-brand">We</span>{tile}</p>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
