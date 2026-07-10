import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { MDXContent } from "@content-collections/mdx/react";
import {
  getAllCards,
  getAllSpreads,
  getCardBySlug,
  cardImageAlt,
  suitLabelHe,
} from "@/lib/content";
import { CardTabs } from "@/components/CardTabs";
import Link from "next/link";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllCards().map((card) => ({ slug: card.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const card = getCardBySlug(slug);
  return { title: card ? `${card.name_he} — ${card.name_en}` : "קלף" };
}

const ELEMENT_HE: Record<string, string> = {
  fire: "אש",
  water: "מים",
  air: "אוויר",
  earth: "אדמה",
};

export default async function CardPage({ params }: Props) {
  const { slug } = await params;
  const card = getCardBySlug(slug);
  if (!card) notFound();

  const spreads = getAllSpreads();

  const tabs = [
    {
      id: "upright",
      label: "זקיפה",
      content: (
        <ul className="flex flex-wrap gap-2">
          {card.keywords_upright.map((kw) => (
            <li
              key={kw}
              className="rounded-full bg-accent-soft px-3 py-1 text-sm text-accent"
            >
              {kw}
            </li>
          ))}
        </ul>
      ),
    },
    {
      id: "reversed",
      label: "היפוך",
      content: (
        <ul className="flex flex-wrap gap-2">
          {card.keywords_reversed.map((kw) => (
            <li
              key={kw}
              className="rounded-full border border-border px-3 py-1 text-sm text-muted"
            >
              {kw}
            </li>
          ))}
        </ul>
      ),
    },
    {
      id: "symbolism",
      label: "סימבוליקה",
      content: (
        <div className="prose-tarot flex flex-col gap-4 leading-relaxed">
          <MDXContent code={card.mdx} />
        </div>
      ),
    },
    {
      id: "correspondences",
      label: "נומרולוגיה ואסטרולוגיה",
      content: (
        <dl className="grid max-w-md grid-cols-2 gap-x-8 gap-y-2">
          <dt className="font-bold">מספר</dt>
          <dd>{card.number}</dd>
          <dt className="font-bold">יסוד</dt>
          <dd>{ELEMENT_HE[card.element]}</dd>
          <dt className="font-bold">אסטרולוגיה</dt>
          <dd>{card.astrology}</dd>
        </dl>
      ),
    },
  ];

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
      <div className="flex min-w-0 flex-1 flex-col gap-4">
        <h1 className="text-3xl font-bold">
          {card.name_he}{" "}
          <span className="ltr-isolate text-xl font-normal text-muted">
            {card.name_en}
          </span>
        </h1>
        <p className="text-sm text-muted">
          {card.arcana === "major"
            ? `ארקנה גדולה · קלף ${card.number}`
            : `ארקנה קטנה · ${suitLabelHe(card.suit)}`}
        </p>
        <CardTabs tabs={tabs} />
        <aside className="border-t border-border pt-4">
          <h2 className="mb-2 font-bold">מופיע בפריסות</h2>
          <ul className="flex flex-wrap gap-3">
            {spreads.map((spread) => (
              <li key={spread.slug}>
                <Link
                  href={`/spreads/${spread.slug}`}
                  className="text-accent underline hover:opacity-80"
                >
                  {spread.title}
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </article>
  );
}
