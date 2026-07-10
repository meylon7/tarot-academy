import Link from "next/link";
import Image from "next/image";
import { getCardBySlug, cardImageAlt } from "@/lib/content";

const PREVIEW_SLUGS = ["the-fool", "the-star", "wheel-of-fortune", "queen-of-cups"];

const BENEFITS = [
  {
    title: "מהיסטוריה, לא ממיסטיקה",
    text: "לומדים את הטארוט כמסורת חזותית-תרבותית בת 600 שנה — מהמשחק האיטלקי ועד ריידר–וייט–סמית'.",
  },
  {
    title: "שיטה, לא שינון",
    text: "78 קלפים נלמדים דרך נוסחה פשוטה: יסוד + מספר + סיפור. עם מפת לימוד מסודרת ומעקב התקדמות.",
  },
  {
    title: "שפה סימבולית, לא ניבוי",
    text: "בלי הבטחות לחיזוי עתידות — קריאת קלפים ככלי חשיבה, התבוננות ושפה של דימויים.",
  },
];

export default function HomePage() {
  const previewCards = PREVIEW_SLUGS.map((slug) => getCardBySlug(slug)).filter(
    (card) => card !== undefined,
  );

  return (
    <div className="flex flex-col gap-16 py-8">
      <section className="flex flex-col items-center gap-6 text-center">
        <h1 className="text-4xl font-bold">לומדים טארוט, מאפס</h1>
        <p className="max-w-xl text-lg text-muted">
          קורס פתוח ומובנה: היסטוריה, מבנה החפיסה, הסימבוליקה של 78 הקלפים
          ופריסות בסיסיות — בשפה חינוכית, בלי הבטחות לחיזוי עתידות.
        </p>
        <div className="flex gap-4">
          <Link
            href="/learn"
            className="rounded-lg bg-accent px-6 py-3 font-medium text-white hover:opacity-90"
          >
            התחל ללמוד
          </Link>
          <Link
            href="/cards"
            className="rounded-lg border border-accent px-6 py-3 font-medium text-accent hover:bg-accent-soft"
          >
            גלריית הקלפים
          </Link>
        </div>
      </section>

      <section aria-label="למה ללמוד כאן" className="grid gap-6 md:grid-cols-3">
        {BENEFITS.map((benefit) => (
          <div
            key={benefit.title}
            className="flex flex-col gap-2 rounded-lg border border-border p-6"
          >
            <h2 className="font-bold text-accent">{benefit.title}</h2>
            <p className="text-sm leading-relaxed text-muted">{benefit.text}</p>
          </div>
        ))}
      </section>

      <section className="flex flex-col items-center gap-6">
        <h2 className="text-2xl font-bold">הצצה לחפיסה</h2>
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {previewCards.map((card) => (
            <li key={card.slug} className="flip-card">
              <Link href={`/cards/${card.slug}`} className="block">
                <div className="flip-inner">
                  <Image
                    src={card.image}
                    alt={cardImageAlt(card)}
                    width={180}
                    height={310}
                    className="flip-face rounded-lg border border-border"
                  />
                  <div className="flip-back flex flex-col items-center justify-center gap-2 rounded-lg bg-accent p-4 text-center text-white">
                    <span className="font-bold">{card.name_he}</span>
                    <span className="ltr-isolate text-sm opacity-80">
                      {card.name_en}
                    </span>
                    <span className="text-sm">
                      {card.keywords_upright.slice(0, 2).join(" · ")}
                    </span>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/cards" className="text-accent underline hover:opacity-80">
          לכל 78 הקלפים ←
        </Link>
      </section>
    </div>
  );
}
