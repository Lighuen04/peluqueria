import { expect, test } from "@playwright/test";
import { gallery, heroSlides } from "../src/mocks/data";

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

test("carga el sitio y permite navegar por las cuatro secciones", async ({ page, isMobile }) => {
  const response = await page.goto("./");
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
  await page.goto("./");
  const previous = page.getByRole("button", { name: "Ver cortes anteriores" });
  const next = page.getByRole("button", { name: "Ver más cortes" });
  await expect(page.getByRole("img", { name: "Trabajo realizado en Casa Alba" })).toHaveCount(gallery.length);
  await expect(previous).toBeDisabled();
  await next.click();
  await expect(previous).toBeEnabled();
  await previous.click();
  await expect(previous).toBeDisabled();
});

test("avanza automáticamente el slideshow", async ({ page, baseURL }) => {
  const basePath = new URL(baseURL!).pathname;
  await page.clock.install();
  await page.goto("./");
  const active = page.getByRole("img", { name: "Corte realizado en Casa Alba" });
  await expect(active).toHaveAttribute("src", `${basePath}${heroSlides[0].image.replace(/^\/+/, "")}`);
  await page.clock.runFor(5_500);
  await expect(active).toHaveAttribute("src", heroSlides[1].image);
});

const tituloInicial = "Casa Alba — Peluquería, reservas y tienda";
const descripcionInicial =
  "Una plataforma premium para peluquerías que reúne reservas online, servicios, profesionales, galería y tienda para simplificar la gestión y mejorar la experiencia de sus clientes.";

test.describe("HTML inicial sin JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("el HTML inicial sirve título, idioma, descripción y robots", async ({ page }) => {
    const response = await page.goto("./");
    expect(response?.status()).toBe(200);
    expect(response?.headers()["content-type"]).toContain("text/html");

    await expect(page.locator("html")).toHaveAttribute("lang", "es-AR");
    await expect(page).toHaveTitle(tituloInicial);

    const metaDescription = page.locator('meta[name="description"]');
    await expect(metaDescription).toHaveCount(1);
    await expect(metaDescription).toHaveAttribute("content", descripcionInicial);

    const metaRobots = page.locator('meta[name="robots"]');
    await expect(metaRobots).toHaveCount(1);
    await expect(metaRobots).toHaveAttribute("content", "noindex, nofollow");
  });

  test("el HTML inicial incluye los metadatos Open Graph", async ({ page }) => {
    await page.goto("./");

    const ogTitle = page.locator('meta[property="og:title"]');
    await expect(ogTitle).toHaveCount(1);
    await expect(ogTitle).toHaveAttribute("content", tituloInicial);

    const ogDescription = page.locator('meta[property="og:description"]');
    await expect(ogDescription).toHaveCount(1);
    await expect(ogDescription).toHaveAttribute("content", descripcionInicial);

    const ogType = page.locator('meta[property="og:type"]');
    await expect(ogType).toHaveCount(1);
    await expect(ogType).toHaveAttribute("content", "website");
  });

  test("el HTML inicial mantiene una sola instancia de cada etiqueta crítica", async ({ page }) => {
    await page.goto("./");
    const counts = await page.evaluate(() => ({
      html: document.querySelectorAll("html").length,
      head: document.querySelectorAll("head").length,
      body: document.querySelectorAll("body").length,
      title: document.querySelectorAll("title").length,
      charset: document.querySelectorAll("meta[charset]").length,
      viewport: document.querySelectorAll('meta[name="viewport"]').length,
      description: document.querySelectorAll('meta[name="description"]').length,
      robots: document.querySelectorAll('meta[name="robots"]').length,
      ogTitle: document.querySelectorAll('meta[property="og:title"]').length,
      ogDescription: document.querySelectorAll('meta[property="og:description"]').length,
      ogType: document.querySelectorAll('meta[property="og:type"]').length,
      icon: document.querySelectorAll('link[rel="icon"]').length,
      h1: document.querySelectorAll("h1").length,
    }));
    expect(counts).toEqual({
      html: 1,
      head: 1,
      body: 1,
      title: 1,
      charset: 1,
      viewport: 1,
      description: 1,
      robots: 1,
      ogTitle: 1,
      ogDescription: 1,
      ogType: 1,
      icon: 1,
      h1: 1,
    });
  });
});

test("sirve el favicon como PNG", async ({ page, baseURL }) => {
  const basePath = new URL(baseURL!).pathname;
  await page.goto("./");
  await expect(page.locator('link[rel="icon"]')).toHaveAttribute("href", `${basePath}favicon.png`);

  const response = await page.request.get("./favicon.png");
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("image/png");
  const firma = [...(await response.body()).subarray(0, 8)];
  expect(firma).toEqual([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
});

test("sirve robots.txt como texto plano", async ({ page }) => {
  await page.goto("./");
  const response = await page.request.get("./robots.txt");
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toMatch(/^text\/plain\b/);
  const texto = (await response.text()).replace(/\r\n/g, "\n").trim();
  expect(texto).toBe("User-agent: *\nDisallow: /");
});

test("el hero local responde image/* y se decodifica en el navegador", async ({ page, baseURL }) => {
  const basePath = new URL(baseURL!).pathname;
  const rutaHero = `${basePath}${heroSlides[0].image.replace(/^\/+/, "")}`;
  expect(rutaHero).toMatch(/^\//);

  const respuestaHero = page.waitForResponse(
    (respuesta) => new URL(respuesta.url()).pathname === rutaHero,
  );
  await page.goto("./");
  const hero = await respuestaHero;
  expect(hero.status()).toBe(200);
  expect(hero.headers()["content-type"]).toMatch(/^image\//);

  const imagen = page.getByRole("img", { name: "Corte realizado en Casa Alba" });
  await expect(imagen).toBeVisible();
  const decodificada = await imagen.evaluate(async (img) => {
    if (!(img instanceof HTMLImageElement)) {
      throw new Error("El elemento evaluado no es una imagen");
    }
    await img.decode();
    return { complete: img.complete, width: img.naturalWidth, height: img.naturalHeight };
  });
  expect(decodificada.complete).toBe(true);
  expect(decodificada.width).toBeGreaterThan(0);
  expect(decodificada.height).toBeGreaterThan(0);
});
