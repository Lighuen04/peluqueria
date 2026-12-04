import { describe, expect, it } from "vitest";
import type { Product } from "@/types/domain";
import { canAddProduct, countCartItems, updateCartQuantity } from "./cart";

const pomada: Product = {
  id: 1,
  name: "Pomada de prueba",
  category: "Peinado",
  price: 1500,
  stock: 3,
  image: "/pomada.png",
};
const cera: Product = { ...pomada, id: 2, name: "Cera de prueba", stock: 5 };
const agotado: Product = { ...pomada, id: 3, name: "Producto agotado", stock: 0 };

describe("cantidades del carrito", () => {
  it("agrega la primera unidad a un carrito vacío", () => {
    expect(updateCartQuantity({}, pomada, 1)).toEqual({ 1: 1 });
  });

  it("incrementa la cantidad de un producto presente", () => {
    expect(updateCartQuantity({ 1: 1 }, pomada, 1)).toEqual({ 1: 2 });
  });

  it("disminuye la cantidad de un producto presente", () => {
    expect(updateCartQuantity({ 1: 2 }, pomada, -1)).toEqual({ 1: 1 });
  });

  it("limita a cero una reducción mayor a la cantidad presente", () => {
    expect(updateCartQuantity({ 1: 1 }, pomada, -2)).toEqual({ 1: 0 });
  });

  it("permite alcanzar exactamente el stock", () => {
    expect(updateCartQuantity({ 1: 2 }, pomada, 1)).toEqual({ 1: 3 });
  });

  it("limita los incrementos que superan el stock", () => {
    expect(updateCartQuantity({ 1: 2 }, pomada, 5)).toEqual({ 1: 3 });
    expect(updateCartQuantity({ 1: 3 }, pomada, 1)).toEqual({ 1: 3 });
  });

  it("mantiene en cero la cantidad de un producto agotado", () => {
    expect(updateCartQuantity({}, agotado, 1)).toEqual({ 3: 0 });
  });

  it("aplica límites independientes a distintos productos", () => {
    let cart = updateCartQuantity({}, pomada, 10);
    cart = updateCartQuantity(cart, cera, 10);
    expect(cart).toEqual({ 1: 3, 2: 5 });
  });

  it("devuelve un estado nuevo sin mutar el anterior", () => {
    const cart = Object.freeze({ 1: 1, 2: 3 });
    const next = updateCartQuantity(cart, pomada, 1);
    expect(next).not.toBe(cart);
    expect(next).toEqual({ 1: 2, 2: 3 });
    expect(cart).toEqual({ 1: 1, 2: 3 });
  });
});

describe("disponibilidad y contador del carrito", () => {
  it("permite agregar productos con stock disponible", () => {
    expect(canAddProduct({}, pomada)).toBe(true);
    expect(canAddProduct({ 1: 2 }, pomada)).toBe(true);
  });

  it("bloquea agregar productos agotados o que alcanzaron su stock", () => {
    expect(canAddProduct({}, agotado)).toBe(false);
    expect(canAddProduct({ 1: 3 }, pomada)).toBe(false);
  });

  it("recupera la disponibilidad tras disminuir la cantidad", () => {
    const cart = updateCartQuantity({ 1: 3 }, pomada, -1);
    expect(canAddProduct(cart, pomada)).toBe(true);
  });

  it("cuenta cero unidades en un carrito vacío", () => {
    expect(countCartItems({})).toBe(0);
  });

  it("suma las unidades de todos los productos", () => {
    expect(countCartItems({ 1: 2, 2: 4, 3: 0 })).toBe(6);
  });
});
