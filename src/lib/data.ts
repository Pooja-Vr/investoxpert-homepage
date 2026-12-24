
// export const projects: Project[] = [];
// export const markets: Market[] = [];

import type { Article, Developer, Market, Project, ProjectFilterKey } from "@/types";

export const developers: Developer[] = [
  { name: "Palm Olympia", logo: "/developers/palm-oly.png" },
  { name: "M3M", logo: "/developers/m3m.png" },
  { name: "Lodha", logo: "/developers/lodha.png" },
  { name: "DLF", logo: "/developers/dlf.png" },
  { name: "Sobha Realty", logo: "/developers/sobha.png" },
  { name: "Omaxe", logo: "/developers/omaxe.png" },
  { name: "Emaar India", logo: "/developers/emaar.png" },
];

export const projectFilters: { key: ProjectFilterKey; label: string }[] = [
  { key: "newest", label: "Newest" },
  { key: "highest-roi", label: "Highest ROI" },
  { key: "luxury", label: "Luxury" },
  { key: "ready-to-move", label: "Ready To Move" },
  { key: "under-construction", label: "Under construction" },
];

export const projects: Project[] = [
  {
    id: "samsara-vilasa",
    name: "Samsara Vilasa 2.0",
    location: "Sector 63, Gurgaon",
    price: "₹ 4.97 Cr*",
    config: "3,4 BHK",
    possession: "Dec 2027",
    score: 9.2,
    badge: "Luxury",
    image: "/projects/samsara.png",
    developerLogo: "/developers/adani.png",
    categories: ["newest", "luxury", "under-construction"],
  },
  {
    id: "ace-the-nest",
    name: "Ace The Nest Noida",
    location: "Sector 22A, Greater Noida",
    price: "₹ 55 Lakhs*",
    config: "1 BHK residences",
    possession: "Dec 2026",
    score: 9.5,
    badge: "New Launch",
    image: "/projects/ace.png",
    developerLogo: "/developers/ace.png",
    categories: ["newest", "under-construction"],
  },
  {
    id: "m3m-capital",
    name: "M3M Capital Gurgaon",
    location: "Sector 113, Gurugram",
    price: "₹ 2.93 Cr*",
    config: "2,4 BHK residences",
    possession: "Dec 2026",
    score: 9.8,
    badge: "Premium",
    image: "/projects/m3m-capital.png",
    developerLogo: "/developers/m3m.png",
    categories: ["newest", "luxury", "under-construction"],
  },
  {
    id: "emaar-urban-oasis",
    name: "Emaar Urban Oasis",
    location: "Sector 71, Gurgaon",
    price: "₹ 4 Cr*",
    config: "3,4 BHK residences",
    possession: "Dec 2027",
    score: 9.5,
    badge: "High ROI",
    image: "/projects/emaar.png",
    developerLogo: "/developers/m3m.png",
    categories: ["newest", "highest-roi", "under-construction"],
  },
];

// Verify the 2nd and 3rd city names against Figma.
export const markets: Market[] = [
  { city: "Gurgaon", avgPrice: 16500, image: "/markets/gurgaon.jpg" },
  { city: "Noida", avgPrice: 6250, image: "/markets/noida.png" },
  { city: "Pune", avgPrice: 9200, image: "/markets/pune.jpg" },
  { city: "Mumbai", avgPrice: 27000, image: "/markets/mumbai.jpg" },
  { city: "Bangalore", avgPrice: 11000, image: "/markets/bangalore.jpg" },
];

const insight = (id: string, title: string, excerpt: string, sourceName: string): Article => ({
  id,
  tag: "Market Insights",
  title,
  excerpt,
  sourceName,
  image: `/insights/${id}.png`,
  sourceLogo: `/insights/${id}-logo.png`,
});

export const insights: Article[] = [
  insight("regional-plan", "Regional Plan 2041: A New Era for NCR", "Featured by United News of India...", "UNI"),
  insight("returns", "What Really Determines Real Estate Returns Today", "Why infrastructure-led growth is becoming the biggest driver of long-term real estate wealth creation.", "Outlook"),
  insight("jewar", "Jewar Airport Inaugurated | Property Prices Along Yamuna Expressway Surge Up To 500%", "Analyzing how the Jewar Airport corridor has transformed Yamuna Expressway into one of NCR's fastest-growing investment", "News18"),
  insight("chennai", "North Chennai's New Momentum", "Exploring the transformation of North Chennai from an industrial hub to an emerging residential destination.", "Times Property"),
];

export const awards: Article[] = [
  { id: "iconic", tag: "Award", title: "Excellent Iconic Real Estate Consultancy", 
    excerpt: "Awarded at ET Now Business Conclave & Awards", sourceName: "Economic Times", 
    image: "/awards/iconic.png" },
  { id: "excellence-2025", tag: "Award", title: "Excellence in Real Estate Consultancy (2025)", 
    excerpt: "Awarded in ET Leadership Excellence Awards (North)", sourceName: "Media Coverage", 
    image: "/awards/excellence-2025.png" },
  { id: "proptech", tag: "Award", title: "Emerging Proptech Brand of the Year", 
    excerpt: "Awarded at ET Young Industry Leaders Awards 2025", sourceName: "Economic Times", 
    image: "/awards/proptech.png" },
  { id: "advisory-2024", tag: "Media Coverage", title: "Excellence in Real Estate Advisory Services (2024)", 
    excerpt: "Awarded in Times Realty & Infrastructure Conclave", sourceName: "Times Realty", 
    sourceLogo: "/awards/times-logo.png", image: "/awards/advisory-2024.png" },
];

export const reasons = [
  ["verified", "Verified Network", "We only partner with trusted, Grade A developers, so you can choose from reliable residential and commercial projects."],
  ["advisory", "Strategic Advisory", "We give personalized guidance for your goals so that you can identify opportunities that align with your investment plans."],
  ["research", "Research-Led Insights", "Our recommendations are backed by market research, data analysis, and local expertise to support smarter investment guidance."],
  ["assistance", "End-to-End Assistance", "From property selection to post-sales support, we stay with you throughout your investment journey."],
];

const office = (id: string, city: string, type: string, address: string) => ({ id, city, type, address });
export const offices = [
  office("noida", "Noida HQ", "Head Office", "3rd Floor, Riana Aurelia, Plot 93-94, Sector 136, Noida, Uttar Pradesh 201305"),
  office("gurgaon", "Gurgaon", "Experience Centre", "912-915, 9th Floor, JMD Megapolis, Sohna Road, Sector 48, Gurugram, Haryana 122018"),
  office("dubai", "Dubai", "Experience Centre", "2107, Conrad Business Towers, Next to World Trade Center Metro Station, Sheikh Zayed Road, Dubai, UAE"),
  office("mumbai", "Mumbai (Thane West)", "Experience Centre", "B-804, 8th Floor, B-Wing, Lodha Supremus, Kolshet Road, Thane (West), Mumbai, Maharashtra 400607"),
  office("pune", "Pune", "Head Office", "Floor 8, Office 810 & 811, Nyati Emporious, Baner, Pune, Maharashtra 411045"),
  office("bangalore", "Bangalore", "Head Office", "307, Joy Life, 1st & 2nd Floor, 3rd Block, HRBR Layout, Bengaluru, Karnataka 560043"),
  office("hyderabad", "Hyderabad", "Head Office", "Manjeera Trinity Corporate, #206, JNTU-HITECH City Road, KPHB 3rd Phase, Kukatpally, Telangana 500072"),
  office("kolkata", "Kolkata", "Head Office", "Mani Casadona, Unit No. 5WS2E, 5th Floor, Plot No. IIF/04, Action Area II-F, Newtown, Kolkata, West Bengal 700156"),
];

export const stats = [
  ["8", "Experience Centres", "Across India’s key markets"],
  ["200+", "Investment Advisors", "Certified real estate experts"],
  ["5,000+", "Client Meetings", "Successful consultations"],
  ["Pan India", "Presence", "Strong footprint. Local expertise."],
];

export const stories = [
  { id: "malhotra", name: "Rahul & Nisha Malhotra", city: "Noida", quote: "Buying a home seemed difficult at first, but the InvestoXpert team made everything easy to understand. They guided us at every step and helped us make the right decision without any pressure." },
  { id: "vikram", name: "Vikram Mehta", city: "Mumbai", quote: "" },
  { id: "rahul", name: "Rahul Sharma", city: "Gurugram", quote: "" },
  { id: "rajeev", name: "Rajeev Mehta", city: "Pune", quote: "" },
];

export const events = [
  ["mappic", "MAPPIC 2025", "Delhi", "150+"],
  ["expo", "InvestoXpert Property Expo", "Noida", "350+"],
  ["maha-2024", "Maha Property Day 2024", "Noida", "500+"],
  ["maha", "Maha Property Day", "Noida", "500+"],
];

export const steps = [
  ["Select Property", "Find Your Perfect Match", "Browse verified properties and choose the one that fits your needs and budget."],
  ["Meet Our Expert", "Guidance Every Step Of The Way", "Get expert advice to help you make the right decision with confidence."],
  ["Visit Property", "See It For Yourself", "Schedule a visit and experience the property firsthand before making your choice."],
  ["Loan Assistance", "Easy Financing Options", "We help you find the right home loan with guidance throughout the process."],
  ["Book Your Home", "Make It Yours", "Complete the paperwork with our support and book your new home."],
  ["Customer Support", "We’re Here for You", "Even after your purchase, we’re here to help with any questions or assistance you need."],
];

export const values = [
  ["integrity", "Integrity", "We believe every relationship begins with trust. That’s why transparency guides every recommendation we make."],
  ["accountability", "Accountability", "We take responsibility for outcomes, approaching every challenge with initiative and a solutions-first mindset."],
  ["commitment", "Client Commitment", "Our clients always come first. We listen carefully, understand their needs, and act with their best interests in mind."],
  ["excellence", "Excellence", "We continuously raise our standards and strive for exceptional execution in everything we do."],
];

// Sample answers: replace with official copy.
export const faqs = [
  ["How does InvestoXpert help me choose the right property?", "Our advisors shortlist projects based on your budget, location and goals."],
  ["Do you charge any fees for consultation?", "Please contact our team for current consultation terms."],
  ["Can I get expert guidance for NRI investments?", "Yes, you can speak to an advisor about NRI investments."],
  ["How do I schedule a site visit or consultation?", "Use the Contact Us button or call 9880083870."],
  ["What documents are required to book a property?", "Requirements vary by project; our team will share the list."],
];
