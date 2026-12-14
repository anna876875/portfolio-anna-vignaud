"use client";
import { usePathname, useRouter } from "next/navigation";
import { useLang } from "@/components/ui/LanguageContext";
import { setNavDir, type NavType } from "@/components/ui/navDir";

const EMAIL = "vignaudanna87520@gmail.com";

const L = {
  fr: { home: "Accueil", about: "À propos", cta: "Contactez-moi ↗", a11y: "Accessibilité" },
  en: { home: "Home",    about: "About",    cta: "Let's talk ↗",    a11y: "Accessibility"  },
};

function AccessibilityIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <circle cx="12" cy="3" r="2.5" />
      <path d="M15.5 7.5h-7a1 1 0 0 0 0 2H11v3.6l-2.76 4.83a1 1 0 1 0 1.74.99L12.5 15l2.52 3.92a1 1 0 1 0 1.74-.99L14 13.1V9.5h1.5a1 1 0 0 0 0-2z" />
    </svg>
  );
}

const PORTFOLIO_ROUTES = [
  "/projets/e-commerce",
  "/projets/lcb-ft",
  "/projets/paynow",
  "/projets/kineo",
  "/boite-a-outils",
];

export function SiteHeader() {
  const { lang, setLang } = useLang();
  const tLang = lang === "en" ? "en" : "fr";
  const labels = L[tLang];
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === "/";

  if (PORTFOLIO_ROUTES.some((p) => pathname === p || pathname.startsWith(p + "/"))) {
    return null;
  }

  function go(href: string, type: NavType = "right") {
    setNavDir(type);
    router.push(href);
  }

  return (
    <header style={{
      position: "fixed",
      inset: "0 0 auto 0",
      height: 56,
      zIndex: 4000,
      display: "grid",
      gridTemplateColumns: "1fr auto 1fr",
      alignItems: "center",
      padding: "0 24px",
      background: "rgba(251,251,252,0.88)",
      backdropFilter: "blur(18px) saturate(180%)",
      WebkitBackdropFilter: "blur(18px) saturate(180%)",
      borderBottom: "1px solid rgba(0,0,0,0.07)",
      boxSizing: "border-box",
    }}>

      {/* Zone gauche — CTA Accessibilité */}
      <div style={{ display: "flex", alignItems: "center" }}>
        <button
          onClick={() => go("/accessibilite")}
          aria-label={labels.a11y}
          title={labels.a11y}
          style={{
            display: "flex", alignItems: "center", gap: 6,
            fontFamily: "var(--font-nova-title)", fontWeight: 700,
            fontSize: 11, letterSpacing: "0.04em", color: "#171717",
            padding: "5px 12px 5px 10px",
            background: "rgba(0,0,0,0.055)", borderRadius: 20,
            border: "none", cursor: "pointer",
            transition: "background 0.18s ease",
            whiteSpace: "nowrap",
          }}
          onMouseEnter={e => (e.currentTarget.style.background = "rgba(0,0,0,0.1)")}
          onMouseLeave={e => (e.currentTarget.style.background = "rgba(0,0,0,0.055)")}
        >
          <AccessibilityIcon />
          {labels.a11y}
        </button>
      </div>

      {/* Zone centre — Logo */}
      <div style={{ display: "flex", justifyContent: "center" }}>
        <button
          onClick={() => go("/", isHome ? "right" : "zoom-out")}
          style={{
            background: "none", border: "none", cursor: "pointer",
            fontFamily: "'Clash Display', sans-serif", fontWeight: 700,
            fontSize: 22, letterSpacing: "-0.05em", color: "#171717",
            padding: 0, lineHeight: 1,
          }}
        >
          A<span style={{ color: "#C43D20" }}>.</span>
        </button>
      </div>

      {/* Zone droite — nav + langue + CTA */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 18 }}>

        {/* Nav links */}
        <div style={{ display: "flex", gap: 20 }}>
          <NavLink label={labels.home}  onClick={() => go("/", "zoom-out")} active={pathname === "/"} />
          <NavLink label={labels.about} onClick={() => go("/about")}        active={pathname === "/about"} />
        </div>

        {/* Sélecteur FR | EN */}
        <div style={{
          display: "flex", alignItems: "center",
          background: "rgba(0,0,0,0.055)", borderRadius: 20,
          padding: "2px 3px",
        }}>
          {(["fr", "en"] as const).map((l) => (
            <button
              key={l}
              onClick={() => setLang(l)}
              style={{
                background: lang === l ? "#ffffff" : "transparent",
                border: "none", cursor: "pointer",
                fontFamily: "var(--font-nova-title)",
                fontWeight: 700, fontSize: 11,
                letterSpacing: "0.06em", color: lang === l ? "#171717" : "#8a8d94",
                padding: "3px 9px", borderRadius: 16,
                boxShadow: lang === l ? "0 1px 3px rgba(0,0,0,0.12)" : "none",
                transition: "all 0.18s ease",
                textTransform: "uppercase",
              }}
            >
              {l}
            </button>
          ))}
        </div>

        {/* CTA Contactez-moi */}
        <a
          href={`mailto:${EMAIL}`}
          style={{
            fontFamily: "var(--font-inter),'Inter',sans-serif", fontWeight: 700,
            fontSize: 13, letterSpacing: "0.01em", color: "#ffffff",
            padding: "8px 18px",
            background: "#C43D20", borderRadius: 4,
            textDecoration: "none",
            transition: "background 0.15s ease, transform 0.12s ease",
            whiteSpace: "nowrap",
            display: "inline-flex", alignItems: "center", gap: 6,
          }}
          onMouseEnter={e => { e.currentTarget.style.background = "#171717"; e.currentTarget.style.transform = "translateY(-1px)"; }}
          onMouseLeave={e => { e.currentTarget.style.background = "#C43D20"; e.currentTarget.style.transform = "translateY(0)"; }}
        >
          {labels.cta} ↗
        </a>
      </div>
    </header>
  );
}

function NavLink({ label, onClick, active }: { label: string; onClick: () => void; active: boolean }) {
  return (
    <button
      onClick={onClick}
      style={{
        background: "none", border: "none", cursor: "pointer",
        fontFamily: "var(--font-nova-title)", fontWeight: 700,
        fontSize: 12, letterSpacing: "0.03em",
        color: active ? "#171717" : "#8a8d94",
        padding: "4px 0",
        textDecoration: active ? "underline" : "none",
        textUnderlineOffset: 3,
        transition: "color 0.15s ease",
      }}
      onMouseEnter={e => { if (!active) (e.currentTarget as HTMLButtonElement).style.color = "#171717"; }}
      onMouseLeave={e => { if (!active) (e.currentTarget as HTMLButtonElement).style.color = "#8a8d94"; }}
    >
      {label}
    </button>
  );
}
