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
const CAVEAT = "'Caveat', cursive";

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

/* ═══════════════════════════════════════════════════════════════════════════
   FIGJAM BOARD COMPONENTS
═══════════════════════════════════════════════════════════════════════════ */

function PostIt({
  x, y, w = 300, h = 160, color, rotate = 0, label, labelColor, fontSize = 15, children,
}: {
  x: number; y: number; w?: number; h?: number; color: string;
  rotate?: number; label?: string; labelColor?: string; fontSize?: number;
  children: React.ReactNode;
}) {
  return (
    <div style={{
      position: "absolute", left: x, top: y, width: w, height: h,
      background: color,
      borderRadius: 2,
      padding: "14px 15px 14px",
      transform: `rotate(${rotate}deg)`,
      boxShadow: "3px 5px 14px rgba(0,0,0,0.13), 0 1px 3px rgba(0,0,0,0.07)",
      fontFamily: CAVEAT,
      fontSize,
      lineHeight: 1.5,
      color: "#2a2420",
      boxSizing: "border-box",
      overflow: "hidden",
    }}>
      {label && (
        <div style={{
          fontSize: 11, fontWeight: 700, letterSpacing: "0.09em",
          textTransform: "uppercase", color: labelColor ?? "rgba(0,0,0,0.38)",
          marginBottom: 7, fontFamily: MONO,
        }}>
          {label}
        </div>
      )}
      {children}
    </div>
  );
}

function ImageFrame({
  x, y, w = 400, h = 230, label, rotate = 0,
}: {
  x: number; y: number; w?: number; h?: number; label: string; rotate?: number;
}) {
  return (
    <div style={{
      position: "absolute", left: x, top: y, width: w, height: h,
      background: "rgba(255,255,255,0.72)",
      border: "2px dashed rgba(162,89,255,0.35)",
      borderRadius: 6,
      transform: `rotate(${rotate}deg)`,
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      gap: 10,
      backdropFilter: "blur(4px)",
    }}>
      <div style={{
        position: "absolute", top: -13, left: 14,
        background: VIO, color: "white", fontSize: 10, fontWeight: 700,
        padding: "2px 11px", borderRadius: 20, fontFamily: MONO,
        letterSpacing: "0.08em", textTransform: "uppercase", whiteSpace: "nowrap",
      }}>
        {label}
      </div>
      <svg width="38" height="38" viewBox="0 0 38 38" fill="none">
        <rect x="1" y="1" width="36" height="36" rx="4" stroke="#C8C4BE" strokeWidth="1.5" strokeDasharray="4 3" />
        <circle cx="13" cy="14" r="4" stroke="#C8C4BE" strokeWidth="1.5" />
        <path d="M4 28l8-8 6 6 5-5 11 10" stroke="#C8C4BE" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span style={{ fontFamily: CAVEAT, fontSize: 14, color: "#A8A4A0", letterSpacing: "0.01em" }}>
        glisser screenshot ici
      </span>
    </div>
  );
}

function BoardLabel({
  x, y, rotate = 0, children,
}: {
  x: number; y: number; rotate?: number; children: React.ReactNode;
}) {
  return (
    <div style={{
      position: "absolute", left: x, top: y,
      fontFamily: CAVEAT, fontSize: 20, fontWeight: 700,
      color: "rgba(0,0,0,0.3)", transform: `rotate(${rotate}deg)`,
      letterSpacing: "0.01em", whiteSpace: "nowrap",
      userSelect: "none",
    }}>
      {children}
    </div>
  );
}

/* Handwritten SVG arrows */
function BoardArrows() {
  const stroke = "#7A6F68";
  const sw = 2.2;

  /* Arrowhead helper */
  function head(x2: number, y2: number, angle: number) {
    const len = 11;
    const a1 = angle + 2.6;
    const a2 = angle - 2.6;
    return (
      <g>
        <line x1={x2} y1={y2} x2={x2 + len * Math.cos(a1)} y2={y2 + len * Math.sin(a1)}
          stroke={stroke} strokeWidth={sw} strokeLinecap="round" />
        <line x1={x2} y1={y2} x2={x2 + len * Math.cos(a2)} y2={y2 + len * Math.sin(a2)}
          stroke={stroke} strokeWidth={sw} strokeLinecap="round" />
      </g>
    );
  }

  return (
    <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", overflow: "visible" }}>
      {/* ImageFrame V1 → PostIt "La tension" */}
      <path d="M 382 142 C 408 142 418 118 430 110" stroke={stroke} strokeWidth={sw} fill="none" strokeLinecap="round" />
      {head(430, 110, Math.atan2(110 - 142, 430 - 382) + 0.3)}

      {/* PostIt "La tension" → PostIt "L'insight" */}
      <path d="M 752 128 C 772 118 782 138 793 142" stroke={stroke} strokeWidth={sw} fill="none" strokeLinecap="round" />
      {head(793, 142, Math.atan2(142 - 118, 793 - 752) - 0.1)}

      {/* ImageFrame "Résultats" → metric cluster */}
      <path d="M 342 745 C 362 745 368 710 378 700" stroke={stroke} strokeWidth={sw} fill="none" strokeLinecap="round" />
      {head(378, 700, Math.atan2(700 - 745, 378 - 342) + 0.4)}

      {/* metric cluster → retro post-it */}
      <path d="M 762 760 C 775 760 782 752 790 752" stroke={stroke} strokeWidth={sw} fill="none" strokeLinecap="round" />
      {head(790, 752, Math.atan2(752 - 760, 790 - 762))}

      {/* D1 → D2 light connector */}
      <path d="M 352 448 C 372 440 380 452 393 455" stroke={stroke} strokeWidth={1.4} strokeDasharray="5 4" fill="none" strokeLinecap="round" strokeOpacity={0.6} />

      {/* D2 → D3 light connector */}
      <path d="M 746 456 C 766 448 772 450 783 453" stroke={stroke} strokeWidth={1.4} strokeDasharray="5 4" fill="none" strokeLinecap="round" strokeOpacity={0.6} />
    </svg>
  );
}

/* Zone separator line */
function ZoneLine({ y }: { y: number }) {
  return (
    <div style={{
      position: "absolute", left: 0, top: y, width: "100%",
      height: 1, background: "rgba(0,0,0,0.07)",
      backgroundImage: "repeating-linear-gradient(to right, rgba(0,0,0,0.12) 0, rgba(0,0,0,0.12) 8px, transparent 8px, transparent 18px)",
    }} />
  );
}

function FigJamBoard() {
  return (
    <div style={{ position: "relative", width: 1160, height: 940 }}>
      <BoardArrows />

      {/* ── ZONE 1 : CONTEXTE ──────────────────────────── */}
      <BoardLabel x={4} y={6} rotate={-1}>Contexte & impasse business —</BoardLabel>
      <ImageFrame x={4} y={34} w={376} h={226} label="Interface v1 · avant refonte" rotate={-0.5} />
      <PostIt x={432} y={22} w={316} h={178} color="#FFE566" rotate={1} label="La tension" labelColor="#A07A00">
        PayNow perdait des marchés face à Stripe et Adyen. Moderniser = risquer de casser les workflows des commerçants qui connaissaient l&apos;ancienne interface par cœur.
      </PostIt>
      <PostIt x={792} y={50} w={324} h={170} color="#B8F0A3" rotate={-2} label="L'insight ✓" labelColor="#2E6B1A">
        [XX]% des tickets support = actions faisables en autonomie. La friction venait du vocabulaire, pas des features. « Merchant entity name » → personne ne comprenait.
      </PostIt>

      <ZoneLine y={286} />

      {/* ── ZONE 2 : DÉCISIONS ─────────────────────────── */}
      <BoardLabel x={4} y={302} rotate={0.8}>3 décisions design & trade-offs —</BoardLabel>
      <PostIt x={4} y={334} w={350} h={204} color="#D8B4FE" rotate={-1.5} label="01 — UX / UI" labelColor="#6B1FCC">
        Dashboard first, pas la liste transactions.{"\n\n"}✓ KPIs above-the-fold : taux d&apos;acceptation, volume, panier moyen.{"\n\n"}3/4 commerçants ouvraient le back-office pour « vérifier que tout va bien ».
      </PostIt>
      <PostIt x={398} y={350} w={350} h={190} color="#FFE566" rotate={2} label="02 — Vibe Coding" labelColor="#A07A00">
        Prototype React (Cursor) &gt; Figma statique.{"\n\n"}✓ États vides + filtres multi-critères testables en live.{"\n\n"}2 jours de code = 2 semaines de spec économisées.
      </PostIt>
      <PostIt x={792} y={336} w={350} h={190} color="#FBB8D4" rotate={-1} label="03 — Renoncement" labelColor="#8C1A45">
        Analytiques avancées coupées pour tenir le délai.{"\n\n"}✓ Dashboard J-30 suffisant pour [XX]% des décisions op.{"\n\n"}[XX]% des sessions = dashboard seulement.
      </PostIt>

      <ZoneLine y={576} />

      {/* ── ZONE 3 : IMPACT ────────────────────────────── */}
      <BoardLabel x={4} y={592} rotate={-0.8}>Impact & livraison —</BoardLabel>
      <ImageFrame x={4} y={622} w={336} h={200} label="Résultats tests SUS" />

      {/* Metric post-its cluster */}
      <PostIt x={380} y={630} w={184} h={96} color="#B3E5FC" rotate={2} fontSize={16}>
        SUS Score{"\n"}51 → <strong>84</strong>  (+33 pts)
      </PostIt>
      <PostIt x={578} y={632} w={184} h={96} color="#B8F0A3" rotate={-1} fontSize={16}>
        Complétion tâche{"\n"}[XX]% → <strong>[XX]%</strong>
      </PostIt>
      <PostIt x={380} y={742} w={184} h={96} color="#FFDCA8" rotate={-2} fontSize={16}>
        Temps / transac.{"\n"}[X]min → <strong>[X]min</strong>
      </PostIt>
      <PostIt x={578} y={748} w={184} h={96} color="#FFE566" rotate={1.5} fontSize={16}>
        Tickets évitables{"\n"}−<strong>[XX]%</strong>
      </PostIt>

      {/* Retro */}
      <PostIt x={792} y={622} w={344} h={224} color="#FFDCA8" rotate={1} label="Rétrospective →" labelColor="#7A4000">
        J&apos;aurais embarqué des power users dès la phase recherche, pas uniquement en test.{"\n\n"}Les sessions finales ont révélé des raccourcis clavier attendus que je n&apos;avais pas mappés — un angle mort qu&apos;un entretien amont aurait corrigé en 20 min.
      </PostIt>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   PAGE
═══════════════════════════════════════════════════════════════════════════ */
export default function PayNowCaseStudy() {
  return (
    <div style={{ background: BG, color: INK, colorScheme: "light" }}>
      <style suppressHydrationWarning>{`
        @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@400;600;700&display=swap');
      `}</style>
      <div style={{ paddingTop: 56 }}>

        {/* ── A. HERO ───────────────────────────────────────────────── */}
        <section style={{ padding: "var(--sp-20) var(--sp-8) 72px", borderBottom: `1px solid ${BORD}`,
          position: "relative", isolation: "isolate", overflow: "hidden", background: BG }}>
          <div style={{ maxWidth: 1160, margin: "0 auto" }}>
            <div className="cs-hero-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "flex-start" }}>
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

        {/* ── FIGJAM BOARD ──────────────────────────────────────────── */}
        <section style={{
          borderBottom: `1px solid ${BORD}`,
          background: "#F0EDE7",
          backgroundImage: "radial-gradient(circle, #C6C2BB 1px, transparent 1px)",
          backgroundSize: "26px 26px",
          overflowX: "auto",
          padding: "40px 0 60px",
        }}>
          <div style={{ minWidth: 1160, padding: "0 var(--sp-8)" }}>
            <Reveal>
              <FigJamBoard />
            </Reveal>
          </div>
        </section>

        <CaseContactFooter footerLeft={C.footer.left} footerRight={C.footer.right} />
      </div>
    </div>
  );
}
