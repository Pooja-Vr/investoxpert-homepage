import ArticleCard from "@/components/ui/ArticleCard";
import SectionHeading from "@/components/ui/SectionHeading";
import { awards } from "@/lib/data";

export default function Awards() {
  return (
    <section className="bg-[#eff4f7] px-4 py-14 lg:py-[100px]">
      <div className="mx-auto max-w-[1120px]">
        <SectionHeading
          eyebrow="Award & Recognition"
          title="A Decade of Trust. A Legacy of Excellence."
          description="Our achievements are a reflection of the trust of our clients, the strength of our partnerships, and our commitment to raising industry standards."
        />
        <ul className="mt-5 grid gap-5 lg:grid-cols-2 lg:gap-x-[35px] lg:gap-y-[37px]">
          {awards.map((award) => (
            <li key={award.id}>
              <ArticleCard article={award} />
            </li>
          ))}
        </ul>
        <a href="#" className="mt-9 flex h-[34px] items-center justify-center rounded bg-brand text-xs text-white shadow-card">
          Click here To View All
        </a>
      </div>
    </section>
  );
}
