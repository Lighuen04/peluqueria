import Icon from "../../../components/ui/Icon";
import type { Product } from "../../../types/domain";

import { products } from "../../../mocks/data";

import { formatARS } from "../../../utils/format";

export default function CartDrawer({ open, onClose, cart, changeQty, canAdd }: { open: boolean; onClose: () => void; cart: Record<number, number>; changeQty: (product: Product, delta: number) => void; canAdd: (product: Product) => boolean }) {
  if (!open) return null;
  const items = products.filter((p) => cart[p.id]);
  const total = items.reduce((sum, p) => sum + p.price * cart[p.id], 0);
  const emptyMessage = items.length === 0 ? (
    <div className="py-24 text-center">
      <Icon name="bag" size={32} />
      <p className="mt-4 text-sm text-black/55">Tu carrito está vacío.</p>
    </div>
  ) : (
    items.map((p) => (
      <div key={p.id} className="flex gap-4 border-b border-black/10 pb-5">
        <img src={p.image} className="h-24 w-20 object-cover" />
        <div className="flex flex-1 flex-col justify-between">
          <div>
            <p className="text-sm font-medium">{p.name}</p>
            <p className="text-xs text-black/50">{formatARS(p.price)}</p>
          </div>
          <div className="flex w-fit items-center border border-black/15">
            <button onClick={() => changeQty(p, -1)} aria-label={`Quitar una unidad de ${p.name}`} className="p-2">
              <Icon name="minus" size={14} />
            </button>
            <span className="w-7 text-center text-xs">{cart[p.id]}</span>
            <button onClick={() => changeQty(p, 1)} aria-label={`Agregar una unidad de ${p.name}`} disabled={!canAdd(p)} className="p-2 disabled:cursor-not-allowed disabled:opacity-50">
              <Icon name="plus" size={14} />
            </button>
          </div>
        </div>
      </div>
    ))
  );

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/35" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <aside className="flex h-full w-full max-w-[480px] flex-col bg-[#f4f0e8] p-6 md:p-9">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-4xl">Tu selección</h3>
          <button onClick={onClose} aria-label="Cerrar carrito"><Icon name="close" /></button>
        </div>
        <div className="mt-10 flex-1 space-y-5 overflow-y-auto">
          {emptyMessage}
        </div>
        {items.length > 0 && (
          <div className="border-t border-black/15 pt-6">
            <div className="mb-6 flex justify-between font-display text-2xl">
              <span>Total</span>
              <span>{formatARS(total)}</span>
            </div>
            <button className="w-full bg-[#651e2b] py-4 text-xs uppercase tracking-[.15em] text-white">
              Comprar por WhatsApp
            </button>
            <button className="mt-3 w-full border border-black py-4 text-xs uppercase tracking-[.15em]">
              Pagar con Mercado Pago
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
