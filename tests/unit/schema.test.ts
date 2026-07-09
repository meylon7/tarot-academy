import { describe, expect, it } from "vitest";
import { cardSchema, lessonSchema, spreadSchema } from "@/lib/schema";

const validCard = {
  slug: "the-fool",
  name_he: "השוטה",
  name_en: "The Fool",
  arcana: "major",
  number: 0,
  suit: null,
  element: "air",
  keywords_upright: ["התחלות חדשות"],
  keywords_reversed: ["פזיזות"],
  astrology: "Uranus",
  image: "/cards/00-fool.svg",
  related_lessons: ["intro-major-arcana"],
};

describe("cardSchema", () => {
  it("מקבל קלף major תקין", () => {
    expect(cardSchema.safeParse(validCard).success).toBe(true);
  });

  it("דוחה קלף בלי name_he", () => {
    const rest: Partial<typeof validCard> = { ...validCard };
    delete rest.name_he;
    expect(cardSchema.safeParse(rest).success).toBe(false);
  });

  it("דוחה arcana לא מוכר", () => {
    expect(cardSchema.safeParse({ ...validCard, arcana: "secret" }).success).toBe(false);
  });

  it("דוחה קלף major עם suit", () => {
    expect(cardSchema.safeParse({ ...validCard, suit: "wands" }).success).toBe(false);
  });

  it("דוחה קלף minor בלי suit", () => {
    expect(
      cardSchema.safeParse({ ...validCard, arcana: "minor", number: 1 }).success,
    ).toBe(false);
  });

  it("מקבל קלף minor תקין עם suit", () => {
    expect(
      cardSchema.safeParse({
        ...validCard,
        arcana: "minor",
        suit: "cups",
        number: 14,
      }).success,
    ).toBe(true);
  });

  it("דוחה מספר מחוץ לטווח (major מעל 21)", () => {
    expect(cardSchema.safeParse({ ...validCard, number: 22 }).success).toBe(false);
  });

  it("דוחה image שאינו נתיב אבסולוטי", () => {
    expect(cardSchema.safeParse({ ...validCard, image: "fool.jpg" }).success).toBe(false);
  });
});

describe("lessonSchema", () => {
  const validLesson = {
    slug: "intro",
    title: "מבוא",
    chapter: "יסודות",
    order: 1,
    duration_min: 10,
  };

  it("דוחה שיעור בלי chapter", () => {
    const { chapter: _omitted, ...rest } = validLesson;
    void _omitted;
    expect(lessonSchema.safeParse(rest).success).toBe(false);
  });

  it("מקבל שיעור תקין וממלא ברירות מחדל למערכים", () => {
    const result = lessonSchema.safeParse(validLesson);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.prerequisites).toEqual([]);
      expect(result.data.related_cards).toEqual([]);
    }
  });

  it("דוחה order אפס", () => {
    expect(lessonSchema.safeParse({ ...validLesson, order: 0 }).success).toBe(false);
  });
});

describe("spreadSchema", () => {
  const validSpread = {
    slug: "three-card",
    title: "פריסת שלושה קלפים",
    positions: [{ id: 1, label: "עבר", x: 20, y: 50 }],
    difficulty: "beginner",
  };

  it("מקבל פריסה תקינה", () => {
    expect(spreadSchema.safeParse(validSpread).success).toBe(true);
  });

  it("דוחה positions ריק", () => {
    expect(spreadSchema.safeParse({ ...validSpread, positions: [] }).success).toBe(false);
  });

  it("דוחה קואורדינטה מעל 100%", () => {
    expect(
      spreadSchema.safeParse({
        ...validSpread,
        positions: [{ id: 1, label: "עבר", x: 120, y: 50 }],
      }).success,
    ).toBe(false);
  });

  it("דוחה difficulty לא מוכר", () => {
    expect(spreadSchema.safeParse({ ...validSpread, difficulty: "expert" }).success).toBe(
      false,
    );
  });
});
