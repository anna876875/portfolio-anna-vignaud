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
import { CASE_CONTENT } from "@/lib/case-content";

/* ─── Faux texte ─────────────────────────────────────── */
const LP_XS  = "Lorem ipsum dolor sit amet consectetur.";
const LP_S   = "Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor.";
const LP_M   = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam quis nostrud exercitation.";
const LP_L   = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.";

/* ─── Design tokens ──────────────────────────────────── */
const A  = "var(--color-accent)";
const L  = "var(--color-label)";
const L2 = "var(--color-label-2)";
const L3 = "var(--color-label-3)";
const F4 = "var(--color-fill-4)";
const F3 = "var(--color-fill-3)";
const S  = "1px solid var(--color-sep-opaque)";

/* ══════════════════════════════════════════════════════
   SUB-COMPONENTS
══════════════════════════════════════════════════════ */

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p style={{ fontWeight: 700, fontSize: 14, color: L, margin: 0, lineHeight: 1.4 }}>
      {children}
    </p>
  );
}

/* Puce numérotée accent */
function Tag({ n }: { n: string }) {
  return (
    <span style={{ fontWeight: 700, fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase", color: A }}>
      #{n}
    </span>
  );
}

/* Carte Objectifs — avec badge numéroté */
function Card({ n, title, desc, dark = false }: { n: string; title: string; desc: string; dark?: boolean }) {
  return (
    <div style={{
      background: dark ? "#171717" : "#f5f5f5",
      borderRadius: 8,
      padding: "14px 13px",
      display: "flex",
      flexDirection: "column",
      gap: 7,
    }}>
      <span style={{ fontWeight: 700, fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase", color: dark ? "rgba(255,255,255,0.4)" : A }}>
        #{n}
      </span>
      <p style={{ fontWeight: 600, fontSize: 12, color: dark ? "#fff" : L, margin: 0, lineHeight: 1.3 }}>{title}</p>
      <p style={{ fontSize: 11, color: dark ? "rgba(255,255,255,0.65)" : L2, margin: 0, lineHeight: 1.6 }}>{desc}</p>
    </div>
  );
}

/* Carte simple — sans badge (Features / Outcomes) */
function PlainCard({ title, desc }: { title: string; desc: string }) {
  return (
    <div style={{ background: "#f5f5f5", borderRadius: 8, padding: "14px 13px", display: "flex", flexDirection: "column", gap: 6 }}>
      <p style={{ fontWeight: 600, fontSize: 12, color: L, margin: 0, lineHeight: 1.3 }}>{title}</p>
      <p style={{ fontSize: 11, color: L2, margin: 0, lineHeight: 1.6 }}>{desc}</p>
    </div>
  );
}

/* Item numéroté (Strategic Value / Learnings) — badge | titre + description */
function NumItem({ n, title, desc, last = false }: { n: string; title: string; desc: string; last?: boolean }) {
  return (
    <div style={{ paddingBottom: last ? 0 : 18, marginBottom: last ? 0 : 18 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
        <Tag n={n} />
        <span style={{ fontSize: 11, letterSpacing: "0.06em", textTransform: "uppercase", color: L3 }}>|</span>
        <p style={{ fontWeight: 600, fontSize: 13, color: L, margin: 0, lineHeight: 1.3 }}>{title}</p>
      </div>
      <p style={{ fontSize: 12, color: L2, lineHeight: 1.65, margin: 0 }}>{desc}</p>
    </div>
  );
}

/* Item de méthodologie — fond gris clair (comme dans le PDF) */
function MethodItem({ title, desc, last = false }: { title: string; desc: string; last?: boolean }) {
  return (
    <div style={{ background: "#f5f5f5", borderRadius: 6, padding: "10px 14px", marginBottom: last ? 0 : 6 }}>
      <p style={{ fontWeight: 600, fontSize: 12, color: L, margin: "0 0 3px" }}>{title}</p>
      <p style={{ fontSize: 11, color: L2, lineHeight: 1.65, margin: 0 }}>{desc}</p>
    </div>
  );
}

/* Bullet insight — texte simple sans puce */
function Bullet({ text }: { text: string }) {
  return (
    <p style={{ fontSize: 12, color: L2, lineHeight: 1.65, margin: "0 0 6px" }}>{text}</p>
  );
}

/* Carte Persona — fond blanc, très léger */
function PersonaCard({ name, role, desc }: { name: string; role: string; desc: string }) {
  return (
    <div style={{ background: "#f9f9f9", borderRadius: 10, padding: "16px 18px" }}>
      <p style={{ fontWeight: 600, fontSize: 13, color: L, margin: "0 0 2px" }}>{name}</p>
      <p style={{ fontSize: 11, fontWeight: 500, color: L3, margin: "0 0 12px" }}>{role}</p>
      <p style={{ fontSize: 12, color: L2, lineHeight: 1.65, margin: 0 }}>{desc}</p>
    </div>
  );
}

/* Placeholder image (rectangle gris, ratio téléphone) */
function ImgPlaceholder({ h = 300, label = "" }: { h?: number; label?: string }) {
  return (
    <div style={{
      width: "100%",
      height: h,
      background: F3,
      borderRadius: 10,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}>
      {label && <span style={{ fontSize: 11, color: L3 }}>{label}</span>}
    </div>
  );
}

/* ══════════════════════════════════════════════════════
   MAIN COMPONENT
══════════════════════════════════════════════════════ */
export default function ProjectPageContent({ slug }: { slug: string }) {
  const router = useRouter();
  const { lang } = useLang();
  const tLang = lang === "en" ? "en" : "fr";

  const scrollRef = useRef<HTMLDivElement>(null);
  const [scrollPct, setScrollPct] = useState(0);

  const tileIdx = PROJECT_TILES.findIndex(t => t.slug === slug);
  const tile: Tile | undefined             = PROJECT_TILES[tileIdx];
  const content: ProjectContent | undefined = tile ? MODAL_CONTENT[tile.id]?.[tLang] : undefined;

  const hasPrev  = tileIdx > 0;
  const hasNext  = tileIdx < PROJECT_TILES.length - 1;
  const prevSlug = hasPrev ? PROJECT_TILES[tileIdx - 1].slug : null;
  const nextSlug = hasNext ? PROJECT_TILES[tileIdx + 1].slug : null;
  const projectType = TILE_TYPES[tile?.id ?? 0]?.[tLang] ?? "";
  const isEn = lang === "en";

  function goBack() { setNavDir("left");  router.push("/"); }
  function goPrev() { if (!prevSlug) return; setNavDir("left");  router.push(`/projets/${prevSlug}`); }
  function goNext() { if (!nextSlug) return; setNavDir("right"); router.push(`/projets/${nextSlug}`); }

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.key === "Escape")     goBack();
      if (e.key === "ArrowLeft")  goPrev();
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
        <p style={{ fontSize: 14, color: L3 }}>Projet introuvable.</p>
      </div>
    );
  }

  const wrap: React.CSSProperties = { maxWidth: 1200, margin: "0 auto", padding: "0 48px" };

  /* Layout deux colonnes : 140px label | 1fr contenu */
  const row: React.CSSProperties = {
    display: "grid",
    gridTemplateColumns: "140px 1fr",
    gap: 32,
    padding: "20px 0",
    alignItems: "start",
  };

  /* ─── Contenu projet (spécifique ou lorem ipsum) ─────── */
  const cc = CASE_CONTENT[tile.id]?.[tLang] ?? {};

  const heroParagraphs    = cc.heroParagraphs    ?? [LP_M, LP_M, LP_S];
  const missionParagraphs = cc.missionParagraphs ?? [LP_L, LP_M];

  const objectives = cc.objectives ?? [
    { n: "01", title: isEn ? "Simplify User Growth Monitoring" : "Simplifier le suivi utilisateur", desc: LP_S, dark: true },
    { n: "02", title: isEn ? "Centralize Core Information"     : "Centraliser l'information clé",   desc: LP_S },
    { n: "03", title: isEn ? "Create a Reassuring Experience"  : "Créer une expérience rassurante", desc: LP_S },
    { n: "04", title: isEn ? "Support Between Sessions"        : "Accompagner entre les sessions",  desc: LP_S },
  ];

  const strategicValues = cc.strategicValues ?? [
    { n: "01", title: isEn ? "Reduce Information Loss"      : "Réduire la perte d'information",  desc: LP_M },
    { n: "02", title: isEn ? "Improve Shared Follow Up"     : "Améliorer le suivi partagé",       desc: LP_M },
    { n: "03", title: isEn ? "Build Full Trust Through UX"  : "Créer de la confiance par l'UX",  desc: LP_M },
  ];

  const challengeParagraphs = cc.challengeParagraphs ?? [LP_L, LP_M, LP_S];

  const methodologies = cc.methodologies ?? [
    { title: isEn ? "Benchmark Analysis"    : "Analyse benchmark",        desc: LP_S },
    { title: isEn ? "User Flow"             : "Parcours utilisateur",      desc: LP_S },
    { title: isEn ? "Wireframing"           : "Wireframing",               desc: LP_S },
    { title: isEn ? "High-Fidelity Design"  : "Design haute fidélité",     desc: LP_S },
    { title: isEn ? "User Testing"          : "Tests utilisateurs",        desc: LP_S },
  ];

  const userNeeds          = cc.insightNeeds          ?? [LP_XS, LP_XS, LP_XS, LP_XS];
  const designOpportunities = cc.insightOpportunities ?? [LP_XS, LP_XS, LP_XS, LP_XS];

  const personas = cc.personas ?? [
    { name: isEn ? "Persona A, 29" : "Persona A, 29", role: isEn ? "Primary User Profile"    : "Profil utilisateur principal",   desc: LP_M },
    { name: isEn ? "Persona B, 34" : "Persona B, 34", role: isEn ? "Secondary User Profile"  : "Profil utilisateur secondaire",  desc: LP_M },
  ];

  const features = cc.features ?? [
    { title: isEn ? "User Profile"          : "Profil utilisateur",        desc: LP_S },
    { title: isEn ? "Data Tracking"         : "Suivi des données",          desc: LP_S },
    { title: isEn ? "Medical Notes"         : "Notes médicales",            desc: LP_S },
    { title: isEn ? "Appointment Reminder"  : "Rappel de rendez-vous",      desc: LP_S },
  ];

  const screenshots         = cc.screenshots         ?? [];
  const technicalParagraphs = cc.technicalParagraphs ?? [LP_M, LP_M, LP_S];
  const designParagraphs    = cc.designParagraphs    ?? [LP_M, LP_S];

  const outcomes = cc.outcomes ?? [
    { title: isEn ? "Functional Application"   : "Application fonctionnelle", desc: LP_S },
    { title: isEn ? "Simplified Follow Up"     : "Suivi simplifié",           desc: LP_S },
    { title: isEn ? "Reassuring Experience"    : "Expérience rassurante",     desc: LP_S },
    { title: isEn ? "Stronger Product Thinking": "Vision produit renforcée",  desc: LP_S },
  ];

  const learnings = cc.learnings ?? [
    { n: "01", title: isEn ? "Trust is a Core Part of UX"             : "La confiance est au cœur de l'UX",           desc: LP_M },
    { n: "02", title: isEn ? "Navigation Must Feel Effortless"        : "La navigation doit être fluide",              desc: LP_M },
    { n: "03", title: isEn ? "Design Makes Information Approachable"  : "Le design rend l'info accessible",            desc: LP_M },
    { n: "04", title: isEn ? "Building Changed the Way I Designed"    : "Construire a changé ma façon de designer",   desc: LP_M },
    { n: "05", title: isEn ? "A Product Requires Vision and Execution": "Un produit demande vision et exécution",      desc: LP_M },
  ];

  return (
    <>
      {/* Barre de progression */}
      <div style={{ position: "fixed", top: 56, left: 0, right: 0, height: 2, zIndex: 200, background: F3, pointerEvents: "none" }}>
        <div style={{ height: "100%", background: A, width: `${scrollPct * 100}%`, transition: "width 0.1s linear" }} />
      </div>

      <div
        ref={scrollRef}
        data-page-root=""
        onScroll={handleScroll}
        style={{ minHeight: "100dvh", background: "#fff", paddingBottom: 80 }}
      >
        <div style={{ ...wrap, paddingTop: 72 }}>

          {/* ── Nav ───────────────────────────────────────────── */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 36 }}>
            <button onClick={goBack} style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "none", border: "none", cursor: "pointer", padding: 0 }}>
              <span style={{ width: 28, height: 28, border: S, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="12" height="12" viewBox="0 0 14 14" fill="none" stroke={L} strokeWidth="2.2" strokeLinecap="round"><polyline points="9,2 4,7 9,12"/></svg>
              </span>
              <span style={{ fontSize: 13, fontWeight: 500, color: L }}>{isEn ? "Back" : "Retour"}</span>
            </button>
            <a href="mailto:vignaudanna87520@gmail.com" style={{ display: "inline-flex", alignItems: "center", gap: 6, border: S, borderRadius: 20, padding: "7px 16px", textDecoration: "none" }}>
              <span style={{ fontSize: 12, fontWeight: 500, color: L }}>{isEn ? "Get In Touch" : "Me contacter"} →</span>
            </a>
          </div>

          {/* ── HERO ─────────────────────────────────────────── */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: 56, alignItems: "start", paddingBottom: 28 }}>

            {/* Gauche */}
            <div>
              {/* Category chip */}
              <span style={{ display: "inline-block", fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: L3, border: S, borderRadius: 20, padding: "3px 10px", marginBottom: 14 }}>
                {tile.label ?? "PROJECT"}
              </span>

              {/* Grand titre */}
              <h1 style={{ fontFamily: "'Clash Display', sans-serif", fontWeight: 700, fontSize: 42, letterSpacing: "-0.04em", lineHeight: 1.08, color: L, margin: "0 0 16px", maxWidth: 520 }}>
                {tile.title}
              </h1>

              {/* Chips rôle */}
              {projectType && (
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 20 }}>
                  {projectType.split("·").map((t, i) => (
                    <span key={i} style={{ fontSize: 11, fontWeight: 500, color: L3, background: F4, border: S, borderRadius: 20, padding: "3px 10px" }}>
                      {t.trim()}
                    </span>
                  ))}
                </div>
              )}

              {/* Corps texte hero */}
              {heroParagraphs.map((p, i) => (
                <p key={i} style={{ fontSize: 13, color: L2, lineHeight: 1.75, margin: i < heroParagraphs.length - 1 ? "0 0 10px" : 0, maxWidth: 480 }}>
                  {p}
                </p>
              ))}
            </div>

            {/* Droite — mockup sticky */}
            <div style={{ position: "sticky", top: 80 }}>
              {tile.coverImage ? (
                tile.heroMockup ? (
                  <div style={{ borderRadius: "10px 10px 0 0", overflow: "hidden", boxShadow: "0 8px 48px rgba(0,0,0,0.12)" }}>
                    <div style={{ background: "#EBEBEB", padding: "8px 14px", display: "flex", alignItems: "center", gap: 6 }}>
                      {["#FF5F57","#FFBD2E","#28C840"].map(c => <div key={c} style={{ width: 10, height: 10, borderRadius: "50%", background: c }} />)}
                      <div style={{ flex: 1, background: "#fff", borderRadius: 4, padding: "3px 10px", marginLeft: 8 }}>
                        <span style={{ fontSize: 11, color: L3 }}>{slug}.fr</span>
                      </div>
                    </div>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={tile.coverImage} alt={tile.title} style={{ width: "100%", height: "auto", display: "block" }} />
                  </div>
                ) : (
                  <div style={{ borderRadius: 12, overflow: "hidden", boxShadow: "0 4px 24px rgba(0,0,0,0.08)" }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={tile.coverImage} alt={tile.title} style={{ width: "100%", height: "auto", display: "block" }} />
                  </div>
                )
              ) : (
                <ImgPlaceholder h={440} label="Mockup" />
              )}
            </div>
          </div>

          {/* ══════════════════════════════════════════════════
              01 · MISSION
          ══════════════════════════════════════════════════ */}
          <div style={row}>
            <SectionLabel>Mission</SectionLabel>
            <div>
              {missionParagraphs.map((p, i) => (
                <p key={i} style={{ fontSize: 13, color: L2, lineHeight: 1.75, margin: i < missionParagraphs.length - 1 ? "0 0 12px" : 0 }}>{p}</p>
              ))}
            </div>
          </div>

          {/* ══════════════════════════════════════════════════
              02 · OBJECTIFS — 4 cartes (1re sombre)
          ══════════════════════════════════════════════════ */}
          <div style={row}>
            <SectionLabel>{isEn ? "Objectives" : "Objectifs"}</SectionLabel>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
              {objectives.map(o => <Card key={o.n} {...o} />)}
            </div>
          </div>

          {/* ══════════════════════════════════════════════════
              03 · VALEUR STRATÉGIQUE — 3 items numérotés
          ══════════════════════════════════════════════════ */}
          <div style={row}>
            <SectionLabel>{isEn ? "Strategic Value" : "Valeur stratégique"}</SectionLabel>
            <div>
              {strategicValues.map((v, i) => (
                <NumItem key={v.n} {...v} last={i === strategicValues.length - 1} />
              ))}
            </div>
          </div>

          {/* ══════════════════════════════════════════════════
              04 · LE DÉFI — bloc texte dense
          ══════════════════════════════════════════════════ */}
          <div style={row}>
            <SectionLabel>{isEn ? "The Challenge" : "Le défi"}</SectionLabel>
            <div>
              {challengeParagraphs.map((p, i) => (
                <p key={i} style={{ fontSize: 13, color: L2, lineHeight: 1.75, margin: i < challengeParagraphs.length - 1 ? "0 0 10px" : 0 }}>{p}</p>
              ))}
            </div>
          </div>

          {/* ══════════════════════════════════════════════════
              05 · RECHERCHE & EXPLORATION
          ══════════════════════════════════════════════════ */}
          <div style={row}>
            <SectionLabel>{isEn ? "Research & Exploration" : "Recherche & Exploration"}</SectionLabel>
            <div>
              <p style={{ fontSize: 13, color: L2, lineHeight: 1.75, margin: "0 0 20px" }}>{LP_S}</p>
              <p style={{ fontWeight: 700, fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase", color: L3, margin: "0 0 14px" }}>
                {isEn ? "Methodologies" : "Méthodologies"}
              </p>
              {methodologies.map((m, i) => (
                <MethodItem key={m.title} {...m} last={i === methodologies.length - 1} />
              ))}
            </div>
          </div>

          {/* ══════════════════════════════════════════════════
              06 · KEY INSIGHTS — 2 colonnes de bullets
          ══════════════════════════════════════════════════ */}
          <div style={row}>
            <SectionLabel>{isEn ? "Key Insights" : "Insights clés"}</SectionLabel>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }}>
              <div>
                <p style={{ fontWeight: 600, fontSize: 12, color: L, margin: "0 0 10px" }}>
                  {isEn ? "User Needs Identified:" : "Besoins identifiés :"}
                </p>
                {userNeeds.map((t, i) => <Bullet key={i} text={t} />)}
              </div>
              <div>
                <p style={{ fontWeight: 600, fontSize: 12, color: L, margin: "0 0 10px" }}>
                  {isEn ? "Design Opportunities:" : "Opportunités design :"}
                </p>
                {designOpportunities.map((t, i) => <Bullet key={i} text={t} />)}
              </div>
            </div>
          </div>

          {/* ══════════════════════════════════════════════════
              07 · PERSONAS — 2 cartes
          ══════════════════════════════════════════════════ */}
          <div style={row}>
            <SectionLabel>Personas</SectionLabel>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {personas.map((p, i) => <PersonaCard key={i} {...p} />)}
            </div>
          </div>

          {/* ══════════════════════════════════════════════════
              08 · FONCTIONNALITÉS — 4 cartes
          ══════════════════════════════════════════════════ */}
          <div style={row}>
            <SectionLabel>{isEn ? "Core Features" : "Fonctionnalités"}</SectionLabel>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
              {features.map((f, i) => <PlainCard key={i} {...f} />)}
            </div>
          </div>

          {/* ══════════════════════════════════════════════════
              08b · ÉCRANS — screenshots si disponibles
          ══════════════════════════════════════════════════ */}
          {screenshots.length > 0 && (
            <div style={row}>
              <SectionLabel>{isEn ? "Screens" : "Écrans"}</SectionLabel>
              <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
                {screenshots.map((s, i) => (
                  <div key={i}>
                    <div style={{ borderRadius: "10px 10px 0 0", overflow: "hidden", background: "#EBEBEB", padding: "8px 14px", display: "flex", alignItems: "center", gap: 6, boxShadow: "0 1px 0 rgba(0,0,0,0.08)" }}>
                      {["#FF5F57","#FFBD2E","#28C840"].map(c => <div key={c} style={{ width: 10, height: 10, borderRadius: "50%", background: c }} />)}
                    </div>
                    <div style={{ borderRadius: "0 0 10px 10px", overflow: "hidden", boxShadow: "0 4px 24px rgba(0,0,0,0.10)" }}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={s.src} alt={s.caption} style={{ width: "100%", height: "auto", display: "block" }} />
                    </div>
                    {s.caption && (
                      <p style={{ fontSize: 11, color: L3, margin: "8px 0 0", textAlign: "center" }}>{s.caption}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ══════════════════════════════════════════════════
              09 · IMPLÉMENTATION TECHNIQUE
          ══════════════════════════════════════════════════ */}
          <div style={row}>
            <div>
              <SectionLabel>{isEn ? "Technical" : "Implémentation"}</SectionLabel>
              <SectionLabel>{isEn ? "Implementation" : "technique"}</SectionLabel>
            </div>
            <div>
              {technicalParagraphs.map((p, i) => (
                <p key={i} style={{ fontSize: 13, color: L2, lineHeight: 1.75, margin: i < technicalParagraphs.length - 1 ? "0 0 10px" : 0 }}>{p}</p>
              ))}
            </div>
          </div>

          {/* ══════════════════════════════════════════════════
              10 · DIRECTION DESIGN
          ══════════════════════════════════════════════════ */}
          <div style={row}>
            <SectionLabel>{isEn ? "Design Direction" : "Direction design"}</SectionLabel>
            <div>
              {designParagraphs.map((p, i) => (
                <p key={i} style={{ fontSize: 13, color: L2, lineHeight: 1.75, margin: i < designParagraphs.length - 1 ? "0 0 10px" : 0 }}>{p}</p>
              ))}
            </div>
          </div>

          {/* ══════════════════════════════════════════════════
              11 · RÉSULTATS — 4 cartes
          ══════════════════════════════════════════════════ */}
          <div style={row}>
            <SectionLabel>{isEn ? "Outcomes" : "Résultats"}</SectionLabel>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
              {outcomes.map((o, i) => <PlainCard key={i} {...o} />)}
            </div>
          </div>

          {/* ══════════════════════════════════════════════════
              12 · APPRENTISSAGES — 5 items
          ══════════════════════════════════════════════════ */}
          <div style={row}>
            <SectionLabel>{isEn ? "My Learnings" : "Apprentissages"}</SectionLabel>
            <div>
              {learnings.map((l, i) => (
                <NumItem key={l.n} {...l} last={i === learnings.length - 1} />
              ))}
            </div>
          </div>

          {/* ── Grand mockup final centré ─────────────────── */}
          <div style={{ marginTop: 64, paddingTop: 32, display: "flex", justifyContent: "center" }}>
            <div style={{ maxWidth: 360, width: "100%" }}>
              {tile.coverImage ? (
                <div style={{ borderRadius: 32, overflow: "hidden", boxShadow: "0 40px 100px rgba(0,0,0,0.18)", transform: "rotate(-4deg)" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={tile.coverImage} alt={tile.title} style={{ width: "100%", height: "auto", display: "block" }} />
                </div>
              ) : (
                <div style={{ transform: "rotate(-4deg)", borderRadius: 32, overflow: "hidden", boxShadow: "0 40px 100px rgba(0,0,0,0.12)" }}>
                  <ImgPlaceholder h={520} label="Mockup final" />
                </div>
              )}
            </div>
          </div>

        </div>

        {/* ── Prev / Next ───────────────────────────────── */}
        <div style={{ ...wrap, marginTop: 64 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "28px 0" }}>
            {hasPrev ? (
              <button onClick={goPrev} style={{ display: "flex", alignItems: "center", gap: 12, background: "none", border: "none", cursor: "pointer", padding: 0 }}>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke={L} strokeWidth="2.2" strokeLinecap="round"><polyline points="9,2 4,7 9,12"/></svg>
                <div>
                  <p style={{ fontSize: 10, fontWeight: 600, color: L3, letterSpacing: "0.08em", textTransform: "uppercase", margin: "0 0 2px" }}>
                    {isEn ? "Previous Project" : "Projet précédent"}
                  </p>
                  <p style={{ fontSize: 14, fontWeight: 600, color: L, margin: 0 }}>{PROJECT_TILES[tileIdx - 1]?.title}</p>
                </div>
              </button>
            ) : <div />}

            {hasNext ? (
              <button onClick={goNext} style={{ display: "flex", alignItems: "center", gap: 12, background: "none", border: "none", cursor: "pointer", padding: 0 }}>
                <div style={{ textAlign: "right" }}>
                  <p style={{ fontSize: 10, fontWeight: 600, color: L3, letterSpacing: "0.08em", textTransform: "uppercase", margin: "0 0 2px" }}>
                    {isEn ? "Next Project" : "Projet suivant"}
                  </p>
                  <p style={{ fontSize: 14, fontWeight: 600, color: L, margin: 0 }}>{PROJECT_TILES[tileIdx + 1]?.title}</p>
                </div>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke={L} strokeWidth="2.2" strokeLinecap="round"><polyline points="5,2 10,7 5,12"/></svg>
              </button>
            ) : <div />}
          </div>
        </div>

      </div>
    </>
  );
}
