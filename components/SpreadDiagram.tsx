import type { SpreadFrontmatter } from "@/lib/schema";

type Props = {
  positions: SpreadFrontmatter["positions"];
  title: string;
};

// תרשים סטטי של מיקומי קלפים בפריסה — המחשה חזותית בלבד, לא אינטראקטיבי (SPEC §2.3)
export function SpreadDiagram({ positions, title }: Props) {
  const cardW = 12;
  const cardH = 20;
  return (
    <svg
      viewBox="0 0 100 100"
      role="img"
      aria-label={`תרשים מיקומי קלפים: ${title}`}
      className="w-full max-w-lg rounded-lg border border-border bg-white"
    >
      {positions.map((pos) => (
        <g key={pos.id}>
          <rect
            x={pos.x - cardW / 2}
            y={pos.y - cardH / 2}
            width={cardW}
            height={cardH}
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
            x={pos.x}
            y={pos.y + cardH / 2 + 6}
            textAnchor="middle"
            fontSize={4.2}
            fill="var(--foreground)"
          >
            {pos.label}
          </text>
        </g>
      ))}
    </svg>
  );
}
