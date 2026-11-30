"use client";
import { motion } from "framer-motion";
import { Badge, Reveal, CaseContactFooter } from "@/components/ui";
import _C from "@/data/content.json";
const C = _C.paynow;

/* ── Design tokens ──────────────────────────────────────────────────────── */
const INK  = "var(--color-label)";
const INK2 = "var(--color-label-2)";
const INK3 = "var(--color-label-3)";
const BG   = "var(--color-bg-primary)";
const SURF = "var(--color-bg-secondary)";
const BORD = "var(--color-sep-opaque)";
const MONO = "var(--font-mono)";
const VIO  = "#A259FF";
const FGRN = "#A8D400";
const SP   = [0.22, 1, 0.36, 1] as const;

/* ── MacOS window frame ─────────────────────────────────────────────────── */
function MacOSFrame({ children, url = "app.paynow.fr" }: { children: React.ReactNode; url?: string }) {
  return (
    <div style={{ borderRadius: "var(--r-lg)", overflow: "hidden",
      boxShadow: "0 28px 64px rgba(0,0,0,0.16), 0 6px 20px rgba(0,0,0,0.09), 0 1px 4px rgba(0,0,0,0.06)",
      border: "1px solid rgba(0,0,0,0.08)" }}>
      <div style={{ height: 36, background: "#EBEBEB", borderBottom: "1px solid rgba(0,0,0,0.09)",
        display: "flex", alignItems: "center", padding: "0 14px", userSelect: "none" }}>
        <div style={{ display: "flex", gap: 6, flexShrink: 0 }}>
          {[{ f: "#FF5F57", s: "#E0443E" }, { f: "#FFBD2E", s: "#DEA123" }, { f: "#28C840", s: "#1DAD2B" }]
            .map(({ f, s }, i) => (
              <div key={i} style={{ width: 12, height: 12, borderRadius: "50%", background: f, boxShadow: `0 0 0 0.5px ${s}` }} />
            ))}
        </div>
        <div style={{ flex: 1, display: "flex", justifyContent: "center" }}>
          <div style={{ width: 240, height: 22, background: "rgba(255,255,255,0.88)",
            border: "1px solid rgba(0,0,0,0.10)", borderRadius: 6,
            display: "flex", alignItems: "center", justifyContent: "center", gap: 5 }}>
            <svg width="9" height="10" viewBox="0 0 16 16" fill="none" style={{ opacity: 0.35, flexShrink: 0 }}>
              <path d="M8 1a4 4 0 0 0-4 4v1H3a1 1 0 0 0-1 1v7a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1h-1V5a4 4 0 0 0-4-4zm3 5V5a3 3 0 1 0-6 0v1h6z" fill="currentColor" />
            </svg>
            <span style={{ color: "rgba(0,0,0,0.38)", fontFamily: MONO, fontSize: 11, letterSpacing: 0 }}>{url}</span>
          </div>
        </div>
        <div style={{ width: 60, flexShrink: 0 }} />
      </div>
      <div style={{ lineHeight: 0 }}>{children}</div>
    </div>
  );
}

/* ── Decisions content ──────────────────────────────────────────────────── */
const DECISIONS = [
  {
    num: "01", type: "UX / UI",
    title: "Dashboard first — pas la liste de transactions",
    chosen: "Dashboard KPI au-dessus de la ligne de flottaison : taux d'acceptation, volume et panier moyen visibles sans scroll.",
    rejected: "Page de liste transactions comme écran d'accueil (interface v1).",
    reason: "3 entretiens sur 4 : les commerçants ouvraient le back-office pour « vérifier que tout va bien », pas chercher une transaction précise. L'écran d'accueil devait répondre à ce job-to-be-done.",
  },
  {
    num: "02", type: "Vibe Coding",
    title: "Prototype React pour valider les filtres — pas un Figma statique",
    chosen: "Prototype codé avec Cursor : états vides, filtres multi-critères et comportements de chargement testables en temps réel.",
    rejected: "Maquettes Figma avec états simulés à la main et liens de proto manuels.",
    reason: "Les devs avaient besoin de voir les comportements réels des filtres, pas des screenshots. 2 jours de code ont remplacé 2 semaines de spec Figma.",
  },
  {
    num: "03", type: "Renoncement",
    title: "Analytiques avancées coupées pour tenir le délai",
    chosen: "Dashboard J-30, KPIs agrégés — couvre [XX]% des décisions opérationnelles quotidiennes.",
    rejected: "Cohortes, entonnoirs de conversion, export CSV enrichi, drill-down par canal.",
    reason: "[XX]% des sessions s'arrêtaient au dashboard. Tenir le délai de 6 mois valait plus qu'une feature utilisée par [XX]% des comptes.",
  },
];

/* ═══════════════════════════════════════════════════════════════════════════
   PAGE
═══════════════════════════════════════════════════════════════════════════ */
export default function PayNowCaseStudy() {
  return (
    <div style={{ background: BG, color: INK, colorScheme: "light" }}>
      <div style={{ paddingTop: 56 }}>

        {/* ── A. HERO ───────────────────────────────────────────────── */}
        <section style={{ padding: "var(--sp-20) var(--sp-8) 72px", borderBottom: `1px solid ${BORD}`,
          position: "relative", isolation: "isolate", overflow: "hidden", background: BG }}>
          <div style={{ maxWidth: 1160, margin: "0 auto" }}>
            <div className="cs-hero-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "flex-start" }}>

              {/* Text col */}
              <div>
                {C.hero.showBadge && (
                  <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08, duration: 0.5 }} style={{ marginBottom: "var(--sp-4)" }}>
                    <Badge color="purple" size="sm">{C.hero.badge}</Badge>
                  </motion.div>
                )}
                <h1 style={{ fontSize: "clamp(40px,5.5vw,72px)", fontWeight: 200,
                  letterSpacing: "-0.02em", color: INK, lineHeight: 1.0, margin: "0 0 24px" }}>
                  {[C.hero.titleLine1, C.hero.titleLine2].filter(Boolean).map((w, i) => (
                    <motion.span key={i}
                      initial={{ opacity: 0, y: 24, filter: "blur(5px)" }}
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      transition={{ delay: 0.16 + i * 0.12, duration: 0.72, ease: SP }}
                      style={{ display: "block" }}>
                      {w}
                    </motion.span>
                  ))}
                </h1>
                <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.52, duration: 0.6, ease: SP }}
                  style={{ fontSize: 16, color: INK2, lineHeight: 1.75, maxWidth: 480, marginBottom: 36 }}>
                  {C.hero.subtitle}
                </motion.p>
                <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.72, duration: 0.6, ease: SP }}
                  style={{ display: "flex", flexWrap: "wrap", gap: "var(--sp-2)" }}>
                  {C.hero.tags.map((t: string) => (
                    <span key={t} className="badge-neutral hig-caption2"
                      style={{ display: "inline-flex", alignItems: "center",
                        padding: "4px 12px", borderRadius: "var(--r-full)", fontWeight: 500 }}>
                      {t}
                    </span>
                  ))}
                </motion.div>
              </div>

              {/* Mockup col */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.7, ease: SP }}>
                <motion.div whileHover={{ y: -6 }} transition={{ duration: 0.35, ease: SP }}
                  className="cs-perspective-wrap"
                  style={{ transform: "perspective(1200px) rotateY(-4deg) rotateX(2deg)" }}>
                  <MacOSFrame url="app.paynow.fr/dashboard">
                    <div style={{ overflow: "hidden", height: 350,
                      background: "linear-gradient(160deg,#0d0d14 0%,#1a1030 60%,#130d1f 100%)",
                      display: "flex", flexDirection: "column", padding: "20px 24px", gap: 14,
                      boxSizing: "border-box" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <div style={{ width: 32, height: 32, borderRadius: 8, background: VIO, opacity: 0.9 }} />
                        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                          <div style={{ width: 80, height: 7, background: "rgba(255,255,255,0.15)", borderRadius: 4 }} />
                          <div style={{ width: 50, height: 5, background: "rgba(255,255,255,0.08)", borderRadius: 3 }} />
                        </div>
                      </div>
                      <div style={{ display: "flex", gap: 10 }}>
                        {[VIO, "#2d5bff", "#00c48c", "#ff6b35"].map((c, i) => (
                          <div key={i} style={{ flex: 1, background: "rgba(255,255,255,0.05)", borderRadius: 10,
                            padding: "10px 14px", border: "1px solid rgba(255,255,255,0.08)" }}>
                            <div style={{ width: "60%", height: 5, background: "rgba(255,255,255,0.12)", borderRadius: 3, marginBottom: 8 }} />
                            <div style={{ width: "40%", height: 16, background: c, opacity: 0.7, borderRadius: 4 }} />
                          </div>
                        ))}
                      </div>
                      <div style={{ flex: 1, background: "rgba(255,255,255,0.03)", borderRadius: 10,
                        border: "1px solid rgba(255,255,255,0.08)", padding: "12px 14px", overflow: "hidden" }}>
                        <div style={{ width: 60, height: 5, background: "rgba(255,255,255,0.1)", borderRadius: 3, marginBottom: 10 }} />
                        <svg width="100%" height={80} viewBox="0 0 400 80" preserveAspectRatio="none">
                          <defs>
                            <linearGradient id="pn-grd" x1="0%" y1="0%" x2="0%" y2="100%">
                              <stop offset="0%" stopColor={VIO} stopOpacity={0.4} />
                              <stop offset="100%" stopColor={VIO} stopOpacity={0} />
                            </linearGradient>
                          </defs>
                          <path d="M0,60 C60,45 100,30 160,20 C220,10 260,35 320,15 C360,5 390,25 400,20"
                            fill="none" stroke={VIO} strokeWidth={2} strokeOpacity={0.8} />
                          <path d="M0,60 C60,45 100,30 160,20 C220,10 260,35 320,15 C360,5 390,25 400,20 L400,80 L0,80 Z"
                            fill="url(#pn-grd)" />
                        </svg>
                      </div>
                    </div>
                  </MacOSFrame>
                </motion.div>
              </motion.div>

            </div>
          </div>
        </section>

        {/* ── INFO STRIP ────────────────────────────────────────────── */}
        <section style={{ borderBottom: `1px solid ${BORD}`, background: SURF }}>
          <div className="cs-info-strip" style={{ maxWidth: 1160, margin: "0 auto",
            padding: `0 var(--sp-8)`, display: "grid", gridTemplateColumns: "repeat(4,1fr)" }}>
            {[
              { label: "Rôle",   value: "Lead Product Designer" },
              { label: "Outils", value: "Figma · Cursor · React" },
              { label: "Durée",  value: "6 mois" },
              { label: "Metric", value: "SUS +33 pts (51 → 84)" },
            ].map((p, i) => (
              <div key={p.label} style={{ padding: "22px var(--sp-6)",
                borderRight: i < 3 ? `1px solid ${BORD}` : "none" }}>
                <p className="hig-caption2" style={{ fontWeight: 700, color: VIO, letterSpacing: "0.14em",
                  textTransform: "uppercase", fontFamily: MONO, margin: "0 0 6px" }}>{p.label}</p>
                <p className="hig-title3" style={{ fontWeight: 300, color: INK, margin: 0 }}>{p.value}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── B. CONTEXTE & IMPASSE BUSINESS ───────────────────────── */}
        <section style={{ padding: "var(--sp-20) var(--sp-8)", borderBottom: `1px solid ${BORD}`, background: SURF }}>
          <div style={{ maxWidth: 1160, margin: "0 auto" }}>
            <Reveal>
              <p className="hig-caption2" style={{ fontWeight: 700, color: VIO, letterSpacing: "0.14em",
                textTransform: "uppercase", fontFamily: MONO, marginBottom: "var(--sp-8)" }}>
                Contexte &amp; impasse business
              </p>
              <div className="cs-context-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--sp-12)" }}>
                <div>
                  <h2 style={{ fontSize: "clamp(20px,2.4vw,28px)", fontWeight: 500,
                    letterSpacing: "-0.015em", color: INK, lineHeight: 1.3, margin: "0 0 var(--sp-4)" }}>
                    La tension business
                  </h2>
                  <p className="hig-body" style={{ color: INK2, lineHeight: 1.75, margin: 0 }}>
                    PayNow perdait des marchés face à Stripe et Adyen. L&apos;enjeu n&apos;était pas uniquement esthétique : moderniser signifiait casser des habitudes ancrées chez des commerçants qui connaissaient l&apos;ancienne interface par cœur. Chaque changement de navigation était un risque de perdre des utilisateurs existants.
                  </p>
                </div>
                <div>
                  <h2 style={{ fontSize: "clamp(20px,2.4vw,28px)", fontWeight: 500,
                    letterSpacing: "-0.015em", color: INK, lineHeight: 1.3, margin: "0 0 var(--sp-4)" }}>
                    L&apos;insight qui a changé la direction
                  </h2>
                  <p className="hig-body" style={{ color: INK2, lineHeight: 1.75, margin: 0 }}>
                    [XX]% des tickets support concernaient des actions faisables en autonomie. La friction ne venait pas d&apos;un manque de fonctionnalités — elle venait du vocabulaire. Personne ne comprenait &laquo;&nbsp;Merchant entity name&nbsp;&raquo;. Rebaptiser en &laquo;&nbsp;Raison sociale&nbsp;&raquo; a réduit les appels sur ce seul champ de [XX]%.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ── C. 3 DÉCISIONS & TRADE-OFFS ──────────────────────────── */}
        <section style={{ padding: "var(--sp-20) var(--sp-8)", borderBottom: `1px solid ${BORD}`, background: BG }}>
          <div style={{ maxWidth: 1160, margin: "0 auto" }}>
            <Reveal>
              <p className="hig-caption2" style={{ fontWeight: 700, color: VIO, letterSpacing: "0.14em",
                textTransform: "uppercase", fontFamily: MONO, marginBottom: "var(--sp-3)" }}>
                Décisions design &amp; trade-offs
              </p>
              <h2 style={{ fontSize: "clamp(28px,4vw,48px)", fontWeight: 300,
                letterSpacing: "-0.02em", color: INK, lineHeight: 1.1, margin: "0 0 var(--sp-10)" }}>
                3 choix qui ont défini le produit.
              </h2>
            </Reveal>

            <div style={{ display: "flex", flexDirection: "column", gap: "var(--sp-4)" }}>
              {DECISIONS.map((d, i) => (
                <Reveal key={d.num} delay={i * 60}>
                  <motion.div className="mat-regular" whileHover={{ y: -2 }}
                    transition={{ duration: 0.2, ease: SP }}
                    style={{ padding: "var(--sp-8)", borderRadius: "var(--r-xl)",
                      border: `1px solid rgba(0,0,0,0.06)`,
                      boxShadow: "0 4px 16px rgba(0,0,0,0.04)" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "var(--sp-3)", marginBottom: "var(--sp-3)" }}>
                      <span className="hig-caption2" style={{ fontWeight: 800, color: VIO, fontFamily: MONO }}>{d.num}</span>
                      <span style={{ width: 1, height: 12, background: BORD }} />
                      <span className="hig-caption2" style={{ fontWeight: 700, color: INK3,
                        letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: MONO }}>{d.type}</span>
                    </div>
                    <h3 style={{ fontSize: "clamp(16px,1.8vw,20px)", fontWeight: 500,
                      letterSpacing: "-0.01em", color: INK, margin: "0 0 var(--sp-6)", lineHeight: 1.3 }}>
                      {d.title}
                    </h3>
                    <div className="cs-two-col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr",
                      gap: "var(--sp-3)", marginBottom: "var(--sp-5)" }}>
                      <div style={{ background: `${FGRN}14`, borderRadius: "var(--r-lg)", padding: "var(--sp-4)" }}>
                        <p className="hig-caption2" style={{ fontWeight: 700, color: FGRN, letterSpacing: "0.1em",
                          textTransform: "uppercase", fontFamily: MONO, margin: "0 0 var(--sp-2)" }}>
                          ✓ {d.num === "03" ? "Gardé" : "Choisi"}
                        </p>
                        <p className="hig-footnote" style={{ color: INK2, margin: 0, lineHeight: 1.65 }}>{d.chosen}</p>
                      </div>
                      <div style={{ background: "rgba(0,0,0,0.03)", borderRadius: "var(--r-lg)", padding: "var(--sp-4)" }}>
                        <p className="hig-caption2" style={{ fontWeight: 700, color: INK3, letterSpacing: "0.1em",
                          textTransform: "uppercase", fontFamily: MONO, margin: "0 0 var(--sp-2)",
                          textDecoration: "line-through" }}>
                          {d.num === "03" ? "Coupé" : "Rejeté"}
                        </p>
                        <p className="hig-footnote" style={{ color: INK3, margin: 0, lineHeight: 1.65 }}>{d.rejected}</p>
                      </div>
                    </div>
                    <p className="hig-footnote" style={{ color: INK2, margin: 0, lineHeight: 1.65,
                      borderTop: `1px solid ${BORD}`, paddingTop: "var(--sp-4)" }}>
                      <span style={{ fontWeight: 600, color: INK }}>Pourquoi : </span>{d.reason}
                    </p>
                  </motion.div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── D. LIVRAISON & IMPACT ─────────────────────────────────── */}
        <section style={{ padding: "var(--sp-20) var(--sp-8)", borderBottom: `1px solid ${BORD}`, background: SURF }}>
          <div style={{ maxWidth: 1160, margin: "0 auto" }}>
            <Reveal>
              <p className="hig-caption2" style={{ fontWeight: 700, color: VIO, letterSpacing: "0.14em",
                textTransform: "uppercase", fontFamily: MONO, marginBottom: "var(--sp-3)" }}>
                Livraison &amp; impact
              </p>
              <h2 style={{ fontSize: "clamp(28px,4vw,48px)", fontWeight: 300,
                letterSpacing: "-0.02em", color: INK, lineHeight: 1.1, margin: "0 0 var(--sp-8)" }}>
                Métriques post-lancement.
              </h2>
            </Reveal>

            <Reveal delay={40}>
              <div className="cs-info-strip" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)",
                gap: "var(--sp-4)", marginBottom: "var(--sp-10)" }}>
                {[
                  { label: "SUS Score",          value: "51 → 84",        delta: "+33 pts",   color: FGRN },
                  { label: "Complétion tâche",    value: "[XX]% → [XX]%",  delta: "+[XX] pts", color: VIO  },
                  { label: "Temps / transaction", value: "[X]min → [X]min",delta: "−[XX]%",    color: VIO  },
                  { label: "Tickets évitables",   value: "−[XX]%",         delta: "",          color: FGRN },
                ].map((m, i) => (
                  <motion.div key={i} className="mat-regular" whileHover={{ y: -3 }}
                    transition={{ duration: 0.2, ease: SP }}
                    style={{ padding: "var(--sp-5) var(--sp-6)", borderRadius: "var(--r-xl)",
                      border: `1px solid rgba(0,0,0,0.06)`,
                      boxShadow: "0 4px 16px rgba(0,0,0,0.04)" }}>
                    <p className="hig-caption2" style={{ fontWeight: 700, color: INK3, letterSpacing: "0.12em",
                      textTransform: "uppercase", fontFamily: MONO, margin: "0 0 var(--sp-2)" }}>{m.label}</p>
                    <p className="hig-title3" style={{ fontWeight: 300, color: INK, margin: "0 0 var(--sp-1)" }}>{m.value}</p>
                    {m.delta && (
                      <p className="hig-caption2" style={{ fontWeight: 700, color: m.color, margin: 0 }}>{m.delta}</p>
                    )}
                  </motion.div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div style={{ background: BG, border: `1px solid ${BORD}`, borderRadius: "var(--r-xl)",
                padding: "var(--sp-8)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "var(--sp-3)", marginBottom: "var(--sp-4)" }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: VIO }} />
                  <span className="hig-caption2" style={{ fontWeight: 700, color: VIO, letterSpacing: "0.12em",
                    textTransform: "uppercase", fontFamily: MONO }}>Rétrospective</span>
                </div>
                <p className="hig-body" style={{ color: INK2, lineHeight: 1.75, margin: 0, maxWidth: 640 }}>
                  J&apos;aurais embarqué des power users dès la phase recherche, pas uniquement en test.
                  Les sessions finales ont révélé des raccourcis clavier attendus que je n&apos;avais pas mappés — un angle mort qu&apos;un entretien amont aurait corrigé en 20 minutes.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        <CaseContactFooter footerLeft={C.footer.left} footerRight={C.footer.right} />
      </div>
    </div>
  );
}
