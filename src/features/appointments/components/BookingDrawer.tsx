import React from "react";
import Icon from "../../../components/ui/Icon";
import type { Service } from "../../../types/domain";

import {
  services,
  professionals,
} from "../../../mocks/data";

import { formatARS } from "../../../utils/format";

export default function BookingDrawer({ open, onClose, initialService }: { open: boolean; onClose: () => void; initialService: Service | null }) {
  const [step, setStep] = React.useState(1);
  const [selectedService, setSelectedService] = React.useState<Service>(initialService ?? services[0]);
  const [selectedPro, setSelectedPro] = React.useState(professionals[0]);
  const [selectedTime, setSelectedTime] = React.useState("10:30");
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/35" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <aside className="h-full w-full max-w-[600px] overflow-y-auto bg-[#f4f0e8] px-6 py-6 md:px-10">
        <div className="mb-10 flex items-center justify-between"><span className="text-[11px] uppercase tracking-[.2em]">Reserva online</span><button onClick={onClose} aria-label="Cerrar reserva" className="grid h-10 w-10 place-items-center rounded-full border border-black/15"><Icon name="close" /></button></div>
        <div className="mb-10 flex gap-2">{[1, 2, 3].map((n) => <div key={n} className={`h-1 flex-1 ${n <= step ? "bg-[#651e2b]" : "bg-black/10"}`} />)}</div>
        {step === 1 && <><p className="label">01 — Elegí tu servicio</p><h3 className="drawer-title">¿Qué querés hacerte?</h3><div className="space-y-3">{services.map((service) => <button key={service.id} onClick={() => setSelectedService(service)} aria-pressed={selectedService.id === service.id} className={`flex w-full items-center gap-4 border p-3 text-left transition ${selectedService.id === service.id ? "border-[#651e2b] bg-white" : "border-black/10"}`}><img src={service.image} className="h-20 w-20 object-cover" /><div className="flex-1"><p className="font-medium">{service.name}</p><p className="mt-1 text-xs text-black/55">{service.duration} · {formatARS(service.price)}</p></div>{selectedService.id === service.id && <span className="text-[#651e2b]"><Icon name="check" /></span>}</button>)}</div></>}
        {step === 2 && <><p className="label">02 — Profesional</p><h3 className="drawer-title">Elegí quién te atiende</h3><div className="grid grid-cols-2 gap-3">{professionals.map((pro) => <button key={pro.id} onClick={() => setSelectedPro(pro)} aria-pressed={selectedPro.id === pro.id} className={`relative overflow-hidden border p-3 text-left transition ${selectedPro.id === pro.id ? "border-[#651e2b] bg-white" : "border-black/10 hover:border-black/30"}`}>{selectedPro.id === pro.id && <span className="absolute right-3 top-3 z-10 grid h-6 w-6 place-items-center rounded-full bg-[#651e2b] text-white"><Icon name="check" size={14} /></span>}{pro.image ? <img src={pro.image} alt="" className="aspect-square w-full object-cover" /> : <div className="grid aspect-square w-full place-items-center bg-[#e7dfd2] text-[clamp(3rem,10vw,5rem)]" aria-hidden>{pro.emoji}</div>}<p className="mt-4 font-display text-2xl leading-none">{pro.name}</p><p className="mt-2 text-[10px] uppercase tracking-[.12em] text-black/50">{pro.role}</p><p className="mt-1 text-[11px] text-[#651e2b]">{pro.available}</p></button>)}</div><p className="label mt-10">Fecha y horario</p><div className="mb-4 grid grid-cols-4 gap-2">{["Mar 18", "Mié 19", "Jue 20", "Vie 21"].map((d, i) => <button key={d} className={`border py-3 text-xs ${i === 1 ? "border-[#651e2b] bg-[#651e2b] text-white" : "border-black/10"}`}>{d}</button>)}</div><div className="grid grid-cols-3 gap-2">{["09:00", "10:30", "12:00", "14:30", "16:00", "17:30"].map((time) => <button key={time} onClick={() => setSelectedTime(time)} aria-pressed={selectedTime === time} className={`border py-3 text-sm ${selectedTime === time ? "border-[#651e2b] bg-white text-[#651e2b]" : "border-black/10"}`}>{time}</button>)}</div></>}
        {step === 3 && <div className="py-8 text-center"><div className="mx-auto mb-7 grid h-16 w-16 place-items-center rounded-full bg-[#651e2b] text-white"><Icon name="check" size={30} /></div><p className="label">Turno confirmado</p><h3 className="font-display text-5xl tracking-[-.04em]">Nos vemos pronto.</h3><p className="mx-auto mt-5 max-w-sm text-sm leading-6 text-black/60">Miércoles 19 de junio a las {selectedTime} con {selectedPro.name}. Te enviamos la confirmación por WhatsApp.</p><div className="mx-auto mt-8 max-w-sm border-y border-black/10 py-5 text-left text-sm"><div className="flex justify-between"><span>{selectedService.name}</span><span>{formatARS(selectedService.price)}</span></div><p className="mt-2 text-xs text-black/50">{selectedService.duration} · Seña no requerida</p></div><button onClick={onClose} className="mt-8 bg-[#171717] px-8 py-4 text-xs uppercase tracking-[.15em] text-white">Volver al inicio</button></div>}
        {step < 3 && <div className="mt-10 flex items-center justify-between"><button onClick={() => step > 1 ? setStep(step - 1) : onClose()} className="text-xs uppercase tracking-[.14em]">{step > 1 ? "Volver" : "Cancelar"}</button><button onClick={() => setStep(step + 1)} className="flex items-center gap-3 bg-[#171717] px-7 py-4 text-xs uppercase tracking-[.14em] text-white">Continuar <Icon name="arrow" size={17} /></button></div>}
      </aside>
    </div>
  );
}