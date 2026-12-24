import { faqs } from "@/lib/data";

// Native <details> gives an accordion without client-side JavaScript.
export default function Faq() {
  return (
    <section className="pb-12">
      <div className="grid md:grid-cols-[56%_1fr]">
        <div className="px-4 py-12 lg:pl-[max(1rem,calc((100vw-1120px)/2))]">
          <p className="text-xs font-semibold text-brand">— FREQUENTLY ASKED QUESTIONS</p>
          <h2 className="mt-6 text-3xl font-semibold lg:text-[42px]">Every Great Investment Starts With <span className="text-brand">A Conversation</span></h2>
          <p className="mt-6 text-sm leading-7">Whether you’re buying your first home or expanding your portfolio, connect with our advisors to discover opportunities aligned with your goals.</p>
          <div className="mt-7 flex flex-wrap gap-3 text-[11px] text-white">
            <a href="tel:+919880083870" className="rounded bg-brand px-6 py-4">SCHEDULE A FREE CONSULTATION →</a>
            <a href="tel:+919880083870" className="rounded bg-gray-500 px-6 py-4">TALK TO AN INVESTMENT ADVISOR</a>
          </div>
        </div>
        <div className="min-h-[260px] bg-[url('/banners/faq.png')] bg-cover bg-center" />
      </div>
      <div className="mx-auto grid max-w-[1120px] gap-6 bg-[#fafafa] p-6 md:grid-cols-[360px_1fr]">
        <div>
          <h3 className="text-lg font-semibold">Still have questions?</h3>
          <p className="mt-3 text-xs">Explore answers to some of the most common queries from investors like you.</p>
          <a href="#" className="mt-4 inline-block text-xs text-brand">VIEW ALL FAQs →</a>
        </div>
        <div>
          {faqs.map(([question, answer]) => (
            <details key={question} className="group border-b border-gray-200 py-1.5 text-sm">
              <summary className="flex cursor-pointer list-none justify-between gap-4">{question}<span className="text-brand transition group-open:rotate-45">+</span></summary>
              <p className="py-2 text-xs text-gray-600">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
