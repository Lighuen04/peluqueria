// @vitest-environment jsdom

import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";
import { products } from "@/mocks/data";
import App from "./App";

describe("integración del sitio público", () => {
  it("conecta catálogo, contador y carrito respetando el stock de ambos controles", async () => {
    const user = userEvent.setup();
    const product = products[products.length - 1];
    render(<App />, { wrapper: MemoryRouter });
    const catalogButton = screen.getByRole("button", { name: `Agregar ${product.name} al carrito` });
    const productCard = screen.getAllByRole("article").find((article) => article.contains(catalogButton));
    if (!productCard) throw new Error("No se encontró la tarjeta del producto");
    const catalogTextButton = within(productCard).getByRole("button", { name: "Agregar al carrito" });
    const cartButton = screen.getByRole("button", { name: "Abrir carrito" });

    await user.click(catalogButton);
    expect(within(cartButton).getByText("1")).toBeInTheDocument();
    await user.click(cartButton);
    const drawer = within(screen.getByRole("complementary"));
    expect(drawer.getByText(product.name)).toBeInTheDocument();
    await user.click(drawer.getByRole("button", { name: "Cerrar carrito" }));

    for (let quantity = 1; quantity < product.stock; quantity++) {
      await user.click(catalogButton);
    }
    expect(catalogButton).toBeDisabled();
    expect(catalogTextButton).toBeDisabled();
    await user.click(catalogButton);
    await user.click(catalogTextButton);
    expect(within(cartButton).getByText(String(product.stock))).toBeInTheDocument();

    await user.click(cartButton);
    const openDrawer = within(screen.getByRole("complementary"));
    const increase = openDrawer.getByRole("button", { name: `Agregar una unidad de ${product.name}` });
    const decrease = openDrawer.getByRole("button", { name: `Quitar una unidad de ${product.name}` });
    expect(increase).toBeDisabled();
    await user.click(increase);
    expect(within(cartButton).getByText(String(product.stock))).toBeInTheDocument();

    for (let quantity = product.stock; quantity > 0; quantity--) {
      await user.click(decrease);
    }
    expect(openDrawer.queryByText(product.name)).not.toBeInTheDocument();
    expect(openDrawer.getByText("Tu carrito está vacío.")).toBeInTheDocument();
    expect(cartButton).not.toHaveTextContent(/\d/);
    expect(catalogButton).toBeEnabled();
    expect(catalogTextButton).toBeEnabled();
  });

  it("abre el panel administrativo y vuelve al sitio público", async () => {
    const user = userEvent.setup();
    render(<App />, { wrapper: MemoryRouter });
    await user.click(screen.getByRole("button", { name: "Panel" }));
    expect(screen.getByRole("heading", { name: "Alertas de inventario" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Ver sitio público" }));
    expect(screen.getByRole("button", { name: "Abrir carrito" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Alertas de inventario" })).not.toBeInTheDocument();
  });
});
