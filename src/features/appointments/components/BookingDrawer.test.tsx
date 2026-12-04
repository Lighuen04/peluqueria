// @vitest-environment jsdom

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { professionals, services } from "@/mocks/data";
import BookingDrawer from "./BookingDrawer";

describe("formulario de reserva", () => {
  it("muestra el formulario al abrir y ejecuta la acción de cierre", async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    const { rerender } = render(<BookingDrawer open={false} initialService={null} onClose={onClose} />);
    expect(screen.queryByText("Reserva online")).not.toBeInTheDocument();
    rerender(<BookingDrawer open initialService={null} onClose={onClose} />);
    expect(screen.getByText("Reserva online")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Cerrar reserva" }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("permite seleccionar servicio, profesional y horario, retroceder y confirmar la simulación", async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    const service = services[1];
    const professional = professionals[1];
    const time = "14:30";
    render(<BookingDrawer open initialService={null} onClose={onClose} />);

    await user.click(screen.getByRole("button", { name: (name) => name.startsWith(service.name) }));
    await user.click(screen.getByRole("button", { name: "Continuar" }));
    await user.click(screen.getByRole("button", { name: new RegExp(professional.name) }));
    await user.click(screen.getByRole("button", { name: time }));
    await user.click(screen.getByRole("button", { name: "Volver" }));
    expect(screen.getByRole("heading", { name: "¿Qué querés hacerte?" })).toBeInTheDocument();
    expect(screen.getByRole("button", { pressed: true })).toHaveTextContent(service.name);

    await user.click(screen.getByRole("button", { name: "Continuar" }));
    expect(screen.getByRole("button", { pressed: true, name: new RegExp(professional.name) })).toBeInTheDocument();
    expect(screen.getByRole("button", { pressed: true, name: time })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Continuar" }));
    expect(screen.getByText("Turno confirmado")).toBeInTheDocument();
    expect(screen.getByText(new RegExp(`${time} con ${professional.name}`))).toBeInTheDocument();
    expect(screen.getByText(service.name)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Volver al inicio" }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("muestra el servicio inicial y permite avanzar con las selecciones predeterminadas", async () => {
    const user = userEvent.setup();
    const service = services[2];
    render(<BookingDrawer open initialService={service} onClose={vi.fn()} />);
    expect(screen.getByRole("button", { pressed: true })).toHaveTextContent(service.name);
    await user.click(screen.getByRole("button", { name: "Continuar" }));
    await user.click(screen.getByRole("button", { name: "Continuar" }));
    expect(screen.getByText("Turno confirmado")).toBeInTheDocument();
    expect(screen.getByText(service.name)).toBeInTheDocument();
  });
});
