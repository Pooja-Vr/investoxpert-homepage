"use client"; // Needs state for the selected story.

import Image from "next/image";
import { useState } from "react";
import { stories } from "@/lib/data";

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const story = stories[active];

  return (
    <section className="bg-[#0b1310] px-4 py-14 text-white lg:py-[107px]">
      <div className="mx-auto grid max-w-[1120px] items-center gap-8 lg:grid-cols-[200px_1fr_245px]">
        <div>
          <p className="text-base">VIDEO TESTIMONIALS</p>
          <h2 className="mt-1 text-[28px] leading-10">Their Stories Say It Best</h2>
          <p className="mt-4 text-[13px]">Hear from the families and investors who trusted us with one of life’s most important decisions.</p>
          <a href="#" className="mt-5 inline-block text-sm">▶ Watch All Stories</a>
        </div>
        <div>
          <figure className="overflow-hidden rounded-lg border border-white/60">
            <div className="relative aspect-[457/218]">
              <Image src={`/stories/${story.id}.png`} alt={story.name} fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
              <span aria-hidden className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/30">▶</span>
            </div>
            <figcaption className="min-h-[104px] p-4 text-[11px]">
              {story.quote && <p>“{story.quote}”</p>}
              <p className="mt-2 font-semibold">— {story.name}, {story.city}</p>
            </figcaption>
          </figure>
          <div className="mt-3 flex justify-center gap-3">
            {stories.map((s, i) => (
              <button key={s.id} type="button" aria-label={`Show ${s.name}`} onClick={() => setActive(i)} className={`h-2 w-2 rounded-full ${i === active ? "bg-brand" : "bg-white"}`} />
            ))}
          </div>
        </div>
        <ul className="space-y-3">
          {stories.map((s, i) => i > 0 && (
            <li key={s.id}>
              <button type="button" onClick={() => setActive(i)} className="flex w-full items-center gap-3 border border-white/20 text-left">
                <Image src={`/stories/${s.id}.png`} alt="" width={86} height={83} className="h-[83px] w-[86px] object-cover" />
                <span className="text-[13px] font-semibold">{s.name}<span className="block text-[10px] font-normal">InvestoXpert in <span className="text-brand">{s.city}</span></span></span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
