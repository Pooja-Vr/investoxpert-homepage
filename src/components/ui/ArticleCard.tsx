import Image from "next/image";
import type { Article } from "@/types/index";
// import { awards } from "@/lib/data";
// import { awards } from "@/lib/data";

export default function ArticleCard({ article }: { article: Article }) {
  const { tag, title, excerpt, image, sourceName, sourceLogo } = article;

  return (
    <article className="flex h-full flex-col gap-4 rounded-md border-[1.6px] border-[#ebe6e6] bg-white p-3 shadow-card sm:flex-row">
      <div className="relative aspect-[246/182] w-full shrink-0 self-center overflow-hidden rounded-md sm:w-[47.5%]">
        <Image src={image} alt={title} fill className="object-cover"
          sizes="(min-width: 1024px) 246px, (min-width: 640px) 48vw, 100vw" />
      </div>
      <div className="flex min-w-0 flex-1 flex-col items-start gap-2.5">
        <span className="min-w-[107px] rounded bg-brand px-3 py-1.5 text-center text-[11px] text-white">{tag}</span>
        <h3 className="text-sm font-medium leading-[22px]">{title}</h3>
        <p className="line-clamp-3 text-[11px] leading-[15px] text-gray-500">{excerpt}</p>
        <div className="mt-auto flex w-full items-center justify-between gap-2">
          <a href="#" className="text-[10px] text-gray-500 hover:text-brand">Read more...</a>
          {sourceLogo ? (
            <Image src={sourceLogo} alt={sourceName} width={60} height={14} className="h-3.5 w-auto" />
          ) : (
            <span className="text-xs">{sourceName}</span>
          )}
        </div>
      </div>
    </article>
  );
}
