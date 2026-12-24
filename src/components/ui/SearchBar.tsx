"use client";

import { ChevronDown, Search, Sparkles } from "lucide-react";
import { useState } from "react";

const TABS = ["Buy", "Rent", "AI"] as const;
type Tab = (typeof TABS)[number];

export default function SearchBar() {
  const [activeTab, setActiveTab] = useState<Tab>("Buy");

  return (
    <div className="text-black">
      <div className="flex h-12 w-fit overflow-hidden rounded-t-lg border-[0.5px] border-white backdrop-blur-[21px] md:h-[68px]">
        {TABS.map((tab) => (
          <button
            key={tab}
            type="button"
            aria-pressed={activeTab === tab}
            onClick={() => setActiveTab(tab)}
            className={`flex w-24 items-center justify-center gap-2 text-white md:w-[165px] md:text-xl ${
              activeTab === tab ? "bg-white/40" : "bg-black/20"
            }`}
          >
            {tab}
            {tab === "AI" && <Sparkles size={18} />}
          </button>
        ))}
      </div>

      <form
        onSubmit={(event) => event.preventDefault()}
        className="flex flex-col gap-4 rounded-r-lg rounded-bl-lg bg-white p-5 lg:h-40 lg:flex-row lg:items-center lg:gap-6 min-[1440px]:gap-0 min-[1440px]:pr-[30px] min-[1440px]:pl-[60px]"
      >
        <label className="flex flex-col gap-1 text-base text-gray-500 lg:border-r lg:border-gray-200 lg:pr-6 min-[1440px]:w-[242px] min-[1440px]:pr-11 min-[1440px]:text-[22px]">
          Type
          <span className="relative flex items-center">
            <select
              name="type"
              className="w-full appearance-none bg-transparent pr-8 text-black min-[1440px]:text-2xl"
            >
              <option>Residential</option>
              <option>Commercial</option>
            </select>
            <ChevronDown
              size={24}
              className="pointer-events-none absolute right-0"
            />
          </span>
        </label>

        <label className="flex min-w-0 flex-1 flex-col gap-2 text-base text-gray-500 min-[1440px]:mr-[59px] min-[1440px]:ml-[52px] min-[1440px]:text-[22px]">
          Where
          <span className="flex items-center gap-3">
            <Search size={20} />
            <input
              name="query"
              type="search"
              placeholder="Search by location, project, builder, PIN code, or ask AI..."
              className="min-w-0 flex-1 text-xs text-black placeholder:text-black/40"
            />
            <Sparkles size={16} />
          </span>
        </label>

        <button
          type="submit"
          className="bg-brand shrink-0 rounded-lg px-7 py-4 font-medium text-white lg:h-[76px] min-[1440px]:w-[264px] min-[1440px]:text-xl"
        >
          Browse Properties
        </button>
      </form>
    </div>
  );
}