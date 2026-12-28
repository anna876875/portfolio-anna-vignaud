import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PROJECT_TILES, MODAL_CONTENT, TILE_TYPES } from "@/lib/projects-data";
import ProjectPageContent from "./ProjectPageContent";
import { PortfolioHtmlPage, hasPortfolioHtml } from "./PortfolioHtmlPage";

function projectDesc(id: number, fallback: string): string {
  const body = MODAL_CONTENT[id]?.fr?.contextBody;
  if (!body) return fallback;
  if (body.length <= 155) return body;
  const cut = body.lastIndexOf(" ", 155);
  return body.slice(0, cut > 0 ? cut : 155) + "…";
}

export async function generateStaticParams() {
  return PROJECT_TILES.map(t => ({ slug: t.slug }));
}

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> }
): Promise<Metadata> {
  const { slug } = await params;
  const tile = PROJECT_TILES.find(t => t.slug === slug);
  if (!tile) return { title: "Projet introuvable" };

  const type = TILE_TYPES[tile.id]?.fr ?? tile.desc;
  const desc = projectDesc(tile.id, tile.desc);

  return {
    title: `${tile.title} — ${type} · Anna Vignaud`,
    description: desc,
    openGraph: { title: tile.title, description: desc, type: "website" },
  };
}

export default async function ProjectPage(
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const tile = PROJECT_TILES.find(t => t.slug === slug);
  if (!tile) notFound();

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://annavignaud.fr";
  const type    = TILE_TYPES[tile.id]?.fr ?? tile.desc;
  const desc    = projectDesc(tile.id, tile.desc);

  const schema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${baseUrl}/projets/${slug}/#work`,
    name: tile.title,
    description: desc,
    url: `${baseUrl}/projets/${slug}`,
    creator: { "@id": `${baseUrl}/#anna` },
    genre: "Portfolio Case Study",
    keywords: type,
    inLanguage: "fr-FR",
  };

  return (
    <>
      <script
        id={`schema-${slug}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      {hasPortfolioHtml(slug)
        ? <PortfolioHtmlPage slug={slug} />
        : <ProjectPageContent slug={slug} />}
    </>
  );
}
