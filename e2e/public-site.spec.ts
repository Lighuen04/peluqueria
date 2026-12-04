import { expect, test } from "@playwright/test";
import { gallery, heroSlides } from "../src/mocks/data";

test.beforeEach(async ({ page, baseURL }) => {
  await page.route(
    (url) => /https?:/.test(url.protocol) && url.origin !== baseURL,
    (route) => route.abort(),
  );
});

test.afterEach(async ({ page }) => {
  expect(await page.pageErrors(), "Errores de JavaScript de la aplicación").toEqual([]);
});

test("carga el sitio y permite navegar por las cuatro secciones", async ({ page, isMobile }) => {
  const response = await page.goto("/");
  expect(response?.status()).toBe(200);
  const header = page.getByRole("banner");
  await expect(header.getByRole("link", { name: "Casa Alba", exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(/Tu corte,.*tu carácter\./s);

  const links = [
    { name: "Servicios", id: "servicios", content: "Oficio, criterio y cuidado." },
    { name: "Productos", id: "productos", content: "Llevate el cuidado a casa." },
    { name: "Galería", id: "galeria", content: "Galería de cortes" },
    { name: "Visitanos", id: "contacto", content: "Contacto" },
  ];
  const mobileMenu = header.getByRole("navigation", { name: "Navegación del menú" });
  if (isMobile) {
    await header.getByRole("button", { name: "Abrir menú" }).click();
    await expect(mobileMenu).toBeVisible();
    await header.getByRole("button", { name: "Cerrar menú" }).click();
    await expect(mobileMenu).toBeHidden();
  }

  for (const { name, id, content } of links) {
    if (isMobile) await header.getByRole("button", { name: "Abrir menú" }).click();
    const navigation = isMobile ? mobileMenu : header.getByRole("navigation");
    await navigation.getByRole("link", { name, exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`#${id}$`));
    await expect(page.locator(`#${id}`)).toBeInViewport();
    await expect(page.locator(`#${id}`).getByText(content, { exact: true })).toBeVisible();
    if (isMobile) await expect(mobileMenu).toBeHidden();
  }

  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
    await page.evaluate(() => document.documentElement.clientWidth),
  );
});

test("desplaza la galería hacia adelante y vuelve al comienzo", async ({ page }) => {
  await page.goto("/");
  const previous = page.getByRole("button", { name: "Ver cortes anteriores" });
  const next = page.getByRole("button", { name: "Ver más cortes" });
  await expect(page.getByRole("img", { name: "Trabajo realizado en Casa Alba" })).toHaveCount(gallery.length);
  await expect(previous).toBeDisabled();
  await next.click();
  await expect(previous).toBeEnabled();
  await previous.click();
  await expect(previous).toBeDisabled();
});

test("avanza automáticamente el slideshow", async ({ page }) => {
  await page.clock.install();
  await page.goto("/");
  const active = page.getByRole("img", { name: "Corte realizado en Casa Alba" });
  await expect(active).toHaveAttribute("src", heroSlides[0].image);
  await page.clock.runFor(5_500);
  await expect(active).toHaveAttribute("src", heroSlides[1].image);
});
