import { test, expect } from "@playwright/test";

test("דף הבית עולה ב-RTL עם CTA ללימוד", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await expect(page.locator("html")).toHaveAttribute("lang", "he");
  await expect(page.getByRole("link", { name: "התחל ללמוד" })).toBeVisible();
});

test("הגלריה מציגה 78 קלפים ומנווטת לדף קלף", async ({ page }) => {
  await page.goto("/cards");
  await expect(page.getByText("מציג 78 מתוך 78 קלפים")).toBeVisible();
  await page.getByRole("link", { name: /The Fool/ }).click();
  await expect(page).toHaveURL(/\/cards\/the-fool/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("השוטה");
});

test("פילטר ארקנה גדולה מציג 22 קלפים", async ({ page }) => {
  await page.goto("/cards");
  await page.getByLabel("סינון לפי ארקנה").selectOption("major");
  await expect(page.getByText("מציג 22 מתוך 78 קלפים")).toBeVisible();
});

test("חיפוש טקסט חופשי מצמצם את הגלריה", async ({ page }) => {
  await page.goto("/cards");
  await page.getByLabel("חיפוש קלף").fill("Ace of Cups");
  await expect(page.getByText("מציג 1 מתוך 78 קלפים")).toBeVisible();
});

test("דף קלף — טאבים עובדים", async ({ page }) => {
  await page.goto("/cards/the-fool");
  await expect(page.getByRole("tab", { name: "זקיפה" })).toHaveAttribute(
    "aria-selected",
    "true",
  );
  await page.getByRole("tab", { name: "נומרולוגיה ואסטרולוגיה" }).click();
  await expect(page.getByRole("tabpanel")).toContainText("אסטרולוגיה");
});

test("דף פריסה מציג תרשים", async ({ page }) => {
  await page.goto("/spreads/three-card");
  await expect(
    page.getByRole("img", { name: /תרשים מיקומי קלפים/ }),
  ).toBeVisible();
});
