"use client"; // Needs state to close the popup.

import { useState } from "react";

export default function EventPopup() {
  const [open, setOpen] = useState(true);
  if (!open) return null;

  return (
    <div role="dialog" aria-modal="true" aria-label="Property Expo 2026" className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
      <div className="relative w-full max-w-[560px] overflow-hidden rounded-xl bg-white">
        <button type="button" aria-label="Close" onClick={() => setOpen(false)} className="absolute right-3 top-3 h-7 w-7 rounded-full bg-white text-black">✕</button>
        <div className="bg-black bg-[url('/banners/expo.png')] bg-cover bg-right p-5 text-white">
          <p className="text-xs text-brand">InvestoXpert</p>
          <h2 className="mt-2 max-w-[180px] text-3xl font-semibold uppercase">Property <span className="text-brand">Expo 2026</span></h2>
          <p className="mt-2 max-w-[220px] text-[11px]">Meet leading developers, explore exclusive projects, and get one-on-one guidance from our real estate experts.</p>
        </div>
        <div className="grid gap-4 p-5 text-xs sm:grid-cols-2">
          <ul className="space-y-3">
            <li>📅 25 August 2026</li>
            <li>🕙 10:00 AM - 6:00 PM IST</li>
            <li>📍 3rd Floor, Riana Aurelia, Plot 93-94, Sector 136, Noida, Uttar Pradesh 201305</li>
          </ul>
          <div className="flex flex-col justify-center gap-3">
            <a href="tel:+919880083870" className="rounded bg-brand py-2 text-center text-white">Register Now</a>
            <button type="button" onClick={() => setOpen(false)} className="rounded bg-gray-500 py-2 text-white">Maybe Later</button>
          </div>
        </div>
      </div>
    </div>
  );
}
