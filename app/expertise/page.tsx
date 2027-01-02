import type { Metadata } from "next";
import Link from "next/link";

/* ─── SEO ─────────────────────────────────────────────────────────────────── */
export const metadata: Metadata = {
  title: "Expertise — Anna Vignaud · Product Designer UX/UI Toulouse",
  description:
    "Product Design, interfaces de paiement, audit RGAA accessibilité, design system et prototypage front (React / Next.js). Freelance disponible sur Toulouse et en remote.",
  alternates: { canonical: "/expertise" },
  openGraph: {
    title: "Expertise — Anna Vignaud · Product Designer UX/UI",
    description:
      "Product Design, interfaces de paiement, audit RGAA, design system et prototypage front. Freelance Toulouse / remote.",
    type: "website",
    locale: "fr_FR",
  },
  twitter: {
    card: "summary_large_image",
    title: "Expertise — Anna Vignaud · Product Designer UX/UI",
    description:
      "Product Design, interfaces de paiement, audit RGAA, design system et prototypage front. Freelance Toulouse / remote.",
  },
};

/* ─── Données ─────────────────────────────────────────────────────────────── */
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://annavignaud.fr";

const SERVICES = [
  {
    num: "01",
    slug: "product-design",
    title: "Product Design",
    headline: "Du brief au prototype — en centrant l'humain à chaque étape.",
    description:
      "Je prends en charge l'ensemble du cycle de design produit : cadrage du problème, recherche utilisateur (interviews, tests, analytics), architecture d'information, wireframes, prototypes Figma haute fidélité et tests d'usage. Je travaille en étroite collaboration avec les équipes product et tech pour garantir une faisabilité réelle et des livrables immédiatement exploitables.",
    deliverables: [
      "Plan de recherche & synthèse insights",
      "Architecture d'information & user flows",
      "Wireframes & prototypes Figma annotés",
      "Rapport de tests utilisateurs",
      "Spécifications de handoff",
    ],
    tags: ["UX Research", "Figma", "Tests utilisateurs", "Prototypage", "Handoff"],
    caseStudy: { href: "/projets/e-commerce", label: "Voir : Lisière — refonte tunnel d'achat" },
  },
  {
    num: "02",
    slug: "interfaces-paiement",
    title: "Interfaces de paiement",
    headline: "Réduire la friction, augmenter la conversion — sans sacrifier la conformité.",
    description:
      "Spécialisée dans le design d'interfaces financières et de paiement, j'interviens sur des checkout e-commerce, des dashboards de gestion des risques et des flux d'authentification forte (SCA/PSD2). Je maîtrise les contraintes réglementaires, les patterns UX anti-friction et les indicateurs de conversion (SUS, taux d'abandon, heatmaps). Clients fintech, banques et e-commerçants.",
    deliverables: [
      "Audit UX du tunnel de paiement existant",
      "Benchmark concurrents (Stripe, Adyen, Payplug…)",
      "Redesign checkout & pages produit",
      "A/B testing & plan d'optimisation",
      "Documentation des patterns de paiement",
    ],
    tags: ["Checkout", "SCA / PSD2", "Conversion", "FinTech", "E-commerce"],
    caseStudy: { href: "/projets/lcb-ft", label: "Voir : LCB-FT — conformité & risque" },
  },
  {
    num: "03",
    slug: "audit-rgaa",
    title: "Audit RGAA & Accessibilité",
    headline: "Conformité WCAG AA, RGAA 4.1 — des interfaces accessibles à toutes et tous.",
    description:
      "Je réalise des audits RGAA 4.1 complets sur vos interfaces web et applications. L'audit couvre 127 critères sur l'ensemble des vues principales, avec tests sur NVDA, VoiceOver et navigation clavier. Je fournis un rapport priorisé par niveau de blocage, des exemples de code correctif et un plan de remédiation réaliste pour vos équipes de développement.",
    deliverables: [
      "Grille d'évaluation RGAA 4.1 complète (127 critères)",
      "Tests sur NVDA, VoiceOver & clavier",
      "Rapport priorisé par criticité",
      "Exemples de code HTML/CSS/ARIA correctifs",
      "Plan de remédiation par sprint",
    ],
    tags: ["RGAA 4.1", "WCAG AA", "NVDA", "VoiceOver", "Remédiation"],
    caseStudy: { href: "/projets/rgaa", label: "Voir : Audit RGAA — score 94/100" },
  },
  {
    num: "04",
    slug: "design-system",
    title: "Design System",
    headline: "Une bibliothèque de composants cohérente, documentée, maintenable.",
    description:
      "Je conçois et structure des design systems adaptés à la taille et aux ambitions de votre équipe : tokens de design (couleurs, typographie, espacements), bibliothèque de composants Figma, documentation interactive et gouvernance. Je m'assure que les composants respectent les standards d'accessibilité (WCAG AA) et intègrent les états complets (hover, focus, disabled, error).",
    deliverables: [
      "Audit du système existant",
      "Fondations (tokens couleur, typo, spacing, radius)",
      "Bibliothèque Figma avec variantes & états",
      "Documentation des règles d'usage",
      "Guide de gouvernance & contribution",
    ],
    tags: ["Tokens", "Figma Variables", "Documentation", "Composants", "Gouvernance"],
    caseStudy: { href: "/projets/tool-case", label: "Voir : Tool-case — kit composants" },
  },
  {
    num: "05",
    slug: "prototypage-front",
    title: "Prototypage front-end",
    headline: "Du design au code — sans perte de qualité ni d'intention.",
    description:
      "Je développe des prototypes et des interfaces en React / Next.js, ce qui me permet de tester des interactions complexes, de valider des animations et de livrer du code directement intégrable. Cette double compétence design + code réduit les itérations avec les développeurs, accélère les décisions et garantit que l'intention design survive au handoff.",
    deliverables: [
      "Prototype interactif React / Next.js",
      "Composants réutilisables (TypeScript)",
      "Animations & micro-interactions",
      "Intégration Tailwind / CSS modules",
      "Code prêt pour la production",
    ],
    tags: ["React", "Next.js", "TypeScript", "Tailwind", "Animations"],
    caseStudy: { href: "/projets/calendrier", label: "Voir : Lycée Don Bosco — vibe coding" },
  },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Expertise", item: `${SITE_URL}/expertise` },
      ],
    },
    ...SERVICES.map((s, i) => ({
      "@type": "Service",
      "@id": `${SITE_URL}/expertise#${s.slug}`,
      name: s.title,
      description: s.description,
      provider: { "@id": `${SITE_URL}/#anna` },
      position: i + 1,
    })),
  ],
};

/* ─── Styles partagés ─────────────────────────────────────────────────────── */
const PRATA = "'Prata', Georgia, serif";
const FIRA  = "'Fira Sans', Arial, sans-serif";
const INTER = "var(--font-inter, 'Inter', system-ui, sans-serif)";
const RED   = "#C43D20";

/* ─── Page ────────────────────────────────────────────────────────────────── */
export default function ExpertisePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <main style={{ paddingTop: 56 }}>

        {/* ── Hero ── */}
        <section
          aria-labelledby="expertise-title"
          style={{
            maxWidth: 1200, margin: "0 auto",
            padding: "clamp(64px, 10vw, 120px) 32px clamp(48px, 6vw, 80px)",
            borderBottom: "1px solid rgba(0,0,0,0.08)",
          }}
        >
          {/* Fil d'Ariane */}
          <nav aria-label="Fil d'Ariane" style={{ marginBottom: 32 }}>
            <ol style={{ display: "flex", gap: 8, alignItems: "center", listStyle: "none", padding: 0, margin: 0 }}>
              <li>
                <Link href="/" style={{ fontFamily: FIRA, fontSize: 12, color: "rgba(0,0,0,0.4)", textDecoration: "none" }}>
                  Accueil
                </Link>
              </li>
              <li style={{ fontFamily: FIRA, fontSize: 12, color: "rgba(0,0,0,0.25)" }}>›</li>
              <li style={{ fontFamily: FIRA, fontSize: 12, color: "rgba(0,0,0,0.6)", fontWeight: 600 }}>
                Expertise
              </li>
            </ol>
          </nav>

          <p style={{
            fontFamily: FIRA, fontSize: 11, fontWeight: 700,
            letterSpacing: "0.14em", textTransform: "uppercase",
            color: RED, marginBottom: 20,
          }}>
            Expertise
          </p>

          <h1
            id="expertise-title"
            style={{
              fontFamily: PRATA, fontWeight: 400,
              fontSize: "clamp(40px, 6vw, 80px)", lineHeight: 1.05,
              letterSpacing: "-0.02em", color: "#000",
              maxWidth: "14ch", marginBottom: 28,
            }}
          >
            Ce que je fais, et comment je le fais.
          </h1>

          <p style={{
            fontFamily: INTER, fontSize: "clamp(16px, 1.5vw, 19px)",
            color: "rgba(0,0,0,0.55)", lineHeight: 1.7,
            maxWidth: "56ch",
          }}>
            Product designer UX/UI freelance, disponible sur Toulouse et en remote. J'interviens de la recherche utilisateur au code, avec une spécialisation sur les interfaces de paiement et l'accessibilité RGAA.
          </p>
        </section>

        {/* ── Services ── */}
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          {SERVICES.map((s, i) => (
            <ServiceSection key={s.slug} service={s} odd={i % 2 === 1} />
          ))}
        </div>

        {/* ── CTA final ── */}
        <section
          aria-label="Contact"
          style={{
            background: "#0A0A0A", color: "#fff",
            padding: "clamp(64px, 8vw, 96px) 32px",
            textAlign: "center",
          }}
        >
          <p style={{ fontFamily: FIRA, fontSize: 11, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(255,255,255,0.4)", marginBottom: 20 }}>
            Un projet en tête ?
          </p>
          <h2 style={{ fontFamily: PRATA, fontWeight: 400, fontSize: "clamp(32px, 5vw, 64px)", lineHeight: 1.1, color: "#fff", marginBottom: 36 }}>
            Travaillons ensemble.
          </h2>
          <a
            href="mailto:vignaudanna87520@gmail.com"
            style={{
              display: "inline-flex", alignItems: "center", gap: 10,
              fontFamily: FIRA, fontWeight: 700, fontSize: 14,
              letterSpacing: "0.06em", textTransform: "uppercase",
              color: "#000", background: "#fff",
              padding: "14px 32px", textDecoration: "none",
              transition: "background 0.2s, color 0.2s",
            }}
            onMouseEnter={undefined}
          >
            Me contacter ↗
          </a>
        </section>

      </main>
    </>
  );
}

/* ─── Section service ─────────────────────────────────────────────────────── */
function ServiceSection({
  service: s,
  odd,
}: {
  service: typeof SERVICES[0];
  odd: boolean;
}) {
  return (
    <article
      id={s.slug}
      aria-labelledby={`title-${s.slug}`}
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1.6fr",
        gap: "clamp(40px, 6vw, 80px)",
        padding: "clamp(56px, 7vw, 96px) 32px",
        borderBottom: "1px solid rgba(0,0,0,0.08)",
        background: odd ? "rgba(0,0,0,0.018)" : "#fff",
        alignItems: "start",
      }}
      className="expertise-grid"
    >
      {/* Colonne gauche — accroche */}
      <div style={{ position: "sticky", top: 80 }}>
        <p style={{
          fontFamily: PRATA, fontSize: 11,
          color: RED, marginBottom: 16, letterSpacing: "0.06em",
        }}>
          {s.num}
        </p>
        <h2
          id={`title-${s.slug}`}
          style={{
            fontFamily: FIRA, fontWeight: 700,
            fontSize: "clamp(22px, 2.5vw, 32px)",
            color: "#000", letterSpacing: "-0.02em",
            lineHeight: 1.15, marginBottom: 16,
          }}
        >
          {s.title}
        </h2>
        <p style={{
          fontFamily: INTER, fontSize: 15, color: "rgba(0,0,0,0.5)",
          lineHeight: 1.65, marginBottom: 24, fontStyle: "italic",
        }}>
          {s.headline}
        </p>

        {/* Tags */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {s.tags.map(t => (
            <span key={t} style={{
              fontFamily: FIRA, fontSize: 10, fontWeight: 700,
              letterSpacing: "0.08em", textTransform: "uppercase",
              color: "rgba(0,0,0,0.45)",
              border: "1px solid rgba(0,0,0,0.12)",
              padding: "3px 9px",
            }}>
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Colonne droite — détails */}
      <div>
        <p style={{
          fontFamily: INTER, fontSize: "clamp(15px, 1.2vw, 17px)",
          color: "rgba(0,0,0,0.65)", lineHeight: 1.75, marginBottom: 36,
        }}>
          {s.description}
        </p>

        {/* Livrables */}
        <div style={{ marginBottom: 36 }}>
          <p style={{
            fontFamily: FIRA, fontSize: 11, fontWeight: 700,
            letterSpacing: "0.1em", textTransform: "uppercase",
            color: "rgba(0,0,0,0.35)", marginBottom: 16,
          }}>
            Livrables
          </p>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 0 }}>
            {s.deliverables.map((d, i) => (
              <li
                key={i}
                style={{
                  fontFamily: INTER, fontSize: 15, color: "#000",
                  padding: "12px 0",
                  borderBottom: i < s.deliverables.length - 1 ? "1px solid rgba(0,0,0,0.07)" : "none",
                  display: "flex", alignItems: "center", gap: 12,
                }}
              >
                <span style={{ width: 4, height: 4, background: RED, borderRadius: "50%", flexShrink: 0 }} />
                {d}
              </li>
            ))}
          </ul>
        </div>

        {/* Lien case study */}
        <Link
          href={s.caseStudy.href}
          style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            fontFamily: FIRA, fontWeight: 700, fontSize: 12,
            letterSpacing: "0.06em", textTransform: "uppercase",
            color: "#000", textDecoration: "none",
            borderBottom: `2px solid ${RED}`, paddingBottom: 2,
          }}
        >
          {s.caseStudy.label} ↗
        </Link>
      </div>
    </article>
  );
}
