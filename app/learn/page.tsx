import type { Metadata } from "next";
import Link from "next/link";
import { getLessonsOrdered } from "@/lib/content";

export const metadata: Metadata = {
  title: "מפת לימוד",
  description: "כל שיעורי הקורס לפי סדר מומלץ",
};

export default function LearnPage() {
  const lessons = getLessonsOrdered();
  return (
    <section className="flex flex-col gap-6">
      <h1 className="text-3xl font-bold">מפת לימוד</h1>
      <ol className="flex flex-col gap-3">
        {lessons.map((lesson) => (
          <li key={lesson.slug}>
            <Link
              href={`/learn/${lesson.slug}`}
              className="flex items-baseline gap-3 rounded-lg border border-border p-4 hover:border-accent"
            >
              <span className="font-bold text-accent">{lesson.order}</span>
              <span className="font-medium">{lesson.title}</span>
              <span className="mr-auto text-sm text-muted">
                {lesson.duration_min} דק׳
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
