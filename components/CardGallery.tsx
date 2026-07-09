"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  EMPTY_FILTER,
  filterCards,
  type CardFilter,
  type GalleryCard,
} from "@/lib/cardFilters";

type Props = {
  cards: (GalleryCard & { alt: string })[];
};

const ARCANA_OPTIONS = [
  { value: "all", label: "הכול" },
  { value: "major", label: "ארקנה גדולה" },
  { value: "minor", label: "ארקנה קטנה" },
] as const;

const SUIT_OPTIONS = [
  { value: "all", label: "כל החפיסות" },
  { value: "wands", label: "מטות" },
  { value: "cups", label: "גביעים" },
  { value: "swords", label: "חרבות" },
  { value: "pentacles", label: "מטבעות" },
] as const;

const ELEMENT_OPTIONS = [
  { value: "all", label: "כל היסודות" },
  { value: "fire", label: "אש" },
  { value: "water", label: "מים" },
  { value: "air", label: "אוויר" },
  { value: "earth", label: "אדמה" },
] as const;

export function CardGallery({ cards }: Props) {
  const [filter, setFilter] = useState<CardFilter>(EMPTY_FILTER);
  const visible = useMemo(() => filterCards(cards, filter), [cards, filter]);

  const selectClass =
    "rounded-lg border border-border bg-white px-3 py-2 text-sm focus:border-accent focus:outline-none";

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-3">
        <label className="sr-only" htmlFor="card-search">
          חיפוש קלף
        </label>
        <input
          id="card-search"
          type="search"
          placeholder="חיפוש לפי שם או מילת מפתח…"
          value={filter.query}
          onChange={(e) => setFilter({ ...filter, query: e.target.value })}
          className={`${selectClass} min-w-56 flex-1`}
        />
        <label className="sr-only" htmlFor="filter-arcana">
          סינון לפי ארקנה
        </label>
        <select
          id="filter-arcana"
          value={filter.arcana}
          onChange={(e) =>
            setFilter({ ...filter, arcana: e.target.value as CardFilter["arcana"] })
          }
          className={selectClass}
        >
          {ARCANA_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <label className="sr-only" htmlFor="filter-suit">
          סינון לפי חפיסה
        </label>
        <select
          id="filter-suit"
          value={filter.suit}
          onChange={(e) =>
            setFilter({ ...filter, suit: e.target.value as CardFilter["suit"] })
          }
          className={selectClass}
        >
          {SUIT_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <label className="sr-only" htmlFor="filter-element">
          סינון לפי יסוד
        </label>
        <select
          id="filter-element"
          value={filter.element}
          onChange={(e) =>
            setFilter({ ...filter, element: e.target.value as CardFilter["element"] })
          }
          className={selectClass}
        >
          {ELEMENT_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>

      <p className="text-sm text-muted" aria-live="polite">
        מציג {visible.length} מתוך {cards.length} קלפים
      </p>

      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {visible.map((card) => (
          <li key={card.slug}>
            <Link
              href={`/cards/${card.slug}`}
              className="flex flex-col items-center gap-2 rounded-lg border border-border p-3 hover:border-accent focus-visible:border-accent"
            >
              <Image
                src={card.image}
                alt={card.alt}
                width={150}
                height={260}
                className="rounded"
              />
              <span className="text-center text-sm font-medium">{card.name_he}</span>
              <span className="ltr-isolate text-center text-xs text-muted">
                {card.name_en}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
