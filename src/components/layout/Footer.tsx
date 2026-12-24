import Image from "next/image";

const columns = [
  { title: "Quick Links", links: ["Home", "Careers", "About Us", "Contact Us"] },
  { title: "Resources", links: ["Privacy Policy", "Blog"] },
];

export default function Footer() {
  return (
    <footer className="bg-black px-4 py-14 text-sm text-white lg:py-[130px]">
      <div className="mx-auto grid max-w-[1120px] gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_1.3fr_1fr_0.6fr]">
        <div>
          <Image src="/Logo.svg" alt="InvestoXpert" width={124} height={52} />
          <p className="mt-8 max-w-[290px] leading-[21px]">InvestoXpert is one of the fastest growing companies in real estate arena offering comprehensive real estate solutions to fulfill myriad requirements of customers.</p>
        </div>
        <address className="space-y-3 not-italic">
          <h2 className="font-semibold">Contact Us</h2>
          <p>C-67, 2nd Floor, Sector 63, Noida, Uttar Pradesh 201301 (U.P)</p>
          <a href="tel:+919880083870" className="block">CALL US: 9880083870</a>
          <a href="mailto:info@investoxpert.com" className="block">MAIL US: info@investoxpert.com</a>
        </address>
        {columns.map(({ title, links }) => (
          <nav key={title} aria-label={title}>
            <h2 className="font-semibold">{title}</h2>
            <ul className="mt-3 space-y-3">
              {links.map((link) => (
                <li key={link}><a href="#" className="hover:text-brand">{link}</a></li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
    </footer>
  );
}

