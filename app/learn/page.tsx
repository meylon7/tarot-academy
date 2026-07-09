import type { Metadata } from "next";
import { getLessonsOrdered } from "@/lib/content";
import { LearnMap } from "@/components/LearnMap";

export const metadata: Metadata = {
  title: "מפת לימוד",
  description: "כל שיעורי הקורס לפי סדר מומלץ, מקובצים לפרקים",
};

export default function LearnPage() {
  const lessons = getLessonsOrdered().map((lesson) => ({
    slug: lesson.slug,
    title: lesson.title,
    chapter: lesson.chapter,
    order: lesson.order,
    duration_min: lesson.duration_min,
    prerequisites: lesson.prerequisites,
  }));

  return (
    <section className="flex flex-col gap-6">
      <h1 className="text-3xl font-bold">מפת לימוד</h1>
      <p className="max-w-2xl text-muted">
        המסלול בנוי לפי סדר מומלץ — כל שיעור מציין אחרי מה כדאי ללמוד אותו,
        אבל שום דבר לא נעול. ההתקדמות נשמרת בדפדפן הזה בלבד.
      </p>
      <LearnMap lessons={lessons} />
    </section>
  );
}
