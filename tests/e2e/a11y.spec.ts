import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

// סריקת נגישות אוטומטית (axe) על העמודים המרכזיים — SPEC §4: ניגודיות AA,
// ניווט מקלדת, alt-text. בודקים הפרות serious/critical בלבד.
const PAGES = [
  "/",
  "/learn",
  "/learn/tarot-history",
  "/cards",
  "/cards/the-fool",
  "/spreads",
  "/spreads/celtic-cross",
  "/glossary",
  "/about",
];

for (const path of PAGES) {
  test(`אין הפרות נגישות חמורות ב-${path}`, async ({ page }) => {
    await page.goto(path);
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa"])
      .analyze();
    const severe = results.violations.filter(
      (v) => v.impact === "serious" || v.impact === "critical",
    );
    expect(
      severe.map((v) => `${v.id}: ${v.description}`),
    ).toEqual([]);
  });
}
