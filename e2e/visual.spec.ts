import { expect, test, type Page } from "@playwright/test";
import { heroSlides, products } from "../src/mocks/data";

const placeholder = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
  <rect width="1200" height="800" fill="#c0b8ab"/>
  <path d="M0 800 420 320 740 680 920 480 1200 800Z" fill="#a29788"/>
  <circle cx="880" cy="250" r="92" fill="#d6cfc3"/>
</svg>`;

const fonts = `
  @font-face { font-family: "DM Sans"; src: local("Liberation Sans"); font-weight: 400; }
  @font-face { font-family: "DM Sans"; src: local("Liberation Sans Bold"); font-weight: 500 900; }
  @font-face { font-family: "Instrument Serif"; src: local("Liberation Serif"); font-weight: 300 900; }
  @font-face { font-family: "Instrument Serif"; src: local("Liberation Serif Italic"); font-weight: 300 900; font-style: italic; }
`;

async function waitForImages(page: Page) {
  await page.evaluate(async () => {
    await Promise.all(Array.from(document.images, (image) => image.decode()));
  });
}

test.beforeEach(async ({ page, baseURL }) => {
  const expectedOrigin = new URL(baseURL!).origin;
  await page.route(
    (url) => /^https?:$/.test(url.protocol) && url.origin !== expectedOrigin,
    async (route) => {
      const request = route.request();
      if (request.resourceType() === "image") {
        await route.fulfill({ contentType: "image/svg+xml", body: placeholder });
      } else if (request.resourceType() === "stylesheet" && new URL(request.url()).hostname === "fonts.googleapis.com") {
        await route.fulfill({ contentType: "text/css", body: fonts });
      } else {
        await route.abort();
      }
    },
  );

  const basePath = new URL(baseURL!).pathname;
  const start = new Date("2025-06-18T12:00:00Z");
  await page.clock.install({ time: start });
  await page.clock.pauseAt(new Date(start.getTime() + 1_000));
  await page.goto("./");
  const heroImage = page.getByRole("img", { name: "Corte realizado en Casa Alba" });
  await expect(heroImage).toHaveAttribute("src", `${basePath}${heroSlides[0].image.replace(/^\/+/, "")}`);
  await page.evaluate(async () => {
    for (const font of [
      '400 16px "DM Sans"',
      '600 16px "DM Sans"',
      '400 16px "Instrument Serif"',
      'italic 400 16px "Instrument Serif"',
    ]) {
      if (!(await document.fonts.load(font)).length) throw new Error(`Fuente de prueba no disponible: ${font}`);
    }
    await document.fonts.ready;
    document.documentElement.style.scrollBehavior = "auto";
    window.scrollTo(0, 0);
  });
  await waitForImages(page);
});

test.afterEach(async ({ page }) => {
  expect(await page.pageErrors(), "Errores de JavaScript de la aplicación").toEqual([]);
});

test("referencias del sitio público", async ({ page, isMobile }) => {
  await expect(page).toHaveScreenshot("sitio-publico-completo.png", { fullPage: true });

  // La página completa ya incluye el encabezado. En los recortes se aísla cada sección.
  const regionStyle = await page.addStyleTag({ content: "header { visibility: hidden; }" });
  const hero = page.locator("main section").filter({ has: page.getByRole("heading", { level: 1 }) });
  await expect(hero).toHaveScreenshot("hero.png");
  await expect(page.locator("#servicios")).toHaveScreenshot("servicios.png");
  await expect(page.locator("#productos")).toHaveScreenshot("catalogo.png");
  await expect(page.locator("#galeria")).toHaveScreenshot("galeria.png");

  await regionStyle.evaluate((style) => {
    style.parentNode?.removeChild(style);
  });

  if (isMobile) {
    await page.evaluate(() => window.scrollTo(0, 0));
    const header = page.getByRole("banner");
    await header.getByRole("button", { name: "Abrir menú" }).click();
    await expect(header.getByRole("navigation", { name: "Navegación del menú" })).toBeVisible();
    await expect(header).toHaveScreenshot("menu-publico-abierto.png");
  }
});

test("referencias de selección de reserva", async ({ page }) => {
  await page.getByRole("button", { name: "Reservá tu turno" }).click();
  const drawer = page.getByRole("complementary");
  await expect(drawer.getByRole("heading", { name: "¿Qué querés hacerte?" })).toBeVisible();
  await waitForImages(page);
  await expect(drawer).toHaveScreenshot("reserva-servicio.png");

  await drawer.getByRole("button", { name: "Continuar" }).click();
  await drawer.getByRole("button", { name: /Franco Salvatierra/ }).click();
  await drawer.evaluate((element) => { element.scrollTop = 0; });
  await expect(drawer).toHaveScreenshot("reserva-profesional.png");

  const time = drawer.getByRole("button", { name: "14:30", exact: true });
  await time.click();
  await expect(time).toHaveAttribute("aria-pressed", "true");
  await drawer.evaluate((element) => { element.scrollTop = element.scrollHeight; });
  await expect(drawer).toHaveScreenshot("reserva-horario.png");
});

test("referencias del carrito vacío y con productos", async ({ page }) => {
  const cartButton = page.getByRole("button", { name: "Abrir carrito" });
  const drawer = page.getByRole("complementary");
  await cartButton.click();
  await expect(drawer.getByText("Tu carrito está vacío.")).toBeVisible();
  await expect(drawer).toHaveScreenshot("carrito-vacio.png");
  await drawer.getByRole("button", { name: "Cerrar carrito" }).click();

  const [first, second] = products;
  const addFirst = page.getByRole("button", { name: `Agregar ${first.name} al carrito` });
  await addFirst.click();
  await addFirst.click();
  await page.getByRole("button", { name: `Agregar ${second.name} al carrito` }).click();
  await expect(cartButton).toHaveText("3");
  await page.evaluate(() => window.scrollTo(0, 0));
  await cartButton.click();
  await waitForImages(page);
  await expect(drawer).toHaveScreenshot("carrito-con-productos.png");
});

test("referencia del panel en escritorio y diagnóstico en móvil", async ({ page, isMobile }, testInfo) => {
  const header = page.getByRole("banner");
  if (isMobile) {
    await header.getByRole("button", { name: "Abrir menú" }).click();
    await header.getByRole("button", { name: "Ingresar al panel" }).click();
  } else {
    await header.getByRole("button", { name: "Panel", exact: true }).click();
  }
  await expect(page.getByRole("heading", { name: "Alertas de inventario" })).toBeVisible();
  await waitForImages(page);
  await page.evaluate(() => window.scrollTo(0, 0));

  if (!isMobile) {
    await expect(page).toHaveScreenshot("panel-administrativo.png", { fullPage: true });
    return;
  }

  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  const activeHeading = await header.innerText();
  const menuButton = header.getByRole("button", { name: "", exact: true });
  const hasMenu = await menuButton.isVisible();
  if (hasMenu) await menuButton.click();
  const menuEffect = (await header.innerText()) !== activeHeading || await page.getByRole("navigation").isVisible();
  const exitVisible = await page.getByRole("button", { name: "Ver sitio público" }).isVisible();
  testInfo.annotations.push({
    type: "diagnóstico móvil",
    description: `Desbordamiento: ${overflow} px. Menú presente: ${hasMenu}; efecto observado: ${menuEffect}. Regreso visible: ${exitVisible}.`,
  });
  const name = "panel-movil-diagnostico.png";
  const path = testInfo.config.updateSnapshots === "all"
    ? testInfo.snapshotPath(name, { kind: "screenshot" })
    : undefined;
  const body = await page.screenshot({ path, animations: "disabled", caret: "hide", scale: "css" });
  await testInfo.attach(name, { body, contentType: "image/png" });
});
