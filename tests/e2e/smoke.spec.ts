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

test("מפת הלימוד מציגה פרקים ושיעורים לפי סדר", async ({ page }) => {
  await page.goto("/learn");
  await expect(page.getByRole("heading", { name: "יסודות" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "קריאה" })).toBeVisible();
  await expect(page.getByText("6 שיעורים במסלול")).toBeVisible();
  await expect(page.getByText("מומלץ אחרי: היסטוריה של הטארוט")).toBeVisible();
});

test("סימון שיעור כהושלם נשמר אחרי refresh", async ({ page }) => {
  await page.goto("/learn/tarot-history");
  await page.getByRole("button", { name: "סמן שיעור כהושלם" }).click();
  await expect(
    page.getByRole("button", { name: /הושלם — לחץ לביטול/ }),
  ).toBeVisible();
  await page.reload();
  await expect(
    page.getByRole("button", { name: /הושלם — לחץ לביטול/ }),
  ).toBeVisible();
  await page.goto("/learn");
  await expect(page.getByText("השלמת 1 מתוך 6 שיעורים")).toBeVisible();
});

test("ניווט קודם/הבא בין שיעורים", async ({ page }) => {
  await page.goto("/learn/deck-structure");
  await page.getByRole("link", { name: /השיעור הבא/ }).click();
  await expect(page).toHaveURL(/\/learn\/intro-major-arcana/);
  await expect(page.getByRole("link", { name: /השיעור הקודם/ })).toBeVisible();
});

test("עמוד הפריסות מציג את כל 5 הפריסות לפי קושי", async ({ page }) => {
  await page.goto("/spreads");
  await expect(page.getByRole("link", { name: /קלף יומי/ })).toBeVisible();
  await expect(page.getByRole("link", { name: /הצלב הקלטי/ })).toBeVisible();
  expect(await page.locator("main li").count()).toBe(5);
});

test("דף פריסה מציג תרשים עם כל המיקומים", async ({ page }) => {
  await page.goto("/spreads/three-card");
  await expect(page.locator("svg [data-position]")).toHaveCount(3);
  await page.goto("/spreads/celtic-cross");
  await expect(page.locator("svg [data-position]")).toHaveCount(10);
  await expect(page.getByText("10 קלפים — המספרים בתרשים")).toBeVisible();
});
