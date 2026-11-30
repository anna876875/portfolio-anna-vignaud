"use client";
import { motion } from "framer-motion";
import { Badge, Reveal, CaseContactFooter } from "@/components/ui";
import _C from "@/data/content.json";
const C = _C.paynow;

/* ── Design tokens ──────────────────────────────────────────────────────── */
const INK  = "var(--color-label)";
const INK2 = "var(--color-label-2)";
const BG   = "var(--color-bg-primary)";
const SURF = "var(--color-bg-secondary)";
const BORD = "var(--color-sep-opaque)";
const MONO = "var(--font-mono)";
const VIO  = "#A259FF";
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
   FIGJAM BOARD
   Layout : col gauche (post-its) | col centre (image frames) | col droite (post-its)
   Largeur canvas : 1160px  •  Zones : 0–285 | 400–760 | 875–1160
═══════════════════════════════════════════════════════════════════════════ */

function PostIt({
  x, y, w = 282, h, color, rotate = 0, label, labelColor, fontSize = 15, children,
}: {
  x: number; y: number; w?: number; h: number; color: string;
  rotate?: number; label?: string; labelColor?: string; fontSize?: number;
  children: React.ReactNode;
}) {
  return (
    <div style={{
      position: "absolute", left: x, top: y, width: w, height: h,
      background: color, borderRadius: 2,
      padding: "13px 14px",
      transform: `rotate(${rotate}deg)`,
      boxShadow: "3px 5px 16px rgba(0,0,0,0.11), 0 1px 3px rgba(0,0,0,0.07)",
      fontFamily: CAVEAT, fontSize, lineHeight: 1.5,
      color: "#2a2420", boxSizing: "border-box", overflow: "hidden",
    }}>
      {label && (
        <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.09em",
          textTransform: "uppercase", color: labelColor ?? "rgba(0,0,0,0.35)",
          marginBottom: 6, fontFamily: MONO }}>
          {label}
        </div>
      )}
      {children}
    </div>
  );
}

function ImageFrame({
  x, y, w = 360, h = 210, label,
}: {
  x: number; y: number; w?: number; h?: number; label: string;
}) {
  return (
    <div style={{
      position: "absolute", left: x, top: y, width: w, height: h,
      background: "#FAFAFA",
      border: "1.5px dashed rgba(162,89,255,0.4)",
      borderRadius: 8,
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center", gap: 10,
    }}>
      <div style={{
        position: "absolute", top: -13, left: 14,
        background: VIO, color: "white", fontSize: 10, fontWeight: 700,
        padding: "2px 11px", borderRadius: 20, fontFamily: MONO,
        letterSpacing: "0.08em", textTransform: "uppercase", whiteSpace: "nowrap",
      }}>
        {label}
      </div>
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
        <rect x="1" y="1" width="38" height="38" rx="5" stroke="#D0CCC8"
          strokeWidth="1.5" strokeDasharray="4 3" />
        <circle cx="14" cy="15" r="4.5" stroke="#D0CCC8" strokeWidth="1.5" />
        <path d="M4 30 L12 21 L18 27 L24 21 L36 32"
          stroke="#D0CCC8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span style={{ fontFamily: CAVEAT, fontSize: 14, color: "#B0ACA8" }}>
        glisser screenshot ici
      </span>
    </div>
  );
}

function BoardLabel({ x, y, rotate = 0, color = "rgba(0,0,0,0.25)", children }: {
  x: number; y: number; rotate?: number; color?: string; children: React.ReactNode;
}) {
  return (
    <div style={{
      position: "absolute", left: x, top: y,
      fontFamily: CAVEAT, fontSize: 18, fontWeight: 700, color,
      transform: `rotate(${rotate}deg)`, letterSpacing: "0.01em",
      whiteSpace: "nowrap", userSelect: "none",
    }}>
      {children}
    </div>
  );
}

/* SVG arrows — cubic bezier curves with handwritten arrowheads */
function BoardArrows() {
  const s = "#8A827C";
  const w = 2;

  function head(x2: number, y2: number, dx: number, dy: number) {
    const len = 10;
    const angle = Math.atan2(dy, dx);
    const a1 = angle + 2.65;
    const a2 = angle - 2.65;
    return (
      <g>
        <line x1={x2} y1={y2} x2={x2 + len * Math.cos(a1)} y2={y2 + len * Math.sin(a1)}
          stroke={s} strokeWidth={w} strokeLinecap="round" />
        <line x1={x2} y1={y2} x2={x2 + len * Math.cos(a2)} y2={y2 + len * Math.sin(a2)}
          stroke={s} strokeWidth={w} strokeLinecap="round" />
      </g>
    );
  }

  return (
    <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%",
      pointerEvents: "none", overflow: "visible" }}>

      {/* ── Gauche → Centre ── */}

      {/* Tension → Frame 1 */}
      <path d="M 282 116 C 326 116 368 155 398 155"
        stroke={s} strokeWidth={w} fill="none" strokeLinecap="round" />
      {head(398, 155, 30, 0)}

      {/* Insight → Frame 1 */}
      <path d="M 283 290 C 328 290 370 215 398 212"
        stroke={s} strokeWidth={w} fill="none" strokeLinecap="round" />
      {head(398, 212, 28, -3)}

      {/* D1 → Frame 2 */}
      <path d="M 282 505 C 328 505 368 440 398 437"
        stroke={s} strokeWidth={w} fill="none" strokeLinecap="round" />
      {head(398, 437, 30, -3)}

      {/* D2 → Frame 3 */}
      <path d="M 283 703 C 328 703 368 710 398 710"
        stroke={s} strokeWidth={w} fill="none" strokeLinecap="round" />
      {head(398, 710, 30, 0)}

      {/* ── Droite → Centre ── */}

      {/* D3 → Frame 1 */}
      <path d="M 875 140 C 830 140 790 158 762 158"
        stroke={s} strokeWidth={w} fill="none" strokeLinecap="round" />
      {head(762, 158, -32, 0)}

      {/* Métriques → Frame 2 */}
      <path d="M 878 408 C 834 408 795 435 762 435"
        stroke={s} strokeWidth={w} fill="none" strokeLinecap="round" />
      {head(762, 435, -33, 0)}

      {/* Rétro → Frame 3 */}
      <path d="M 875 730 C 830 730 793 715 762 712"
        stroke={s} strokeWidth={w} fill="none" strokeLinecap="round" />
      {head(762, 712, -31, -3)}

    </svg>
  );
}

/* ── The board ──────────────────────────────────────────────────────────── */
function FigJamBoard() {
  return (
    <div style={{ position: "relative", width: 1160, height: 920 }}>
      <BoardArrows />

      {/* ══ COLONNE GAUCHE (x 0–285) ══════════════════════════════ */}

      <BoardLabel x={2} y={8} rotate={-1}>Contexte & impasse —</BoardLabel>

      {/* La tension */}
      <PostIt x={0} y={32} h={168} color="#FFE566" rotate={-1.5}
        label="La tension" labelColor="#957200">
        PayNow perdait des marchés face à Stripe et Adyen. Moderniser = risquer de casser les workflows des commerçants qui connaissaient l&apos;ancienne interface par cœur.
      </PostIt>

      {/* L'insight */}
      <PostIt x={5} y={216} h={148} color="#B8F0A3" rotate={1.5}
        label="L'insight ✓" labelColor="#2A6016">
        [XX]% des tickets = actions faisables en autonomie. La friction venait du vocabulaire, pas des features. « Merchant entity name » → personne ne comprenait.
      </PostIt>

      <BoardLabel x={2} y={388} rotate={0.8}>3 décisions —</BoardLabel>

      {/* D1 */}
      <PostIt x={0} y={408} h={195} color="#D8B4FE" rotate={-1.5}
        label="01 — UX / UI" labelColor="#6214C4">
        Dashboard first, pas la liste transactions.{"\n\n"}✓ KPIs above-the-fold. 3/4 commerçants ouvraient pour « vérifier que tout va bien ».{"\n\n"}✕ Liste transactions en homepage.
      </PostIt>

      {/* D2 */}
      <PostIt x={5} y={618} h={170} color="#FFE566" rotate={1.5}
        label="02 — Vibe Coding" labelColor="#957200">
        Prototype React (Cursor) pour valider les filtres.{"\n\n"}✓ États vides + filtres testables en live.{"\n\n"}2j code = 2 semaines de spec économisées.
      </PostIt>

      {/* ══ COLONNE CENTRE — FRAMES (x 400–760) ═══════════════════ */}

      <ImageFrame x={400} y={45} w={360} h={215} label="Interface v1 · avant refonte" />
      <ImageFrame x={400} y={322} w={360} h={215} label="Dashboard redessiné · après" />
      <ImageFrame x={400} y={598} w={360} h={215} label="Résultats & livrables" />

      {/* ══ COLONNE DROITE (x 875–1160) ══════════════════════════= */}

      <BoardLabel x={878} y={8} rotate={1} color="rgba(0,0,0,0.25)">Impact —</BoardLabel>

      {/* D3 */}
      <PostIt x={875} y={45} w={282} h={170} color="#FBB8D4" rotate={1}
        label="03 — Renoncement" labelColor="#86143E">
        Analytiques avancées coupées pour tenir le délai.{"\n\n"}[XX]% des sessions = dashboard seulement. Gardé : J-30 + KPIs agrégés.
      </PostIt>

      {/* Métriques cluster */}
      <PostIt x={878} y={240} w={278} h={80} color="#B3E5FC" rotate={-1} fontSize={16}>
        SUS Score — 51 → <strong>84</strong>  (+33 pts)
      </PostIt>
      <PostIt x={876} y={336} w={280} h={78} color="#B8F0A3" rotate={1.5} fontSize={16}>
        Complétion tâche  [XX]% → <strong>[XX]%</strong>
      </PostIt>
      <PostIt x={880} y={430} w={276} h={78} color="#FFDCA8" rotate={-1} fontSize={16}>
        Temps / transaction  −<strong>[XX]%</strong>
      </PostIt>
      <PostIt x={876} y={524} w={280} h={78} color="#FFE566" rotate={1} fontSize={16}>
        Tickets évitables  −<strong>[XX]%</strong>
      </PostIt>

      {/* Rétrospective */}
      <PostIt x={875} y={618} w={282} h={212} color="#FFDCA8" rotate={-1.5}
        label="Rétrospective →" labelColor="#7A3800">
        J&apos;aurais embarqué des power users dès la phase recherche, pas uniquement en test.{"\n\n"}Les sessions finales ont révélé des raccourcis clavier attendus que je n&apos;avais pas mappés — un entretien amont aurait corrigé ça en 20 min.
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
          background: "#ffffff",
          overflowX: "auto",
          padding: "48px 0 64px",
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
