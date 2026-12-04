import type { Product } from "@/types/domain";
import { useState } from "react";

export function useCart() {
  const [cart, setCart] = useState<Record<number, number>>({});

  const changeQty = (product: Product, delta: number) =>
    setCart((current) => ({
      ...current,
      [product.id]: Math.max(0, (current[product.id] ?? 0) + delta),
    }));

  const cartCount = Object.values(cart).reduce((acc, quantity) => acc + quantity, 0);

  return { cart, changeQty, cartCount };
}