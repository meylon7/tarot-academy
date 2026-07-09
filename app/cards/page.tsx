import type { Metadata } from "next";
import { getAllCards, cardImageAlt } from "@/lib/content";
import { CardGallery } from "@/components/CardGallery";

export const metadata: Metadata = {
  title: "גלריית הקלפים",
  description: "כל 78 קלפי הטארוט — ארקנה גדולה וקטנה, עם סינון וחיפוש",
};

export default function CardsPage() {
  const cards = getAllCards().map((card) => ({
    slug: card.slug,
    name_he: card.name_he,
    name_en: card.name_en,
    arcana: card.arcana,
    suit: card.suit,
    element: card.element,
    number: card.number,
    image: card.image,
    keywords_upright: card.keywords_upright,
    alt: cardImageAlt(card),
  }));

  return (
    <section className="flex flex-col gap-6">
      <h1 className="text-3xl font-bold">גלריית הקלפים</h1>
      <CardGallery cards={cards} />
    </section>
  );
}
