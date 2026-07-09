import Link from "next/link";

export default function HomePage() {
  return (
    <section className="flex flex-col items-center gap-6 py-16 text-center">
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
  );
}
