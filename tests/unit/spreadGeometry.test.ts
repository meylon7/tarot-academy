import { describe, expect, it } from "vitest";
import {
  cardRect,
  positionsFitViewBox,
  CARD_W,
  CARD_H,
} from "@/lib/spreadGeometry";

describe("cardRect", () => {
  it("ממרכז את המלבן סביב הנקודה", () => {
    const rect = cardRect({ x: 50, y: 50 });
    expect(rect).toMatchObject({
      x: 50 - CARD_W / 2,
      y: 50 - CARD_H / 2,
      width: CARD_W,
      height: CARD_H,
    });
  });

  it("ממקם את התווית מתחת לקלף", () => {
    const rect = cardRect({ x: 50, y: 50 });
    expect(rect.labelX).toBe(50);
    expect(rect.labelY).toBeGreaterThan(rect.y + rect.height);
  });
});

describe("positionsFitViewBox", () => {
  it("מאשר פריסות שנכנסות בגבולות", () => {
    // הקצוות בפועל מהתוכן: פרסה (x=10, x=90) וצלב קלטי (y=16, y=82)
    expect(
      positionsFitViewBox([
        { x: 10, y: 70 },
        { x: 90, y: 70 },
        { x: 84, y: 16 },
        { x: 84, y: 82 },
      ]),
    ).toBe(true);
  });

  it("דוחה קלף שגולש משמאל", () => {
    expect(positionsFitViewBox([{ x: 4, y: 50 }])).toBe(false);
  });

  it("דוחה קלף שהתווית שלו גולשת מלמטה", () => {
    expect(positionsFitViewBox([{ x: 50, y: 90 }])).toBe(false);
  });
});
