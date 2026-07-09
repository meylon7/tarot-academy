import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { getAllCards, cardImageAlt } from "@/lib/content";

export const metadata: Metadata = {
  title: "גלריית הקלפים",
  description: "כל 78 קלפי הטארוט — ארקנה גדולה וקטנה",
};

export default function CardsPage() {
  const cards = getAllCards();
  return (
    <section className="flex flex-col gap-6">
      <h1 className="text-3xl font-bold">גלריית הקלפים</h1>
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {cards.map((card) => (
          <li key={card.slug}>
            <Link
              href={`/cards/${card.slug}`}
              className="flex flex-col items-center gap-2 rounded-lg border border-border p-3 hover:border-accent"
            >
              <Image
                src={card.image}
                alt={cardImageAlt(card)}
                width={150}
                height={260}
                className="rounded"
              />
              <span className="text-center text-sm font-medium">{card.name_he}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
