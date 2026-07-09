import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "אודות",
  description: "על הפרויקט, מקורות ודיסקליימר",
};

export default function AboutPage() {
  return (
    <section className="flex flex-col gap-4">
      <h1 className="text-3xl font-bold">אודות</h1>
      <p>
        Tarot Academy הוא אתר לימוד פתוח לתחום הטארוט: היסטוריה, מבנה החפיסה,
        סימבוליקה של הקלפים ופריסות. האתר עוסק בטארוט כתופעה תרבותית והיסטורית
        וכשפה סימבולית — לא ככלי חיזוי.
      </p>
      <h2 className="text-xl font-bold">דיסקליימר</h2>
      <p>
        התוכן באתר נועד לצרכי לימוד ותרבות בלבד, ואינו תחליף לייעוץ מקצועי —
        רפואי, משפטי, נפשי או פיננסי.
      </p>
      <h2 className="text-xl font-bold">מקורות ותמונות</h2>
      <p>
        תמונות הקלפים מבוססות על חפיסת{" "}
        <span className="ltr-isolate">Rider–Waite–Smith</span> (1909), שאיוריה
        של פמלה קולמן סמית&apos; מצויים בנחלת הכלל.
      </p>
    </section>
  );
}
