"use client"; // The arrow button scrolls the list.

import Image from "next/image";
import { useRef } from "react";
import { events } from "@/lib/data";

export default function PastEvents() {
  const list = useRef<HTMLUListElement>(null);

  return (
    <section className="px-4 py-14 lg:py-[90px]">
      <div className="mx-auto grid max-w-[1185px] items-center gap-6 lg:grid-cols-[220px_1fr_34px]">
        <div>
          <p className="text-xs font-semibold text-brand">PAST EVENTS</p>
          <h2 className="mt-2 text-lg font-semibold">Meet, Learn & Grow Together</h2>
          <p className="mt-2 text-[11px]">We bring homebuyers, investors, and experts together through events that help you learn, connect, and make better property decisions.</p>
          <a href="#" className="mt-4 inline-block rounded bg-brand px-4 py-2 text-[11px] text-white">View All Events →</a>
        </div>
        <ul ref={list} className="flex min-w-0 snap-x gap-1.5 overflow-x-auto">
          {events.map(([id, title, city, count], i) => (
            <li key={id} className={`relative h-[168px] shrink-0 snap-start overflow-hidden rounded-md ${i === 0 ? "w-[273px]" : "w-[146px]"}`}>
              <Image src={`/events/${id}.png`} alt={title} fill sizes="273px" className="object-cover" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 p-2 text-[8px] text-white">
                <h3 className="font-semibold uppercase">{title}</h3>
                <p>{city}</p>
                <p>👤 {count} Attendees</p>
              </div>
            </li>
          ))}
        </ul>
        <button type="button" aria-label="Scroll events" onClick={() => list.current?.scrollBy({ left: 280, behavior: "smooth" })} className="h-[34px] w-[34px] justify-self-center rounded-full bg-brand text-white">→</button>
      </div>
    </section>
  );
}
