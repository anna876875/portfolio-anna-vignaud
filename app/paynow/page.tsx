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
const HW   = "'Caveat', cursive";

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
   Canvas 1400 × 1080 — centré dans la section
   Zones : gauche 0–355 | gap 355–470 | frames 470–900 | gap 900–1050 | droite 1050–1400
═══════════════════════════════════════════════════════════════════════════ */

function PostIt({
  x, y, w = 295, h, color, rotate = 0, label, labelColor, size = 15, children,
}: {
  x: number; y: number; w?: number; h: number; color: string;
  rotate?: number; label?: string; labelColor?: string; size?: number;
  children: React.ReactNode;
}) {
  return (
    <div style={{
      position: "absolute", left: x, top: y, width: w, height: h,
      background: color, borderRadius: 2,
      padding: "13px 14px",
      transform: `rotate(${rotate}deg)`,
      transformOrigin: "center center",
      boxShadow: "4px 6px 18px rgba(0,0,0,0.11), 0 1px 3px rgba(0,0,0,0.07)",
      fontFamily: HW, fontSize: size, lineHeight: 1.5,
      color: "#2a2420", boxSizing: "border-box",
      whiteSpace: "pre-line",
    }}>
      {label && (
        <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.09em",
          textTransform: "uppercase", color: labelColor ?? "rgba(0,0,0,0.33)",
          marginBottom: 7, fontFamily: MONO, whiteSpace: "normal" }}>
          {label}
        </div>
      )}
      {children}
    </div>
  );
}

function ImageFrame({ x, y, w = 430, h = 275, label }: {
  x: number; y: number; w?: number; h?: number; label: string;
}) {
  return (
    <div style={{
      position: "absolute", left: x, top: y, width: w, height: h,
      background: "#FAFAFA",
      border: "1.5px dashed rgba(162,89,255,0.4)",
      borderRadius: 10,
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center", gap: 12,
    }}>
      <div style={{
        position: "absolute", top: -13, left: 16,
        background: VIO, color: "white", fontSize: 10, fontWeight: 700,
        padding: "2px 12px", borderRadius: 20, fontFamily: MONO,
        letterSpacing: "0.08em", textTransform: "uppercase", whiteSpace: "nowrap",
      }}>
        {label}
      </div>
      <svg width="52" height="52" viewBox="0 0 52 52" fill="none">
        <rect x="1" y="1" width="50" height="50" rx="6"
          stroke="#D8D4CF" strokeWidth="1.5" strokeDasharray="5 3" />
        <circle cx="17" cy="19" r="6" stroke="#D8D4CF" strokeWidth="1.5" />
        <path d="M4 40 L14 28 L23 36 L31 26 L48 42"
          stroke="#D8D4CF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span style={{ fontFamily: HW, fontSize: 16, color: "#B8B4AF" }}>
        glisser screenshot ici
      </span>
    </div>
  );
}

function BoardLabel({ x, y, rotate = 0, children }: {
  x: number; y: number; rotate?: number; children: React.ReactNode;
}) {
  return (
    <div style={{
      position: "absolute", left: x, top: y,
      fontFamily: HW, fontSize: 19, fontWeight: 700,
      color: "rgba(0,0,0,0.22)", transform: `rotate(${rotate}deg)`,
      whiteSpace: "nowrap", userSelect: "none", letterSpacing: "0.01em",
    }}>
      {children}
    </div>
  );
}

function BoardArrows() {
  const s = "#8A827C";
  const lw = 2.2;

  function head(x2: number, y2: number, fromX: number, fromY: number) {
    const len = 11;
    const angle = Math.atan2(y2 - fromY, x2 - fromX);
    const a1 = angle + 2.65;
    const a2 = angle - 2.65;
    return (
      <>
        <line x1={x2} y1={y2} x2={x2 + len * Math.cos(a1)} y2={y2 + len * Math.sin(a1)}
          stroke={s} strokeWidth={lw} strokeLinecap="round" />
        <line x1={x2} y1={y2} x2={x2 + len * Math.cos(a2)} y2={y2 + len * Math.sin(a2)}
          stroke={s} strokeWidth={lw} strokeLinecap="round" />
      </>
    );
  }

  return (
    <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%",
      pointerEvents: "none", overflow: "visible" }}>

      {/* ── Gauche → Frames ── */}
      {/* Tension → Frame 1 */}
      <path d="M 310 114 C 372 114 435 178 468 182"
        stroke={s} strokeWidth={lw} fill="none" strokeLinecap="round" />
      {head(468, 182, 435, 178)}

      {/* Insight → Frame 1 bas */}
      <path d="M 316 304 C 380 304 442 228 468 222"
        stroke={s} strokeWidth={lw} fill="none" strokeLinecap="round" />
      {head(468, 222, 442, 228)}

      {/* D1 → Frame 2 */}
      <path d="M 308 538 C 372 538 440 528 468 528"
        stroke={s} strokeWidth={lw} fill="none" strokeLinecap="round" />
      {head(468, 528, 440, 528)}

      {/* D2 → Frame 3 */}
      <path d="M 318 757 C 382 757 446 870 468 872"
        stroke={s} strokeWidth={lw} fill="none" strokeLinecap="round" />
      {head(468, 872, 446, 870)}

      {/* ── Droite → Frames ── */}
      {/* D3 → Frame 1 */}
      <path d="M 1052 128 C 990 128 940 178 902 182"
        stroke={s} strokeWidth={lw} fill="none" strokeLinecap="round" />
      {head(902, 182, 940, 178)}

      {/* Métriques → Frame 2 */}
      <path d="M 1050 422 C 990 422 940 518 902 522"
        stroke={s} strokeWidth={lw} fill="none" strokeLinecap="round" />
      {head(902, 522, 940, 518)}

      {/* Rétro → Frame 3 */}
      <path d="M 1052 737 C 990 737 940 870 902 872"
        stroke={s} strokeWidth={lw} fill="none" strokeLinecap="round" />
      {head(902, 872, 940, 870)}

    </svg>
  );
}

/* ── Board ──────────────────────────────────────────────────────────────── */
function FigJamBoard() {
  return (
    <div style={{ position: "relative", width: 1400, height: 1090 }}>
      <BoardArrows />

      {/* ══ FRAMES CENTRÉES (x 470–900, w=430) ═══════════════════════════ */}
      <ImageFrame x={470} y={50}  w={430} h={278} label="Interface v1 · avant refonte" />
      <ImageFrame x={470} y={408} w={430} h={278} label="Dashboard redessiné · après" />
      <ImageFrame x={470} y={766} w={430} h={278} label="Résultats & livrables" />

      {/* ══ COLONNE GAUCHE — dispersée ════════════════════════════════════ */}

      <BoardLabel x={6}  y={8}   rotate={-1.2}>Contexte & impasse —</BoardLabel>

      <PostIt x={8}  y={30}  h={165} color="#FFE566" rotate={-2.5}
        label="La tension" labelColor="#957200">
        {"PayNow perdait des marchés face à Stripe et Adyen.\n\nModerniser = risquer de casser les workflows des commerçants qui connaissaient l'ancienne interface par cœur."}
      </PostIt>

      <PostIt x={22} y={222} h={152} color="#B8F0A3" rotate={2.2}
        label="L'insight ✓" labelColor="#2A6016">
        {"[XX]% des tickets = actions faisables en autonomie.\n\nLa friction venait du vocabulaire, pas des features. « Merchant entity name » → personne ne comprenait."}
      </PostIt>

      <BoardLabel x={4}  y={420} rotate={1}>3 décisions —</BoardLabel>

      <PostIt x={5}  y={440} h={200} color="#D8B4FE" rotate={-3}
        label="01 — UX / UI" labelColor="#6214C4">
        {"Dashboard first, pas la liste transactions.\n\n✓ KPIs above-the-fold. 3/4 commerçants ouvraient pour « vérifier que tout va bien ».\n\n✕ Liste transactions en homepage."}
      </PostIt>

      <PostIt x={18} y={668} h={178} color="#FFE566" rotate={2.8}
        label="02 — Vibe Coding" labelColor="#957200">
        {"Prototype React (Cursor) pour valider les filtres.\n\n✓ États vides + filtres testables en live.\n\n2j code = 2 semaines de spec économisées."}
      </PostIt>

      {/* ══ COLONNE DROITE — dispersée ════════════════════════════════════ */}

      <BoardLabel x={1058} y={8}  rotate={1.3}>Impact —</BoardLabel>

      <PostIt x={1055} y={35}  h={178} color="#FBB8D4" rotate={2.5}
        label="03 — Renoncement" labelColor="#86143E">
        {"Analytiques avancées coupées pour tenir le délai.\n\n[XX]% des sessions = dashboard seulement.\n\nGardé : J-30 + KPIs agrégés."}
      </PostIt>

      <PostIt x={1062} y={240} w={280} h={82} color="#B3E5FC" rotate={-1.8} size={16}>
        {"SUS Score — 51 → 84  (+33 pts)"}
      </PostIt>

      <PostIt x={1055} y={340} w={284} h={80} color="#B8F0A3" rotate={2.2} size={16}>
        {"Complétion tâche  [XX]% → [XX]%"}
      </PostIt>

      <PostIt x={1064} y={436} w={278} h={80} color="#FFDCA8" rotate={-1.2} size={16}>
        {"Temps / transaction  −[XX]%"}
      </PostIt>

      <PostIt x={1058} y={530} w={282} h={80} color="#FFE566" rotate={1.8} size={16}>
        {"Tickets évitables  −[XX]%"}
      </PostIt>

      <PostIt x={1053} y={630} w={292} h={218} color="#FFDCA8" rotate={-2}
        label="Rétrospective →" labelColor="#7A3800">
        {"J'aurais embarqué des power users dès la phase recherche, pas uniquement en test.\n\nLes sessions finales ont révélé des raccourcis clavier attendus que je n'avais pas mappés — un entretien amont aurait corrigé ça en 20 min."}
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
          padding: "56px 0 72px",
        }}>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div style={{ flexShrink: 0, padding: "0 24px" }}>
              <Reveal>
                <FigJamBoard />
              </Reveal>
            </div>
          </div>
        </section>

        <CaseContactFooter footerLeft={C.footer.left} footerRight={C.footer.right} />
      </div>
    </div>
  );
}
