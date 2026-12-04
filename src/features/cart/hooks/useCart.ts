import type { Product } from "@/types/domain";
import { useState } from "react";

export function useCart() {
  const [cart, setCart] = useState<Record<number, number>>({});

  const changeQty = (product: Product, delta: number) =>
    setCart((current) => ({
      ...current,
      [product.id]: Math.max(0, Math.min(product.stock, (current[product.id] ?? 0) + delta)),
    }));

  const canAdd = (product: Product) => (cart[product.id] ?? 0) < product.stock;

  const cartCount = Object.values(cart).reduce((acc, quantity) => acc + quantity, 0);

  return { cart, changeQty, canAdd, cartCount };
}
