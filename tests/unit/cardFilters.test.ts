import { describe, expect, it } from "vitest";
import { filterCards, EMPTY_FILTER, type GalleryCard } from "@/lib/cardFilters";

const cards: GalleryCard[] = [
  {
    slug: "the-fool",
    name_he: "השוטה",
    name_en: "The Fool",
    arcana: "major",
    suit: null,
    element: "air",
    number: 0,
    image: "/cards/major-00.jpg",
    keywords_upright: ["התחלות חדשות", "ספונטניות"],
  },
  {
    slug: "ace-of-wands",
    name_he: "אס המטות",
    name_en: "Ace of Wands",
    arcana: "minor",
    suit: "wands",
    element: "fire",
    number: 1,
    image: "/cards/wands-01.jpg",
    keywords_upright: ["ניצוץ יצירתי", "יוזמה"],
  },
  {
    slug: "ace-of-cups",
    name_he: "אס הגביעים",
    name_en: "Ace of Cups",
    arcana: "minor",
    suit: "cups",
    element: "water",
    number: 1,
    image: "/cards/cups-01.jpg",
    keywords_upright: ["פתיחות רגשית"],
  },
];

describe("filterCards", () => {
  it("בלי פילטר מחזיר הכול", () => {
    expect(filterCards(cards, EMPTY_FILTER)).toHaveLength(3);
  });

  it("מסנן לפי ארקנה", () => {
    const result = filterCards(cards, { ...EMPTY_FILTER, arcana: "major" });
    expect(result.map((c) => c.slug)).toEqual(["the-fool"]);
  });

  it("מסנן לפי חפיסה", () => {
    const result = filterCards(cards, { ...EMPTY_FILTER, suit: "cups" });
    expect(result.map((c) => c.slug)).toEqual(["ace-of-cups"]);
  });

  it("מסנן לפי יסוד", () => {
    const result = filterCards(cards, { ...EMPTY_FILTER, element: "fire" });
    expect(result.map((c) => c.slug)).toEqual(["ace-of-wands"]);
  });

  it("מחפש בשם עברי", () => {
    const result = filterCards(cards, { ...EMPTY_FILTER, query: "שוטה" });
    expect(result.map((c) => c.slug)).toEqual(["the-fool"]);
  });

  it("מחפש בשם אנגלי, לא רגיש לרישיות", () => {
    const result = filterCards(cards, { ...EMPTY_FILTER, query: "ACE OF WANDS" });
    expect(result.map((c) => c.slug)).toEqual(["ace-of-wands"]);
  });

  it("מחפש במילות מפתח", () => {
    const result = filterCards(cards, { ...EMPTY_FILTER, query: "יוזמה" });
    expect(result.map((c) => c.slug)).toEqual(["ace-of-wands"]);
  });

  it("משלב פילטר וחיפוש", () => {
    const result = filterCards(cards, {
      ...EMPTY_FILTER,
      arcana: "minor",
      query: "אס",
    });
    expect(result).toHaveLength(2);
  });

  it("מחזיר ריק כשאין התאמה", () => {
    expect(filterCards(cards, { ...EMPTY_FILTER, query: "לא קיים" })).toHaveLength(0);
  });
});
