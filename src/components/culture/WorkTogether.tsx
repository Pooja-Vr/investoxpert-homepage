import Image from "next/image";
import { workSteps } from "@/lib/culture-data";

export default function WorkTogether() {
  return (
    <section className="px-4 py-12">
      <h2 className="mb-10 text-center text-3xl lg:text-5xl">How We Work Together</h2>
      <ol className="mx-auto max-w-[1120px]">
        {workSteps.map(([title, text], i) => (
          <li key={title} className={`flex flex-col bg-[#f8f8f8] md:flex-row ${i % 2 ? "md:flex-row-reverse" : ""}`}>
            <div className="relative aspect-[560/232] md:w-1/2">
              <Image src={`/culture/work-${i + 1}.png`} alt={title} fill sizes="(min-width: 768px) 560px, 100vw" className="object-cover" />
            </div>
            <div className="flex items-center gap-6 p-6 md:w-1/2">
              <span aria-hidden className="font-serif text-7xl text-gray-200 lg:text-[120px]">0{i + 1}</span>
              <div>
                <h3 className="text-xl">{title}</h3>
                <span className="my-3 block h-1 w-[74px] bg-[#cf7614]" />
                <p className="max-w-[320px] text-sm">{text}</p>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
