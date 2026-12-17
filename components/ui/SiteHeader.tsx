"use client";
import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useLang } from "@/components/ui/LanguageContext";
import { setNavDir, type NavType } from "@/components/ui/navDir";

const EMAIL = "vignaudanna87520@gmail.com";

const L = {
  fr: { home: "Accueil", about: "À propos", cta: "Contactez-moi ↗" },
  en: { home: "Home",    about: "About",    cta: "Let's talk ↗"    },
};

const PORTFOLIO_ROUTES: string[] = [];

export function SiteHeader() {
  const { lang, setLang } = useLang();
  const tLang = lang === "en" ? "en" : "fr";
  const labels = L[tLang];
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === "/";
  const [a11y, setA11y] = useState(false);

  if (PORTFOLIO_ROUTES.some((p) => pathname === p || pathname.startsWith(p + "/"))) {
    return null;
  }

  function go(href: string, type: NavType = "right") {
    setNavDir(type);
    router.push(href);
  }

  return (
    <header style={{
      position: "fixed", inset: "0 0 auto 0", height: 56, zIndex: 4000,
      display: "grid", gridTemplateColumns: "1fr auto 1fr",
      alignItems: "center", padding: "0 24px",
      background: "#ffffff", boxSizing: "border-box",
      borderBottom: "1px solid rgba(0,0,0,0.08)",
    }}>

      {/* LEFT — Mode accessible */}
      <div>
        <button
          onClick={() => setA11y(v => !v)}
          style={{
            background: "none", border: "none", cursor: "pointer", padding: "2px 0",
            fontFamily: "'Fira Sans', Arial, sans-serif",
            fontWeight: a11y ? 700 : 400, fontSize: 11, letterSpacing: "0.04em",
            color: "#000000", textDecoration: "underline",
            textDecorationColor: "rgba(0,0,0,0.5)", textUnderlineOffset: 3,
            transition: "font-weight 0.1s",
            display: "inline-flex", alignItems: "center", gap: 5,
          }}
          onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.fontWeight = "700"; }}
          onMouseLeave={e => { if (!a11y) (e.currentTarget as HTMLButtonElement).style.fontWeight = "400"; }}
        >
          <svg width="13" height="13" viewBox="0 0 13 13" fill="currentColor" aria-hidden="true">
            <circle cx="6.5" cy="4" r="2.5"/>
            <path d="M1 13c0-3.3 2.5-5.5 5.5-5.5S12 9.7 12 13z"/>
          </svg>
          Mode accessible
        </button>
      </div>

      {/* CENTER — Logo */}
      <button
        onClick={() => go("/", isHome ? "right" : "zoom-out")}
        style={{
          background: "none", border: "none", cursor: "pointer",
          fontFamily: "'Prata', Georgia, serif", fontWeight: 400,
          fontSize: 20, color: "#000000", padding: 0, lineHeight: 1,
        }}
      >
        Anna Vignaud
      </button>

      {/* RIGHT — Nav + Lang + CTA */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 28 }}>

        {/* Nav links */}
        <div style={{ display: "flex", gap: 24 }}>
          <NavLink label={labels.home}  onClick={() => go("/", "zoom-out")} active={pathname === "/"} />
          <NavLink label={labels.about} onClick={() => go("/about")}        active={pathname === "/about"} />
        </div>

        {/* Langue — largeur fixe pour éviter le décalage */}
        <div style={{ display: "flex", gap: 2 }}>
          {(["fr", "en"] as const).map((l) => (
            <button key={l} onClick={() => setLang(l)} style={{
              background: "none", border: "none", cursor: "pointer",
              fontFamily: "'Fira Sans', Arial, sans-serif",
              fontWeight: 700, fontSize: 12, letterSpacing: "0.08em",
              color: lang === l ? "#000000" : "rgba(0,0,0,0.3)",
              padding: "2px 0", minWidth: 32, textAlign: "center",
              textTransform: "uppercase",
              borderBottom: lang === l ? "1.5px solid #000000" : "1.5px solid transparent",
              transition: "color 0.2s ease, border-color 0.2s ease",
            }}>{l.toUpperCase()}</button>
          ))}
        </div>

        {/* CTA */}
        <a href={`mailto:${EMAIL}`} style={{
          fontFamily: "'Fira Sans', Arial, sans-serif", fontWeight: 700,
          fontSize: 13, letterSpacing: "0.01em", color: "#ffffff",
          padding: "8px 18px", background: "#000000", borderRadius: 0,
          textDecoration: "none", transition: "background 0.15s ease",
          whiteSpace: "nowrap", display: "inline-flex", alignItems: "center",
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
  const [hov, setHov] = useState(false);
  return (
    <button onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: "none", border: "none", cursor: "pointer",
        fontFamily: "'Fira Sans', Arial, sans-serif",
        fontWeight: active ? 700 : 500, fontSize: 17, color: "#000000",
        padding: "4px 0", display: "flex", flexDirection: "column",
        alignItems: "flex-start", gap: 2,
      }}
    >
      <span>{label}</span>
      <span style={{
        display: "block", height: 2, width: "100%", background: "#C93C1A",
        transformOrigin: "left center",
        transform: (active || hov) ? "scaleX(1)" : "scaleX(0)",
        transition: !active && hov
          ? "transform 0.4s cubic-bezier(0.25,0.1,0.25,1)"
          : !active && !hov
          ? "transform 0.2s ease"
          : "none",
      }} />
    </button>
  );
}
