import { z } from "zod";

// Zod schemas ל-frontmatter של קבצי ה-MDX — מקור האמת: SPEC.md §2.
// שינוי כאן מחייב עדכון של קבצי ה-MDX המושפעים ושל SPEC.md §2.

export const suitSchema = z.enum(["wands", "cups", "swords", "pentacles"]);
export const elementSchema = z.enum(["air", "fire", "water", "earth"]);

export const cardSchema = z
  .object({
    slug: z.string().min(1),
    name_he: z.string().min(1),
    name_en: z.string().min(1),
    arcana: z.enum(["major", "minor"]),
    number: z.number().int().min(0),
    suit: suitSchema.nullable(),
    element: elementSchema,
    keywords_upright: z.array(z.string().min(1)).min(1),
    keywords_reversed: z.array(z.string().min(1)).min(1),
    astrology: z.string().min(1),
    image: z.string().startsWith("/"),
    related_lessons: z.array(z.string()).default([]),
    // מסמן תוכן placeholder שעוד לא נכתב באמת — לא ייכנס לפרודקשן בלי בדיקה
    todo_content: z.boolean().default(false),
  })
  .check((ctx) => {
    const { arcana, suit, number } = ctx.value;
    if (arcana === "major" && suit !== null) {
      ctx.issues.push({
        code: "custom",
        message: "קלף Major חייב suit: null",
        input: suit,
        path: ["suit"],
      });
    }
    if (arcana === "minor" && suit === null) {
      ctx.issues.push({
        code: "custom",
        message: "קלף Minor חייב חפיסה (wands/cups/swords/pentacles)",
        input: suit,
        path: ["suit"],
      });
    }
    const maxNumber = arcana === "major" ? 21 : 14;
    const minNumber = arcana === "major" ? 0 : 1;
    if (number < minNumber || number > maxNumber) {
      ctx.issues.push({
        code: "custom",
        message: `מספר קלף ${arcana} חייב להיות בין ${minNumber} ל-${maxNumber}`,
        input: number,
        path: ["number"],
      });
    }
  });

export const lessonSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  chapter: z.string().min(1),
  order: z.number().int().min(1),
  duration_min: z.number().int().positive(),
  prerequisites: z.array(z.string()).default([]),
  related_cards: z.array(z.string()).default([]),
  todo_content: z.boolean().default(false),
});

export const spreadPositionSchema = z.object({
  id: z.number().int().positive(),
  label: z.string().min(1),
  x: z.number().min(0).max(100),
  y: z.number().min(0).max(100),
});

export const spreadSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  positions: z.array(spreadPositionSchema).min(1),
  difficulty: z.enum(["beginner", "intermediate", "advanced"]),
  todo_content: z.boolean().default(false),
});

export type CardFrontmatter = z.infer<typeof cardSchema>;
export type LessonFrontmatter = z.infer<typeof lessonSchema>;
export type SpreadFrontmatter = z.infer<typeof spreadSchema>;
