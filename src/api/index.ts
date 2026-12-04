/**
 * API utility module for backend integration.
 * 
 * Currently provides mock data (from src/types.ts) for frontend development.
 * To connect to a real backend, replace the fetch functions below with
 * your actual API calls while keeping the same return types.
 */

import type {
  Service,
  Professional,
  HeroSlide,
  Product,
  Appointment,
  SocialLinks,
  formatARS,
} from '../types';

// Base API URL - set via environment variable in production
const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';
const TIMEOUT = 10000;

// Helper to fetch with error handling
async function fetchApi(endpoint: string, options: RequestInit = {}) {
  const url = `${API_BASE}${endpoint}`;
  const response = await fetch(url, {
    timeout: TIMEOUT,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `API error: ${response.status}`);
  }

  return response.json();
}

// Services
export const servicesApi = {
  getAll: (): Promise<Service[]> => fetchApi('/api/services'),
  getByCategory: (category: string): Promise<Service[]> =>
    fetchApi(`/api/services?category=${category}`),
};

// Professionals
export const professionalsApi = {
  getAll: (): Promise<Professional[]> => fetchApi('/api/professionals'),
};

// Hero slides
export const heroSlidesApi = {
  getAll: (): Promise<HeroSlide[]> => fetchApi('/api/hero-slides'),
};

// Products
export const productsApi = {
  getAll: (): Promise<Product[]> => fetchApi('/api/products'),
  getByCategory: (category: string): Promise<Product[]> =>
    fetchApi(`/api/products?category=${category}`),
  getLowStock: (): Promise<Product[]> => fetchApi('/api/products/low-stock'),
};

// Appointments
export const appointmentsApi = {
  getAll: (): Promise<Appointment[]> => fetchApi('/api/appointments'),
  getByDate: (date: string): Promise<Appointment[]> =>
    fetchApi(`/api/appointments?date=${date}`),
};

// Social links
export const socialLinksApi = {
  getAll: (): Promise<SocialLinks> => fetchApi('/api/social-links'),
};

// Mock data fallback (used when backend is not available)
const mockServices: Service[] = [
  { id: 1, name: 'Corte signature', category: 'Corte', price: 32000, duration: '60 min', description: 'Asesoramiento, lavado, corte a tijera o máquina y peinado.', image: '/placeholder-service-1.jpg' },
  { id: 2, name: 'Corte + barba', category: 'Combo', price: 45000, duration: '90 min', description: 'Corte personalizado, perfilado de barba y ritual de toalla caliente.', image: '/placeholder-service-2.jpg' },
  { id: 3, name: 'Ritual de barba', category: 'Barba', price: 24000, duration: '45 min', description: 'Perfilado, afeitado clásico, toalla caliente y óleo nutritivo.', image: '/placeholder-service-3.jpg' },
];

const mockProfessionals: Professional[] = [
  { id: 1, name: 'León Valdés', role: 'Director creativo', specialty: 'Tijera & dirección de estilo', emoji: '✂️', available: 'Hoy, 16:30' },
  { id: 2, name: 'Franco Salvatierra', role: 'Barbero', specialty: 'Fades, texturas & barba', emoji: '🪒', available: 'Mañana, 11:00' },
];

const mockHeroSlides: HeroSlide[] = [
  { image: '/images/corte-editorial.png' },
  { image: '/images/hero-salon.png' },
  { image: '/placeholder-hero-3.jpg' },
];

const mockProducts: Product[] = [
  { id: 1, name: 'Pomada mate 01', category: 'Fijación', price: 29500, stock: 8, image: '/placeholder-product-1.jpg' },
  { id: 2, name: 'Óleo de barba', category: 'Barba', price: 34800, stock: 5, image: '/placeholder-product-2.jpg' },
  { id: 3, name: 'Spray de sal', category: 'Styling', price: 26400, stock: 12, image: '/placeholder-product-3.jpg' },
  { id: 4, name: 'Shampoo detox', category: 'Limpieza', price: 22900, stock: 3, image: '/placeholder-product-4.jpg' },
];

const mockGallery = [
  '/placeholder-gallery-1.jpg',
  '/placeholder-gallery-2.jpg',
  '/placeholder-gallery-3.jpg',
  '/placeholder-gallery-4.jpg',
];

const mockSocialLinks: SocialLinks = {
  instagram: 'https://www.instagram.com/casaalba/',
  whatsapp: 'https://wa.me/5491148210021',
};

// Export with mock fallback
export const api = {
  services: {
    getAll: (): Promise<Service[]> => {
      // Try real API, fall back to mock
      return fetchApi('/api/services').catch(() => mockServices);
    },
    getByCategory,
  },
  professionals: {
    getAll: (): Promise<Professional[]> =>
      fetchApi('/api/professionals').catch(() => mockProfessionals),
  },
  heroSlides: {
    getAll: (): Promise<HeroSlide[]> =>
      fetchApi('/api/hero-slides').catch(() => mockHeroSlides),
  },
  products: {
    getAll: (): Promise<Product[]> => {
      return fetchApi('/api/products').catch(() => mockProducts);
    },
    getByCategory,
    getLowStock: (): Promise<Product[]> =>
      fetchApi('/api/products/low-stock').catch(() =>
        mockProducts.filter((p) => p.stock < 5),
      ),
  },
  appointments: {
    getAll: (): Promise<Appointment[]> =>
      fetchApi('/api/appointments').catch(() => [
        { time: '09:30', client: 'Joaquín Paz', service: 'Corte + barba', professional: 'Franco', status: 'Confirmado' },
        { time: '11:00', client: 'Marcos Aldao', service: 'Corte signature', professional: 'León', status: 'Confirmado' },
        { time: '12:30', client: 'Tomás Vico', service: 'Ritual de barba', professional: 'Franco', status: 'Pendiente' },
        { time: '15:00', client: 'Juan Bares', service: 'Corte signature', professional: 'León', status: 'Confirmado' },
      ]),
    getByDate,
  },
  socialLinks: {
    getAll: (): Promise<SocialLinks> =>
      fetchApi('/api/social-links').catch(() => mockSocialLinks),
  },
};

export default api;