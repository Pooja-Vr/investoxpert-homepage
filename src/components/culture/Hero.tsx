import Image from "next/image";

export default function CultureHero() {
  return (
    <section className="relative flex min-h-[520px] items-end justify-center overflow-hidden text-center text-white lg:aspect-[1440/840]">
      <Image src="/culture/hero.png" alt="InvestoXpert team" fill priority sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
      <header className="absolute inset-x-5 top-5 flex items-center justify-between lg:inset-x-[104px] lg:top-8">
        <Image src="/logo-white.png" alt="InvestoXpert" width={124} height={52} />
        <a href="tel:+919880083870" className="rounded-full bg-white px-5 py-3 text-xs text-black">Contact Us</a>
      </header>
      <div className="relative px-5 pb-10">
        <h1 className="text-3xl font-medium lg:text-[42px]">Where Ambition Finds Purpose</h1>
        <p className="mx-auto mt-4 max-w-[580px] text-base font-light lg:text-[22px]">At InvestoXpert, we create opportunities for driven individuals to grow, lead, and create lasting impact.</p>
      </div>
    </section>
  );
}
