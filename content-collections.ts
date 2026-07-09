import { defineCollection, defineConfig } from "@content-collections/core";
import { compileMDX } from "@content-collections/mdx";
import { z } from "zod";
import { cardSchema, lessonSchema, spreadSchema } from "./lib/schema";

// ולידציה קשיחה: frontmatter שלא עומד ב-schema מפיל את ה-build.
// אין fallbacks שקטים — טעות תוכן חייבת להתגלות מוקדם (CLAUDE.md).

// גוף ה-MDX מגיע כ-property בשם content — חייב להיות מוצהר ב-schema של ה-collection
const withBody = <T extends z.ZodType>(schema: T) =>
  z.intersection(schema, z.object({ content: z.string() }));

const cards = defineCollection({
  name: "cards",
  directory: "content/cards",
  include: "*.mdx",
  schema: withBody(cardSchema),
  transform: async (doc, context) => {
    const mdx = await compileMDX(context, doc);
    return { ...doc, mdx };
  },
});

const lessons = defineCollection({
  name: "lessons",
  directory: "content/lessons",
  include: "*.mdx",
  schema: withBody(lessonSchema),
  transform: async (doc, context) => {
    const mdx = await compileMDX(context, doc);
    return { ...doc, mdx };
  },
});

const spreads = defineCollection({
  name: "spreads",
  directory: "content/spreads",
  include: "*.mdx",
  schema: withBody(spreadSchema),
  transform: async (doc, context) => {
    const mdx = await compileMDX(context, doc);
    return { ...doc, mdx };
  },
});

export default defineConfig({
  content: [cards, lessons, spreads],
});
