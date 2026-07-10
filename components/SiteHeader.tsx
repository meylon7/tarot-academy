"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  { href: "/", label: "בית" },
  { href: "/learn", label: "לימוד" },
  { href: "/cards", label: "קלפים" },
  { href: "/spreads", label: "פריסות" },
  { href: "/glossary", label: "מילון" },
  { href: "/about", label: "אודות" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="border-b border-border">
      <nav
        aria-label="ניווט ראשי"
        className="flex flex-wrap items-center gap-1 py-4"
      >
        <Link href="/" className="ml-4 text-lg font-bold text-accent">
          Tarot Academy
        </Link>
        {NAV.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive(item.href) ? "page" : undefined}
            className={`rounded-lg px-3 py-1.5 text-sm font-medium ${
              isActive(item.href)
                ? "bg-accent-soft text-accent"
                : "text-muted hover:text-foreground"
            }`}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
