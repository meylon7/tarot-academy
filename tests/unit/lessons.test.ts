import { describe, expect, it } from "vitest";
import {
  groupLessonsByChapter,
  prerequisiteTitles,
  type LearnLesson,
} from "@/lib/lessons";

const lessons: LearnLesson[] = [
  {
    slug: "reading-basics",
    title: "איך קוראים פריסה",
    chapter: "קריאה",
    order: 6,
    duration_min: 15,
    prerequisites: ["intro-major-arcana", "intro-minor-arcana"],
  },
  {
    slug: "tarot-history",
    title: "היסטוריה של הטארוט",
    chapter: "יסודות",
    order: 1,
    duration_min: 10,
    prerequisites: [],
  },
  {
    slug: "intro-major-arcana",
    title: "מבוא לארקנה הגדולה",
    chapter: "הקלפים",
    order: 3,
    duration_min: 12,
    prerequisites: ["deck-structure"],
  },
  {
    slug: "deck-structure",
    title: "מבנה החפיסה",
    chapter: "יסודות",
    order: 2,
    duration_min: 12,
    prerequisites: ["tarot-history"],
  },
];

describe("groupLessonsByChapter", () => {
  it("ממיין לפי order ומקבץ לפרקים בסדר הופעה", () => {
    const chapters = groupLessonsByChapter(lessons);
    expect(chapters.map((c) => c.title)).toEqual(["יסודות", "הקלפים", "קריאה"]);
    expect(chapters[0].lessons.map((l) => l.order)).toEqual([1, 2]);
  });

  it("שומר על סדר שיעורים בתוך פרק", () => {
    const chapters = groupLessonsByChapter(lessons);
    const foundations = chapters.find((c) => c.title === "יסודות");
    expect(foundations?.lessons.map((l) => l.slug)).toEqual([
      "tarot-history",
      "deck-structure",
    ]);
  });

  it("לא משנה את המערך המקורי", () => {
    const before = lessons.map((l) => l.slug);
    groupLessonsByChapter(lessons);
    expect(lessons.map((l) => l.slug)).toEqual(before);
  });
});

describe("prerequisiteTitles", () => {
  it("מתרגם slugs לכותרות", () => {
    const lesson = lessons.find((l) => l.slug === "reading-basics");
    expect(prerequisiteTitles(lesson!, lessons)).toEqual(["מבוא לארקנה הגדולה"]);
  });

  it("מדלג על prerequisite שלא קיים", () => {
    const lesson: LearnLesson = {
      slug: "x",
      title: "X",
      chapter: "א",
      order: 9,
      duration_min: 5,
      prerequisites: ["not-a-lesson"],
    };
    expect(prerequisiteTitles(lesson, lessons)).toEqual([]);
  });

  it("מחזיר ריק כשאין prerequisites", () => {
    const lesson = lessons.find((l) => l.slug === "tarot-history");
    expect(prerequisiteTitles(lesson!, lessons)).toEqual([]);
  });
});
