"use client";
import { usePathname, useRouter } from "next/navigation";
import { useLang } from "@/components/ui/LanguageContext";
import { setNavDir, type NavType } from "@/components/ui/navDir";

const EMAIL = "vignaudanna87520@gmail.com";

const L = {
  fr: { home: "Accueil", about: "À propos", cta: "Contactez-moi ↗" },
  en: { home: "Home",    about: "About",    cta: "Let's talk ↗"    },
};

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
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0 24px",
      background: "#ffffff",
      borderBottom: "1px solid #000000",
      boxSizing: "border-box",
    }}>

      {/* Logo — Anna Vignaud */}
      <button
        onClick={() => go("/", isHome ? "right" : "zoom-out")}
        style={{
          background: "none", border: "none", cursor: "pointer",
          fontFamily: "'Prata', Georgia, serif", fontWeight: 400,
          fontSize: 20, color: "#000000",
          padding: 0, lineHeight: 1,
        }}
      >
        Anna Vignaud
      </button>

      {/* Zone droite — nav + langue + CTA */}
      <div style={{ display: "flex", alignItems: "center", gap: 28 }}>

        {/* Nav links */}
        <div style={{ display: "flex", gap: 24 }}>
          <NavLink label={labels.home}  onClick={() => go("/", "zoom-out")} active={pathname === "/"} />
          <NavLink label={labels.about} onClick={() => go("/about")}        active={pathname === "/about"} />
        </div>

        {/* Sélecteur FR | EN */}
        <div style={{ display: "flex", gap: 2 }}>
          {(["fr", "en"] as const).map((l) => (
            <button
              key={l}
              onClick={() => setLang(l)}
              style={{
                background: "none", border: "none", cursor: "pointer",
                fontFamily: "'Fira Sans', Arial, sans-serif",
                fontWeight: lang === l ? 700 : 400,
                fontSize: 12, letterSpacing: "0.08em",
                color: "#000000",
                padding: "2px 5px",
                textTransform: "uppercase",
                borderBottom: lang === l ? "1.5px solid #000000" : "1.5px solid transparent",
                transition: "border-color 0.2s ease",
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
            fontFamily: "'Fira Sans', Arial, sans-serif", fontWeight: 700,
            fontSize: 13, letterSpacing: "0.01em", color: "#ffffff",
            padding: "8px 18px",
            background: "#000000", borderRadius: 0,
            textDecoration: "none",
            transition: "background 0.15s ease",
            whiteSpace: "nowrap",
            display: "inline-flex", alignItems: "center",
          }}
          onMouseEnter={e => { e.currentTarget.style.background = "#C93C1A"; }}
          onMouseLeave={e => { e.currentTarget.style.background = "#000000"; }}
        >
          {labels.cta}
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
        fontFamily: "'Fira Sans', Arial, sans-serif", fontWeight: 500,
        fontSize: 17, color: "#000000",
        padding: "4px 0",
        borderBottom: active ? "2px solid #C93C1A" : "2px solid transparent",
        transition: "border-color 0.3s ease",
      }}
      onMouseEnter={e => { if (!active) (e.currentTarget as HTMLButtonElement).style.borderBottomColor = "#C93C1A"; }}
      onMouseLeave={e => { if (!active) (e.currentTarget as HTMLButtonElement).style.borderBottomColor = "transparent"; }}
    >
      {label}
    </button>
  );
}
