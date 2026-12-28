import Link from "next/link";

export default function NotFound() {
  return (
    <div style={{
      minHeight: "100dvh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap: 24,
      padding: "0 24px",
      background: "#ffffff",
      fontFamily: "-apple-system, BlinkMacSystemFont, 'Helvetica Neue', sans-serif",
    }}>
      <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(60,60,67,0.45)", margin: 0 }}>
        404
      </p>
      <h1 style={{ fontFamily: "var(--font-prata), Georgia, serif", fontWeight: 400, fontSize: "clamp(28px, 4vw, 48px)", color: "#000000", margin: 0, textAlign: "center", lineHeight: 1.2 }}>
        Page introuvable
      </h1>
      <p style={{ fontSize: 14, color: "rgba(60,60,67,0.6)", margin: 0, textAlign: "center", maxWidth: 320, lineHeight: 1.6 }}>
        Cette page n&apos;existe pas ou a été déplacée.
      </p>
      <Link href="/" style={{
        fontFamily: "var(--font-fira), Arial, sans-serif",
        fontWeight: 700,
        fontSize: 13,
        color: "#ffffff",
        background: "#000000",
        padding: "10px 20px",
        textDecoration: "none",
        display: "inline-block",
        transition: "background 0.15s ease",
      }}>
        Retour à l&apos;accueil
      </Link>
    </div>
  );
}
