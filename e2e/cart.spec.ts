import { expect, test } from "@playwright/test";
import { products } from "../src/mocks/data";
import { formatARS } from "../src/utils/format";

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

test("mantiene stock, cantidades independientes, contador y total", async ({ page }) => {
  await page.goto("./");
  const first = products[products.length - 1];
  const second = products[0];
  const cartButton = page.getByRole("button", { name: "Abrir carrito" });
  const drawer = page.getByRole("complementary");
  const catalogButton = page.getByRole("button", { name: `Agregar ${first.name} al carrito` });
  const catalogTextButton = page.getByRole("article").filter({
    has: page.getByRole("heading", { name: first.name, exact: true }),
  }).getByRole("button", { name: "Agregar al carrito" });
  const increase = drawer.getByRole("button", { name: `Agregar una unidad de ${first.name}` });
  const decrease = drawer.getByRole("button", { name: `Quitar una unidad de ${first.name}` });
  const totalText = (value: number) => formatARS(value).replace(/\s+/g, " ");

  await cartButton.click();
  await expect(drawer.getByText("Tu carrito está vacío.")).toBeVisible();
  await drawer.getByRole("button", { name: "Cerrar carrito" }).click();

  await catalogButton.click();
  await expect(cartButton).toHaveText("1");
  await cartButton.click();
  await expect(drawer.getByText(first.name, { exact: true })).toBeVisible();
  await increase.click();
  await expect(cartButton).toHaveText("2");
  await expect(drawer.getByText(totalText(first.price * 2), { exact: true })).toBeVisible();
  await decrease.click();
  await expect(cartButton).toHaveText("1");
  await expect(drawer.getByText(totalText(first.price * 2), { exact: true })).toHaveCount(0);

  await drawer.getByRole("button", { name: "Cerrar carrito" }).click();
  for (let quantity = 1; quantity < first.stock; quantity++) await catalogTextButton.click();
  await expect(cartButton).toHaveText(String(first.stock));
  await expect(catalogButton).toBeDisabled();
  await expect(catalogTextButton).toBeDisabled();
  await page.getByRole("button", { name: `Agregar ${second.name} al carrito` }).click();
  await cartButton.click();
  await expect(increase).toBeDisabled();
  await expect(drawer.getByText(totalText(first.price * first.stock + second.price), { exact: true })).toBeVisible();

  await decrease.click();
  await expect(increase).toBeEnabled();
  await expect(drawer.getByText(totalText(first.price * (first.stock - 1) + second.price), { exact: true })).toBeVisible();
  await drawer.getByRole("button", { name: "Cerrar carrito" }).click();
  await expect(catalogButton).toBeEnabled();
  await expect(catalogTextButton).toBeEnabled();
  await cartButton.click();

  for (let quantity = first.stock - 1; quantity > 0; quantity--) await decrease.click();
  await expect(drawer.getByText(first.name, { exact: true })).toHaveCount(0);
  await expect(drawer.getByText(second.name, { exact: true })).toBeVisible();
  await expect(cartButton).toHaveText("1");
  await drawer.getByRole("button", { name: `Quitar una unidad de ${second.name}` }).click();
  await expect(drawer.getByText("Tu carrito está vacío.")).toBeVisible();
  await expect(cartButton).toHaveText("");
});
