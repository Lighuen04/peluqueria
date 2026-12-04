import { useEffect, useMemo, useRef, useState } from "react";
import api, {
  type Service,
  type Professional,
  type HeroSlide,
  type Product,
  type Appointment,
  type SocialLinks,
} from "./api";
import { formatARS } from "./types";

type IconName =
  | "arrow"
  | "bag"
  | "calendar"
  | "chart"
  | "check"
  | "chevron"
  | "clock"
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

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    arrow: <><path d="M5 12h14" /><path d="m14 7 5 5-5 5" /></>,
    bag: <><path d="M6 8h12l-1 12H7L6 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></>,
    chart: <><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    chevron: <path d="m9 18 6-6-6-6" />,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    close: <><path d="m6 6 12 12M18 6 6 18" />,
    instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".7" fill="currentColor" stroke="none" />,
    menu: <><path d="M4 8h16M4 16h16" />,
    minus: <path d="M5 12h14" />,
    plus: <><path d="M12 5v14M5 12h14" />,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" />,
    settings: <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H2.8v-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1a1.7 1.7 0 0 0 1.9.3 1.7 1.7 0 0 0 1-1.6v-.2h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1Z" />,
    spark: <><path d="m12 3 1.2 4.1L17 9l-3.8 1.9L12 15l-1.2-4.1L7 9l3.8-1.9L12 3Z" /><path d="m5 14 .8 2.2L8 17l-2.2.8L5 20l-.8-2.2L2 17l2.2-.8L5 14Z" />,
    users: <><circle cx="9" cy="8" r="3" /><path d="M3 20v-2a6 6 0 0 1 12 0v2M17 5a3 3 0 0 1 0 6M18 14a5 5 0 0 1 4 5" />,
    whatsapp: <><path d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.6-4.7A8.5 8.5 0 1 1 20.5 11.5Z" /><path d="M8.2 7.5c.2-.4.4-.4.7-.4h.5l1 2.3c.1.3 0 .5-.2.7l-.7.8c.7 1.5 1.8 2.6 3.3 3.3l.8-.9c.2-.2.5-.3.7-.1l2.2 1c.3.1.4.3.4.6-.1 1.2-1.1 2-2.3 2-3.8-.2-7.2-3.5-7.4-7.3 0-.8.3-1.5 1-2Z" />,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>{paths[name]}</svg>;
}

function Header({ onBooking, onCart, cartCount, onAdmin }: { onBooking: () => void; onCart: () => void; cartCount: number; onAdmin: () => void }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-black/10 bg-[#f1ede4]/90 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-5 md:px-10">
        <a href="#" className="font-display text-[25px] tracking-[-.04em]">Casa Alba</a>
        <nav className="hidden items-center gap-7 text-[11px] font-medium uppercase tracking-[.14em] lg:flex">
          <a href="#servicios">Servicios</a><a href="#productos">Productos</a><a href="#galeria">Galería</a><a href="#contacto">Visitanos</a>
        </nav>
        <div className="flex items-center gap-2">
          <button onClick={onAdmin} className="hidden rounded-full px-3 py-2 text-[11px] uppercase tracking-[.12em] text-black/60 md:block">Panel</button>
          <button onClick={onCart} className="relative grid h-10 w-10 place-items-center rounded-full border border-black/15" aria-label="Abrir carrito">
            <Icon name="bag" size={18} />{cartCount > 0 && <span className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-[#651e2b] text-[10px] text-white">{cartCount}</span>}
          </button>
          <button onClick={onBooking} className="hidden bg-[#171717] px-5 py-3 text-[11px] font-medium uppercase tracking-[.13em] text-white sm:block">Reservar</button>
          <button onClick={() => setOpen(!open)} className="grid h-10 w-10 place-items-center lg:hidden" aria-label="Abrir menú"><Icon name={open ? "close" : "menu"} /></button>
        </div>
      </div>
      {open && <div className="border-t border-black/10 bg-[#f1ede4] px-5 py-6 lg:hidden"><nav className="flex flex-col items-start gap-5 font-display text-3xl"><a href="#servicios" onClick={() => setOpen(false)}>Servicios</a><a href="#productos" onClick={() => setOpen(false)}>Productos</a><a href="#galeria" onClick={() => setOpen(false)}>Galería</a><a href="#contacto" onClick={() => setOpen(false)}>Visitanos</a></nav><button onClick={onAdmin} className="mt-7 text-xs uppercase tracking-[.15em]">Ingresar al panel</button></div>}
    </header>
  );
}

function SectionHeading({ eyebrow, title, action }: { eyebrow: string; title: string; action?: string }) {
  return <div className="mb-10 flex items-end justify-between gap-5"><div><p className="mb-3 text-[10px] font-semibold uppercase tracking-[.22em] text-[#651e2b]">{eyebrow}</p><h2 className="font-display max-w-3xl text-[clamp(2.6rem,5vw,5.4rem)] leading-[.9] tracking-[-.045em]">{title}</h2></div>{action && <button className="hidden items-center gap-3 border-b border-black pb-1 text-[11px] uppercase tracking-[.15em] md-flex">{action}<Icon name="arrow" size={16} /></button>}</div>;
}

function BookingDrawer({ open, onClose, initialService }: { open: boolean; onClose: () => void; initialService: Service | null }) {
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState<Service>(initialService ?? { id: 0, name: '', category: '', price: 0, duration: '', description: '', image: '' });
  const [selectedPro, setSelectedPro] = useState<Professional>({ id: 0, name: '', role: '', specialty: '', emoji: '', available: '' });
  const [selectedTime, setSelectedTime] = useState("10:30");
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/35" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <aside className="h-full w-full max-w-[600px] overflow-y-auto bg-[#f4f0e8] px-6 py-6 md:px-10">
        <div className="mb-10 flex items-center justify-between"><span className="text-[11px] uppercase tracking-[.2em]">Reserva online</span><button onClick={onClose} className="grid h-10 w-10 place-items-center rounded-full border border-black/15"><Icon name="close" /></button></div>
        <div className="mb-10 flex gap-2">{[1, 2, 3].map((n) => <div key={n} className={`h-1 flex-1 ${n <= step ? "bg-[#651e2b]" : "bg-black/10"}`} />)}</div>
        {step === 1 && <><p className="label">01 — Elegí tu servicio</p><h3 className="drawer-title">¿Qué querés hacerte?</h3><div className="space-y-3">{/* services will be rendered by parent */}</div></>)}
        {step === 2 && <><p className="label">02 — Profesional</p><h3 className="drawer-title">Elegí quién te atiende</h3><div className="grid grid-cols-2 gap-3">{/* professionals will be rendered by parent */}</div><p className="label mt-10">Fecha y horario</p><div className="mb-4 grid grid-cols-4 gap-2">{["Mar 18", "Mié 19", "Jue 20", "Vie 21"].map((d, i) => <button key={d} className={`border py-3 text-xs ${i === 1 ? "border-[#651e2b] bg-[#651e2b] text-white" : "border-black/10"}`}>{d}</button>)}</div><div className="grid grid-cols-3 gap-2">{["09:00", "10:30", "12:00", "14:30", "16:00", "17:30"].map((time) => <button key={time} onClick={() => setSelectedTime(time)} className={`border py-3 text-sm ${selectedTime === time ? "border-[#651e2b] bg-white text-[#651e2b]" : "border-black/10"}`}>{time}</button>)}</div></>}
        {step === 3 && <div className="py-8 text-center"><div className="mx-auto mb-7 grid h-16 w-16 place-items-center rounded-full bg-[#651e2b] text-white"><Icon name="check" size={30} /></div><p className="label">Turno confirmado</p><h3 className="font-display text-5xl tracking-[-.04em]">Nos vemos pronto.</h3><p className="mx-auto mt-5 max-w-sm text-sm leading-6 text-black/60">Miércoles 19 de junio a las {selectedTime} con {selectedPro.name}. Te enviamos la confirmación por WhatsApp.</p><div className="mx-auto mt-8 max-w-sm border-y border-black/10 py-5 text-left text-sm"><div className="flex justify-between"><span>{selectedService.name}</span><span>{formatARS(selectedService.price)}</span></div><p className="mt-2 text-xs text-black/50">{selectedService.duration} · Seña no requerida</p></div><button onClick={onClose} className="mt-8 bg-[#171717] px-8 py-4 text-xs uppercase tracking-[.15em] text-white">Volver al inicio</button></div>}
        {step < 3 && <div className="mt-10 flex items-center justify-between"><button onClick={() => step > 1 ? setStep(step - 1) : onClose()} className="text-xs uppercase tracking-[.14em]">{step > 1 ? "Volver" : "Cancelar"}</button><button onClick={() => setStep(step + 1)} className="flex items-center gap-3 bg-[#171717] px-7 py-4 text-xs uppercase tracking-[.14em] text-white">Continuar <Icon name="arrow" size={17} /></button></div>}
      </aside>
    </div>
  );
}

function CartDrawer({ open, onClose, cart, changeQty }: { open: boolean; onClose: () => void; cart: Record<number, number>; changeQty: (product: Product, delta: number) => void }) {
  if (!open) return null;
  const items = products.filter((p) => cart[p.id]);
  const total = items.reduce((sum, p) => sum + p.price * cart[p.id], 0);
  return <div className="fixed inset-0 z-50 flex justify-end bg-black/35" onMouseDown={(e) => e.target === e.currentTarget && onClose()}><aside className="flex h-full w-full max-w-[480px] flex-col bg-[#f4f0e8] p-6 md:p-9"><div className="flex items-center justify-between"><h3 className="font-display text-4xl">Tu selección</h3><button onClick={onClose}><Icon name="close" /></button></div><div className="mt-10 flex-1 space-y-5 overflow-y-auto">{items.length === 0 ? <div className="py-24 text-center"><Icon name="bag" size={32} /><p className="mt-4 text-sm text-black/55">Tu carrito está vacío.</p></div> : items.map((p) => <div key={p.id} className="flex gap-4 border-b border-black/10 pb-5"><img src={p.image} className="h-24 w-20 object-cover" /><div className="flex flex-1 flex-col justify-between"><div><p className="text-sm font-medium">{p.name}</p><p className="text-xs text-black/50">{formatARS(p.price)}</p></div><div className="flex w-fit items-center border border-black/15"><button onClick={() => changeQty(p, -1)} className="p-2"><Icon name="minus" size={14} /></button><span className="w-7 text-center text-xs">{cart[p.id]}</span><button onClick={() => changeQty(p, 1)} className="p-2"><Icon name="plus" size={14} /></button></div></div></div>)}</div>{items.length > 0 && <div className="border-t border-black/15 pt-6"><div className="mb-6 flex justify-between font-display text-2xl"><span>Total</span><span>{formatARS(total)}</span></div><button className="w-full bg-[#651e2b] py-4 text-xs uppercase tracking-[.15em] text-white">Comprar por WhatsApp</button><button className="mt-3 w-full border border-black py-4 text-xs uppercase tracking-[.15em]">Pagar con Mercado Pago</button></div>}</aside></div>;
}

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

  // Initialize state with API data (has mock fallbacks, so works without backend)
  const [services, setServices] = useServiceData();
  const [professionals, setProfessionals] = useProfessionalData();
  const [heroSlides, setHeroSlides] = useHeroSlideData();
  const [products, setProducts] = useProductData();
  const [socialLinks, setSocialLinks] = useSocialLinksData();

  useEffect(() => {
    Promise.all([
      api.services.getAll(),
      api.professionals.getAll(),
      api.heroSlides.getAll(),
      api.products.getAll(),
      api.socialLinks.getAll(),
    ]).then(([servicesData, professionalsData, heroSlidesData, productsData, socialLinksData]) => {
      setServices(servicesData);
      setProfessionals(professionalsData);
      setHeroSlides(heroSlidesData);
      setProducts(productsData);
      setSocialLinks(socialLinksData);
    }).catch(console.error);
  }, []);

  // Gallery state
  useEffect(() => {
    const timer = window.setInterval(() => setActiveSlide((current) => (current + 1) % heroSlides.length), 5500);
    return () => window.clearInterval(timer);
  }, [heroSlides.length]);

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

      <section className="border-b border-black/10 bg-[#f1ede4] px-5 py-6 md:px-10"><div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-3 text-[10px] uppercase tracking-[.17em] sm:flex-row"><span>Palermo Soho · Costa Rica 4821</span><span>Martes a sábado · 09:00—20:00</span><span className="text-[#651e2b]">Agenda de junio abierta</span></div></section>

      <section id="servicios" className="bg-[#f1ede4] px-5 py-24 md:px-10 md:py-36"><div className="mx-auto max-w-[1440px]"><SectionHeading eyebrow="Lo que hacemos" title="Oficio, criterio y cuidado." action="Ver todos los servicios" /><div className="grid gap-px bg-black/15 md:grid-cols-3">{services.map((service, i) => <article key={service.id} className="group bg-[#f1ede4] p-3 md:p-5"><div className="relative overflow-hidden"><img src={service.image} className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-[1.03]" /><span className="absolute left-3 top-3 bg-[#f1ede4] px-3 py-2 text-[9px] uppercase tracking-[.17em]">0{i + 1} / {service.category}</span></div><div className="pt-6"><div className="flex items-start justify-between gap-3"><h3 className="font-display text-3xl tracking-[-.03em]">{service.name}</h3><p className="pt-2 text-xs">{formatARS(service.price)}</p></div><p className="mt-3 max-w-sm text-sm leading-6 text-black/55">{service.description}</p><button onClick={() => book(service)} className="mt-6 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[.15em] text-[#651e2b]">Reservar · {service.duration}<Icon name="arrow" size={15} /></button></div></article>)}</div></div></section>

      <section id="productos" className="bg-[#f1ede4] px-5 py-24 md:px-10 md:py-36"><div className="mx-auto max-w-[1440px]"><SectionHeading eyebrow="Productos para el pelo y la barba" title="Llevate el cuidado a casa." action="Ver todos los productos" /><p className="-mt-5 mb-10 max-w-xl text-sm leading-6 text-black/55">Una selección profesional de pomadas, aceites, shampoos y productos de styling que usamos todos los días en la barbería.</p><div className="mb-7 flex items-center justify-between border-y border-black/10 py-3"><div className="flex gap-5 text-[10px] uppercase tracking-[.15em]"><button className="font-semibold text-[#651e2b]">Todos</button><button>Pelo</button><button>Barba</button><button className="hidden sm:block">Styling</button></div><button aria-label="Buscar productos"><Icon name="search" size={18} /></button></div><div className="grid grid-cols-2 gap-x-3 gap-y-10 lg:grid-cols-4 lg:gap-x-5">{products.map((product) => <article key={product.id} className="group"><div className="relative overflow-hidden bg-[#e4ded2]"><img src={product.image} className="aspect-[4/5] w-full object-cover mix-blend-multiply transition duration-700 group-hover:scale-[1.03]" /><button onClick={() => changeQty(product, 1)} className="absolute bottom-3 right-3 grid h-10 w-10 place-items-center rounded-full bg-[#171717] text-white transition hover:bg-[#651e2b]" aria-label={`Agregar ${product.name} al carrito`}><Icon name="plus" /></button>{product.stock < 5 && <span className="absolute left-3 top-3 bg-[#651e2b] px-2 py-1 text-[8px] uppercase tracking-[.1em] text-white">Últimas unidades</span>}</div><p className="mt-4 text-[10px] uppercase tracking-[.14em] text-black/45">{product.category} · {product.stock} en stock</p><div className="mt-1 flex justify-between gap-2"><h3 className="font-display text-xl">{product.name}</h3><p className="text-xs">{formatARS(product.price)}</p></div><button onClick={() => changeQty(product, 1)} className="mt-4 border-b border-black pb-1 text-[9px] font-semibold uppercase tracking-[.14em]">Agregar al carrito</button></article>)}</div></div></section>

      <section id="galeria" className="scroll-mt-[72px] overflow-hidden bg-[#211f1d] py-20 text-[#f1ede4] md:py-36"><div className="mx-auto max-w-[1440px] px-5 md:px-10"><div className="mb-8 flex items-center justify-between gap-4 md:mb-16 md:gap-5"><div className="flex flex-1 items-center gap-5"><p className="text-[10px] font-semibold uppercase tracking-[.22em] text-[#d7adae]">Galería de cortes</p><span className="hidden h-px flex-1 bg-white/15 sm:block" /></div><div className="flex gap-1.5 md:gap-2"><button onClick={() => scrollGallery(-1)} disabled={galleryProgress <= 0.01} className="grid h-9 w-9 place-items-center rounded-full border border-white/20 bg-white/5 text-white transition hover:bg-white/10 disabled:opacity-25 md:h-11 md:w-11" aria-label="Ver cortes anteriores"><span className="rotate-180"><Icon name="arrow" size={16} /></span></button><button onClick={() => scrollGallery(1)} disabled={galleryProgress >= 0.99} className="grid h-9 w-9 place-items-center rounded-full border border-white/20 bg-white/5 text-white transition hover:bg-white/10 disabled:opacity-25 md:h-11 md:w-11" aria-label="Ver más cortes"><Icon name="arrow" size={16} /></button></div></div><div ref={galleryRef} onScroll={updateGalleryProgress} className="hide-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto md:gap-5">{heroSlides.map((image, i) => <figure key={i} className="w-[86vw] shrink-0 snap-start overflow-hidden sm:w-[48vw] lg:w-[31vw]"><img src={image.image} alt="Trabajo realizado en Casa Alba" className="aspect-[4/5] h-full w-full object-cover transition duration-700 hover:scale-[1.03]" /></figure>)}</div><div className="relative mt-6 h-px bg-white/15 md:mt-8"><span className="absolute top-0 h-px bg-[#d7adae] transition-[left] duration-300" style={{ width: `${100 / heroSlides.length}%`, left: `${galleryProgress * (100 - 100 / heroSlides.length)}%` }} /></div></div></section>

      <section id="contacto" className="bg-[#651e2b] text-[#f1ede4]"><div className="grid min-h-[640px] lg:grid-cols-2"><div className="flex flex-col justify-between p-6 md:p-12 lg:p-16"><div><p className="label !text-[#d7adae]">Casa Alba · Buenos Aires</p><h2 className="font-display max-w-xl text-[clamp(4rem,8vw,8rem)] leading-[.78] tracking-[-.055em]">Vení a<br />conocenos.</h2></div><div className="grid gap-8 border-t border-white/20 pt-8 sm:grid-cols-2"><div><p className="text-[9px] uppercase tracking-[.2em] text-white/50">Dirección</p><p className="mt-3 font-display text-2xl">Costa Rica 4821<br />Palermo Soho, CABA</p></div><div><p className="text-[9px] uppercase tracking-[.2em] text-white/50">Contacto</p><p className="mt-3 font-display text-2xl">+54 9 11 4821 0021<br />hola@casaalba.com.ar</p></div></div></div><div className="relative min-h-[420px] bg-[#d5c5b4] p-5 text-[#171717]"><div className="absolute inset-5 border border-black/20"></div><div className="absolute left-[52%] top-[45%] grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#651e2b] text-white"><Icon name="spark" /></div><span className="absolute left-[18%] top-[25%] text-xs uppercase tracking-[.18em]">Plaza Armenia</span><span className="absolute bottom-[28%] right-[15%] text-xs uppercase tracking-[.18em]">Plaza Serrano</span><div className="absolute inset-x-5 top-1/2 h-px rotate-[-12deg] bg-black/15"></div><div className="absolute bottom-5 left-5 bg-[#f1ede4] p-4 text-[10px] uppercase tracking-[.14em]">Abrir en Google Maps →</div></div></section>
    </main>
    <footer className="bg-[#171717] px-4 py-7 text-[#f1ede4] md:px-10 md:py-8"><div className="mx-auto max-w-[1440px] text-[9px] uppercase tracking-[.1em] sm:text-[10px] sm:tracking-[.16em]"><div className="flex items-center justify-between gap-3"><span className="whitespace-nowrap">© 2025 Casa Alba</span><nav className="flex items-center gap-3 sm:gap-5" aria-label="Redes sociales"><a href={socialLinks.instagram} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 transition hover:text-[#d7adae] sm:gap-2" aria-label="Casa Alba en Instagram"><Icon name="instagram" size={16} /><span className="hidden min-[390px]:inline">Instagram</span></a><a href={socialLinks.whatsapp} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 transition hover:text-[#d7adae] sm:gap-2" aria-label="Contactar a Casa Alba por WhatsApp"><Icon name="whatsapp" size={16} /><span className="hidden min-[390px]:inline">WhatsApp</span></a></nav><button onClick={onAdmin} className="hidden sm:block">Acceso equipo</button></div><button onClick={onAdmin} className="mt-5 text-white/45 sm:hidden">Acceso equipo</button></div></footer>
    <BookingDrawer key={`${bookingOpen}-${initialService?.id ?? "general"}`} open={bookingOpen} onClose={() => setBookingOpen(false)} initialService={initialService} />
    <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} cart={cart} changeQty={changeQty} />
  </div>;
}

function AdminPanel({ onExit }: { onExit: () => void }) {
  const [active, setActive] = useState("Resumen");
  const [view, setView] = useState("Día");
  const nav = [
    ["Resumen", "chart"], ["Agenda", "calendar"], ["Clientes", "users"], ["Servicios", "spark"], ["Productos", "bag"], ["Configuración", "settings"],
  ] as [string, IconName][];

  // Fetch data from API for AdminPanel
  const [appointmentsData, setAppointmentsData] = useState<Appointment[]>([]);
  const [servicesData, setServicesData] = useState<Service[]>([]);

  useEffect(() => {
    Promise.all([api.appointments.getAll(), api.services.getAll()]).then(([appointments, services]) => {
      setAppointmentsData(appointments);
      setServicesData(services);
    });
  }, []);

  const appointments = appointmentsData;
  const services = servicesData;

  const confirmed = appointments.filter((a) => a.status === "Confirmado").length;
  const revenue = useMemo(() => {
    if (services.length < 2) return 0;
    return services[1].price * 4 + services[0].price * 7;
  }, [services]);

  return <div className="min-h-screen bg-[#eeebe4] text-[#1d1d1b]">
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-[240px] flex-col bg-[#211f1d] px-5 py-7 text-white md:flex"><button onClick={onExit} className="mb-12 text-left font-display text-2xl">Casa Alba <span className="text-sm text-white/40">/ equipo</span></button><nav className="space-y-1">{nav.map(([item, icon]) => <button key={item} onClick={() => setActive(item)} className={`flex w-full items-center gap-3 rounded-md px-4 py-3 text-sm transition ${active === item ? "bg-white text-black" : "text-white/55 hover:text-white"}`}><Icon name={icon} size={18} />{item}</button>)}</nav><div className="mt-auto border-t border-white/10 pt-5"><div className="flex items-center gap-3"><div className="grid h-9 w-9 place-items-center rounded-full bg-[#a9b49f] text-xs text-black">LV</div><div><p className="text-xs">León Valdés</p><p className="text-[10px] text-white/40">Administrador</p></div></div><button onClick={onExit} className="mt-5 text-[10px] uppercase tracking-[.14em] text-white/45">Ver sitio público</button></div></aside>
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-black/10 bg-[#eeebe4]/90 px-5 backdrop-blur md:ml-[240px] md:px-8"><div className="flex items-center gap-3"><button className="md:hidden"><Icon name="menu" /></button><span className="text-sm font-medium">{active}</span></div><div className="flex items-center gap-3"><button className="hidden items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2 text-xs sm:flex"><Icon name="search" size={15} /> Buscar</button><button className="grid h-9 w-9 place-items-center rounded-full bg-[#651e2b] text-xs text-white">MV</button></div></header>
    <main className="px-5 py-7 md:ml-[240px] md:px-8 md:py-9">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="mb-2 text-[10px] font-semibold uppercase tracking-[.18em] text-[#651e2b]">Martes, 18 de junio</p><h1 className="font-display text-5xl tracking-[-.04em]">Buen día, León.</h1></div><button className="flex w-fit items-center gap-2 bg-[#651e2b] px-5 py-3 text-[10px] uppercase tracking-[.13em] text-white"><Icon name="plus" size={16} /> Nueva reserva</button></div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {[["Reservas de hoy", "12", "+2 vs. martes anterior", "calendar"], ["Ingresos del mes", formatARS(revenue), "+18,4% este mes", "chart"], ["Ocupación", "78%", "Objetivo: 85%", "clock"], ["Clientes nuevos", "34", "Últimos 30 días", "users"]].map(([label, value, detail, icon]) => <div key={label} className="border border-black/10 bg-white p-5"><div className="mb-6 flex justify-between"><span className="text-[10px] uppercase tracking-[.14em] text-black/50">{label}</span><span className="text-[#651e2b]"><Icon name={icon as IconName} size={18} /></span></div><p className="font-display text-4xl">{value}</p><p className="mt-2 text-[10px] text-black/45">{detail}</p></div>)}
        </div>
        <div className="mt-4 grid gap-4 xl:grid-cols-[1.5fr_.7fr]">
          <section className="border border-black/10 bg-white p-5 md:p-7">
            <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center"><div><p className="text-[10px] uppercase tracking-[.14em] text-black/45">Agenda</p><h2 className="mt-1 font-display text-3xl">Hoy, 18 de junio</h2></div><div className="flex border border-black/10 bg-[#f4f2ed] p-1">{["Día", "Semana", "Mes"].map((item) => <button key={item} onClick={() => setView(item)} className={`px-4 py-2 text-[10px] ${view === item ? "bg-white" : "text-black/45"}`}>{item}</button>)}</div></div>
            <div className="overflow-x-auto"><div className="min-w-[600px]"><div className="grid grid-cols-[80px_1.2fr_.8fr_100px] border-b border-black/10 pb-3 text-[9px] uppercase tracking-[.13em] text-black/40"><span>Horario</span><span>Cliente / servicio</span><span>Profesional</span><span>Estado</span></div>{appointments.map((a) => <div key={a.time} className="grid grid-cols-[80px_1.2fr_.8fr_100px] items-center border-b border-black/10 py-4"><span className="font-display text-xl">{a.time}</span><div><p className="text-sm font-medium">{a.client}</p><p className="mt-1 text-xs text-black/45">{a.service}</p></div><span className="text-xs">{a.professional}</span><span className={`w-fit rounded-full px-2 py-1 text-[9px] ${a.status === "Confirmado" ? "bg-[#dfe9db] text-[#35532c]" : "bg-[#f3e2c5] text-[#7d581b]"}`}>{a.status}</span></div>)}</div></div>
          </section>
          <div className="space-y-4">
            <section className="border border-black/10 bg-[#651e2b] p-6 text-white"><p className="text-[10px] uppercase tracking-[.15em] text-white/55">Estado del día</p><div className="mt-6 flex items-end justify-between"><div><p className="font-display text-5xl">{confirmed}/12</p><p className="mt-1 text-xs text-white/55">turnos confirmados</p></div><div className="grid h-16 w-16 place-items-center rounded-full border-[5px] border-white/20 border-t-white text-xs">75%</div></div><div className="mt-7 border-t border-white/15 pt-4 text-xs"><div className="flex justify-between"><span className="text-white/55">Próximo turno</span><span>09:30 · Joaquín</span></div></div></section>
            <section className="border border-black/10 bg-white p-6"><div className="flex justify-between"><div><p className="text-[10px] uppercase tracking-[.15em] text-black/45">Stock</p><h3 className="mt-1 font-display text-2xl">Alertas de inventario</h3></div><span className="grid h-7 w-7 place-items-center rounded-full bg-[#f0d9da] text-xs text-[#651e2b]">3</span></div><div className="mt-5 space-y-4">{products.filter((p) => p.stock < 6).map((p) => <div key={p.id} className="flex items-center gap-3"><img src={p.image} className="h-12 w-10 object-cover" /><div className="flex-1"><p className="text-xs font-medium">{p.name}</p><p className="text-[10px] text-[#651e2b]">Quedan {p.stock} unidades</p></div><Icon name="chevron" size={15} /></div>)}</div></section>
          </div>
        </div>
      </div>
    </main>
  </div>;
}

// Hook-like functions to initialize data state with API mock fallbacks
function useServiceData(): [Service[], React.Dispatch<React.SetStateAction<Service[]>>] {
  const [data, setData] = useState<Service[]>(() => {
    // Return mock data from API module (which falls back to built-in mock if backend is down)
    return api.services.getAll();
  });
  return [data, setData];
}

function useProfessionalData(): [Professional[], React.Dispatch<React.SetStateAction<Professional[]>>] {
  const [data, setData] = useState<Professional[]>(() => {
    return api.professionals.getAll();
  });
  return [data, setData];
}

function useHeroSlideData(): [HeroSlide[], React.Dispatch<React.SetStateAction<HeroSlide[]>>] {
  const [data, setData] = useState<HeroSlide[]>(() => {
    return api.heroSlides.getAll();
  });
  return [data, setData];
}

function useProductData(): [Product[], React.Dispatch<React.SetStateAction<Product[]>>] {
  const [data, setData] = useState<Product[]>(() => {
    return api.products.getAll();
  });
  return [data, setData];
}

function useSocialLinksData(): [SocialLinks, React.Dispatch<React.SetStateAction<SocialLinks>>] {
  const [data, setData] = useState<SocialLinks>(() => {
    return api.socialLinks.getAll();
  });
  return [data, setData];
}

export default function App() {
  const [admin, setAdmin] = useState(false);
  return admin ? <AdminPanel onExit={() => setAdmin(false)} /> : <PublicSite onAdmin={() => setAdmin(true)} />;
}