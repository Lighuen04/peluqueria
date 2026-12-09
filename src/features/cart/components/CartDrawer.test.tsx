// @vitest-environment jsdom

import { useState } from "react";
import { getDefaultNormalizer, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { products } from "@/mocks/data";
import { formatARS } from "@/utils/format";
import { useCart } from "../hooks/useCart";
import CartDrawer from "./CartDrawer";

const [first, second] = products;

function CartHarness({ initiallyOpen = true, onClose }: { initiallyOpen?: boolean; onClose?: () => void }) {
  const [open, setOpen] = useState(initiallyOpen);
  const { cart, changeQty, canAdd } = useCart();
  return (
    <>
      <button onClick={() => changeQty(first, 1)}>Elegir {first.name}</button>
      <button onClick={() => changeQty(second, 1)}>Elegir {second.name}</button>
      <CartDrawer
        open={open}
        onClose={() => {
          setOpen(false);
          onClose?.();
        }}
        cart={cart}
        changeQty={changeQty}
        canAdd={canAdd}
      />
    </>
  );
}

const priceText = (value: number) => getDefaultNormalizer()(formatARS(value));
const drawer = () => within(screen.getByRole("complementary"));
const add = (name = first.name) => drawer().getByRole("button", { name: `Agregar una unidad de ${name}` });
const remove = (name = first.name) => drawer().getByRole("button", { name: `Quitar una unidad de ${name}` });

describe("carrito", () => {
  it("omite el contenido cuando está cerrado", () => {
    render(<CartHarness initiallyOpen={false} />);
    expect(screen.queryByRole("complementary")).not.toBeInTheDocument();
  });

  it("muestra el mensaje cuando está vacío", () => {
    render(<CartHarness />);
    expect(drawer().getByText("Tu carrito está vacío.")).toBeInTheDocument();
  });

  it("muestra nombre, precio y cantidad al agregar un producto", async () => {
    const user = userEvent.setup();
    render(<CartHarness />);
    await user.click(screen.getByRole("button", { name: `Elegir ${first.name}` }));
    expect(drawer().getByText(first.name)).toBeInTheDocument();
    expect(drawer().getAllByText(priceText(first.price))).toHaveLength(2);
    expect(drawer().getByText("1")).toBeInTheDocument();
  });

  it("recalcula el total al aumentar y disminuir la cantidad", async () => {
    const user = userEvent.setup();
    render(<CartHarness />);
    await user.click(screen.getByRole("button", { name: `Elegir ${first.name}` }));
    await user.click(add());
    expect(drawer().getByText(priceText(first.price * 2))).toBeInTheDocument();
    await user.click(add());
    expect(drawer().getByText(priceText(first.price * 3))).toBeInTheDocument();
    await user.click(remove());
    expect(drawer().getByText(priceText(first.price * 2))).toBeInTheDocument();
    expect(drawer().queryByText(priceText(first.price * 3))).not.toBeInTheDocument();
  });

  it("elimina cada fila al llegar a cero y muestra el estado vacío al quitar la última", async () => {
    const user = userEvent.setup();
    render(<CartHarness />);
    await user.click(screen.getByRole("button", { name: `Elegir ${first.name}` }));
    await user.click(screen.getByRole("button", { name: `Elegir ${second.name}` }));
    await user.click(remove());
    expect(drawer().queryByText(first.name)).not.toBeInTheDocument();
    expect(drawer().getByText(second.name)).toBeInTheDocument();
    await user.click(remove(second.name));
    expect(drawer().queryByText(second.name)).not.toBeInTheDocument();
    expect(drawer().getByText("Tu carrito está vacío.")).toBeInTheDocument();
  });

  it("deshabilita el incremento al alcanzar el stock y lo rehabilita al quitar una unidad", async () => {
    const user = userEvent.setup();
    render(<CartHarness />);
    await user.click(screen.getByRole("button", { name: `Elegir ${first.name}` }));
    for (let quantity = 1; quantity < first.stock; quantity++) {
      await user.click(add());
    }
    expect(add()).toBeDisabled();
    await user.click(remove());
    expect(add()).toBeEnabled();
  });

  it("mantiene cantidades independientes para dos productos", async () => {
    const user = userEvent.setup();
    render(<CartHarness />);
    await user.click(screen.getByRole("button", { name: `Elegir ${first.name}` }));
    await user.click(screen.getByRole("button", { name: `Elegir ${second.name}` }));
    await user.click(add(second.name));
    expect(drawer().getByText("1")).toBeInTheDocument();
    expect(drawer().getByText("2")).toBeInTheDocument();
    expect(drawer().getByText(priceText(first.price + second.price * 2))).toBeInTheDocument();
  });

  it("ejecuta la acción de cierre y oculta el carrito", async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(<CartHarness onClose={onClose} />);
    await user.click(drawer().getByRole("button", { name: "Cerrar carrito" }));
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("complementary")).not.toBeInTheDocument();
  });
});
