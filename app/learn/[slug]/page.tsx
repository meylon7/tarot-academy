import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXContent } from "@content-collections/mdx/react";
import { getLessonBySlug, getLessonsOrdered, getCardBySlug } from "@/lib/content";
import { LessonNav } from "@/components/LessonNav";
import { LessonCompleteButton } from "@/components/LessonCompleteButton";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getLessonsOrdered().map((lesson) => ({ slug: lesson.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const lesson = getLessonBySlug(slug);
  return { title: lesson?.title ?? "שיעור" };
}

export default async function LessonPage({ params }: Props) {
  const { slug } = await params;
  const lesson = getLessonBySlug(slug);
  if (!lesson) notFound();

  const ordered = getLessonsOrdered();
  const index = ordered.findIndex((l) => l.slug === lesson.slug);
  const prev = index > 0 ? ordered[index - 1] : undefined;
  const next = index < ordered.length - 1 ? ordered[index + 1] : undefined;

  const relatedCards = lesson.related_cards
    .map((cardSlug) => getCardBySlug(cardSlug))
    .filter((card) => card !== undefined);

  return (
    <article className="flex flex-col gap-6">
      <header className="flex flex-col gap-2">
        <p className="text-sm text-accent">{lesson.chapter}</p>
        <h1 className="text-3xl font-bold">{lesson.title}</h1>
        <p className="text-sm text-muted">משך משוער: {lesson.duration_min} דקות</p>
      </header>
      <div className="prose-tarot flex flex-col gap-4 leading-relaxed">
        <MDXContent code={lesson.mdx} />
      </div>
      <LessonCompleteButton slug={lesson.slug} />
      {relatedCards.length > 0 && (
        <aside className="border-t border-border pt-4">
          <h2 className="mb-2 font-bold">קלפים קשורים</h2>
          <ul className="flex flex-wrap gap-3">
            {relatedCards.map((card) => (
              <li key={card.slug}>
                <Link href={`/cards/${card.slug}`} className="text-accent underline hover:opacity-80">
                  {card.name_he} (<span className="ltr-isolate">{card.name_en}</span>)
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      )}
      <LessonNav prev={prev} next={next} />
    </article>
  );
}
