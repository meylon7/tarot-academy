import type { SpreadFrontmatter } from "./schema";

// גיאומטריית תרשים הפריסה — פונקציות טהורות, מכוסות ב-unit tests

export const CARD_W = 12;
export const CARD_H = 20;
export const LABEL_OFFSET = 6;
export const VIEWBOX = 100;

export type SpreadPosition = SpreadFrontmatter["positions"][number];

export type CardRect = {
  x: number;
  y: number;
  width: number;
  height: number;
  labelX: number;
  labelY: number;
};

/** ממיר מרכז מיקום (x/y באחוזים) למלבן הקלף ולנקודת התווית */
export function cardRect(pos: Pick<SpreadPosition, "x" | "y">): CardRect {
  return {
    x: pos.x - CARD_W / 2,
    y: pos.y - CARD_H / 2,
    width: CARD_W,
    height: CARD_H,
    labelX: pos.x,
    labelY: pos.y + CARD_H / 2 + LABEL_OFFSET,
  };
}

/** בודק שכל המלבנים והתוויות נכנסים ב-viewBox — רשת ביטחון לתוכן חדש */
export function positionsFitViewBox(
  positions: Pick<SpreadPosition, "x" | "y">[],
): boolean {
  return positions.every((pos) => {
    const rect = cardRect(pos);
    return (
      rect.x >= 0 &&
      rect.y >= 0 &&
      rect.x + rect.width <= VIEWBOX &&
      rect.labelY <= VIEWBOX
    );
  });
}
