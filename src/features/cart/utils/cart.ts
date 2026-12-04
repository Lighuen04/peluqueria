import type { Product } from "@/types/domain";

export function updateCartQuantity(cart: Record<number, number>, product: Product, delta: number) {
  return {
    ...cart,
    [product.id]: Math.max(0, Math.min(product.stock, (cart[product.id] ?? 0) + delta)),
  };
}

export function canAddProduct(cart: Record<number, number>, product: Product) {
  return (cart[product.id] ?? 0) < product.stock;
}

export function countCartItems(cart: Record<number, number>) {
  return Object.values(cart).reduce((acc, quantity) => acc + quantity, 0);
}
