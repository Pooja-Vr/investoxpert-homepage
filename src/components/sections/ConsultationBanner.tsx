export default function ConsultationBanner() {
  return (
    <section className="bg-[url('/banners/consultation.png')] bg-cover bg-center px-5 py-20 text-white lg:py-[140px]">
      <div className="mx-auto max-w-[1120px]">
        <p className="text-xl lg:text-2xl">YOUR JOURNEY STARTS HERE</p>
        <h2 className="mt-2 text-3xl font-semibold lg:text-[42px]">Schedule a Free Consultation</h2>
        <p className="mt-4 max-w-[580px] text-sm">A home is more than just a place, it’s where your story begins. We’re here to listen, guide, and make your dream home a reality, step by step.</p>
        <a href="tel:+919880083870" className="mt-10 inline-block rounded-md bg-brand px-4 py-2 text-xs">Contact Us</a>
      </div>
    </section>
  );
}
