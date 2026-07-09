"use client";

import Link from "next/link";
import {
  groupLessonsByChapter,
  prerequisiteTitles,
  type LearnLesson,
} from "@/lib/lessons";
import { useProgress } from "@/lib/useProgress";

type Props = { lessons: LearnLesson[] };

export function LearnMap({ lessons }: Props) {
  const { isDone, loaded } = useProgress();
  const chapters = groupLessonsByChapter(lessons);
  const doneCount = lessons.filter((l) => isDone(l.slug)).length;

  return (
    <div className="flex flex-col gap-8">
      <p className="text-sm text-muted" aria-live="polite">
        {loaded && doneCount > 0
          ? `השלמת ${doneCount} מתוך ${lessons.length} שיעורים`
          : `${lessons.length} שיעורים במסלול`}
      </p>
      {chapters.map((chapter) => (
        <section key={chapter.title} className="flex flex-col gap-3">
          <h2 className="text-xl font-bold text-accent">{chapter.title}</h2>
          <ol className="flex flex-col gap-3">
            {chapter.lessons.map((lesson) => {
              const prereqs = prerequisiteTitles(lesson, lessons);
              const completed = loaded && isDone(lesson.slug);
              return (
                <li key={lesson.slug}>
                  <Link
                    href={`/learn/${lesson.slug}`}
                    className="flex flex-col gap-1 rounded-lg border border-border p-4 hover:border-accent focus-visible:border-accent"
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="font-bold text-accent">{lesson.order}</span>
                      <span className="font-medium">{lesson.title}</span>
                      {completed && (
                        <span
                          className="text-sm text-accent"
                          aria-label="שיעור שהושלם"
                        >
                          ✓ הושלם
                        </span>
                      )}
                      <span className="mr-auto text-sm text-muted">
                        {lesson.duration_min} דק׳
                      </span>
                    </span>
                    {prereqs.length > 0 && (
                      <span className="text-xs text-muted">
                        מומלץ אחרי: {prereqs.join(", ")}
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ol>
        </section>
      ))}
    </div>
  );
}
