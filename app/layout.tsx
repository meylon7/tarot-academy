import type { Metadata } from "next";
import { Heebo } from "next/font/google";
import "./globals.css";

const heebo = Heebo({
  variable: "--font-heebo",
  subsets: ["hebrew", "latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Tarot Academy — לימוד טארוט מאפס",
    template: "%s | Tarot Academy",
  },
  description:
    "אתר לימוד טארוט: היסטוריה, מבנה החפיסה, משמעויות 78 הקלפים ופריסות. לצרכי לימוד ותרבות בלבד.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="he" dir="rtl">
      <body className={`${heebo.variable} antialiased`}>
        <div className="mx-auto flex min-h-screen max-w-5xl flex-col px-4">
          <main className="flex-1 py-8">{children}</main>
          <footer className="border-t border-border py-6 text-sm text-muted">
            התוכן באתר נועד לצרכי לימוד ותרבות בלבד, ואינו תחליף לייעוץ מקצועי
            (רפואי, משפטי, נפשי או פיננסי).
          </footer>
        </div>
      </body>
    </html>
  );
}
