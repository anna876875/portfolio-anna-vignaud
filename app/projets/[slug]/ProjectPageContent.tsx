"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useLang } from "@/components/ui/LanguageContext";
import { setNavDir } from "@/components/ui/navDir";
import {
  PROJECT_TILES,
  MODAL_CONTENT,
  TILE_TYPES,
  type Tile,
  type ProjectContent,
} from "@/lib/projects-data";

/* ══════════════════════════════════════════════════════════════════
   TEMPLATE SECTIONS — structure uniforme pour tous les projets
══════════════════════════════════════════════════════════════════ */
const TEMPLATE_SECTIONS_FR = ["Contexte", "Enjeux", "Processus", "Résultats", "Rétro"];
const TEMPLATE_SECTIONS_EN = ["Context", "Challenges", "Process", "Results", "Retrospective"];

/* ══════════════════════════════════════════════════════════════════
   MAIN COMPONENT
══════════════════════════════════════════════════════════════════ */
export default function ProjectPageContent({ slug }: { slug: string }) {
  const router = useRouter();
  const { lang } = useLang();
  const tLang = lang === "en" ? "en" : "fr";

  const scrollRef = useRef<HTMLDivElement>(null);
  const [scrollPct, setScrollPct] = useState(0);

  const tileIdx = PROJECT_TILES.findIndex(t => t.slug === slug);
  const tile: Tile | undefined = PROJECT_TILES[tileIdx];
  const content: ProjectContent | undefined = tile ? MODAL_CONTENT[tile.id]?.[tLang] : undefined;

  const hasPrev = tileIdx > 0;
  const hasNext = tileIdx < PROJECT_TILES.length - 1;
  const prevSlug = hasPrev ? PROJECT_TILES[tileIdx - 1].slug : null;
  const nextSlug = hasNext ? PROJECT_TILES[tileIdx + 1].slug : null;

  const projectType = TILE_TYPES[tile?.id ?? 0]?.[tLang] ?? "";
  const templateSections = lang === "en" ? TEMPLATE_SECTIONS_EN : TEMPLATE_SECTIONS_FR;

  function goBack() { setNavDir("left"); router.push("/"); }
  function goPrev() { if (!prevSlug) return; setNavDir("left"); router.push(`/projets/${prevSlug}`); }
  function goNext() { if (!nextSlug) return; setNavDir("right"); router.push(`/projets/${nextSlug}`); }

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.key === "Escape") goBack();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tileIdx, prevSlug, nextSlug]);

  function handleScroll() {
    const el = scrollRef.current;
    if (!el) return;
    const max = el.scrollHeight - el.clientHeight;
    setScrollPct(max > 0 ? el.scrollTop / max : 0);
  }

  if (!tile || !content) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="hig-body" style={{ color: "var(--color-label-3)" }}>Projet introuvable.</p>
      </div>
    );
  }

  /* Shared container style */
  const container: React.CSSProperties = {
    maxWidth: "var(--layout-xl)",
    margin: "0 auto",
    padding: "0 var(--sp-10)",
  };

  /* Two-column section row */
  const sectionRow: React.CSSProperties = {
    display: "grid",
    gridTemplateColumns: "160px 1fr",
    gap: "var(--sp-10)",
    padding: "var(--sp-8) 0",
    borderTop: "1px solid var(--color-sep-opaque)",
  };

  return (
    <>
      {/* Progress bar */}
      <div style={{ position: "fixed", top: 56, left: 0, right: 0, height: 2, zIndex: 200, background: "var(--color-sep-opaque)", pointerEvents: "none" }}>
        <div style={{ height: "100%", background: "var(--color-accent)", width: `${scrollPct * 100}%`, transition: "width 0.1s linear" }} />
      </div>

      <div
        ref={scrollRef}
        onScroll={handleScroll}
        data-page-root=""
        style={{ minHeight: "100dvh", background: "#fff", paddingBottom: "var(--sp-20)" }}
      >
        <div style={{ ...container, paddingTop: 72 }}>

          {/* ── Nav top ──────────────────────────────────────────── */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "var(--sp-8)" }}>
            <button
              onClick={goBack}
              style={{ display: "inline-flex", alignItems: "center", gap: 7, background: "none", border: "none", cursor: "pointer", padding: 0 }}
            >
              <svg width="16" height="16" viewBox="0 0 14 14" fill="none" stroke="var(--color-label)" strokeWidth="2.2" strokeLinecap="round"><polyline points="9,2 4,7 9,12"/></svg>
              <span className="hig-footnote" style={{ color: "var(--color-label)", fontWeight: 500 }}>
                {lang === "en" ? "Back" : "Retour"}
              </span>
            </button>
            <a
              href="mailto:vignaudanna87520@gmail.com"
              style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "none", border: "1px solid var(--color-sep-opaque)", borderRadius: 20, padding: "6px 14px", textDecoration: "none", cursor: "pointer" }}
            >
              <span className="hig-footnote" style={{ color: "var(--color-label)", fontWeight: 500 }}>
                {lang === "en" ? "Get In Touch" : "Me contacter"} →
              </span>
            </a>
          </div>

          {/* ── Hero — titre gauche, mockup droite ───────────────── */}
          <div style={{ display: "grid", gridTemplateColumns: tile.coverImage ? "1fr 400px" : "1fr", gap: "var(--sp-10)", alignItems: "start", paddingBottom: "var(--sp-8)", borderBottom: "1px solid var(--color-sep-opaque)" }}>

            {/* Gauche : catégorie + titre + type + badge */}
            <div>
              {tile.label && (
                <span className="hig-caption2" style={{ display: "inline-block", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--color-label)", border: "1px solid var(--color-sep-opaque)", borderRadius: 20, padding: "3px 10px", marginBottom: "var(--sp-4)" }}>
                  {tile.label}
                </span>
              )}

              <h1
                data-tweak-id={`${slug}-title`}
                style={{ fontFamily: "'Clash Display', sans-serif", fontWeight: 700, fontSize: "clamp(32px, 3.5vw, 52px)", letterSpacing: "-0.04em", lineHeight: 1.08, color: "var(--color-label)", margin: "0 0 var(--sp-4)", maxWidth: 560 }}
              >
                {tile.title}
              </h1>

              {projectType && (
                <p className="hig-caption2" style={{ color: "var(--color-label-3)", letterSpacing: "0.07em", textTransform: "uppercase", margin: "0 0 var(--sp-5)" }}>
                  {projectType}
                </p>
              )}

              {content.badge && (
                <p
                  data-tweak-id={`${slug}-badge`}
                  className="hig-body"
                  style={{ color: "var(--color-label-2)", lineHeight: 1.75, margin: 0, maxWidth: 480 }}
                >
                  {content.badge}
                </p>
              )}
            </div>

            {/* Droite : mockup */}
            {tile.coverImage && (
              <div style={{ position: "sticky", top: 80 }}>
                {tile.heroMockup ? (
                  <div style={{ borderRadius: "10px 10px 0 0", overflow: "hidden", boxShadow: "0 8px 48px rgba(0,0,0,0.12)" }}>
                    <div style={{ background: "#EBEBEB", padding: "8px 14px", display: "flex", alignItems: "center", gap: 6 }}>
                      {["#FF5F57","#FFBD2E","#28C840"].map(c => <div key={c} style={{ width: 10, height: 10, borderRadius: "50%", background: c }} />)}
                      <div style={{ flex: 1, background: "#fff", borderRadius: 4, padding: "3px 10px", marginLeft: 8 }}>
                        <span className="hig-caption2" style={{ color: "var(--color-label-3)" }}>{slug}.fr</span>
                      </div>
                    </div>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={tile.coverImage} alt={tile.title} style={{ width: "100%", height: "auto", display: "block" }} />
                  </div>
                ) : (
                  <div style={{ borderRadius: 12, overflow: "hidden" }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={tile.coverImage} alt={tile.title} style={{ width: "100%", height: "auto", display: "block" }} />
                  </div>
                )}
              </div>
            )}
          </div>

          {/* ── Template — 5 sections identiques pour tous les projets ── */}
          {templateSections.map((label, si) => (
            <div key={si} style={sectionRow}>
              <div style={{ paddingTop: 2 }}>
                <p className="hig-caption2" style={{ fontWeight: 600, letterSpacing: "0.07em", textTransform: "uppercase", color: "var(--color-label-3)", margin: 0 }}>
                  {String(si + 1).padStart(2, "0")} · {label}
                </p>
              </div>
              <div style={{ minHeight: 48 }} />
            </div>
          ))}

        </div>

        {/* ── Prev / Next ──────────────────────────────────────── */}
        <div style={{ ...container, borderTop: "1px solid var(--color-sep-opaque)", marginTop: "var(--sp-16)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "var(--sp-8) 0" }}>
            {hasPrev ? (
              <button onClick={goPrev} style={{ display: "flex", alignItems: "center", gap: 12, background: "none", border: "none", cursor: "pointer", padding: 0 }}>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="var(--color-label)" strokeWidth="2.2" strokeLinecap="round"><polyline points="9,2 4,7 9,12"/></svg>
                <div style={{ textAlign: "left" }}>
                  <p className="hig-caption2" style={{ color: "var(--color-label-3)", margin: "0 0 2px", letterSpacing: "0.07em", textTransform: "uppercase" }}>
                    {lang === "en" ? "Previous" : "Précédent"}
                  </p>
                  <p className="hig-subhead" style={{ fontWeight: 600, color: "var(--color-label)", margin: 0 }}>{PROJECT_TILES[tileIdx - 1]?.title}</p>
                </div>
              </button>
            ) : <div />}

            {hasNext ? (
              <button onClick={goNext} style={{ display: "flex", alignItems: "center", gap: 12, background: "none", border: "none", cursor: "pointer", padding: 0 }}>
                <div style={{ textAlign: "right" }}>
                  <p className="hig-caption2" style={{ color: "var(--color-label-3)", margin: "0 0 2px", letterSpacing: "0.07em", textTransform: "uppercase" }}>
                    {lang === "en" ? "Next" : "Suivant"}
                  </p>
                  <p className="hig-subhead" style={{ fontWeight: 600, color: "var(--color-label)", margin: 0 }}>{PROJECT_TILES[tileIdx + 1]?.title}</p>
                </div>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="var(--color-label)" strokeWidth="2.2" strokeLinecap="round"><polyline points="5,2 10,7 5,12"/></svg>
              </button>
            ) : <div />}
          </div>
        </div>

      </div>
    </>
  );
}
