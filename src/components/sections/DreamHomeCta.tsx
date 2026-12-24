import Image from "next/image";

export default function DreamHomeCta() {
  return (
    <section className="bg-[#ebebeb] px-4 py-14 lg:py-[90px]">
      <div className="mx-auto grid max-w-[1120px] items-center gap-8 md:grid-cols-[1fr_370px]">
        <div>
          <h2 className="max-w-[620px] text-3xl font-medium lg:text-5xl lg:leading-[1.45]">Your Dream Home Is Just One Connection Away</h2>
          <p className="mt-6 max-w-[660px] text-base">A personalized experience, expert guidance, and the right opportunities, all connected to help you invest with confidence.</p>
          <a href="tel:+919880083870" className="mt-6 inline-block rounded-md bg-brand px-4 py-3 text-base text-white">Connect With Us Now →</a>
        </div>
        <Image src="/banners/family.png" alt="Family planning their new home" width={370} height={260} className="h-auto w-full" />
      </div>
    </section>
  );
}
