// @vitest-environment jsdom

import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import Header from "./Header";

function renderHeader(cartCount = 0) {
  const props = { onBooking: vi.fn(), onCart: vi.fn(), onAdmin: vi.fn(), cartCount };
  render(<Header {...props} />);
  return props;
}

describe("encabezado público", () => {
  it("muestra el contador y ejecuta la acción de abrir el carrito", async () => {
    const user = userEvent.setup();
    const { onCart } = renderHeader(2);
    const cart = screen.getByRole("button", { name: "Abrir carrito" });
    expect(within(cart).getByText("2")).toBeInTheDocument();
    await user.click(cart);
    expect(onCart).toHaveBeenCalledTimes(1);
  });

  it("omite el contador cuando el carrito está vacío", () => {
    renderHeader();
    expect(screen.getByRole("button", { name: "Abrir carrito" })).not.toHaveTextContent(/\d/);
  });

  it("ejecuta las acciones de reservar y acceder al panel", async () => {
    const user = userEvent.setup();
    const { onBooking, onAdmin } = renderHeader();
    await user.click(screen.getByRole("button", { name: "Reservar" }));
    await user.click(screen.getByRole("button", { name: "Panel" }));
    expect(onBooking).toHaveBeenCalledTimes(1);
    expect(onAdmin).toHaveBeenCalledTimes(1);
  });

  it("abre y cierra el menú público", async () => {
    const user = userEvent.setup();
    renderHeader();
    await user.click(screen.getByRole("button", { name: "Abrir menú", expanded: false }));
    expect(screen.getByRole("navigation", { name: "Navegación del menú" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Cerrar menú", expanded: true }));
    expect(screen.queryByRole("navigation", { name: "Navegación del menú" })).not.toBeInTheDocument();
  });

  it("cierra el menú al seleccionar un enlace", async () => {
    const user = userEvent.setup();
    renderHeader();
    await user.click(screen.getByRole("button", { name: "Abrir menú" }));
    const menu = within(screen.getByRole("navigation", { name: "Navegación del menú" }));
    await user.click(menu.getByRole("link", { name: "Servicios" }));
    expect(screen.getByRole("button", { name: "Abrir menú", expanded: false })).toBeInTheDocument();
  });
});
