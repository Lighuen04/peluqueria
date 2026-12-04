import React, { useEffect, useMemo, useRef, useState } from "react";
import type { Service } from "@/types/domain";
import type { Product } from "@/types/domain";

import {
  appointments,
  gallery,
  heroSlides,
  products,
  professionals,
  services,
  socialLinks,
} from "@/mocks/data";

import { formatARS } from "@/utils/format";

import Icon from "../components/ui/Icon";
import Header from "../components/layout/Header";
import SectionHeading from "../components/ui/SectionHeading";
import BookingDrawer from "../features/appointments/components/BookingDrawer";
import CartDrawer from "../features/cart/components/CartDrawer";

type IconName =
  | "arrow"
  | "bag"
  | "calendar"
  | "chart"
  | "check"
  | "chevron"
  | "close"
  | "instagram"
  | "menu"
  | "minus"
  | "plus"
  | "search"
  | "settings"
  | "spark"
  | "users"
  | "whatsapp";

function PublicSite({ onAdmin }: { onAdmin: () => void }) {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [initialService, setInitialService] = useState<Service | null>(null);
  const [cart, setCart] = useState<Record<number, number>>({});
  const [activeSlide, setActiveSlide] = useState(0);
  const [galleryProgress, setGalleryProgress] = useState(0);
  const galleryRef = useRef<HTMLDivElement>(null);
  const cartCount = Object.values(cart).reduce((a, b) => a + b, 0);
  const book = (service?: Service) => { setInitialService(service ?? null); setBookingOpen(true); };
  const changeQty = (product: Product, delta: number) => setCart((current) => ({ ...current, [product.id]: Math.max(0, (current[product.id] ?? 0) + delta) }));
  const scrollGallery = (direction: -1 | 1) => {
    const container = galleryRef.current;
    if (!container) return;
    container.scrollBy({ left: direction * container.clientWidth * 0.82, behavior: "smooth" });
  };
  const updateGalleryProgress = () => {
    const container = galleryRef.current;
    if (!container) return;
    const maxScroll = container.scrollWidth - container.clientWidth;
    setGalleryProgress(maxScroll > 0 ? container.scrollLeft / maxScroll : 0);
  };
  useEffect(() => {
    const timer = window.setInterval(() => setActiveSlide((current) => (current + 1) % heroSlides.length), 5500);
    return () => window.clearInterval(timer);
  }, []);
  return <div>
    <Header onBooking={() => book()} onCart={() => setCartOpen(true)} cartCount={cartCount} onAdmin={onAdmin} />
    <main>
      <section className="relative min-h-[760px] overflow-hidden bg-[#d8cbb9] pt-[72px] md:min-h-screen">
        <div className="absolute inset-0 md:left-auto md:w-[62%]">
          {heroSlides.map((slide, index) => <figure key={slide.image} className={`absolute inset-0 transition-opacity duration-1000 ${index === activeSlide ? "opacity-100" : "pointer-events-none opacity-0"}`} aria-hidden={index !== activeSlide}><img src={slide.image} alt={index === activeSlide ? "Corte realizado en Casa Alba" : ""} className="h-full w-full object-cover object-center" /></figure>)}
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent md:hidden" />
        <div className="relative mx-auto flex min-h-[calc(100vh-72px)] max-w-[1440px] items-end px-5 pb-10 md:items-center md:px-10 md:pb-0">
          <div className="relative z-10 max-w-[720px] text-white md:text-[#171717]">
            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[.25em]">Barbería de autor · Buenos Aires</p>
            <h1 className="font-display text-[clamp(4.6rem,10vw,9.5rem)] leading-[.72] tracking-[-.065em]">Tu corte,<br /><em className="font-light">tu carácter.</em></h1>
            <p className="mt-7 max-w-sm text-sm leading-6 md:text-black/65">Cortes, barba y rituales masculinos creados para acompañar tu estilo. Sin fórmulas. Con tiempo, escucha y oficio.</p>
            <button onClick={() => book()} className="mt-8 flex items-center gap-7 bg-[#651e2b] px-7 py-4 text-[11px] font-medium uppercase tracking-[.16em] text-white">Reservá tu turno <Icon name="arrow" /></button>
          </div>
        </div>
      </section>

      <section className="border-b border-black/10 bg-[#f1ede4] px-5 py-6 md:px-10 md:py-36"><div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-3 text-[10px] uppercase tracking-[.17em] sm:flex-row"><span>Palermo Soho · Costa Rica 4821</span><span>Martes a sábado · 09:00—20:00</span><span className="text-[#651e2b]">Agenda de junio abierta</span></div></section>

      <section id="servicios" className="bg-[#f1ede4] px-5 py-24 md:px-10 md:py-36"><div className="mx-auto max-w-[1440px]"><SectionHeading eyebrow="Lo que hacemos" title="Oficio, criterio y cuidado." action="Ver todos los servicios" /><div className="grid gap-px bg-black/15 md:grid-cols-3">{services.map((service, i) => <article key={service.id} className="group bg-[#f1ede4] p-3 md:p-5"><div className="relative overflow-hidden"><img src={service.image} className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-[1.03]" /><span className="absolute left-3 top-3 bg-[#f1ede4] px-3 py-2 text-[9px] uppercase tracking-[.17em]">0{i + 1} / {service.category}</span></div><div className="pt-6"><div className="flex items-start justify-between gap-3"><h3 className="font-display text-3xl tracking-[-.03em]">{service.name}</h3><p className="pt-2 text-xs">{formatARS(service.price)}</p></div><p className="mt-3 max-w-sm text-sm leading-6 text-black/55">{service.description}</p><button onClick={() => book(service)} className="mt-6 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[.15em] text-[#651e2b]">Reservar · {service.duration}<Icon name="arrow" size={15} /></button></div></article>)}</div></div></section>

      <section id="productos" className="bg-[#f1ede4] px-5 py-24 md:px-10 md:py-36"><div className="mx-auto max-w-[1440px]"><SectionHeading eyebrow="Productos para el pelo y la barba" title="Llevate el cuidado a casa." action="Ver todos los productos" /><p className="-mt-5 mb-10 max-w-xl text-sm leading-6 text-black/55">Una selección profesional de pomadas, aceites, shampoos y productos de styling que usamos todos los días en la barbería.</p><div className="mb-7 flex items-center justify-between border-y border-black/10 py-3"><div className="flex gap-5 text-[10px] uppercase tracking-[.15em]"><button className="font-semibold text-[#651e2b]">Todos</button><button>Pelo</button><button>Barba</button><button className="hidden sm:block">Styling</button></div><button aria-label="Buscar productos"><Icon name="search" size={18} /></button></div><div className="grid grid-cols-2 gap-x-3 gap-y-10 lg:grid-cols-4 lg:gap-x-5">{products.map((product) => <article key={product.id} className="group"><div className="relative overflow-hidden bg-[#e4ded2]"><img src={product.image} className="aspect-[4/5] w-full object-cover mix-blend-multiply transition duration-700 group-hover:scale-[1.03]" /><button onClick={() => changeQty(product, 1)} className="absolute bottom-3 right-3 grid h-10 w-10 place-items-center rounded-full bg-[#171717] text-white transition hover:bg-[#651e2b]" aria-label={`Agregar ${product.name} al carrito`}><Icon name="plus" /></button>{product.stock < 5 && <span className="absolute left-3 top-3 bg-[#651e2b] px-2 py-1 text-[8px] uppercase tracking-[.1em] text-white">Últimas unidades</span>}</div><p className="mt-4 text-[10px] uppercase tracking-[.14em] text-black/45">{product.category} · {product.stock} en stock</p><div className="mt-1 flex justify-between gap-2"><h3 className="font-display text-xl">{product.name}</h3><p className="text-xs">{formatARS(product.price)}</p></div><button onClick={() => changeQty(product, 1)} className="mt-4 border-b border-black pb-1 text-[9px] font-semibold uppercase tracking-[.14em]">Agregar al carrito</button></article>)}</div></div></section>

      <section id="galeria" className="scroll-mt-[72px] overflow-hidden bg-[#211f1d] py-20 text-[#f1ede4] md:py-36"><div className="mx-auto max-w-[1440px] px-5 md:px-10"><div className="mb-8 flex items-center justify-between gap-4 md:mb-16 md:gap-5"><div className="flex flex-1 items-center gap-5"><p className="text-[10px] font-semibold uppercase tracking-[.22em] text-[#d7adae]">Galería de cortes</p><span className="hidden h-px flex-1 bg-white/15 sm:block" /></div><div className="flex gap-1.5 md:gap-2"><button onClick={() => scrollGallery(-1)} disabled={galleryProgress <= 0.01} className="grid h-9 w-9 place-items-center rounded-full border border-white/20 bg-white/5 text-white transition hover:bg-white/10 disabled:opacity-25 md:h-11 md:w-11" aria-label="Ver cortes anteriores"><span className="rotate-180"><Icon name="arrow" size={16} /></span></button><button onClick={() => scrollGallery(1)} disabled={galleryProgress >= 0.99} className="grid h-9 w-9 place-items-center rounded-full border border-white/20 bg-white/5 text-white transition hover:bg-white/10 disabled:opacity-25 md:h-11 md:w-11" aria-label="Ver más cortes"><Icon name="arrow" size={16} /></button></div></div><div ref={galleryRef} onScroll={updateGalleryProgress} className="hide-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto md:gap-5">{gallery.map((image) => <figure key={image} className="w-[86vw] shrink-0 snap-start overflow-hidden sm:w-[48vw] lg:w-[31vw]"><img src={image} alt="Trabajo realizado en Casa Alba" className="aspect-[4/5] h-full w-full object-cover transition duration-700 hover:scale-[1.03]" /></figure>)}</div><div className="relative mt-6 h-px bg-white/15 md:mt-8"><span className="absolute top-0 h-px bg-[#d7adae] transition-[left] duration-300" style={{ width: `${100 / gallery.length}%`, left: `${galleryProgress * (100 - 100 / gallery.length)}%` }} /></div></div></section>

      <section id="contacto" className="bg-[#651e2b] text-[#f1ede4]"><div className="grid min-h-[640px] lg:grid-cols-2"><div className="flex flex-col justify-between p-6 md:p-12 lg:p-16"><div><p className="label !text-[#d7adae]">Casa Alba · Buenos Aires</p><h2 className="font-display max-w-xl text-[clamp(4rem,8vw,8rem)] leading-[.78] tracking-[-.055em]">Vení a<br />conocenos.</h2></div><div className="grid gap-8 border-t border-white/20 pt-8 sm:grid-cols-2"><div><p className="text-[9px] uppercase tracking-[.2em] text-white/50">Dirección</p><p className="mt-3 font-display text-2xl">Costa Rica 4821<br />Palermo Soho, CABA</p></div><div><p className="text-[9px] uppercase tracking-[.2em] text-white/50">Contacto</p><p className="mt-3 font-display text-2xl">+54 9 11 4821 0021<br />hola@casaalba.com.ar</p></div></div></div><div className="relative min-h-[420px] bg-[#d5c5b4] p-5 text-[#171717]"><div className="absolute inset-5 border border-black/20"></div><div className="absolute left-[52%] top-[45%] grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#651e2b] text-white"><Icon name="spark" /></div><span className="absolute left-[18%] top-[25%] text-xs uppercase tracking-[.18em]">Plaza Armenia</span><span className="absolute bottom-[28%] right-[15%] text-xs uppercase tracking-[.18em]">Plaza Serrano</span><div className="absolute inset-x-5 top-1/2 h-px rotate-[-12deg] bg-black/15"></div><div className="absolute bottom-5 left-5 bg-[#f1ede4] p-4 text-[10px] uppercase tracking-[.14em]">Abrir en Google Maps →</div></div></div></section>
    </main>
    <footer className="bg-[#171717] px-4 py-7 text-[#f1ede4] md:px-10 md:py-8"><div className="mx-auto max-w-[1440px] text-[9px] uppercase tracking-[.1em] sm:text-[10px] sm:tracking-[.16em]"><div className="flex items-center justify-between gap-3"><span className="whitespace-nowrap">© 2025 Casa Alba</span><nav className="flex items-center gap-3 sm:gap-5" aria-label="Redes sociales"><a href={socialLinks.instagram} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 transition hover:text-[#d7adae] sm:gap-2" aria-label="Casa Alba en Instagram"><Icon name="instagram" size={16} /><span className="hidden min-[390px]:inline">Instagram</span></a><a href={socialLinks.whatsapp} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 transition hover:text-[#d7adae] sm:gap-2" aria-label="Contactar a Casa Alba por WhatsApp"><Icon name="whatsapp" size={16} /><span className="hidden min-[390px]:inline">WhatsApp</span></a></nav><button onClick={onAdmin} className="hidden sm:block">Acceso equipo</button></div><button onClick={onAdmin} className="mt-5 text-white/45 sm:hidden">Acceso equipo</button></div></footer>
    <BookingDrawer key={`${bookingOpen}-${initialService?.id ?? "general"}`} open={bookingOpen} onClose={() => setBookingOpen(false)} initialService={initialService} />
    <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} cart={cart} changeQty={changeQty} />
  </div>;
}

export default PublicSite;