import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "מילון מונחים",
  description: "מונחי יסוד בעולם הטארוט",
};

// TODO-CONTENT: מילון מלא ייבנה ב-M4 (SPEC §3.7)
export default function GlossaryPage() {
  return (
    <section className="flex flex-col gap-4">
      <h1 className="text-3xl font-bold">מילון מונחים</h1>
      <p className="text-muted">המילון המלא יתווסף בשלב ה-Polish (M4).</p>
    </section>
  );
}
