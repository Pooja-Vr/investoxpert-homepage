const apply = [
  ["Apply via", "LinkedIn", "#"],
  ["Apply via", "Naukri", "#"],
  ["Email Your", "Resume", "mailto:hr@investoxpert.com"],
];

export default function Careers() {
  return (
    <section>
      <div className="bg-[#fff7dc] px-4 py-5">
        <div className="mx-auto grid max-w-[920px] items-center gap-6 lg:grid-cols-[1fr_1.2fr_1.4fr]">
          <h2 className="text-3xl font-medium">Ready to Build <span className="block text-[#cf7614]">Your Future?</span></h2>
          <p className="text-sm text-[#cf7614]">Whether you’re just starting your career or bringing years of experience, we’d love to hear your story.</p>
          <ul className="grid grid-cols-3 gap-3 text-xs">
            {apply.map(([lead, name, href]) => (
              <li key={name}>
                <a href={href} className="block rounded-md bg-white p-3 shadow-card">{lead}<strong className="block">{name}</strong></a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="bg-[#f8f8f8] px-4 py-5">
        <div className="mx-auto flex max-w-[920px] flex-col gap-3 text-sm md:flex-row md:items-center md:justify-between">
          <p className="font-semibold">Still have questions?<span className="block text-xs font-normal">Reach out to our HR team.</span></p>
          <a href="mailto:hr@investoxpert.com">✉ hr@investoxpert.com</a>
          <a href="tel:+919958834008">📞 +91 995 883 4008</a>
          <a href="#">Connect with us on LinkedIn</a>
        </div>
      </div>
    </section>
  );
}
