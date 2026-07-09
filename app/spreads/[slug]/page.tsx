import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXContent } from "@content-collections/mdx/react";
import { getAllSpreads, getSpreadBySlug } from "@/lib/content";
import { SpreadDiagram } from "@/components/SpreadDiagram";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllSpreads().map((spread) => ({ slug: spread.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const spread = getSpreadBySlug(slug);
  return { title: spread?.title ?? "פריסה" };
}

export default async function SpreadPage({ params }: Props) {
  const { slug } = await params;
  const spread = getSpreadBySlug(slug);
  if (!spread) notFound();

  return (
    <article className="flex flex-col gap-6">
      <h1 className="text-3xl font-bold">{spread.title}</h1>
      <SpreadDiagram positions={spread.positions} title={spread.title} />
      <div className="prose-tarot flex flex-col gap-4 leading-relaxed">
        <MDXContent code={spread.mdx} />
      </div>
    </article>
  );
}
