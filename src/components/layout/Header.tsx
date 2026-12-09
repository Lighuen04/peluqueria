import React from "react";
import Icon from "../ui/Icon";

export default function Header({ onBooking, onCart, cartCount, onAdmin }: { onBooking: () => void; onCart: () => void; cartCount: number; onAdmin: () => void }) {
  const [open, setOpen] = React.useState(false);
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
          <button onClick={() => setOpen(!open)} className="grid h-10 w-10 place-items-center lg:hidden" aria-label={open ? "Cerrar menú" : "Abrir menú"} aria-expanded={open}><Icon name={open ? "close" : "menu"} /></button>
        </div>
      </div>
      {open && <div className="border-t border-black/10 bg-[#f1ede4] px-5 py-6 lg:hidden"><nav aria-label="Navegación del menú" className="flex flex-col items-start gap-5 font-display text-3xl"><a href="#servicios" onClick={() => setOpen(false)}>Servicios</a><a href="#productos" onClick={() => setOpen(false)}>Productos</a><a href="#galeria" onClick={() => setOpen(false)}>Galería</a><a href="#contacto" onClick={() => setOpen(false)}>Visitanos</a></nav><button onClick={onAdmin} className="mt-7 text-xs uppercase tracking-[.15em]">Ingresar al panel</button></div>}
    </header>
  );
}