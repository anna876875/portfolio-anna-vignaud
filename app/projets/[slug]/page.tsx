import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PROJECT_TILES, MODAL_CONTENT, TILE_TYPES } from "@/lib/projects-data";
import ProjectPageContent from "./ProjectPageContent";

export async function generateStaticParams() {
  return PROJECT_TILES.map(t => ({ slug: t.slug }));
}

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> }
): Promise<Metadata> {
  const { slug } = await params;
  const tile = PROJECT_TILES.find(t => t.slug === slug);
  if (!tile) return { title: "Projet introuvable" };

  const content = MODAL_CONTENT[tile.id]?.fr;
  const type    = TILE_TYPES[tile.id]?.fr ?? tile.desc;

  return {
    title: `${tile.title} — ${type} · Anna Vignaud`,
    description: content?.contextBody?.slice(0, 155) ?? tile.desc,
    openGraph: {
      title: tile.title,
      description: content?.contextBody?.slice(0, 155) ?? tile.desc,
      type: "article",
    },
  };
}

export default async function ProjectPage(
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const tile = PROJECT_TILES.find(t => t.slug === slug);
  if (!tile) notFound();

  return <ProjectPageContent slug={slug} />;
}
