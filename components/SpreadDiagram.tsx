import type { SpreadFrontmatter } from "@/lib/schema";
import { cardRect } from "@/lib/spreadGeometry";

type Props = {
  positions: SpreadFrontmatter["positions"];
  title: string;
};

// תרשים סטטי של מיקומי קלפים בפריסה — המחשה חזותית בלבד, לא אינטראקטיבי (SPEC §2.3).
// ה-SVG מוסתר מקוראי מסך; רשימת המיקומים המלאה מוצגת להם כטקסט.
export function SpreadDiagram({ positions, title }: Props) {
  return (
    <figure className="flex flex-col gap-2">
      <svg
        viewBox="0 0 100 100"
        aria-hidden="true"
        className="w-full max-w-lg rounded-lg border border-border bg-white"
      >
        {positions.map((pos) => {
          const rect = cardRect(pos);
          return (
            <g key={pos.id} data-position={pos.id}>
              <rect
                x={rect.x}
                y={rect.y}
                width={rect.width}
                height={rect.height}
                rx={1.5}
                fill="var(--accent-soft)"
                stroke="var(--accent)"
                strokeWidth={0.6}
              />
              <text
                x={pos.x}
                y={pos.y + 1}
                textAnchor="middle"
                fontSize={5}
                fill="var(--accent)"
                fontWeight="bold"
              >
                {pos.id}
              </text>
              <text
                x={rect.labelX}
                y={rect.labelY}
                textAnchor="middle"
                fontSize={4.2}
                fill="var(--foreground)"
              >
                {pos.label}
              </text>
            </g>
          );
        })}
      </svg>
      <figcaption className="sr-only">
        תרשים מיקומי קלפים בפריסה: {title}.
      </figcaption>
      <ol className="sr-only">
        {positions.map((pos) => (
          <li key={pos.id}>
            מיקום {pos.id}: {pos.label}
          </li>
        ))}
      </ol>
      <p className="text-sm text-muted">
        {positions.length === 1
          ? "קלף אחד"
          : `${positions.length} קלפים — המספרים בתרשים מציינים את סדר ההנחה`}
      </p>
    </figure>
  );
}
