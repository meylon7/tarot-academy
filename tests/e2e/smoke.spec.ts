import { test, expect } from "@playwright/test";

test("דף הבית עולה ב-RTL עם CTA ללימוד", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await expect(page.locator("html")).toHaveAttribute("lang", "he");
  await expect(page.getByRole("link", { name: "התחל ללמוד" })).toBeVisible();
});

test("ניווט מהגלריה לדף קלף", async ({ page }) => {
  await page.goto("/cards");
  await page.getByRole("link", { name: /The Fool/ }).click();
  await expect(page).toHaveURL(/\/cards\/the-fool/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("השוטה");
});

test("דף פריסה מציג תרשים", async ({ page }) => {
  await page.goto("/spreads/three-card");
  await expect(
    page.getByRole("img", { name: /תרשים מיקומי קלפים/ }),
  ).toBeVisible();
});
