"use client";
import { usePathname, useRouter } from "next/navigation";
import { useLang } from "@/components/ui/LanguageContext";
import { setNavDir } from "@/components/ui/navDir";

export function BackCta() {
  const pathname = usePathname();
  const router   = useRouter();
  const { lang } = useLang();

  if (pathname === "/") return null;

  const label = lang === "en" ? "← Home" : "← Accueil";

  function goHome() {
    setNavDir("zoom-out");
    router.push("/");
  }

  return (
    <button
      onClick={goHome}
      style={{
        position: "fixed",
        top: 68,
        left: 28,
        zIndex: 190,
        background: "rgba(255,255,255,0.72)",
        backdropFilter: "blur(12px) saturate(160%)",
        WebkitBackdropFilter: "blur(12px) saturate(160%)",
        border: "1px solid rgba(0,0,0,0.09)",
        borderRadius: 20,
        padding: "6px 14px",
        fontFamily: "'Cabinet Grotesk', sans-serif",
        fontWeight: 700,
        fontSize: 12,
        letterSpacing: "0.04em",
        color: "#0d0d0d",
        cursor: "pointer",
        lineHeight: 1,
        boxShadow: "0 1px 6px rgba(0,0,0,0.08)",
        transition: "background 0.15s, transform 0.15s",
      }}
      onMouseEnter={e => {
        e.currentTarget.style.background = "rgba(255,255,255,0.95)";
        e.currentTarget.style.transform = "translateY(-1px)";
      }}
      onMouseLeave={e => {
        e.currentTarget.style.background = "rgba(255,255,255,0.72)";
        e.currentTarget.style.transform = "translateY(0)";
      }}
    >
      {label}
    </button>
  );
}
