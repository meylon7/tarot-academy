import type { CardFrontmatter } from "./schema";

// לוגיקת סינון/חיפוש טהורה לגלריית הקלפים — מופרדת מהרכיב כדי לאפשר unit tests

export type GalleryCard = Pick<
  CardFrontmatter,
  | "slug"
  | "name_he"
  | "name_en"
  | "arcana"
  | "suit"
  | "element"
  | "number"
  | "image"
  | "keywords_upright"
>;

export type CardFilter = {
  arcana: "all" | "major" | "minor";
  suit: "all" | NonNullable<CardFrontmatter["suit"]>;
  element: "all" | CardFrontmatter["element"];
  query: string;
};

export const EMPTY_FILTER: CardFilter = {
  arcana: "all",
  suit: "all",
  element: "all",
  query: "",
};

export function filterCards<T extends GalleryCard>(
  cards: T[],
  filter: CardFilter,
): T[] {
  const query = filter.query.trim().toLowerCase();
  return cards.filter((card) => {
    if (filter.arcana !== "all" && card.arcana !== filter.arcana) return false;
    if (filter.suit !== "all" && card.suit !== filter.suit) return false;
    if (filter.element !== "all" && card.element !== filter.element) return false;
    if (query) {
      const haystack = [
        card.name_he,
        card.name_en.toLowerCase(),
        ...card.keywords_upright,
      ].join(" ");
      if (!haystack.toLowerCase().includes(query)) return false;
    }
    return true;
  });
}
