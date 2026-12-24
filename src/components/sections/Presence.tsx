import Image from "next/image";
import { offices, stats } from "@/lib/data";

export default function Presence() {
  return (
    <section className="px-4 py-14 lg:py-[100px]">
      <div className="mx-auto max-w-[1228px]">
        <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-base text-brand">OUR PRESENCE</p>
            <h2 className="text-[22px] font-medium">Across Cities. United by Expertise.</h2>
          </div>
          <p className="max-w-[680px] text-sm text-gray-500">Our growing presence across India allows us to deliver local market insights and personalized support wherever your real estate journey takes you.</p>
        </div>
        <ul className="grid gap-[14px] sm:grid-cols-2 lg:grid-cols-4">
          {offices.map(({ id, city, type, address }) => (
            <li key={id} className="flex flex-col overflow-hidden rounded-xl bg-white shadow-card">
              <div className="relative aspect-[297/174]">
                <Image src={`/offices/${id}.png`} alt={city} fill sizes="(min-width: 1024px) 297px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                <span className="absolute left-2 top-3 rounded-md bg-brand px-4 py-1.5 text-xs font-semibold text-white">{type}</span>
              </div>
              <div className="flex flex-1 flex-col p-3 text-[11px] text-gray-500">
                <h3 className="text-xl font-medium text-black">{city}</h3>
                <address className="mt-3 space-y-3 not-italic">
                  <p>📍 {address}</p>
                  <p>🕘 Mon - Fri: 9:30 AM - 6:30 PM</p>
                  <a href="tel:+919880083870" className="block">📞 +91 98800 83870</a>
                  <a href="mailto:info@investoxpert.com" className="block">✉️ info@investoxpert.com</a>
                </address>
                <div className="mt-auto grid grid-cols-2 gap-2 pt-4 text-center">
                  <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`} target="_blank" rel="noreferrer" className="rounded border border-gray-300 py-2 text-black">View On Maps</a>
                  <a href="tel:+919880083870" className="rounded bg-brand py-2 text-white">Book Appointment</a>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <dl className="mt-6 grid gap-6 rounded-xl bg-gradient-to-r from-[#24040c] via-[#80102b] to-[#24040c] p-8 text-white sm:grid-cols-2 lg:grid-cols-4">
          {stats.map(([value, label, note]) => (
            <div key={label} className="border-white/60 lg:border-r lg:last:border-0">
              <dt className="text-2xl">{value}</dt>
              <dd className="text-sm">{label}</dd>
              <dd className="text-[11px]">{note}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
