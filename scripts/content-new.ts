/**
 * יוצר קובץ MDX חדש לקלף מתבנית, עם frontmatter מלא לפי lib/schema.ts.
 * שימוש: npm run content:new -- --card="The Fool"
 * הקובץ נוצר עם todo_content: true — יש למלא תוכן אמיתי ולהסיר את הדגל.
 */
import fs from "node:fs";
import path from "node:path";

const arg = process.argv.find((a) => a.startsWith("--card="));
if (!arg) {
  console.error('שימוש: npm run content:new -- --card="The Fool"');
  process.exit(1);
}

const nameEn = arg.slice("--card=".length).replace(/^["']|["']$/g, "").trim();
if (!nameEn) {
  console.error("שם קלף ריק");
  process.exit(1);
}

const slug = nameEn
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, "-")
  .replace(/^-|-$/g, "");

const dir = path.join(process.cwd(), "content", "cards");
const file = path.join(dir, `${slug}.mdx`);
if (fs.existsSync(file)) {
  console.error(`הקובץ כבר קיים: ${file}`);
  process.exit(1);
}

const template = `---
slug: ${slug}
name_he: TODO-CONTENT
name_en: ${nameEn}
arcana: major
number: 0
suit: null
element: air
keywords_upright: [TODO-CONTENT]
keywords_reversed: [TODO-CONTENT]
astrology: TODO-CONTENT
image: /cards/${slug}.jpg
related_lessons: []
todo_content: true
---

## על הקלף

TODO-CONTENT: הסבר מורחב על הקלף בשפה חינוכית-היסטורית-סימבולית.

## סימבוליקה מרכזית

TODO-CONTENT

## בקריאה הפוכה

TODO-CONTENT
`;

fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(file, template, "utf8");
console.log(`נוצר: ${file}`);
console.log("זכור: למלא תוכן אמיתי ולהסיר todo_content לפני פרודקשן.");
