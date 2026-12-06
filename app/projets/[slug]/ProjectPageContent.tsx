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
   DESIGN TOKENS (locaux)
══════════════════════════════════════════════════════════════════ */
const ACCENT   = "var(--color-accent)";
const LABEL    = "var(--color-label)";
const LABEL2   = "var(--color-label-2)";
const LABEL3   = "var(--color-label-3)";
const FILL4    = "var(--color-fill-4)";
const SEP      = "var(--color-sep-opaque)";

/* ══════════════════════════════════════════════════════════════════
   SUB-COMPONENTS
══════════════════════════════════════════════════════════════════ */

/* Label gauche — titre de section, gras, title case */
function SLabel({ children }: { children: React.ReactNode }) {
  return (
    <p style={{ fontWeight: 700, fontSize: 15, color: LABEL, margin: 0, lineHeight: 1.3 }}>
      {children}
    </p>
  );
}

/* Badge numéroté accent */
function Badge({ n }: { n: string }) {
  return (
    <span style={{ fontWeight: 700, fontSize: 10, letterSpacing: "0.09em", textTransform: "uppercase", color: ACCENT }}>
      #{n}
    </span>
  );
}

/* Carte numérotée (Objectifs / Features / Résultats) */
function NCard({ n, dark = false }: { n: string; dark?: boolean }) {
  const bg   = dark ? LABEL : FILL4;
  const c1   = dark ? "rgba(255,255,255,0.45)" : ACCENT;
  const c2   = dark ? "#fff"                   : LABEL;
  const c3   = dark ? "rgba(255,255,255,0.65)" : LABEL2;
  return (
    <div style={{ background: bg, borderRadius: 8, padding: "14px 13px", display: "flex", flexDirection: "column", gap: 8, border: dark ? "none" : `1px solid ${SEP}` }}>
      <span style={{ fontWeight: 700, fontSize: 10, letterSpacing: "0.09em", textTransform: "uppercase", color: c1 }}>#{n}</span>
      <p style={{ fontWeight: 600, fontSize: 13, color: c2, margin: 0, lineHeight: 1.3 }}>—</p>
      <p style={{ fontSize: 12, color: c3, margin: 0, lineHeight: 1.6 }}>—</p>
    </div>
  );
}

/* Item numéroté vertical (Valeur stratégique / Apprentissages) */
function NItem({ n, last = false }: { n: string; last?: boolean }) {
  return (
    <div style={{ paddingBottom: last ? 0 : 16, marginBottom: last ? 0 : 16, borderBottom: last ? "none" : `1px solid ${SEP}` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 5 }}>
        <Badge n={n} />
        <p style={{ fontWeight: 600, fontSize: 13, color: LABEL, margin: 0 }}>—</p>
      </div>
      <p style={{ fontSize: 12, color: LABEL2, lineHeight: 1.65, margin: 0 }}>—</p>
    </div>
  );
}

/* Item de méthodologie (Recherche) */
function MItem({ label, last = false }: { label: string; last?: boolean }) {
  return (
    <div style={{ paddingBottom: last ? 0 : 12, marginBottom: last ? 0 : 12, borderBottom: last ? "none" : `1px solid ${SEP}` }}>
      <p style={{ fontWeight: 600, fontSize: 13, color: LABEL, margin: "0 0 4px" }}>{label}</p>
      <p style={{ fontSize: 12, color: LABEL2, lineHeight: 1.65, margin: 0 }}>—</p>
    </div>
  );
}

/* Bullet insight (→ texte) */
function Bullet({ text = "—" }: { text?: string }) {
  return (
    <div style={{ display: "flex", gap: 8, marginBottom: 7, alignItems: "flex-start" }}>
      <span style={{ color: ACCENT, fontSize: 12, lineHeight: 1.6, flexShrink: 0 }}>→</span>
      <p style={{ fontSize: 12, color: LABEL2, lineHeight: 1.6, margin: 0 }}>{text}</p>
    </div>
  );
}

/* Carte Persona */
function PCard({ name, role }: { name: string; role: string }) {
  return (
    <div style={{ background: FILL4, borderRadius: 10, padding: "16px 18px", border: `1px solid ${SEP}` }}>
      <p style={{ fontWeight: 600, fontSize: 13, color: LABEL, margin: "0 0 2px" }}>{name}</p>
      <p style={{ fontWeight: 500, fontSize: 11, color: ACCENT, letterSpacing: "0.07em", textTransform: "uppercase", margin: "0 0 10px" }}>{role}</p>
      <p style={{ fontSize: 12, color: LABEL2, lineHeight: 1.65, margin: 0 }}>—</p>
    </div>
  );
}

/* Texte corps */
function BodyText({ children = "—" }: { children?: React.ReactNode }) {
  return <p style={{ fontSize: 13, color: LABEL2, lineHeight: 1.75, margin: "0 0 10px" }}>{children}</p>;
}

/* ══════════════════════════════════════════════════════════════════
   MAIN COMPONENT
══════════════════════════════════════════════════════════════════ */
export default function ProjectPageContent({ slug }: { slug: string }) {
  const router = useRouter();
  const { lang } = useLang();
  const tLang   = lang === "en" ? "en" : "fr";

  const scrollRef = useRef<HTMLDivElement>(null);
  const [scrollPct, setScrollPct] = useState(0);

  const tileIdx = PROJECT_TILES.findIndex(t => t.slug === slug);
  const tile: Tile | undefined            = PROJECT_TILES[tileIdx];
  const content: ProjectContent | undefined = tile ? MODAL_CONTENT[tile.id]?.[tLang] : undefined;

  const hasPrev  = tileIdx > 0;
  const hasNext  = tileIdx < PROJECT_TILES.length - 1;
  const prevSlug = hasPrev ? PROJECT_TILES[tileIdx - 1].slug : null;
  const nextSlug = hasNext ? PROJECT_TILES[tileIdx + 1].slug : null;

  const projectType = TILE_TYPES[tile?.id ?? 0]?.[tLang] ?? "";
  const isEn        = lang === "en";

  function goBack() { setNavDir("left");  router.push("/"); }
  function goPrev() { if (!prevSlug) return; setNavDir("left");  router.push(`/projets/${prevSlug}`); }
  function goNext() { if (!nextSlug) return; setNavDir("right"); router.push(`/projets/${nextSlug}`); }

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.key === "Escape")      goBack();
      if (e.key === "ArrowLeft")   goPrev();
      if (e.key === "ArrowRight")  goNext();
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
        <p style={{ color: LABEL3, fontSize: 14 }}>Projet introuvable.</p>
      </div>
    );
  }

  /* ── Layout styles ───────────────────────────────────────── */
  const wrap: React.CSSProperties = {
    maxWidth: "var(--layout-xl)",
    margin: "0 auto",
    padding: "0 var(--sp-10)",
  };

  /* Section row : 120px label | 1fr contenu */
  const row: React.CSSProperties = {
    display: "grid",
    gridTemplateColumns: "120px 1fr",
    gap: 32,
    padding: "24px 0",
    borderTop: `1px solid ${SEP}`,
    alignItems: "start",
  };

  /* Methodologies list */
  const methods = isEn
    ? ["Benchmark Analysis", "User Flow", "Wireframing", "High-Fidelity Design", "User Testing"]
    : ["Analyse benchmark", "Parcours utilisateur", "Wireframing", "Design haute fidélité", "Tests utilisateurs"];

  return (
    <>
      {/* Barre de progression */}
      <div style={{ position: "fixed", top: 56, left: 0, right: 0, height: 2, zIndex: 200, background: SEP, pointerEvents: "none" }}>
        <div style={{ height: "100%", background: ACCENT, width: `${scrollPct * 100}%`, transition: "width 0.1s linear" }} />
      </div>

      <div
        ref={scrollRef}
        onScroll={handleScroll}
        data-page-root=""
        style={{ minHeight: "100dvh", background: "#fff", paddingBottom: 80 }}
      >
        <div style={{ ...wrap, paddingTop: 72 }}>

          {/* ── Nav top ─────────────────────────────────────── */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32 }}>
            <button onClick={goBack} style={{ display: "inline-flex", alignItems: "center", gap: 7, background: "none", border: "none", cursor: "pointer", padding: 0 }}>
              <svg width="16" height="16" viewBox="0 0 14 14" fill="none" stroke={LABEL} strokeWidth="2.2" strokeLinecap="round"><polyline points="9,2 4,7 9,12"/></svg>
              <span style={{ fontSize: 13, fontWeight: 500, color: LABEL }}>{isEn ? "Back" : "Retour"}</span>
            </button>
            <a href="mailto:vignaudanna87520@gmail.com" style={{ display: "inline-flex", alignItems: "center", gap: 6, border: `1px solid ${SEP}`, borderRadius: 20, padding: "6px 14px", textDecoration: "none" }}>
              <span style={{ fontSize: 13, fontWeight: 500, color: LABEL }}>{isEn ? "Get In Touch" : "Me contacter"} →</span>
            </a>
          </div>

          {/* ── HERO ─────────────────────────────────────────── */}
          <div style={{ display: "grid", gridTemplateColumns: tile.coverImage ? "1fr 380px" : "1fr", gap: 40, alignItems: "start", paddingBottom: 32, borderBottom: `1px solid ${SEP}` }}>

            {/* Gauche */}
            <div>
              {/* Category chip */}
              {tile.label && (
                <span style={{ display: "inline-block", fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: LABEL3, border: `1px solid ${SEP}`, borderRadius: 20, padding: "3px 10px", marginBottom: 14 }}>
                  {tile.label}
                </span>
              )}

              {/* Titre principal */}
              <h1 style={{ fontFamily: "'Clash Display', sans-serif", fontWeight: 700, fontSize: "clamp(28px, 3vw, 48px)", letterSpacing: "-0.04em", lineHeight: 1.08, color: LABEL, margin: "0 0 14px", maxWidth: 540 }}>
                {tile.title}
              </h1>

              {/* Chips rôle / type */}
              {projectType && (
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 16 }}>
                  {projectType.split("·").map((t, i) => (
                    <span key={i} style={{ fontSize: 11, fontWeight: 500, color: LABEL3, background: FILL4, border: `1px solid ${SEP}`, borderRadius: 20, padding: "2px 10px" }}>
                      {t.trim()}
                    </span>
                  ))}
                </div>
              )}

              {/* Description / badge */}
              {content.badge && (
                <p style={{ fontSize: 13, color: LABEL2, lineHeight: 1.75, margin: 0, maxWidth: 480 }}>
                  {content.badge}
                </p>
              )}
            </div>

            {/* Droite — mockup sticky */}
            {tile.coverImage && (
              <div style={{ position: "sticky", top: 80 }}>
                {tile.heroMockup ? (
                  <div style={{ borderRadius: "10px 10px 0 0", overflow: "hidden", boxShadow: "0 8px 48px rgba(0,0,0,0.12)" }}>
                    <div style={{ background: "#EBEBEB", padding: "8px 14px", display: "flex", alignItems: "center", gap: 6 }}>
                      {["#FF5F57", "#FFBD2E", "#28C840"].map(c => (
                        <div key={c} style={{ width: 10, height: 10, borderRadius: "50%", background: c }} />
                      ))}
                      <div style={{ flex: 1, background: "#fff", borderRadius: 4, padding: "3px 10px", marginLeft: 8 }}>
                        <span style={{ fontSize: 11, color: LABEL3 }}>{slug}.fr</span>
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
              01 · MISSION — 2 paragraphes
          ══════════════════════════════════════════════════════ */}
          <div style={row}>
            <SLabel>Mission</SLabel>
            <div>
              <BodyText />
              <BodyText />
            </div>
          </div>

          {/* ══════════════════════════════════════════════════════
              02 · OBJECTIFS — 4 cartes (1re sombre)
          ══════════════════════════════════════════════════════ */}
          <div style={row}>
            <SLabel>{isEn ? "Objectives" : "Objectifs"}</SLabel>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
              <NCard n="01" dark />
              <NCard n="02" />
              <NCard n="03" />
              <NCard n="04" />
            </div>
          </div>

          {/* ══════════════════════════════════════════════════════
              03 · VALEUR STRATÉGIQUE — 3 items numérotés
          ══════════════════════════════════════════════════════ */}
          <div style={row}>
            <SLabel>{isEn ? "Strategic Value" : "Valeur stratégique"}</SLabel>
            <div>
              <NItem n="01" />
              <NItem n="02" />
              <NItem n="03" last />
            </div>
          </div>

          {/* ══════════════════════════════════════════════════════
              04 · LE DÉFI — bloc texte dense
          ══════════════════════════════════════════════════════ */}
          <div style={row}>
            <SLabel>{isEn ? "The Challenge" : "Le défi"}</SLabel>
            <div>
              <BodyText />
              <BodyText />
              <BodyText />
            </div>
          </div>

          {/* ══════════════════════════════════════════════════════
              05 · RECHERCHE & EXPLORATION — méthodologies
          ══════════════════════════════════════════════════════ */}
          <div style={row}>
            <SLabel>{isEn ? "Research & Exploration" : "Recherche & Exploration"}</SLabel>
            <div>
              <p style={{ fontWeight: 700, fontSize: 10, letterSpacing: "0.09em", textTransform: "uppercase", color: LABEL3, margin: "0 0 14px" }}>
                {isEn ? "Methodologies" : "Méthodologies"}
              </p>
              {methods.map((m, i) => (
                <MItem key={m} label={m} last={i === methods.length - 1} />
              ))}
            </div>
          </div>

          {/* ══════════════════════════════════════════════════════
              06 · KEY INSIGHTS — 2 colonnes de bullets
          ══════════════════════════════════════════════════════ */}
          <div style={row}>
            <SLabel>{isEn ? "Key Insights" : "Insights clés"}</SLabel>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
              <div>
                <p style={{ fontWeight: 600, fontSize: 12, color: LABEL, margin: "0 0 10px" }}>
                  {isEn ? "User Needs Identified:" : "Besoins identifiés :"}
                </p>
                <Bullet /><Bullet /><Bullet /><Bullet />
              </div>
              <div>
                <p style={{ fontWeight: 600, fontSize: 12, color: LABEL, margin: "0 0 10px" }}>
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
            <SLabel>Personas</SLabel>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <PCard name={isEn ? "Persona A, 00" : "Persona A, 00"} role={isEn ? "Profile" : "Profil"} />
              <PCard name={isEn ? "Persona B, 00" : "Persona B, 00"} role={isEn ? "Profile" : "Profil"} />
            </div>
          </div>

          {/* ══════════════════════════════════════════════════════
              08 · FONCTIONNALITÉS CLÉS — 4 cartes
          ══════════════════════════════════════════════════════ */}
          <div style={row}>
            <SLabel>{isEn ? "Core Features" : "Fonctionnalités"}</SLabel>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
              <NCard n="01" /><NCard n="02" /><NCard n="03" /><NCard n="04" />
            </div>
          </div>

          {/* ══════════════════════════════════════════════════════
              09 · IMPLÉMENTATION TECHNIQUE — 3 paragraphes
          ══════════════════════════════════════════════════════ */}
          <div style={row}>
            <SLabel>{isEn ? "Technical\nImplementation" : "Implémentation\ntechnique"}</SLabel>
            <div>
              <BodyText /><BodyText /><BodyText />
            </div>
          </div>

          {/* ══════════════════════════════════════════════════════
              10 · DIRECTION DESIGN — 2 paragraphes
          ══════════════════════════════════════════════════════ */}
          <div style={row}>
            <SLabel>{isEn ? "Design Direction" : "Direction design"}</SLabel>
            <div>
              <BodyText /><BodyText />
            </div>
          </div>

          {/* ══════════════════════════════════════════════════════
              11 · RÉSULTATS — 4 cartes en ligne
          ══════════════════════════════════════════════════════ */}
          <div style={row}>
            <SLabel>{isEn ? "Outcomes" : "Résultats"}</SLabel>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
              <NCard n="01" /><NCard n="02" /><NCard n="03" /><NCard n="04" />
            </div>
          </div>

          {/* ══════════════════════════════════════════════════════
              12 · APPRENTISSAGES — 5 items numérotés
          ══════════════════════════════════════════════════════ */}
          <div style={row}>
            <SLabel>{isEn ? "My Learnings" : "Apprentissages"}</SLabel>
            <div>
              <NItem n="01" />
              <NItem n="02" />
              <NItem n="03" />
              <NItem n="04" />
              <NItem n="05" last />
            </div>
          </div>

          {/* ── Mockup final centré, légèrement incliné ──────── */}
          {tile.coverImage && (
            <div style={{ marginTop: 64, borderTop: `1px solid ${SEP}`, paddingTop: 64, display: "flex", justifyContent: "center" }}>
              <div style={{ maxWidth: 360, width: "100%", transform: "rotate(-3deg)", transformOrigin: "center bottom" }}>
                <div style={{ borderRadius: 20, overflow: "hidden", boxShadow: "0 40px 100px rgba(0,0,0,0.18)" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={tile.coverImage} alt={tile.title} style={{ width: "100%", height: "auto", display: "block" }} />
                </div>
              </div>
            </div>
          )}

        </div>

        {/* ── Prev / Next ─────────────────────────────────────── */}
        <div style={{ ...wrap, borderTop: `1px solid ${SEP}`, marginTop: 64 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "24px 0" }}>
            {hasPrev ? (
              <button onClick={goPrev} style={{ display: "flex", alignItems: "center", gap: 12, background: "none", border: "none", cursor: "pointer", padding: 0 }}>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke={LABEL} strokeWidth="2.2" strokeLinecap="round"><polyline points="9,2 4,7 9,12"/></svg>
                <div style={{ textAlign: "left" }}>
                  <p style={{ fontSize: 10, fontWeight: 600, color: LABEL3, letterSpacing: "0.08em", textTransform: "uppercase", margin: "0 0 2px" }}>{isEn ? "Previous" : "Précédent"}</p>
                  <p style={{ fontSize: 14, fontWeight: 600, color: LABEL, margin: 0 }}>{PROJECT_TILES[tileIdx - 1]?.title}</p>
                </div>
              </button>
            ) : <div />}

            {hasNext ? (
              <button onClick={goNext} style={{ display: "flex", alignItems: "center", gap: 12, background: "none", border: "none", cursor: "pointer", padding: 0 }}>
                <div style={{ textAlign: "right" }}>
                  <p style={{ fontSize: 10, fontWeight: 600, color: LABEL3, letterSpacing: "0.08em", textTransform: "uppercase", margin: "0 0 2px" }}>{isEn ? "Next" : "Suivant"}</p>
                  <p style={{ fontSize: 14, fontWeight: 600, color: LABEL, margin: 0 }}>{PROJECT_TILES[tileIdx + 1]?.title}</p>
                </div>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke={LABEL} strokeWidth="2.2" strokeLinecap="round"><polyline points="5,2 10,7 5,12"/></svg>
              </button>
            ) : <div />}
          </div>
        </div>

      </div>
    </>
  );
}
