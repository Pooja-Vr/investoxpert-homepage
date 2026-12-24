export interface Project {
  id: string;
  name: string;
  location: string;
  price: string;
  image: string;
}

export interface Market {
  // id: string;
  avgPrice: number;
  city: string;
  image: string;
  // market: Market;
    // avgPricePerSqFt: number;
}

export interface Article {
  id: string;
  tag: string;
  title: string;
  excerpt: string;
  image: string;
  sourceName: string;
  sourceLogo?: string;
}

export type ProjectFilterKey =
  | "newest"
  | "highest-roi"
  | "luxury"
  | "ready-to-move"
  | "under-construction";

export interface Developer {
  name: string;
  logo: string;
}

export interface Project {
  id: string;
  name: string;
  location: string;
  price: string;
  config: string;
  possession: string;
  score: number;
  badge: string;
  image: string;
  developerLogo: string;
  categories: ProjectFilterKey[];
}

// export interface Market {
//   city: string;
//   avgPrice: number;
//   image: string;
// }

