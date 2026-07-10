import Link from "next/link";
import type { LearnLesson } from "@/lib/lessons";

type Props = {
  prev?: Pick<LearnLesson, "slug" | "title">;
  next?: Pick<LearnLesson, "slug" | "title">;
};

export function LessonNav({ prev, next }: Props) {
  return (
    <nav
      aria-label="ניווט בין שיעורים"
      className="flex items-center justify-between gap-4 border-t border-border pt-4"
    >
      {prev ? (
        <Link href={`/learn/${prev.slug}`} className="text-accent underline hover:opacity-80">
          → השיעור הקודם: {prev.title}
        </Link>
      ) : (
        <span />
      )}
      {next ? (
        <Link href={`/learn/${next.slug}`} className="text-accent underline hover:opacity-80">
          השיעור הבא: {next.title} ←
        </Link>
      ) : (
        <span />
      )}
    </nav>
  );
}
