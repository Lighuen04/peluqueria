export type Service = {
  id: number;
  name: string;
  category: string;
  price: number;
  duration: string;
  description: string;
  image: string;
};

export type Professional = {
  id: number;
  name: string;
  role: string;
  specialty: string;
  image?: string;
  emoji: string;
  available: string;
};

export type HeroSlide = {
  image: string;
};

export type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
  image: string;
};