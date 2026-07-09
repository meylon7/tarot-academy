import type { LessonFrontmatter } from "./schema";

// עזרי מפת הלימוד — פונקציות טהורות, מכוסות ב-unit tests

export type LearnLesson = Pick<
  LessonFrontmatter,
  "slug" | "title" | "chapter" | "order" | "duration_min" | "prerequisites"
>;

export type Chapter<T extends LearnLesson = LearnLesson> = {
  title: string;
  lessons: T[];
};

/** מקבץ שיעורים ממוינים לפי order לפרקים, בסדר הופעת הפרק הראשון */
export function groupLessonsByChapter<T extends LearnLesson>(
  lessons: T[],
): Chapter<T>[] {
  const sorted = [...lessons].sort((a, b) => a.order - b.order);
  const chapters: Chapter<T>[] = [];
  for (const lesson of sorted) {
    const existing = chapters.find((c) => c.title === lesson.chapter);
    if (existing) existing.lessons.push(lesson);
    else chapters.push({ title: lesson.chapter, lessons: [lesson] });
  }
  return chapters;
}

/** מתרגם slugs של prerequisites לכותרות שיעורים (מדלג על slug לא קיים) */
export function prerequisiteTitles(
  lesson: LearnLesson,
  all: LearnLesson[],
): string[] {
  return lesson.prerequisites
    .map((slug) => all.find((l) => l.slug === slug)?.title)
    .filter((title): title is string => title !== undefined);
}
