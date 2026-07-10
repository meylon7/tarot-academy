import type { Metadata } from "next";
import Link from "next/link";
import { Heebo } from "next/font/google";
import { SiteHeader } from "@/components/SiteHeader";
import { SITE_URL } from "@/lib/siteConfig";
import "./globals.css";

const heebo = Heebo({
  variable: "--font-heebo",
  subsets: ["hebrew", "latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Tarot Academy — לימוד טארוט מאפס",
    template: "%s | Tarot Academy",
  },
  description:
    "אתר לימוד טארוט: היסטוריה, מבנה החפיסה, משמעויות 78 הקלפים ופריסות. לצרכי לימוד ותרבות בלבד.",
  openGraph: {
    siteName: "Tarot Academy",
    locale: "he_IL",
    type: "website",
  },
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
          <SiteHeader />
          <main className="flex-1 py-8">{children}</main>
          <footer className="flex flex-col gap-2 border-t border-border py-6 text-sm text-muted">
            <p>
              התוכן באתר נועד לצרכי לימוד ותרבות בלבד, ואינו תחליף לייעוץ מקצועי
              (רפואי, משפטי, נפשי או פיננסי).
            </p>
            <p>
              תמונות הקלפים: חפיסת{" "}
              <span className="ltr-isolate">Rider–Waite–Smith</span> (1909),
              נחלת הכלל ·{" "}
              <Link href="/about" className="text-accent underline hover:opacity-80">
                אודות
              </Link>
            </p>
          </footer>
        </div>
      </body>
    </html>
  );
}
