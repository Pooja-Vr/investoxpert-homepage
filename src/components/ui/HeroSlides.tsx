"use client"; // Uses a timer to move to the next slide.

import Image from "next/image";
import { useEffect, useState } from "react";

const partnerText =
  "We don’t just help you find a property. From identifying high-potential opportunities to supporting you beyond the purchase, InvestoXpert brings the expertise needed to help you invest with confidence all across India.";

// flip: mirrors the photo so people sit on the right, away from the text.
// position: which part of the photo stays visible when it is cropped.
const partner = { title: "India’s", highlight: "Real Estate Partner", text: partnerText };
const slides = [
  { ...partner, image: "/hero/slide-1.jpg", flip: true, position: "object-top" },
  {
    image: "/hero/slide-2.jpg",
    flip: false,
    position: "object-top",
    title: "Find Your Perfect Property",
    highlight: "",
    text: "Verified properties, expert advice, and seamless support from search to ownership.",
  },
  { ...partner, image: "/hero/slide-3.jpg", flip: false, position: "object-top" },
  { ...partner, image: "/hero/slide-4.jpg", flip: false, position: "object-top" },
];

export default function HeroSlides() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setActive((i) => (i + 1) % slides.length), 5000);
    return () => clearInterval(timer);
  }, []);

  const fade = (i: number) =>
    `transition-opacity duration-1000 ${i === active ? "opacity-100" : "opacity-0"}`;

  return (
    <>
      {/* Mobile: photo on top. Tablet and desktop: photo on the right. */}
      <div className="absolute inset-x-0 top-0 -z-10 h-[420px] md:bottom-0 md:left-[28%] md:h-auto">
        {slides.map(({ image, flip, position }, i) => (
          <Image
            key={image}
            src={image}
            alt=""
            fill
            preload={i === 0}
            sizes="(min-width: 768px) 72vw, 100vw"
            className={`object-cover ${position} ${flip ? "-scale-x-100" : ""} ${fade(i)}`}
          />
        ))}
        <div className="absolute inset-0 bg-linear-to-t from-black to-transparent to-50% md:bg-linear-to-r md:from-black md:to-60%" />
      </div>

      {/* All texts share one grid cell, so the height stays the same. */}
      <div className="grid max-w-[500px]">
        {slides.map(({ image, title, highlight, text }, i) => (
          <div key={image} aria-hidden={i !== active} className={`[grid-area:1/1] ${fade(i)}`}>
            <p className="text-base uppercase md:text-xl xl:text-[28px]">Trusted by 10,000+ property buyers</p>
            <p className={`mt-4 font-bold leading-tight ${highlight ? "text-6xl md:text-8xl" : "text-4xl md:text-6xl"}`}>{title}</p>
            {highlight && (
              <p className="text-2xl font-bold md:text-[32px]">
                <span className="text-brand">#1</span> {highlight}
              </p>
            )}
            <p className="mt-5 text-sm leading-relaxed md:text-base xl:text-xl xl:leading-8">{text}</p>
          </div>
        ))}
      </div>
    </>
  );
}