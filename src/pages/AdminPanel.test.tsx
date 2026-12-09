// @vitest-environment jsdom

import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { appointments, products } from "@/mocks/data";
import AdminPanel from "./AdminPanel";

describe("panel administrativo de demostración", () => {
  it("muestra las cuatro métricas, la agenda y las alertas de inventario", () => {
    render(<AdminPanel onExit={vi.fn()} />);
    for (const metric of ["Reservas de hoy", "Ingresos del mes", "Ocupación", "Clientes nuevos"]) {
      expect(screen.getByText(metric)).toBeInTheDocument();
    }
    expect(screen.getByRole("heading", { name: "Hoy, 18 de junio" })).toBeInTheDocument();
    expect(screen.getByText(appointments[0].client)).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Alertas de inventario" })).toBeInTheDocument();
    expect(screen.getByText(products[products.length - 1].name)).toBeInTheDocument();
  });

  it("actualiza la opción activa y el rótulo del menú", async () => {
    const user = userEvent.setup();
    render(<AdminPanel onExit={vi.fn()} />);
    const menu = within(screen.getByRole("navigation"));
    expect(menu.getByRole("button", { name: "Resumen", current: true })).toBeInTheDocument();
    await user.click(menu.getByRole("button", { name: "Agenda" }));
    expect(menu.getByRole("button", { name: "Agenda", current: true })).toBeInTheDocument();
    expect(menu.getByRole("button", { name: "Resumen" })).not.toHaveAttribute("aria-current");
    expect(within(screen.getByRole("banner")).getByText("Agenda")).toBeInTheDocument();
  });

  it("cambia la selección de período y conserva la agenda de ejemplo", async () => {
    const user = userEvent.setup();
    render(<AdminPanel onExit={vi.fn()} />);
    expect(screen.getByRole("button", { name: "Día", pressed: true })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Semana" }));
    expect(screen.getByRole("button", { name: "Semana", pressed: true })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Día", pressed: false })).toBeInTheDocument();
    expect(screen.getByText(appointments[0].client)).toBeInTheDocument();
  });

  it("ejecuta la acción de regreso al sitio público", async () => {
    const user = userEvent.setup();
    const onExit = vi.fn();
    render(<AdminPanel onExit={onExit} />);
    await user.click(screen.getByRole("button", { name: "Ver sitio público" }));
    expect(onExit).toHaveBeenCalledTimes(1);
  });
});
