"use client";
import { usePathname, useRouter } from "next/navigation";
import { useLang } from "@/components/ui/LanguageContext";
import { setNavDir, type NavType } from "@/components/ui/navDir";

const EMAIL = "vignaudanna87520@gmail.com";

const L = {
  fr: { work: "Work", about: "À propos", cta: "Contactez-moi ↗", back: "← Accueil" },
  en: { work: "Work", about: "About",    cta: "Let's talk ↗",    back: "← Home"    },
};

export function SiteHeader() {
  const { lang, setLang } = useLang();
  const tLang = lang === "en" ? "en" : "fr";
  const labels = L[tLang];
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === "/";

  function go(href: string, type: NavType = "right") {
    setNavDir(type);
    router.push(href);
  }

  return (
    <header style={{
      position: "fixed",
      inset: "0 0 auto 0",
      height: 56,
      zIndex: 200,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0 28px",
      background: "rgba(251,251,252,0.88)",
      backdropFilter: "blur(18px) saturate(180%)",
      WebkitBackdropFilter: "blur(18px) saturate(180%)",
      borderBottom: "1px solid rgba(0,0,0,0.07)",
      boxSizing: "border-box",
    }}>
      {/* Left : retour + logo */}
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        {!isHome && (
          <button
            onClick={() => go("/", "zoom-out")}
            style={{
              background: "none", border: "none", cursor: "pointer",
              fontFamily: "'Cabinet Grotesk', sans-serif", fontWeight: 700,
              fontSize: 12, letterSpacing: "0.04em", color: "#5c5f66",
              padding: "4px 0", lineHeight: 1,
            }}
          >
            {labels.back}
          </button>
        )}
        <button
          onClick={() => go("/", isHome ? "right" : "zoom-out")}
          style={{
            background: "none", border: "none", cursor: "pointer",
            fontFamily: "'Clash Display', sans-serif", fontWeight: 700,
            fontSize: 20, letterSpacing: "-0.04em", color: "#0d0d0d",
            padding: 0, lineHeight: 1,
          }}
        >
          A<span style={{ color: "#ff3b1f" }}>.</span>
        </button>
      </div>

      {/* Right : nav + sélecteur langue + CTA */}
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        {/* Nav links desktop */}
        <div style={{ display: "flex", gap: 24 }}>
          <NavLink label={labels.work}  onClick={() => go("/work")} active={pathname === "/work"} />
          <NavLink label={labels.about} onClick={() => go("/about")} active={pathname === "/about"} />
        </div>

        {/* Sélecteur FR | EN */}
        <div style={{
          display: "flex", alignItems: "center", gap: 0,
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
                fontFamily: "'Cabinet Grotesk', sans-serif",
                fontWeight: 700, fontSize: 11,
                letterSpacing: "0.06em", color: lang === l ? "#0d0d0d" : "#8a8d94",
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

        {/* CTA */}
        <a
          href={`mailto:${EMAIL}`}
          style={{
            fontFamily: "'Cabinet Grotesk', sans-serif", fontWeight: 700,
            fontSize: 12, letterSpacing: "0.04em", color: "#0d0d0d",
            padding: "6px 14px",
            background: "rgba(0,0,0,0.055)", borderRadius: 20,
            textDecoration: "none",
            transition: "background 0.18s ease",
            whiteSpace: "nowrap",
          }}
          onMouseEnter={e => (e.currentTarget.style.background = "rgba(0,0,0,0.1)")}
          onMouseLeave={e => (e.currentTarget.style.background = "rgba(0,0,0,0.055)")}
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
        fontFamily: "'Cabinet Grotesk', sans-serif", fontWeight: 700,
        fontSize: 12, letterSpacing: "0.04em",
        color: active ? "#0d0d0d" : "#8a8d94",
        padding: "4px 0",
        textDecoration: active ? "underline" : "none",
        textUnderlineOffset: 3,
        transition: "color 0.15s ease",
      }}
      onMouseEnter={e => { if (!active) (e.currentTarget as HTMLButtonElement).style.color = "#0d0d0d"; }}
      onMouseLeave={e => { if (!active) (e.currentTarget as HTMLButtonElement).style.color = "#8a8d94"; }}
    >
      {label}
    </button>
  );
}
