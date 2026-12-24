import Image from "next/image";
import { gallery } from "@/lib/culture-data";

export default function Highlights() {
  return (
    <section className="mx-auto max-w-[1330px] px-4 py-14 lg:px-[60px]">
      <div className="mb-10 grid gap-5 md:grid-cols-[1fr_2fr]">
        <h2 className="max-w-[340px] text-3xl lg:text-4xl">Culture & People Highlights</h2>
        <p className="text-base lg:text-xl">Our people are the driving force behind our success. That’s why we foster a culture where achievements are celebrated, and every individual is empowered to contribute, grow, and succeed.</p>
      </div>
      <div className="columns-2 gap-2.5 lg:columns-4">
        {gallery.map(([id, ratio]) => (
          <div key={id} className="relative mb-4 break-inside-avoid overflow-hidden rounded-2xl" style={{ aspectRatio: ratio }}>
            <Image src={`/culture/gallery-${id}.png`} alt="Life at InvestoXpert" fill sizes="(min-width: 1024px) 300px, 50vw" className="object-cover" />
          </div>
        ))}
      </div>
    </section>
  );
}
