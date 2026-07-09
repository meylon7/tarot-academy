import type { Metadata } from "next";
import Link from "next/link";
import { getAllSpreads } from "@/lib/content";

export const metadata: Metadata = {
  title: "פריסות",
  description: "פריסות טארוט קלאסיות עם הסבר ותרשים",
};

const DIFFICULTY_HE: Record<string, string> = {
  beginner: "מתחילים",
  intermediate: "בינוני",
  advanced: "מתקדם",
};

export default function SpreadsPage() {
  const spreads = getAllSpreads();
  return (
    <section className="flex flex-col gap-6">
      <h1 className="text-3xl font-bold">פריסות</h1>
      <ul className="flex flex-col gap-3">
        {spreads.map((spread) => (
          <li key={spread.slug}>
            <Link
              href={`/spreads/${spread.slug}`}
              className="flex items-baseline gap-3 rounded-lg border border-border p-4 hover:border-accent"
            >
              <span className="font-medium">{spread.title}</span>
              <span className="text-sm text-muted">{spread.positions.length} קלפים</span>
              <span className="mr-auto text-sm text-accent">
                {DIFFICULTY_HE[spread.difficulty]}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
