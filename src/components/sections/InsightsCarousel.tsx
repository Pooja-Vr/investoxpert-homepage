"use client"; // Needs state for the previous / next arrows.

import { useState } from "react";
import ArticleCard from "@/components/ui/ArticleCard";
import type { Article } from "@/types/index";

const arrowClass =
  "flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand text-lg text-white";

export default function InsightsCarousel({ articles }: { articles: Article[] }) {
  const [start, setStart] = useState(0);
  const total = articles.length;
  const move = (step: number) => setStart((current) => (current + step + total) % total);
  const visible = [...articles.slice(start), ...articles.slice(0, start)].slice(0, 4);

  return (
    <div className="relative mt-5">
      <ul className="grid gap-5 lg:grid-cols-2 lg:gap-x-[35px] lg:gap-y-[37px]">
        {visible.map((article) => (
          <li key={article.id}>
            <ArticleCard article={article} />
          </li>
        ))}
      </ul>
      <div className="mt-6 flex justify-center gap-4 xl:contents">
        <button type="button" aria-label="Previous insight" onClick={() => move(-1)}
          className={`${arrowClass} xl:absolute xl:-left-[60px] xl:top-1/2 xl:-translate-y-1/2`}>←</button>
        <button type="button" aria-label="Next insight" onClick={() => move(1)}
          className={`${arrowClass} xl:absolute xl:-right-[60px] xl:top-1/2 xl:-translate-y-1/2`}>→</button>
      </div>
    </div>
  );
}
