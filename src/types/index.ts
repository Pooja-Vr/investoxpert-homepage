export interface Project {
  id: string;
  name: string;
  location: string;
  price: string;
  image: string;
}

export interface Market {
  id: string;
  city: string;
  avgPricePerSqFt: number;
  image: string;
}
