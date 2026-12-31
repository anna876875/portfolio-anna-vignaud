import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, MessageSquare, Mic } from "lucide-react";

export const metadata: Metadata = {
  title: "À propos — Anna Vignaud · Product Designer UX/UI",
  description: "Parcours d'Anna Vignaud, product designer UX/UI spécialisée en interfaces de paiement et conversion. 3 ans d'expérience, Figma, React, accessibilité RGAA.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "À propos — Anna Vignaud · Product Designer UX/UI",
    description: "Parcours d'Anna Vignaud, product designer UX/UI spécialisée en interfaces de paiement et conversion.",
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title: "À propos — Anna Vignaud · Product Designer UX/UI",
    description: "Parcours d'Anna Vignaud, product designer UX/UI spécialisée en interfaces de paiement et conversion. 3 ans d'expérience, Figma, React, accessibilité RGAA.",
  },
};
import { Button, Badge } from "@/components/ui";
import _C from "@/data/content.json";
const CA = _C.about;

/* ══════════════════════════════════════════════════════════════════
   PAGE À PROPOS — "Mon Parcours"
   Style : Apple.com — minimalisme extrême, whitespace généreux,
   typographie massive, timeline verticale ultra-clean.
   ══════════════════════════════════════════════════════════════════ */

type BadgeColor = "blue" | "purple" | "green" | "orange" | "teal" | "red" | "neutral";

const PARCOURS = (CA.parcours as Array<{
  period: string; type: string; badgeColor: string;
  title: string; organization: string; location: string;
  description: string; current: boolean;
}>).map((p, i) => ({ ...p, id: i + 1, badgeColor: p.badgeColor as BadgeColor }));

interface ConferenceData {
  year: string; title: string; event: string; location: string; description: string;
}
const CONFERENCES =
  ((CA as unknown as Record<string, unknown>).conferences as ConferenceData[]) ?? [];

const TOOLS = CA.hero.tools as string[];

/* ══════════════════════════════════════════════════════════════════
   PAGE COMPONENT
   ══════════════════════════════════════════════════════════════════ */
export default function AboutPage() {
  return (
    <div
      className="min-h-screen"
      style={{ fontFamily: "var(--font-inter, var(--font-sans))", color: "var(--color-label)" }}
    >

      {/* ══════════════════════════════════════════════════════════
          HERO — Plein écran centré, style Apple keynote
          ══════════════════════════════════════════════════════════ */}
      <section
        className="min-h-[100dvh] flex flex-col items-center justify-center
                   text-center px-[var(--sp-5)]
                   pt-[60px] pb-[var(--sp-16)] relative"
        style={{ backgroundColor: "#FFFFFF" }}
        aria-labelledby="hero-name"
      >
        {/* Retour accueil — top-left comme les pages projets */}
        <div style={{ position: "absolute", top: 72, left: 32 }}>
          <Link
            href="/"
            className="hig-footnote about-back-link"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              color: "var(--color-label-2)",
              textDecoration: "underline",
              textUnderlineOffset: 3,
              textDecorationColor: "var(--color-sep-opaque)",
              transition: "color 0.15s",
            }}
          >
            <ArrowLeft size={14} strokeWidth={1.8} />
            Revenir à la page d&rsquo;accueil
          </Link>
        </div>

        {/* Eyebrow */}
        <p
          className="hig-caption2 font-semibold uppercase tracking-[0.12em] mb-[var(--sp-5)]"
          style={{ color: "var(--color-label-3)" }}
        >
          À propos
        </p>

        {/* Headline */}
        <h1
          id="hero-name"
          className="hig-display font-bold mb-[var(--sp-5)] max-w-[800px] mx-auto"
          style={{
            color: "var(--color-label)",
            letterSpacing: "-0.04em",
            lineHeight: 1.05,
            whiteSpace: "pre-line",
          }}
        >
          {CA.hero.greeting}
        </h1>

        {/* Bio */}
        <p
          className="hig-body max-w-[500px] mx-auto mb-[var(--sp-8)]"
          style={{ color: "var(--color-label-2)", lineHeight: "1.75" }}
        >
          {CA.hero.bio1}
        </p>

        {/* Outils — 2 lignes : design/IA | dev/accessibilité */}
        <div
          className="flex flex-col items-center gap-[var(--sp-2)] mb-[var(--sp-14)]"
          aria-label="Outils"
        >
          {[TOOLS.slice(0, 6), TOOLS.slice(6)].map((row, ri) => (
            <div
              key={ri}
              className="flex flex-wrap items-center justify-center gap-[var(--sp-2)]"
            >
              {row.map(tool => (
                <span
                  key={tool}
                  className="hig-footnote"
                  style={{
                    padding: "5px 14px",
                    borderRadius: 100,
                    background: "var(--color-bg-secondary)",
                    border: "1px solid var(--color-sep-opaque)",
                    color: "var(--color-label-2)",
                    fontWeight: 500,
                  }}
                >
                  {tool}
                </span>
              ))}
            </div>
          ))}
        </div>

      </section>

      {/* CTA — à cheval sur le fond blanc (hero) et le fond gris (parcours) */}
      <div
        className="relative flex justify-center"
        style={{ zIndex: 10, marginTop: "-28px", marginBottom: "-28px" }}
      >
        <Button
          variant="filled"
          size="large"
          icon={<MessageSquare size={18} strokeWidth={1.5} />}
        >
          Me contacter
        </Button>
      </div>


      {/* ══════════════════════════════════════════════════════════
          PARCOURS + CONFÉRENCES — fond gris Apple #F5F5F7
          ══════════════════════════════════════════════════════════ */}
      <section
        aria-labelledby="parcours-title"
        style={{ backgroundColor: "var(--color-bg-secondary)" }}
      >
        <div
          className="max-w-[var(--layout-xl)] mx-auto px-[var(--sp-5)]
                     py-[var(--sp-24)]"
        >

          {/* En-tête de section */}
          <div className="mb-[var(--sp-16)] max-w-[580px]">
            <p
              className="hig-caption2 font-semibold uppercase tracking-[0.1em] mb-[var(--sp-3)]"
              style={{ color: "var(--color-blue)" }}
            >
              Mon parcours
            </p>
            <h2
              id="parcours-title"
              className="hig-title1 font-bold"
              style={{ color: "var(--color-label)", letterSpacing: "-0.02em" }}
            >
              Mon parcours
            </h2>
            <p
              className="hig-body mt-[var(--sp-4)]"
              style={{ color: "var(--color-label-2)" }}
            >
              Du projet digital au design d&rsquo;interfaces de paiement.
            </p>
          </div>

          {/* Timeline */}
          <div className="relative max-w-[720px]">
            <div
              className="absolute left-[7px] top-[10px] bottom-[10px] w-px"
              style={{ backgroundColor: "var(--color-sep-opaque)" }}
              aria-hidden="true"
            />
            <ol className="space-y-0" aria-label="Frise chronologique">
              {PARCOURS.map((item, idx) => (
                <TimelineItem
                  key={item.id}
                  item={item}
                  isLast={idx === PARCOURS.length - 1}
                />
              ))}
            </ol>
          </div>

          {/* Conférences — cards sous la frise */}
          {CONFERENCES.length > 0 && (
            <div className="mt-[var(--sp-16)]">
              <div
                className="flex items-center gap-[var(--sp-3)] mb-[var(--sp-6)]"
              >
                <Mic
                  size={18}
                  strokeWidth={1.5}
                  style={{ color: "var(--color-label-2)", flexShrink: 0 }}
                  aria-hidden="true"
                />
                <h3
                  className="hig-title3 font-semibold"
                  style={{ color: "var(--color-label)", letterSpacing: "-0.01em" }}
                >
                  Conférences &amp; prises de parole
                </h3>
              </div>

              <div
                className="grid gap-[var(--sp-4)]"
                style={{ gridTemplateColumns: "repeat(4, 1fr)" }}
              >
                {CONFERENCES.map(conf => (
                  <div
                    key={conf.title}
                    style={{
                      background: "#FFFFFF",
                      border: "1px solid var(--color-sep-opaque)",
                      borderRadius: 12,
                      padding: "20px 20px 18px",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "baseline",
                        marginBottom: 10,
                      }}
                    >
                      <span
                        className="hig-caption1 font-semibold"
                        style={{ color: "var(--color-label-3)" }}
                      >
                        {conf.year}
                      </span>
                      <span
                        className="hig-caption2"
                        style={{ color: "var(--color-label-4)" }}
                      >
                        {conf.location}
                      </span>
                    </div>
                    <h3
                      className="hig-subhead font-semibold"
                      style={{
                        color: "var(--color-label)",
                        letterSpacing: "-0.01em",
                        marginBottom: 4,
                      }}
                    >
                      {conf.title}
                    </h3>
                    <p
                      className="hig-caption1"
                      style={{ color: "var(--color-blue)", marginBottom: 10 }}
                    >
                      {conf.event}
                    </p>
                    <p
                      className="hig-caption1"
                      style={{ color: "var(--color-label-2)", lineHeight: "1.6" }}
                    >
                      {conf.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </section>


      {/* ══════════════════════════════════════════════════════════
          FOOTER — Calqué sur apple.com
          ══════════════════════════════════════════════════════════ */}
      <footer style={{ backgroundColor: "#fff", borderTop: "1px solid #D2D2D7" }}
        role="contentinfo"
      >
        <div
          className="max-w-[var(--layout-xl)] mx-auto px-[var(--sp-5)]
                     py-[var(--sp-8)] flex flex-col sm:flex-row items-start
                     sm:items-center justify-between gap-[var(--sp-4)]"
        >
          <div>
            <p className="hig-caption2" style={{ color: "var(--color-label-2)" }}>
              © 2026 Anna V. · Product Designer
            </p>
          </div>
          <nav
            className="flex items-center gap-[var(--sp-5)]"
            aria-label="Liens footer"
          >
            {([
              ["Accueil",   "/"],
              ["LinkedIn",  "https://www.linkedin.com/in/anna-vignaud-559367208"],
            ] as [string, string][]).map(([label, href]) => (
              <a key={label} href={href} className="hig-caption2 footer-link"
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}>
                {label}
              </a>
            ))}
          </nav>
        </div>
      </footer>

    </div>
  );
}


/* ════════════════════════════════════════════════════════════════
   SUB-COMPONENTS
   ════════════════════════════════════════════════════════════════ */

interface TimelineItemData {
  id:           number;
  period:       string;
  type:         string;
  badgeColor:   BadgeColor;
  title:        string;
  organization: string;
  location:     string;
  description:  string;
  current:      boolean;
}

function TimelineItem({
  item,
  isLast,
}: {
  item: TimelineItemData;
  isLast: boolean;
}) {
  return (
    <li
      className="relative flex gap-[var(--sp-8)]"
      style={{ paddingBottom: isLast ? 0 : "var(--sp-14)" }}
    >
      {/* Dot sur la ligne */}
      <div className="relative flex-shrink-0 mt-[3px]" aria-hidden="true">
        <div
          className="w-[14px] h-[14px] rounded-full border-2 border-white"
          style={{
            backgroundColor:
              item.badgeColor === "blue"    ? "var(--color-blue)"   :
              item.badgeColor === "purple"  ? "var(--color-purple)" :
              item.badgeColor === "green"   ? "var(--color-green)"  :
              item.badgeColor === "orange"  ? "var(--color-orange)" :
              item.badgeColor === "teal"    ? "var(--color-teal)"   :
              item.badgeColor === "red"     ? "var(--color-red)"    :
              "var(--color-label-3)",
            boxShadow: item.current
              ? `0 0 0 3px color-mix(in srgb, ${
                  item.badgeColor === "blue" ? "var(--color-blue)" : "var(--color-green)"
                } 20%, transparent)`
              : "none",
          }}
        />
      </div>

      {/* Contenu */}
      <div className="flex-1 min-w-0 pb-[2px]">

        {/* Meta : période + badge type */}
        <div className="flex flex-wrap items-center gap-[var(--sp-3)] mb-[var(--sp-2)]">
          <time
            className="hig-caption1 font-semibold"
            style={{ color: "var(--color-label-3)" }}
          >
            {item.period}
          </time>
          <Badge color={item.badgeColor} size="sm">
            {item.type}
          </Badge>
          {item.current && (
            <Badge color="green" size="sm">● En cours</Badge>
          )}
        </div>

        {/* Titre */}
        <h3
          className="hig-title3 font-semibold mb-[var(--sp-1)]"
          style={{ color: "var(--color-label)", letterSpacing: "-0.01em" }}
        >
          {item.title}
        </h3>

        {/* Organisation + localisation */}
        <p
          className="hig-subhead mb-[var(--sp-3)]"
          style={{ color: "var(--color-label-2)" }}
        >
          {item.organization}
          {item.location && (
            <span style={{ color: "var(--color-label-4)" }}>
              {" "}· {item.location}
            </span>
          )}
        </p>

        {/* Description */}
        <p
          className="hig-body"
          style={{ color: "var(--color-label-2)", lineHeight: "1.6", maxWidth: "540px" }}
        >
          {item.description}
        </p>

      </div>
    </li>
  );
}
