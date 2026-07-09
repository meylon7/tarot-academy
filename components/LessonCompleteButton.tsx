"use client";

import { useProgress } from "@/lib/useProgress";

type Props = { slug: string };

export function LessonCompleteButton({ slug }: Props) {
  const { isDone, toggle, loaded } = useProgress();
  const completed = loaded && isDone(slug);

  return (
    <button
      type="button"
      onClick={() => toggle(slug)}
      aria-pressed={completed}
      className={`self-start rounded-lg px-4 py-2 text-sm font-medium ${
        completed
          ? "bg-accent-soft text-accent"
          : "bg-accent text-white hover:opacity-90"
      }`}
    >
      {completed ? "✓ הושלם — לחץ לביטול" : "סמן שיעור כהושלם"}
    </button>
  );
}
