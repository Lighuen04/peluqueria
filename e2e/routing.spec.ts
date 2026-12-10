import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page, baseURL }) => {
  const origin = new URL(baseURL!).origin;
  await page.route(
    (url) => /https?:/.test(url.protocol) && url.origin !== origin,
    (route) => route.abort(),
  );
});

test.afterEach(async ({ page }) => {
  expect(await page.pageErrors()).toEqual([]);
});

test("carga directamente y recarga las rutas pública y del panel", async ({ page, baseURL }) => {
  const publicURL = new URL("./#servicios", baseURL);
  const adminURL = new URL("./admin", publicURL);

  expect((await page.goto(publicURL.href))?.status()).toBe(200);
  await expect(page.locator("#servicios")).toBeInViewport();
  expect((await page.reload())?.status()).toBe(200);
  await expect(page.locator("#servicios")).toBeInViewport();

  expect((await page.goto(adminURL.href))?.status()).toBe(200);
  await expect(page.getByRole("heading", { name: "Alertas de inventario" })).toBeVisible();
  expect((await page.reload())?.status()).toBe(200);
  await expect(page).toHaveURL(adminURL.href);
  await expect(page.getByRole("heading", { name: "Alertas de inventario" })).toBeVisible();

  const favicon = await page.request.get(new URL("./favicon.png", publicURL).href);
  expect(favicon.status()).toBe(200);
  expect(favicon.headers()["content-type"]).toContain("image/png");
});

test("conserva el historial entre el sitio público y el panel", async ({
  page,
  baseURL,
  isMobile,
}) => {
  const publicURL = new URL("./#contacto", baseURL);
  const adminURL = new URL("./admin", publicURL);
  await page.goto(publicURL.href);
  await expect(page.locator("#contacto")).toBeInViewport();
  await page.getByRole("button", { name: "Acceso equipo" }).click();
  await expect(page).toHaveURL(adminURL.href);

  await page.goBack();
  await expect(page).toHaveURL(publicURL.href);
  await expect(page.locator("#contacto")).toBeInViewport();
  await page.goForward();
  await expect(page).toHaveURL(adminURL.href);
  await expect(page.getByRole("heading", { name: "Alertas de inventario" })).toBeVisible();

  if (!isMobile) {
    await page.getByRole("button", { name: "Ver sitio público" }).click();
    await expect(page).toHaveURL(new URL("./", publicURL).href);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  }
});
