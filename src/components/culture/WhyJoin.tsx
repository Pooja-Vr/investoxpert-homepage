import Image from "next/image";
import { AlarmClock, Lightbulb, Users, type LucideIcon } from "lucide-react";

function Card({ Icon, title, text, wide }: { Icon: LucideIcon; title: string; text: string; wide?: boolean }) {
  return (
    <article className={`rounded-2xl bg-gradient-to-br from-[#413a3c] to-[#353b49] p-8 text-white ${wide ? "md:col-span-2" : ""}`}>
      <Icon aria-hidden className="h-10 w-10" />
      <h3 className="mt-6 text-xl uppercase">{title}</h3>
      <p className="mt-4 text-base text-white/70">{text}</p>
    </article>
  );
}

export default function WhyJoin() {
  return (
    <section className="mx-auto max-w-[1120px] px-4 py-14 text-center">
      <p className="inline-block rounded-full bg-[#fff7dc] px-5 py-2 text-sm text-[#cf7614]">★ We’re a team of passionate innovators</p>
      <h2 className="mt-4 text-3xl lg:text-5xl">Why Join the InvestoXpert Team?</h2>
      <p className="mt-4 text-sm">We’re building the future of real estate advisory, together.</p>
      <div className="mt-10 grid gap-3 text-left md:grid-cols-2">
        <div className="relative min-h-[420px] overflow-hidden rounded-2xl md:row-span-2">
          <Image src="/culture/founder.png" alt="InvestoXpert leadership" fill sizes="(min-width: 768px) 560px, 100vw" className="object-cover" />
          <span aria-hidden className="absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/25 text-3xl text-white">▶</span>
        </div>
        <Card Icon={Users} title="Work with visionaries" text="Be part of a team that’s passionate about creating meaningful impact in real estate. Work alongside experienced professionals, learn from diverse perspectives, and contribute to a vision that’s constantly growing." />
        <Card Icon={Lightbulb} title="Creative freedom" text="We value curiosity and fresh thinking. Whether it’s a new idea, a different perspective, or a better way of doing things, every voice has the opportunity to make an impact." />
        <Card wide Icon={AlarmClock} title="Flexibility & balance" text="We believe exceptional performance thrives in a supportive environment. Through flexibility, trust, and continuous development, we empower our people to achieve both professional and personal growth without compromising on either." />
      </div>
    </section>
  );
}
