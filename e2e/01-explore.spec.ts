import { expect, test } from "@playwright/test";
import { login } from "./helpers";

test("explorar: login, seed y landing pública", async ({ page }) => {
  page.on("console", (m) => m.type() === "error" && console.log("[console]", m.text()));
  await login(page);
  await page.screenshot({ path: "test-results/shots/01-dashboard.png" });
  await page.getByRole("button", { name: /Datos de demostración/ }).click();
  await page.getByRole("button", { name: "Inicializar" }).click();
  await expect(page.getByText("Datos de demostración listos")).toBeVisible({ timeout: 90_000 });
  await page.screenshot({ path: "test-results/shots/02-dashboard-seeded.png" });
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Bingos Especiales");
  await expect(page).toHaveTitle("Bingos Especiales · Magnetic");
  await expect(page.getByRole("link", { name: "BINGO", exact: true })).toHaveAttribute("href", "/bingos-especiales");
  await page.getByRole("link", { name: "Conversemos!" }).click();
  await expect(page).toHaveURL(/#contacto$/);
  await expect(page.getByRole("link", { name: "SOLICITAR ASESORÍA" })).toHaveAttribute("href", "https://wa.me/573017036890");
  await expect(page.getByRole("link", { name: "Whatsapp: +57 3017036890" })).toHaveAttribute("target", "_blank");

  await page.goto("/");
  await page.getByRole("link", { name: "Conoce cómo funciona" }).click();
  await expect(page).toHaveURL(/\/#bingo-imagenes$/);
  await expect(page.getByRole("heading", { name: "Bingo con imágenes" })).toBeVisible();
  const images = page.locator("main img");
  await expect(images).toHaveCount(15);
  await images.evaluateAll((elements) => Promise.all(elements.map((element) => {
    const image = element as HTMLImageElement;
    image.loading = "eager";
    return image.decode();
  })));
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({ path: "test-results/shots/03-bingos-desktop.png", fullPage: true });

  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole("button", { name: "Abrir menú" }).click();
  await expect(page.getByRole("link", { name: "Contacto", exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Cerrar menú" }).click();
  await page.screenshot({ path: "test-results/shots/04-bingos-mobile.png", fullPage: true });
});
