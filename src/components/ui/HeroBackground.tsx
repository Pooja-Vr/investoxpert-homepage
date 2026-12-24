"use client"; // Uses a timer to change the background image.

import Image from "next/image";
import { useEffect, useState } from "react";

const slides = [1, 2, 3, 4].map((n) => `/hero/slide-${n}.jpg`);

export default function HeroBackground() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setActive((i) => (i + 1) % slides.length), 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="absolute inset-0 -z-10 bg-black">
      {slides.map((src, i) => (
        <Image
          key={src}
          src={src}
          alt=""
          fill
          priority={i === 0}
          sizes="100vw"
          className={`object-cover object-right transition-opacity duration-1000 ${i === active ? "opacity-100" : "opacity-0"}`}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent" />
    </div>
  );
}
