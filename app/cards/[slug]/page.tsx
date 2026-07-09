import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { MDXContent } from "@content-collections/mdx/react";
import { getAllCards, getCardBySlug, cardImageAlt, suitLabelHe } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllCards().map((card) => ({ slug: card.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const card = getCardBySlug(slug);
  return { title: card ? `${card.name_he} — ${card.name_en}` : "קלף" };
}

export default async function CardPage({ params }: Props) {
  const { slug } = await params;
  const card = getCardBySlug(slug);
  if (!card) notFound();

  return (
    <article className="flex flex-col gap-8 md:flex-row">
      <div className="shrink-0">
        <Image
          src={card.image}
          alt={cardImageAlt(card)}
          width={300}
          height={520}
          className="rounded-lg border border-border"
          priority
        />
      </div>
      <div className="flex flex-col gap-4">
        <h1 className="text-3xl font-bold">
          {card.name_he} <span className="ltr-isolate text-muted">{card.name_en}</span>
        </h1>
        <dl className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm">
          <dt className="font-bold">ארקנה</dt>
          <dd>{card.arcana === "major" ? "גדולה" : `קטנה — ${suitLabelHe(card.suit)}`}</dd>
          <dt className="font-bold">מספר</dt>
          <dd>{card.number}</dd>
          <dt className="font-bold">יסוד</dt>
          <dd className="ltr-isolate">{card.element}</dd>
          <dt className="font-bold">אסטרולוגיה</dt>
          <dd className="ltr-isolate">{card.astrology}</dd>
        </dl>
        <section>
          <h2 className="font-bold">מילות מפתח — זקיפה</h2>
          <p>{card.keywords_upright.join(" · ")}</p>
        </section>
        <section>
          <h2 className="font-bold">מילות מפתח — היפוך</h2>
          <p>{card.keywords_reversed.join(" · ")}</p>
        </section>
        <div className="prose-tarot flex flex-col gap-4 leading-relaxed">
          <MDXContent code={card.mdx} />
        </div>
      </div>
    </article>
  );
}
