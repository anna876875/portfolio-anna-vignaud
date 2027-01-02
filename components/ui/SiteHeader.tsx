"use client";
import { useState, useRef, useCallback } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useLang } from "@/components/ui/LanguageContext";
import { setNavDir, type NavType } from "@/components/ui/navDir";

const EMAIL = "vignaudanna87520@gmail.com";

const L = {
  fr: { home: "Accueil", about: "À propos", expertise: "Expertise", cta: "Contactez-moi ↗" },
  en: { home: "Home",    about: "About",    expertise: "Expertise", cta: "Let's talk ↗"    },
};

const SERVICES = [
  {
    num: "01",
    title: "Product Design",
    desc: "Recherche utilisateur, wireframes, prototypes Figma et tests d'usage — du brief à la livraison.",
    tags: ["UX Research", "Figma", "Tests"],
  },
  {
    num: "02",
    title: "Interfaces de paiement",
    desc: "Checkout, tunnels d'achat, SCA, réduction de friction — conversion et conformité par le design.",
    tags: ["E-commerce", "FinTech", "Conversion"],
  },
  {
    num: "03",
    title: "Audit RGAA",
    desc: "Conformité WCAG AA, RGAA 4.1, tests sur NVDA et VoiceOver, plan de remédiation priorisé.",
    tags: ["Accessibilité", "WCAG AA", "RGAA 4.1"],
  },
  {
    num: "04",
    title: "Design System",
    desc: "Bibliothèque de composants, tokens de design, documentation interactive et gouvernance.",
    tags: ["Composants", "Tokens", "Docs"],
  },
  {
    num: "05",
    title: "Prototypage front",
    desc: "Prototypes haute fidélité en React / Next.js — du maquette au code, sans perte de qualité.",
    tags: ["React", "Next.js", "Code"],
  },
];

const FIRA  = "'Fira Sans', Arial, sans-serif";
const PRATA = "'Prata', Georgia, serif";
const INTER = "var(--font-inter, 'Inter', system-ui, sans-serif)";
const RED   = "#C43D20";
const SEP   = "rgba(0,0,0,0.08)";

// ─── Panneau Expertise ────────────────────────────────────────────────────────
function ExpertisePanel({ visible, onMouseEnter }: { visible: boolean; onMouseEnter: () => void }) {
  return (
    <div
      role="region"
      aria-label="Expertise"
      onMouseEnter={onMouseEnter}
      style={{
        position: "absolute", top: "100%", left: 0, right: 0,
        background: "#fff",
        borderBottom: `1px solid ${SEP}`,
        boxShadow: "0 12px 40px rgba(0,0,0,0.07)",
        padding: "32px 32px 36px",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(-8px)",
        pointerEvents: visible ? "auto" : "none",
        transition: "opacity 0.22s ease, transform 0.22s ease",
        zIndex: -1,
      }}
    >
      {/* Grille de cartes */}
      <div style={{
        maxWidth: 1200, margin: "0 auto",
        display: "grid",
        gridTemplateColumns: "repeat(5, 1fr)",
        gap: 2,
      }}>
        {SERVICES.map((s) => (
          <ServiceCard key={s.num} {...s} />
        ))}
      </div>
    </div>
  );
}

function ServiceCard({ num, title, desc, tags }: typeof SERVICES[0]) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        padding: "20px 20px 22px",
        borderLeft: `2px solid ${hov ? RED : "transparent"}`,
        background: hov ? "rgba(0,0,0,0.025)" : "transparent",
        transition: "background 0.18s, border-color 0.18s",
        cursor: "default",
      }}
    >
      {/* Numéro */}
      <p style={{
        fontFamily: PRATA, fontSize: 11, color: hov ? RED : "rgba(0,0,0,0.25)",
        marginBottom: 14, letterSpacing: "0.04em",
        transition: "color 0.18s",
      }}>
        {num}
      </p>

      {/* Titre */}
      <p style={{
        fontFamily: FIRA, fontWeight: 700, fontSize: 14,
        color: "#000", letterSpacing: "-0.01em",
        marginBottom: 10, lineHeight: 1.2,
      }}>
        {title}
      </p>

      {/* Description */}
      <p style={{
        fontFamily: INTER, fontSize: 12, color: "rgba(0,0,0,0.5)",
        lineHeight: 1.65, marginBottom: 16,
      }}>
        {desc}
      </p>

      {/* Tags */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
        {tags.map(t => (
          <span key={t} style={{
            fontFamily: FIRA, fontSize: 10, fontWeight: 600,
            letterSpacing: "0.06em", textTransform: "uppercase",
            color: "rgba(0,0,0,0.4)",
            border: `1px solid rgba(0,0,0,0.12)`,
            padding: "2px 7px",
          }}>
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

// ─── Header principal ─────────────────────────────────────────────────────────
const PORTFOLIO_ROUTES: string[] = [];

export function SiteHeader() {
  const { lang }  = useLang();
  const tLang     = lang === "en" ? "en" : "fr";
  const labels    = L[tLang];
  const pathname  = usePathname();
  const router    = useRouter();
  const isHome    = pathname === "/";
  const [a11y,    setA11y]    = useState(false);
  const [expert,  setExpert]  = useState(false);
  const closeTimer            = useRef<ReturnType<typeof setTimeout> | null>(null);

  if (PORTFOLIO_ROUTES.some((p) => pathname === p || pathname.startsWith(p + "/"))) {
    return null;
  }

  function go(href: string, type: NavType = "right") {
    setNavDir(type);
    router.push(href);
  }

  const openPanel  = useCallback(() => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setExpert(true);
  }, []);

  const closePanel = useCallback(() => {
    closeTimer.current = setTimeout(() => setExpert(false), 120);
  }, []);

  return (
    <header
      onMouseLeave={closePanel}
      style={{
        position: "fixed", inset: "0 0 auto 0", zIndex: 4000,
        background: "#ffffff", boxSizing: "border-box",
        borderBottom: expert ? "none" : `1px solid ${SEP}`,
      }}
    >
      {/* ── Barre principale ── */}
      <div style={{
        height: 56,
        display: "grid", gridTemplateColumns: "1fr auto 1fr",
        alignItems: "center", padding: "0 24px",
      }}>

        {/* LEFT — Mode accessible */}
        <div>
          <button
            onClick={() => setA11y(v => !v)}
            style={{
              background: "none", border: "none", cursor: "pointer",
              padding: "8px 18px", borderRadius: 6,
              fontFamily: FIRA, fontWeight: a11y ? 700 : 400,
              fontSize: 13, letterSpacing: "0.04em",
              color: "#000000", transition: "background 0.15s",
            }}
            onMouseEnter={e => { e.currentTarget.style.background = "rgba(0,0,0,0.07)"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "none"; }}
          >
            Mode accessible
          </button>
        </div>

        {/* CENTER — Logo */}
        <button
          onClick={() => go("/", isHome ? "right" : "zoom-out")}
          style={{
            background: "none", border: "none", cursor: "pointer",
            fontFamily: PRATA, fontWeight: 400,
            fontSize: 20, color: "#000000", padding: 0, lineHeight: 1,
          }}
        >
          Anna Vignaud
        </button>

        {/* RIGHT — Nav + CTA */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 28 }}>

          <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
            <NavLink label={labels.home}  onClick={() => go("/", "zoom-out")} active={pathname === "/"} href="/" />
            <NavLink label={labels.about} onClick={() => go("/about")}        active={pathname === "/about"} href="/about" />

            {/* Expertise — avec dropdown */}
            <button
              onMouseEnter={openPanel}
              onClick={() => setExpert(v => !v)}
              aria-expanded={expert}
              aria-haspopup="true"
              style={{
                background: "none", border: "none", cursor: "pointer", padding: "4px 0",
                fontFamily: FIRA, fontWeight: 500, fontSize: 17, color: "#000",
                display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 2,
              }}
            >
              <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                {labels.expertise}
                <svg
                  width="10" height="6" viewBox="0 0 10 6" fill="none"
                  style={{
                    transform: expert ? "rotate(180deg)" : "rotate(0deg)",
                    transition: "transform 0.2s ease",
                    opacity: 0.5,
                  }}
                >
                  <path d="M1 1l4 4 4-4" stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
              <span style={{
                display: "block", height: 2, width: "100%", background: RED,
                transformOrigin: "left center",
                transform: expert ? "scaleX(1)" : "scaleX(0)",
                transition: "transform 0.2s ease",
              }} />
            </button>
          </div>

          {/* CTA */}
          <a href={`mailto:${EMAIL}`} style={{
            fontFamily: FIRA, fontWeight: 700,
            fontSize: 13, letterSpacing: "0.01em", color: "#ffffff",
            padding: "8px 18px", background: "#000000", borderRadius: 0,
            textDecoration: "none", transition: "background 0.15s ease",
            whiteSpace: "nowrap", display: "inline-flex", alignItems: "center",
          }}
            onMouseEnter={e => { e.currentTarget.style.background = RED; }}
            onMouseLeave={e => { e.currentTarget.style.background = "#000000"; }}
          >
            {labels.cta}
          </a>
        </div>
      </div>

      {/* ── Panneau expertise ── */}
      <ExpertisePanel visible={expert} onMouseEnter={openPanel} />
    </header>
  );
}

// ─── NavLink ──────────────────────────────────────────────────────────────────
function NavLink({ label, onClick, active, href }: {
  label: string; onClick: () => void; active: boolean; href: string;
}) {
  const [hov, setHov] = useState(false);
  return (
    <a
      href={href}
      onClick={(e) => { e.preventDefault(); onClick(); }}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        textDecoration: "none", cursor: "pointer",
        fontFamily: FIRA, fontWeight: active ? 700 : 500,
        fontSize: 17, color: "#000000",
        padding: "4px 0", display: "flex", flexDirection: "column",
        alignItems: "flex-start", gap: 2,
      }}
    >
      <span>{label}</span>
      <span style={{
        display: "block", height: 2, width: "100%", background: RED,
        transformOrigin: "left center",
        transform: (active || hov) ? "scaleX(1)" : "scaleX(0)",
        transition: !active && hov
          ? "transform 0.4s cubic-bezier(0.25,0.1,0.25,1)"
          : !active && !hov ? "transform 0.2s ease" : "none",
      }} />
    </a>
  );
}
