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

test("accede al panel y muestra las métricas, agenda e inventario", async ({ page, isMobile }, testInfo) => {
  await page.goto("./");
  if (isMobile) {
    await page.getByRole("button", { name: "Abrir menú" }).click();
    await page.getByRole("button", { name: "Ingresar al panel" }).click();
  } else {
    await page.getByRole("button", { name: "Panel", exact: true }).click();
  }

  const main = page.getByRole("main");
  for (const metric of ["Reservas de hoy", "Ingresos del mes", "Ocupación", "Clientes nuevos"]) {
    await expect(main.getByText(metric, { exact: true })).toBeVisible();
  }
  await expect(main.getByRole("heading", { name: "Hoy, 18 de junio" })).toBeVisible();
  await expect(main.getByRole("heading", { name: "Alertas de inventario" })).toBeVisible();

  for (const period of ["Día", "Semana", "Mes"]) {
    const button = main.getByRole("button", { name: period });
    await button.click();
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(main.getByRole("heading", { name: "Hoy, 18 de junio" })).toBeVisible();
  }

  const returnButton = page.getByRole("button", { name: "Ver sitio público" });
  if (isMobile) {
    await expect(returnButton).toBeHidden();
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    testInfo.annotations.push({
      type: "limitación responsive",
      description: `Retorno oculto con el lateral; desbordamiento de página medido: ${overflow} px.`,
    });
  } else {
    const navigation = page.getByRole("navigation");
    await expect(navigation.getByRole("button", { name: "Resumen" })).toHaveAttribute("aria-current", "true");
    const agenda = navigation.getByRole("button", { name: "Agenda" });
    await agenda.click();
    await expect(agenda).toHaveAttribute("aria-current", "true");
    await expect(page.getByRole("banner").getByText("Agenda", { exact: true })).toBeVisible();
    await returnButton.click();
    await expect(page.getByRole("button", { name: "Abrir carrito" })).toBeVisible();
  }
});
