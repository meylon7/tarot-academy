import type { Metadata } from "next";
import { glossaryTerms } from "@/content/glossary";

export const metadata: Metadata = {
  title: "מילון מונחים",
  description: "מונחי יסוד בעולם הטארוט — מארקנה ועד ריידר–וייט–סמית'",
};

export default function GlossaryPage() {
  const sorted = [...glossaryTerms].sort((a, b) =>
    a.term.localeCompare(b.term, "he"),
  );

  const letters: { letter: string; terms: typeof sorted }[] = [];
  for (const entry of sorted) {
    const letter = entry.term[0];
    const group = letters.find((g) => g.letter === letter);
    if (group) group.terms.push(entry);
    else letters.push({ letter, terms: [entry] });
  }

  return (
    <section className="flex flex-col gap-6">
      <h1 className="text-3xl font-bold">מילון מונחים</h1>
      <nav aria-label="דילוג לאות" className="flex flex-wrap gap-2">
        {letters.map(({ letter }) => (
          <a
            key={letter}
            href={`#letter-${letter}`}
            className="rounded-lg border border-border px-3 py-1 font-bold text-accent hover:border-accent"
          >
            {letter}
          </a>
        ))}
      </nav>
      {letters.map(({ letter, terms }) => (
        <section key={letter} className="flex flex-col gap-3">
          <h2
            id={`letter-${letter}`}
            className="scroll-mt-4 border-b border-border pb-1 text-2xl font-bold text-accent"
          >
            {letter}
          </h2>
          <dl className="flex flex-col gap-4">
            {terms.map((entry) => (
              <div key={entry.term}>
                <dt className="font-bold">
                  {entry.term}
                  {entry.termEn && (
                    <span className="ltr-isolate mr-2 text-sm font-normal text-muted">
                      {entry.termEn}
                    </span>
                  )}
                </dt>
                <dd className="text-muted">{entry.definition}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </section>
  );
}
