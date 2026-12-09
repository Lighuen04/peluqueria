import type { Product } from "@/types/domain";
import { useState } from "react";
import { canAddProduct, countCartItems, updateCartQuantity } from "../utils/cart";

export function useCart() {
  const [cart, setCart] = useState<Record<number, number>>({});

  const changeQty = (product: Product, delta: number) =>
    setCart((current) => updateCartQuantity(current, product, delta));

  const canAdd = (product: Product) => canAddProduct(cart, product);
  const cartCount = countCartItems(cart);

  return { cart, changeQty, canAdd, cartCount };
}
