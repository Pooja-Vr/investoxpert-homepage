import Image from "next/image";
import { voices } from "@/lib/culture-data";

const platforms = [
  { name: "Glassdoor", logo: "glassdoor", color: "bg-[#00a264]", text: "InvestoXpert is appreciated for its supportive work culture, learning opportunities and collaboration environment." },
  { name: "AmbitionBox", logo: "ambitionbox", color: "bg-[#3d52f5]", text: "Employees value career growth, approachable leadership, and professional development opportunities." },
];

export default function Voices() {
  return (
    <section className="mx-auto max-w-[1100px] px-4 py-14 text-center">
      <h2 className="text-3xl uppercase lg:text-5xl">Hear from our team</h2>
      <p className="mt-4 text-sm">The people behind InvestoXpert are our greatest strength. Here’s what they have to say about their journey and experiences with us.</p>
      <ul className="mt-10 grid gap-7 text-left md:grid-cols-3">
        {voices.map(([id, name, role, years, quote]) => (
          <li key={id} className="rounded-lg bg-white p-4 shadow-card">
            <div className="flex gap-3">
              <Image src={`/culture/${id}.png`} alt={name} width={62} height={62} className="h-[62px] w-[62px] rounded-full object-cover" />
              <div className="text-[11px]">
                <h3 className="text-sm font-semibold text-[#cf7614]">{name}</h3>
                <p>{role}</p>
                <p>{years} years of InvestoXpert</p>
              </div>
            </div>
            <blockquote className="mt-5 text-xs leading-[19px]">{quote}</blockquote>
          </li>
        ))}
      </ul>
      <a href="#" className="mt-10 inline-block rounded bg-[#f8f8f8] px-7 py-3 text-xs shadow-card">View More Stories →</a>

      <h2 className="mt-20 text-3xl uppercase lg:text-5xl">Trusted by the people who work here</h2>
      <p className="mt-4 text-lg lg:text-3xl">Authentic employee reviews from independent platforms.</p>
      <div className="mt-10 grid gap-[70px] text-left max-md:gap-6 md:grid-cols-2">
        {platforms.map(({ name, logo, color, text }) => (
          <article key={name} className="rounded-xl bg-[#f8f8f8] p-6 shadow-card">
            <Image src={`/culture/${logo}.png`} alt={name} width={160} height={32} className="h-8 w-auto" />
            <p className="mt-4 text-2xl font-semibold">4.8 <span aria-hidden>★★★★☆</span></p>
            <p className="mt-3 max-w-[330px] text-xs">{text}</p>
            <a href="#" className={`mt-4 inline-block rounded px-5 py-3 text-xs text-white ${color}`}>View on {name} ↗</a>
            <p className="text-right text-[11px] text-gray-400">As on 8 July 2026</p>
          </article>
        ))}
      </div>
      <p className="mt-10 text-xs">Ratings may change over time based on employee reviews.</p>
    </section>
  );
}
