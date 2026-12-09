import { useMemo, useState } from "react";
import { appointments, products, services } from "@/mocks/data";
import Icon, { type IconName } from "@/components/ui/Icon";
import { formatARS } from "@/utils/format";

function AdminPanel({ onExit }: { onExit: () => void }) {
  const [active, setActive] = useState("Resumen");
  const [view, setView] = useState("Día");
  const nav = [
    ["Resumen", "chart"], ["Agenda", "calendar"], ["Clientes", "users"], ["Servicios", "spark"], ["Productos", "bag"], ["Configuración", "settings"],
  ] as [string, IconName][];
  const confirmed = appointments.filter((a) => a.status === "Confirmado").length;
  const revenue = useMemo(() => services[1].price * 4 + services[0].price * 7, []);
  return <div className="min-h-screen bg-[#eeebe4] text-[#1d1d1b]">
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-[240px] flex-col bg-[#211f1d] px-5 py-7 text-white md:flex"><button onClick={onExit} className="mb-12 text-left font-display text-2xl">Casa Alba <span className="text-sm text-white/40">/ equipo</span></button><nav className="space-y-1">{nav.map(([item, icon]) => <button key={item} onClick={() => setActive(item)} aria-current={active === item ? "true" : undefined} className={`flex w-full items-center gap-3 rounded-md px-4 py-3 text-sm transition ${active === item ? "bg-white text-black" : "text-white/55 hover:text-white"}`}><Icon name={icon} size={18} />{item}</button>)}</nav><div className="mt-auto border-t border-white/10 pt-5"><div className="flex items-center gap-3"><div className="grid h-9 w-9 place-items-center rounded-full bg-[#a9b49f] text-xs text-black">LV</div><div><p className="text-xs">León Valdés</p><p className="text-[10px] text-white/40">Administrador</p></div></div><button onClick={onExit} className="mt-5 text-[10px] uppercase tracking-[.14em] text-white/45">Ver sitio público</button></div></aside>
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-black/10 bg-[#eeebe4]/90 px-5 backdrop-blur md:ml-[240px] md:px-8"><div className="flex items-center gap-3"><button className="md:hidden"><Icon name="menu" /></button><span className="text-sm font-medium">{active}</span></div><div className="flex items-center gap-3"><button className="hidden items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2 text-xs sm:flex"><Icon name="search" size={15} /> Buscar</button><button className="grid h-9 w-9 place-items-center rounded-full bg-[#651e2b] text-xs text-white">MV</button></div></header>
    <main className="px-5 py-7 md:ml-[240px] md:px-8 md:py-9">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="mb-2 text-[10px] font-semibold uppercase tracking-[.18em] text-[#651e2b]">Martes, 18 de junio</p><h1 className="font-display text-5xl tracking-[-.04em]">Buen día, León.</h1></div><button className="flex w-fit items-center gap-2 bg-[#651e2b] px-5 py-3 text-[10px] uppercase tracking-[.13em] text-white"><Icon name="plus" size={16} /> Nueva reserva</button></div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {[["Reservas de hoy", "12", "+2 vs. martes anterior", "calendar"], ["Ingresos del mes", formatARS(revenue), "+18,4% este mes", "chart"], ["Ocupación", "78%", "Objetivo: 85%", "clock"], ["Clientes nuevos", "34", "Últimos 30 días", "users"]].map(([label, value, detail, icon]) => <div key={label} className="border border-black/10 bg-white p-5"><div className="mb-6 flex justify-between"><span className="text-[10px] uppercase tracking-[.14em] text-black/50">{label}</span><span className="text-[#651e2b]"><Icon name={icon as IconName} size={18} /></span></div><p className="font-display text-4xl">{value}</p><p className="mt-2 text-[10px] text-black/45">{detail}</p></div>)}
        </div>
        <div className="mt-4 grid gap-4 xl:grid-cols-[1.5fr_.7fr]">
          <section className="border border-black/10 bg-white p-5 md:p-7">
            <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center"><div><p className="text-[10px] uppercase tracking-[.14em] text-black/45">Agenda</p><h2 className="mt-1 font-display text-3xl">Hoy, 18 de junio</h2></div><div className="flex border border-black/10 bg-[#f4f2ed] p-1">{["Día", "Semana", "Mes"].map((item) => <button key={item} onClick={() => setView(item)} aria-pressed={view === item} className={`px-4 py-2 text-[10px] ${view === item ? "bg-white" : "text-black/45"}`}>{item}</button>)}</div></div>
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

export default AdminPanel;
