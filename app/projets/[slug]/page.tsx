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
    alternates: { canonical: `/projets/${slug}` },
    openGraph: { title: tile.title, description: desc, type: "website" },
    twitter: { card: "summary_large_image", title: tile.title, description: desc },
  };
}

export default async function ProjectPage(
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const tile = PROJECT_TILES.find(t => t.slug === slug);
  if (!tile) notFound();

  if (tile.maintenance) {
    return (
      <main style={{ minHeight: "100vh", display: "flex", flexDirection: "column", background: "#171717", color: "#fff" }}>
        <div style={{ padding: "72px 2rem 0" }}>
          <a href="/" style={{ display: "inline-flex", alignItems: "center", gap: 8, textDecoration: "none" }}>
            <span style={{ width: 28, height: 28, border: "1px solid rgba(255,255,255,0.2)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="12" height="12" viewBox="0 0 14 14" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="2.2" strokeLinecap="round"><polyline points="9,2 4,7 9,12"/></svg>
            </span>
            <span style={{ fontFamily: "var(--font-inter, sans-serif)", fontSize: 13, fontWeight: 500, color: "rgba(255,255,255,0.7)" }}>Retour</span>
          </a>
        </div>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "1.5rem", padding: "2rem", textAlign: "center" }}>
          <p style={{ fontFamily: "var(--font-caveat, cursive)", fontSize: "clamp(1.5rem, 4vw, 2.5rem)", color: "#C43D20", letterSpacing: "0.01em" }}>
            En cours de maintenance
          </p>
          <h1 style={{ fontFamily: "var(--font-clash, sans-serif)", fontSize: "clamp(2rem, 6vw, 4rem)", fontWeight: 600, letterSpacing: "-0.03em", margin: 0 }}>
            {tile.title}
          </h1>
          <p style={{ fontFamily: "var(--font-inter, sans-serif)", fontSize: "1rem", color: "rgba(255,255,255,0.5)", maxWidth: "36ch", lineHeight: 1.6 }}>
            Ce projet est en cours de préparation. Revenez bientôt pour découvrir le case study complet.
          </p>
        </div>
      </main>
    );
  }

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
