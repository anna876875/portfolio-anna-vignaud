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

  /* ── Shared styles ───────────────────────────────────────── */
  const container: React.CSSProperties = {
    maxWidth: "var(--layout-xl)",
    margin: "0 auto",
    padding: "0 var(--sp-10)",
  };

  const row: React.CSSProperties = {
    display: "grid",
    gridTemplateColumns: "160px 1fr",
    gap: "var(--sp-10)",
    padding: "var(--sp-8) 0",
    borderTop: "1px solid var(--color-sep-opaque)",
  };

  const labelCol: React.CSSProperties = { paddingTop: 2 };

  const tagStyle: React.CSSProperties = {
    display: "block",
    fontFamily: "Inter, sans-serif",
    fontWeight: 700,
    fontSize: 10,
    letterSpacing: "0.09em",
    textTransform: "uppercase",
    color: "var(--color-accent)",
    marginBottom: 6,
  };

  const sep = "1px solid var(--color-sep-opaque)";

  /* ── Label helper ─────────────────────────────────────────── */
  function Label({ t }: { t: string }) {
    return (
      <p className="hig-caption2" style={{ fontWeight: 600, letterSpacing: "0.07em", textTransform: "uppercase", color: "var(--color-label-3)", margin: 0, lineHeight: 1.4 }}>
        {t}
      </p>
    );
  }

  /* ── Placeholder text ─────────────────────────────────────── */
  function Ph({ lines = 1 }: { lines?: number }) {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        {Array.from({ length: lines }).map((_, i) => (
          <div key={i} style={{ height: 14, borderRadius: 3, background: "var(--color-fill-3)", width: i === lines - 1 && lines > 1 ? "65%" : "100%" }} />
        ))}
      </div>
    );
  }

  /* ── Numbered card (Objectives / Features / Outcomes) ──────── */
  function NumCard({ n, dark = false }: { n: string; dark?: boolean }) {
    return (
      <div style={{ padding: "14px 14px", background: dark ? "var(--color-label)" : "var(--color-fill-4)", borderRadius: 8, border: dark ? "none" : `1px solid var(--color-sep-opaque)`, display: "flex", flexDirection: "column", gap: 8 }}>
        <span style={{ ...tagStyle, color: dark ? "rgba(255,255,255,0.45)" : "var(--color-accent)" }}>#{n}</span>
        <div style={{ height: 12, borderRadius: 3, background: dark ? "rgba(255,255,255,0.18)" : "var(--color-fill-3)", width: "80%" }} />
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          <div style={{ height: 10, borderRadius: 3, background: dark ? "rgba(255,255,255,0.1)" : "var(--color-fill-3)", width: "100%" }} />
          <div style={{ height: 10, borderRadius: 3, background: dark ? "rgba(255,255,255,0.1)" : "var(--color-fill-3)", width: "75%" }} />
        </div>
      </div>
    );
  }

  /* ── Numbered item (Strategic Value / Learnings) ──────────── */
  function NumItem({ n, last = false }: { n: string; last?: boolean }) {
    return (
      <div style={{ paddingBottom: last ? 0 : 16, marginBottom: last ? 0 : 16, borderBottom: last ? "none" : sep }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
          <span style={tagStyle}>#{n}</span>
          <div style={{ height: 12, borderRadius: 3, background: "var(--color-fill-3)", width: 160 }} />
        </div>
        <Ph lines={2} />
      </div>
    );
  }

  /* ── Methodology item ─────────────────────────────────────── */
  function MethodItem({ label, last = false }: { label: string; last?: boolean }) {
    return (
      <div style={{ paddingBottom: last ? 0 : 12, marginBottom: last ? 0 : 12, borderBottom: last ? "none" : sep }}>
        <p className="hig-footnote" style={{ fontWeight: 600, color: "var(--color-label)", margin: "0 0 4px" }}>{label}</p>
        <Ph lines={2} />
      </div>
    );
  }

  /* ── Insight bullet ───────────────────────────────────────── */
  function Bullet() {
    return (
      <div style={{ display: "flex", gap: 8, marginBottom: 8, alignItems: "flex-start" }}>
        <span style={{ color: "var(--color-accent)", fontSize: 12, lineHeight: 1.6, flexShrink: 0 }}>→</span>
        <div style={{ height: 11, borderRadius: 3, background: "var(--color-fill-3)", width: "85%", marginTop: 2 }} />
      </div>
    );
  }

  /* ── Persona card ─────────────────────────────────────────── */
  function PersonaCard({ nameLabel }: { nameLabel: string }) {
    return (
      <div style={{ background: "var(--color-fill-4)", borderRadius: 10, padding: "16px 18px", border: sep }}>
        <p className="hig-footnote" style={{ fontWeight: 600, color: "var(--color-label)", margin: "0 0 3px" }}>{nameLabel}</p>
        <span style={{ ...tagStyle, marginBottom: 10 }}>—</span>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <Ph lines={3} />
        </div>
      </div>
    );
  }

  const isEn = lang === "en";

  const methodologies = isEn
    ? ["Benchmark Analysis", "User Flow", "Wireframing", "High-Fidelity Design", "User Testing"]
    : ["Analyse benchmark", "Parcours utilisateur", "Wireframing", "Design haute fidélité", "Tests utilisateurs"];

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

          {/* ── Nav top ────────────────────────────────────────── */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "var(--sp-8)" }}>
            <button onClick={goBack} style={{ display: "inline-flex", alignItems: "center", gap: 7, background: "none", border: "none", cursor: "pointer", padding: 0 }}>
              <svg width="16" height="16" viewBox="0 0 14 14" fill="none" stroke="var(--color-label)" strokeWidth="2.2" strokeLinecap="round"><polyline points="9,2 4,7 9,12"/></svg>
              <span className="hig-footnote" style={{ color: "var(--color-label)", fontWeight: 500 }}>{isEn ? "Back" : "Retour"}</span>
            </button>
            <a href="mailto:vignaudanna87520@gmail.com" style={{ display: "inline-flex", alignItems: "center", gap: 6, border: sep, borderRadius: 20, padding: "6px 14px", textDecoration: "none" }}>
              <span className="hig-footnote" style={{ color: "var(--color-label)", fontWeight: 500 }}>{isEn ? "Get In Touch" : "Me contacter"} →</span>
            </a>
          </div>

          {/* ── Hero — titre gauche + mockup droite ──────────── */}
          <div style={{ display: "grid", gridTemplateColumns: tile.coverImage ? "1fr 400px" : "1fr", gap: "var(--sp-10)", alignItems: "start", paddingBottom: "var(--sp-8)", borderBottom: sep }}>

            <div>
              {tile.label && (
                <span className="hig-caption2" style={{ display: "inline-block", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--color-label)", border: sep, borderRadius: 20, padding: "3px 10px", marginBottom: "var(--sp-4)" }}>
                  {tile.label}
                </span>
              )}

              <h1 style={{ fontFamily: "'Clash Display', sans-serif", fontWeight: 700, fontSize: "clamp(32px, 3.5vw, 52px)", letterSpacing: "-0.04em", lineHeight: 1.08, color: "var(--color-label)", margin: "0 0 var(--sp-4)", maxWidth: 560 }}>
                {tile.title}
              </h1>

              {projectType && (
                <p className="hig-caption2" style={{ color: "var(--color-label-3)", letterSpacing: "0.07em", textTransform: "uppercase", margin: "0 0 var(--sp-5)" }}>
                  {projectType}
                </p>
              )}

              {content.badge && (
                <p className="hig-body" style={{ color: "var(--color-label-2)", lineHeight: 1.75, margin: 0, maxWidth: 480 }}>
                  {content.badge}
                </p>
              )}
            </div>

            {tile.coverImage && (
              <div style={{ position: "sticky", top: 80 }}>
                {tile.heroMockup ? (
                  <div style={{ borderRadius: "10px 10px 0 0", overflow: "hidden", boxShadow: "0 8px 48px rgba(0,0,0,0.12)" }}>
                    <div style={{ background: "#EBEBEB", padding: "8px 14px", display: "flex", alignItems: "center", gap: 6 }}>
                      {["#FF5F57", "#FFBD2E", "#28C840"].map(c => <div key={c} style={{ width: 10, height: 10, borderRadius: "50%", background: c }} />)}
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

          {/* ══════════════════════════════════════════════════════
              01 · MISSION — texte
          ══════════════════════════════════════════════════════ */}
          <div style={row}>
            <div style={labelCol}><Label t="Mission" /></div>
            <div><Ph lines={4} /></div>
          </div>

          {/* ══════════════════════════════════════════════════════
              02 · OBJECTIFS — grille 4 cartes numérotées
          ══════════════════════════════════════════════════════ */}
          <div style={row}>
            <div style={labelCol}><Label t={isEn ? "Objectives" : "Objectifs"} /></div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 8 }}>
              <NumCard n="01" dark />
              <NumCard n="02" />
              <NumCard n="03" />
              <NumCard n="04" />
            </div>
          </div>

          {/* ══════════════════════════════════════════════════════
              03 · VALEUR STRATÉGIQUE — 3 items numérotés
          ══════════════════════════════════════════════════════ */}
          <div style={row}>
            <div style={labelCol}><Label t={isEn ? "Strategic Value" : "Valeur stratégique"} /></div>
            <div>
              <NumItem n="01" />
              <NumItem n="02" />
              <NumItem n="03" last />
            </div>
          </div>

          {/* ══════════════════════════════════════════════════════
              04 · LE DÉFI — bloc texte
          ══════════════════════════════════════════════════════ */}
          <div style={row}>
            <div style={labelCol}><Label t={isEn ? "The Challenge" : "Le défi"} /></div>
            <div><Ph lines={5} /></div>
          </div>

          {/* ══════════════════════════════════════════════════════
              05 · RECHERCHE & EXPLORATION — méthodologies empilées
          ══════════════════════════════════════════════════════ */}
          <div style={row}>
            <div style={labelCol}><Label t={isEn ? "Research & Exploration" : "Recherche & Exploration"} /></div>
            <div>
              <p className="hig-caption2" style={{ fontWeight: 700, letterSpacing: "0.07em", textTransform: "uppercase", color: "var(--color-label-3)", margin: "0 0 14px" }}>
                {isEn ? "Methodologies" : "Méthodologies"}
              </p>
              {methodologies.map((m, i) => (
                <MethodItem key={m} label={m} last={i === methodologies.length - 1} />
              ))}
            </div>
          </div>

          {/* ══════════════════════════════════════════════════════
              06 · INSIGHTS CLÉS — 2 colonnes de bullets
          ══════════════════════════════════════════════════════ */}
          <div style={row}>
            <div style={labelCol}><Label t={isEn ? "Key Insights" : "Insights clés"} /></div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
              <div>
                <p className="hig-footnote" style={{ fontWeight: 600, color: "var(--color-label)", margin: "0 0 10px" }}>
                  {isEn ? "User Needs Identified:" : "Besoins identifiés :"}
                </p>
                <Bullet /><Bullet /><Bullet /><Bullet />
              </div>
              <div>
                <p className="hig-footnote" style={{ fontWeight: 600, color: "var(--color-label)", margin: "0 0 10px" }}>
                  {isEn ? "Design Opportunities:" : "Opportunités design :"}
                </p>
                <Bullet /><Bullet /><Bullet /><Bullet />
              </div>
            </div>
          </div>

          {/* ══════════════════════════════════════════════════════
              07 · PERSONAS — 2 cartes côte à côte
          ══════════════════════════════════════════════════════ */}
          <div style={row}>
            <div style={labelCol}><Label t="Personas" /></div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <PersonaCard nameLabel={isEn ? "Persona A" : "Persona A"} />
              <PersonaCard nameLabel={isEn ? "Persona B" : "Persona B"} />
            </div>
          </div>

          {/* ══════════════════════════════════════════════════════
              08 · FONCTIONNALITÉS — grille 4 cartes
          ══════════════════════════════════════════════════════ */}
          <div style={row}>
            <div style={labelCol}><Label t={isEn ? "Core Features" : "Fonctionnalités"} /></div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 8 }}>
              <NumCard n="01" /><NumCard n="02" /><NumCard n="03" /><NumCard n="04" />
            </div>
          </div>

          {/* ══════════════════════════════════════════════════════
              09 · IMPLÉMENTATION TECHNIQUE — 3 paragraphes
          ══════════════════════════════════════════════════════ */}
          <div style={row}>
            <div style={labelCol}><Label t={isEn ? "Technical Implementation" : "Implémentation technique"} /></div>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <Ph lines={3} />
              <Ph lines={3} />
              <Ph lines={2} />
            </div>
          </div>

          {/* ══════════════════════════════════════════════════════
              10 · DIRECTION DESIGN — 2 paragraphes
          ══════════════════════════════════════════════════════ */}
          <div style={row}>
            <div style={labelCol}><Label t={isEn ? "Design Direction" : "Direction design"} /></div>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <Ph lines={3} />
              <Ph lines={2} />
            </div>
          </div>

          {/* ══════════════════════════════════════════════════════
              11 · RÉSULTATS — grille 2×2 de cartes
          ══════════════════════════════════════════════════════ */}
          <div style={row}>
            <div style={labelCol}><Label t={isEn ? "Outcomes" : "Résultats"} /></div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              <NumCard n="01" /><NumCard n="02" /><NumCard n="03" /><NumCard n="04" />
            </div>
          </div>

          {/* ══════════════════════════════════════════════════════
              12 · APPRENTISSAGES — 5 items numérotés
          ══════════════════════════════════════════════════════ */}
          <div style={row}>
            <div style={labelCol}><Label t={isEn ? "My Learnings" : "Apprentissages"} /></div>
            <div>
              <NumItem n="01" />
              <NumItem n="02" />
              <NumItem n="03" />
              <NumItem n="04" />
              <NumItem n="05" last />
            </div>
          </div>

          {/* ── Mockup final ───────────────────────────────────── */}
          {tile.coverImage && (
            <div style={{ marginTop: "var(--sp-16)", borderTop: sep, paddingTop: "var(--sp-16)", display: "flex", justifyContent: "center" }}>
              <div style={{ maxWidth: 400, width: "100%" }}>
                <div style={{ borderRadius: 20, overflow: "hidden", boxShadow: "0 32px 80px rgba(0,0,0,0.14)", transform: "rotate(-2deg)" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={tile.coverImage} alt={tile.title} style={{ width: "100%", height: "auto", display: "block" }} />
                </div>
              </div>
            </div>
          )}

        </div>

        {/* ── Prev / Next ─────────────────────────────────────── */}
        <div style={{ ...container, borderTop: sep, marginTop: "var(--sp-16)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "var(--sp-8) 0" }}>
            {hasPrev ? (
              <button onClick={goPrev} style={{ display: "flex", alignItems: "center", gap: 12, background: "none", border: "none", cursor: "pointer", padding: 0 }}>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="var(--color-label)" strokeWidth="2.2" strokeLinecap="round"><polyline points="9,2 4,7 9,12"/></svg>
                <div style={{ textAlign: "left" }}>
                  <p className="hig-caption2" style={{ color: "var(--color-label-3)", margin: "0 0 2px", letterSpacing: "0.07em", textTransform: "uppercase" }}>{isEn ? "Previous" : "Précédent"}</p>
                  <p className="hig-subhead" style={{ fontWeight: 600, color: "var(--color-label)", margin: 0 }}>{PROJECT_TILES[tileIdx - 1]?.title}</p>
                </div>
              </button>
            ) : <div />}

            {hasNext ? (
              <button onClick={goNext} style={{ display: "flex", alignItems: "center", gap: 12, background: "none", border: "none", cursor: "pointer", padding: 0 }}>
                <div style={{ textAlign: "right" }}>
                  <p className="hig-caption2" style={{ color: "var(--color-label-3)", margin: "0 0 2px", letterSpacing: "0.07em", textTransform: "uppercase" }}>{isEn ? "Next" : "Suivant"}</p>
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
