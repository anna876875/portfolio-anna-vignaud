"use client";
import { useState, useRef } from "react";

// ─── Constantes ────────────────────────────────────────────────────────────────
const EMAIL    = "vignaudanna87520@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/anna-vignaud-559367208";
const MALT     = "https://www.malt.fr/profile/annavignaud"; // ← à mettre à jour

const PRATA  = "'Prata', Georgia, serif";
const FIRA   = "'Fira Sans', Arial, sans-serif";
const INTER  = "var(--font-inter, 'Inter', system-ui, sans-serif)";
const BG     = "#0A0A0A";
const DIM    = "rgba(255,255,255,0.4)";
const DIM2   = "rgba(255,255,255,0.18)";

// ─── Formulaire de contact ─────────────────────────────────────────────────────
function ContactForm() {
  const [fields, setFields] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "err">("idle");
  const formRef = useRef<HTMLFormElement>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
      });
      setStatus(res.ok ? "ok" : "err");
      if (res.ok) setFields({ name: "", email: "", message: "" });
    } catch {
      setStatus("err");
    }
  }

  const inputStyle: React.CSSProperties = {
    width: "100%", padding: "12px 0",
    background: "none", border: "none",
    borderBottom: `1px solid ${DIM2}`,
    color: "#fff", fontFamily: INTER, fontSize: 15,
    outline: "none", boxSizing: "border-box",
    transition: "border-color 0.2s",
  };

  return (
    <form ref={formRef} onSubmit={submit} noValidate
      style={{ display: "flex", flexDirection: "column", gap: 0 }}
      aria-label="Formulaire de contact">

      <input
        type="text" placeholder="Votre nom" required
        value={fields.name}
        onChange={e => setFields(f => ({ ...f, name: e.target.value }))}
        style={{ ...inputStyle, marginBottom: 20 }}
        onFocus={e  => { e.currentTarget.style.borderBottomColor = "rgba(255,255,255,0.7)"; }}
        onBlur={e   => { e.currentTarget.style.borderBottomColor = DIM2; }}
      />
      <input
        type="email" placeholder="Votre email" required
        value={fields.email}
        onChange={e => setFields(f => ({ ...f, email: e.target.value }))}
        style={{ ...inputStyle, marginBottom: 20 }}
        onFocus={e  => { e.currentTarget.style.borderBottomColor = "rgba(255,255,255,0.7)"; }}
        onBlur={e   => { e.currentTarget.style.borderBottomColor = DIM2; }}
      />
      <textarea
        placeholder="Votre message" required rows={4}
        value={fields.message}
        onChange={e => setFields(f => ({ ...f, message: e.target.value }))}
        style={{ ...inputStyle, resize: "vertical", marginBottom: 32, lineHeight: 1.6 }}
        onFocus={e  => { e.currentTarget.style.borderBottomColor = "rgba(255,255,255,0.7)"; }}
        onBlur={e   => { e.currentTarget.style.borderBottomColor = DIM2; }}
      />

      <button type="submit" disabled={status === "sending" || status === "ok"}
        style={{
          alignSelf: "flex-start",
          background: status === "ok" ? "#1A6630" : "#fff",
          color: status === "ok" ? "#fff" : "#000",
          border: "none", cursor: status === "ok" ? "default" : "pointer",
          fontFamily: FIRA, fontWeight: 700, fontSize: 13,
          letterSpacing: "0.06em", textTransform: "uppercase",
          padding: "12px 28px",
          transition: "background 0.2s, color 0.2s",
        }}
        onMouseEnter={e => { if (status !== "ok") e.currentTarget.style.background = "#C43D20"; }}
        onMouseLeave={e => { if (status !== "ok") e.currentTarget.style.background = "#fff"; }}
      >
        {status === "sending" ? "Envoi…"
          : status === "ok"   ? "Message envoyé ✓"
          : status === "err"  ? "Réessayer"
          : "Envoyer →"}
      </button>

      {status === "err" && (
        <p role="alert" style={{ marginTop: 12, fontFamily: INTER, fontSize: 13, color: "#C43D20" }}>
          Une erreur est survenue. Écrivez-moi directement à {EMAIL}.
        </p>
      )}
    </form>
  );
}

// ─── Composant principal ───────────────────────────────────────────────────────
export function SiteFooter() {
  return (
    <footer id="contact" style={{ background: BG, color: "#fff" }} role="contentinfo">

      {/* ── Zone principale ── */}
      <div style={{
        maxWidth: 1200, margin: "0 auto",
        padding: "clamp(64px, 10vw, 120px) 32px clamp(48px, 6vw, 80px)",
      }}>

        {/* Accroche */}
        <p style={{
          fontFamily: FIRA, fontSize: 11, fontWeight: 700,
          letterSpacing: "0.14em", textTransform: "uppercase",
          color: DIM, marginBottom: 24,
        }}>
          Contact
        </p>
        <h2 style={{
          fontFamily: PRATA, fontWeight: 400,
          fontSize: "clamp(40px, 7vw, 88px)", lineHeight: 1.0,
          letterSpacing: "-0.02em", color: "#fff",
          marginBottom: "clamp(48px, 7vw, 80px)",
        }}>
          Une idée de projet ?<br />Travaillons<br />ensemble.
        </h2>

        {/* Grille form + liens */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "minmax(0,1.4fr) minmax(0,1fr)",
          gap: "clamp(40px, 6vw, 80px)",
          alignItems: "start",
        }}
          className="footer-grid"
        >
          {/* Formulaire */}
          <div>
            <ContactForm />
          </div>

          {/* Liens directs */}
          <div style={{ display: "flex", flexDirection: "column", gap: 0, paddingTop: 4 }}>
            {[
              { label: "LinkedIn",   href: LINKEDIN },
              { label: "Malt",       href: MALT     },
              { label: EMAIL,        href: `mailto:${EMAIL}` },
            ].map(({ label, href }) => (
              <a key={href} href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                style={{
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                  padding: "18px 0",
                  borderBottom: `1px solid ${DIM2}`,
                  fontFamily: INTER, fontSize: "clamp(16px, 2vw, 22px)", fontWeight: 300,
                  color: "#fff", textDecoration: "none", letterSpacing: "-0.02em",
                  transition: "color 0.2s",
                }}
                onMouseEnter={e => { e.currentTarget.style.color = "rgba(255,255,255,0.6)"; }}
                onMouseLeave={e => { e.currentTarget.style.color = "#fff"; }}
              >
                {label}
                <span style={{ fontSize: 18, opacity: 0.5 }}>↗</span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* ── Séparateur ── */}
      <div style={{ borderTop: `1px solid ${DIM2}`, maxWidth: 1200, margin: "0 auto 0", padding: "0 32px" }} />

      {/* ── Mentions légales ── */}
      <div style={{
        maxWidth: 1200, margin: "0 auto",
        padding: "clamp(32px, 4vw, 48px) 32px",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
        gap: "24px 48px",
      }}>
        <div>
          <p style={{ fontFamily: FIRA, fontSize: 10, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: DIM, marginBottom: 10 }}>
            Éditeur du site
          </p>
          <p style={{ fontFamily: INTER, fontSize: 12, color: DIM, lineHeight: 1.7, margin: 0 }}>
            Anna Vignaud · Micro-entreprise<br />
            SIRET : <span style={{ opacity: 0.6 }}>[À compléter]</span><br />
            Non soumise à TVA (franchise en base, art. 293 B CGI)<br />
            Responsable de publication : Anna Vignaud<br />
            Contact : <a href={`mailto:${EMAIL}`} style={{ color: DIM, textUnderlineOffset: 3 }}>{EMAIL}</a>
          </p>
        </div>

        <div>
          <p style={{ fontFamily: FIRA, fontSize: 10, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: DIM, marginBottom: 10 }}>
            Hébergement
          </p>
          <p style={{ fontFamily: INTER, fontSize: 12, color: DIM, lineHeight: 1.7, margin: 0 }}>
            Vercel Inc.<br />
            440 N Barranca Ave #4133<br />
            Covina, CA 91723, États-Unis<br />
            <a href="https://vercel.com" target="_blank" rel="noopener noreferrer" style={{ color: DIM }}>vercel.com</a>
          </p>
        </div>

        <div>
          <p style={{ fontFamily: FIRA, fontSize: 10, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: DIM, marginBottom: 10 }}>
            Données personnelles · RGPD
          </p>
          <p style={{ fontFamily: INTER, fontSize: 12, color: DIM, lineHeight: 1.7, margin: 0 }}>
            Données collectées via le formulaire : prénom/nom, email, message.<br />
            Finalité : répondre à la demande de contact.<br />
            Conservation : 1 an à compter du dernier échange.<br />
            Aucun cookie de traçage. Aucune transmission à des tiers.<br />
            Droits d'accès, de rectification et de suppression :{" "}
            <a href={`mailto:${EMAIL}`} style={{ color: DIM, textUnderlineOffset: 3 }}>{EMAIL}</a>
          </p>
        </div>

        <div>
          <p style={{ fontFamily: FIRA, fontSize: 10, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: DIM, marginBottom: 10 }}>
            Propriété intellectuelle
          </p>
          <p style={{ fontFamily: INTER, fontSize: 12, color: DIM, lineHeight: 1.7, margin: 0 }}>
            L'ensemble du contenu de ce site (textes, visuels, maquettes, études de cas) est la propriété exclusive d'Anna Vignaud. Toute reproduction, même partielle, est interdite sans autorisation écrite préalable.
          </p>
        </div>
      </div>

      {/* ── Barre de copyright ── */}
      <div style={{
        borderTop: `1px solid ${DIM2}`,
        padding: "16px 32px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        flexWrap: "wrap", gap: 8,
        maxWidth: 1200, margin: "0 auto",
      }}>
        <span style={{ fontFamily: FIRA, fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: DIM }}>
          © 2026 Anna Vignaud
        </span>
        <span style={{ fontFamily: INTER, fontSize: 11, color: DIM }}>
          Product Designer UX/UI · Toulouse · Remote
        </span>
      </div>

      {/* ── Style responsive (grille 1 col sur mobile) ── */}
      <style>{`
        .footer-grid {
          grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr);
        }
        @media (max-width: 680px) {
          .footer-grid {
            grid-template-columns: 1fr;
          }
        }
        ::placeholder { color: rgba(255,255,255,0.3); }
      `}</style>
    </footer>
  );
}
