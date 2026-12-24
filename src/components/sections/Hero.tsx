import HeroSlides from "@/components/ui/HeroSlides";
import SearchBar from "@/components/ui/SearchBar";

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-black text-white xl:min-h-[1024px]">
      <h1 className="sr-only">India&rsquo;s #1 Real Estate Partner</h1>

      <div className="mx-auto max-w-[1440px] px-5 pt-72 pb-8 md:px-10 md:pt-40 md:pb-16 xl:px-40 xl:pt-[214px] xl:pb-[106px]">
        <HeroSlides />
        <div className="mt-8 xl:mt-[110px]">
          <SearchBar />
        </div>
      </div>
    </section>
  );
}