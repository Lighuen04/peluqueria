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

export const services: Service[] = [
  {
    id: 1,
    name: "Corte signature",
    category: "Corte",
    price: 32000,
    duration: "60 min",
    description: "Asesoramiento, lavado, corte a tijera o máquina y peinado.",
    image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 2,
    name: "Corte + barba",
    category: "Combo",
    price: 45000,
    duration: "90 min",
    description: "Corte personalizado, perfilado de barba y ritual de toalla caliente.",
    image: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 3,
    name: "Ritual de barba",
    category: "Barba",
    price: 24000,
    duration: "45 min",
    description: "Perfilado, afeitado clásico, toalla caliente y óleo nutritivo.",
    image: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=1000&q=85",
  },
];

export const professionals: Professional[] = [
  {
    id: 1,
    name: "León Valdés",
    role: "Director creativo",
    specialty: "Tijera & dirección de estilo",
    emoji: "✂️",
    available: "Hoy, 16:30",
  },
  {
    id: 2,
    name: "Franco Salvatierra",
    role: "Barbero",
    specialty: "Fades, texturas & barba",
    emoji: "🪒",
    available: "Mañana, 11:00",
  },
];

export const heroSlides: HeroSlide[] = [
  {
    image: "/images/corte-editorial.png",
  },
  {
    image: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=1800&q=90",
  },
  {
    image: "https://images.unsplash.com/photo-1622296089863-eb7fc530daa8?auto=format&fit=crop&w=1800&q=90",
  },
];

export const products: Product[] = [
  {
    id: 1,
    name: "Pomada mate 01",
    category: "Fijación",
    price: 29500,
    stock: 8,
    image: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=800&q=85",
  },
  {
    id: 2,
    name: "Óleo de barba",
    category: "Barba",
    price: 34800,
    stock: 5,
    image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=800&q=85",
  },
  {
    id: 3,
    name: "Spray de sal",
    category: "Styling",
    price: 26400,
    stock: 12,
    image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=800&q=85",
  },
  {
    id: 4,
    name: "Shampoo detox",
    category: "Limpieza",
    price: 22900,
    stock: 3,
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=85",
  },
];

export const appointments = [
  { time: "09:30", client: "Joaquín Paz", service: "Corte + barba", professional: "Franco", status: "Confirmado" },
  { time: "11:00", client: "Marcos Aldao", service: "Corte signature", professional: "León", status: "Confirmado" },
  { time: "12:30", client: "Tomás Vico", service: "Ritual de barba", professional: "Franco", status: "Pendiente" },
  { time: "15:00", client: "Juan Bares", service: "Corte signature", professional: "León", status: "Confirmado" },
];

export const gallery = [
  "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1593702295094-aea22597af65?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1622296089863-eb7fc530daa8?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1512690459411-b9245aed614b?auto=format&fit=crop&w=900&q=85",
];

export const socialLinks = {
  instagram: "https://www.instagram.com/casaalba/",
  whatsapp: "https://wa.me/5491148210021",
};

export const formatARS = (value: number) =>
  new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 }).format(value);
