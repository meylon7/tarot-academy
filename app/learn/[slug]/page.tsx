import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXContent } from "@content-collections/mdx/react";
import { getLessonBySlug, getLessonsOrdered, getCardBySlug } from "@/lib/content";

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

  const relatedCards = lesson.related_cards
    .map((cardSlug) => getCardBySlug(cardSlug))
    .filter((card) => card !== undefined);

  return (
    <article className="flex flex-col gap-6">
      <h1 className="text-3xl font-bold">{lesson.title}</h1>
      <p className="text-sm text-muted">משך משוער: {lesson.duration_min} דקות</p>
      <div className="prose-tarot flex flex-col gap-4 leading-relaxed">
        <MDXContent code={lesson.mdx} />
      </div>
      {relatedCards.length > 0 && (
        <aside className="border-t border-border pt-4">
          <h2 className="mb-2 font-bold">קלפים קשורים</h2>
          <ul className="flex flex-wrap gap-3">
            {relatedCards.map((card) => (
              <li key={card.slug}>
                <Link href={`/cards/${card.slug}`} className="text-accent hover:underline">
                  {card.name_he} (<span className="ltr-isolate">{card.name_en}</span>)
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      )}
    </article>
  );
}
