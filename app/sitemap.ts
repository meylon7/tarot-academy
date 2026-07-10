import type { MetadataRoute } from "next";
import { getAllCards, getAllSpreads, getLessonsOrdered } from "@/lib/content";
import { SITE_URL } from "@/lib/siteConfig";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = ["", "/learn", "/cards", "/spreads", "/glossary", "/about"];
  return [
    ...staticPages.map((path) => ({ url: `${SITE_URL}${path}` })),
    ...getLessonsOrdered().map((l) => ({ url: `${SITE_URL}/learn/${l.slug}` })),
    ...getAllCards().map((c) => ({ url: `${SITE_URL}/cards/${c.slug}` })),
    ...getAllSpreads().map((s) => ({ url: `${SITE_URL}/spreads/${s.slug}` })),
  ];
}
