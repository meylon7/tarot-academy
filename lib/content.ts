import {
  allCards,
  allLessons,
  allSpreads,
  type Card,
  type Lesson,
  type Spread,
} from "content-collections";

export type { Card, Lesson, Spread };

export function getAllCards(): Card[] {
  return [...allCards].sort((a, b) => {
    if (a.arcana !== b.arcana) return a.arcana === "major" ? -1 : 1;
    if (a.suit !== b.suit) return (a.suit ?? "").localeCompare(b.suit ?? "");
    return a.number - b.number;
  });
}

export function getCardBySlug(slug: string): Card | undefined {
  return allCards.find((card) => card.slug === slug);
}

export function getLessonsOrdered(): Lesson[] {
  return [...allLessons].sort((a, b) => a.order - b.order);
}

export function getLessonBySlug(slug: string): Lesson | undefined {
  return allLessons.find((lesson) => lesson.slug === slug);
}

export function getAllSpreads(): Spread[] {
  return [...allSpreads].sort((a, b) => a.positions.length - b.positions.length);
}

export function getSpreadBySlug(slug: string): Spread | undefined {
  return allSpreads.find((spread) => spread.slug === slug);
}

/** alt-text אחיד ומשמעותי לתמונת קלף — נגזר מה-frontmatter (חובת נגישות, CLAUDE.md) */
export function cardImageAlt(card: Card): string {
  const arcanaLabel =
    card.arcana === "major" ? "ארקנה גדולה" : `ארקנה קטנה, ${suitLabelHe(card.suit)}`;
  return `${card.name_en} — ${card.name_he}, קלף ${card.number}, ${arcanaLabel}`;
}

export function suitLabelHe(suit: Card["suit"]): string {
  switch (suit) {
    case "wands":
      return "מטות";
    case "cups":
      return "גביעים";
    case "swords":
      return "חרבות";
    case "pentacles":
      return "מטבעות";
    default:
      return "";
  }
}
