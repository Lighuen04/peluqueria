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

export type Appointment = {
  time: string;
  client: string;
  service: string;
  professional: string;
  status: 'Confirmado' | 'Pendiente';
};

export type SocialLinks = {
  instagram: string;
  whatsapp: string;
};

export const formatARS = (value: number) =>
  new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 }).format(value);