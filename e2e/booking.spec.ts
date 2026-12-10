import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page, baseURL }) => {
  const expectedOrigin = new URL(baseURL!).origin;
  await page.route(
    (url) => /https?:/.test(url.protocol) && url.origin !== expectedOrigin,
    (route) => route.abort(),
  );
});

test.afterEach(async ({ page }) => {
  expect(await page.pageErrors(), "Errores de JavaScript de la aplicación").toEqual([]);
});

test("completa la reserva simulada y vuelve a abrir el formulario", async ({ page }) => {
  await page.goto("./");
  const book = page.getByRole("button", { name: "Reservá tu turno" });
  await book.click();
  const drawer = page.getByRole("complementary");
  const service = drawer.getByRole("button", { name: /Corte \+ barba/ });
  await service.click();
  await expect(service).toHaveAttribute("aria-pressed", "true");
  await drawer.getByRole("button", { name: "Continuar" }).click();
  const professional = drawer.getByRole("button", { name: /Franco Salvatierra/ });
  await professional.click();
  const time = drawer.getByRole("button", { name: "14:30" });
  await time.click();
  await drawer.getByRole("button", { name: "Volver" }).click();
  await expect(service).toHaveAttribute("aria-pressed", "true");
  await drawer.getByRole("button", { name: "Continuar" }).click();
  await expect(professional).toHaveAttribute("aria-pressed", "true");
  await expect(time).toHaveAttribute("aria-pressed", "true");
  await drawer.getByRole("button", { name: "Continuar" }).click();
  await expect(drawer.getByText("Turno confirmado")).toBeVisible();
  await expect(drawer.getByText(/14:30 con Franco Salvatierra/)).toBeVisible();
  await expect(drawer.getByText("Corte + barba", { exact: true })).toBeVisible();
  await drawer.getByRole("button", { name: "Volver al inicio" }).click();
  await expect(drawer).toBeHidden();
  await book.click();
  await expect(drawer.getByRole("heading", { name: "¿Qué querés hacerte?" })).toBeVisible();
  await drawer.getByRole("button", { name: "Cerrar reserva" }).click();
  await expect(drawer).toBeHidden();
});

test("abre la reserva desde un servicio con su selección inicial", async ({ page }) => {
  await page.goto("./");
  const service = page.getByRole("article").filter({
    has: page.getByRole("heading", { name: "Ritual de barba", exact: true }),
  });
  await service.getByRole("button", { name: /Reservar/ }).click();
  await expect(
    page.getByRole("complementary").getByRole("button", { name: /Ritual de barba/ }),
  ).toHaveAttribute("aria-pressed", "true");
});
