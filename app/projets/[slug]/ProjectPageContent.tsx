"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useLang } from "@/components/ui/LanguageContext";
import { setNavDir } from "@/components/ui/navDir";
import {
  PROJECT_TILES,
  MODAL_CONTENT,
  TILE_TYPES,
  type Tile,
  type ProjectContent,
} from "@/lib/projects-data";
import {
  CASE_CONTENT,
  type CaseScreenSection,
  type CaseMobileSection,
  type CaseDiagnostic,
  type CaseSpecsRow,
  type CaseMicrocopyRow,
  type CaseAnnotation,
  type CaseScreenshot,
  type KineoStat,
  type ToolboxPhase,
  type CaseContent,
} from "@/lib/case-content";

/* ─── Design tokens ──────────────────────────────────── */
const A  = "var(--color-accent)";
const L  = "var(--color-label)";
const L2 = "var(--color-label-2)";
const L3 = "var(--color-label-3)";
const F3 = "var(--color-fill-3)";
const S  = "1px solid var(--color-sep-opaque)";

/* ─── Faux texte ─────────────────────────────────────── */
const LP_XS = "Lorem ipsum dolor sit amet consectetur.";
const LP_S  = "Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor.";
const LP_M  = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam quis nostrud exercitation.";
const LP_L  = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.";

/* ══════════════════════════════════════════════════════
   DESIGN SYSTEM ATOMS
══════════════════════════════════════════════════════ */

function SectionMark(_: { n: string; label: string }) { return null; }

function SectionH2({ children, maxWidth = 760 }: { children: React.ReactNode; maxWidth?: number }) {
  return (
    <h2 style={{
      fontFamily: "'Clash Display', sans-serif",
      fontWeight: 700,
      fontSize: "clamp(26px, 2.5vw, 38px)",
      letterSpacing: "-0.03em",
      lineHeight: 1.1,
      color: L,
      margin: "0 0 16px",
      maxWidth,
    }}>
      {children}
    </h2>
  );
}

function AnnotationDot({ n }: { n: string }) {
  return (
    <div style={{ flexShrink: 0, width: 20, height: 20, borderRadius: "50%", background: A, display: "flex", alignItems: "center", justifyContent: "center", marginTop: 2 }}>
      <span style={{ fontSize: 8, fontWeight: 800, color: "#fff", lineHeight: 1 }}>{n}</span>
    </div>
  );
}

function AnnotationItem({ ann, last = false }: { ann: CaseAnnotation; last?: boolean }) {
  return (
    <div style={{ display: "flex", gap: 10, marginBottom: last ? 0 : 14 }}>
      <AnnotationDot n={ann.n} />
      <div>
        <p style={{ fontWeight: 600, fontSize: 11, color: L, margin: "0 0 3px", lineHeight: 1.3 }}>{ann.title}</p>
        <p style={{ fontSize: 11, color: L2, lineHeight: 1.6, margin: 0 }}>{ann.desc}</p>
      </div>
    </div>
  );
}

/* ── Cartes génériques ── */
function Tag({ n }: { n: string }) {
  return <span style={{ fontWeight: 700, fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase", color: A }}>#{n}</span>;
}

function Card({ n: _, title, desc, dark = false }: { n: string; title: string; desc: string; dark?: boolean }) {
  return (
    <div style={{ background: dark ? "#171717" : "#f5f5f5", borderRadius: 8, padding: "16px 14px", display: "flex", flexDirection: "column", gap: 8 }}>
      <p style={{ fontWeight: 600, fontSize: 12, color: dark ? "#fff" : L, margin: 0, lineHeight: 1.3 }}>{title}</p>
      <p style={{ fontSize: 11, color: dark ? "rgba(255,255,255,0.65)" : L2, margin: 0, lineHeight: 1.65 }}>{desc}</p>
    </div>
  );
}

function PlainCard({ title, desc }: { title: string; desc: string }) {
  return (
    <div style={{ background: "#f5f5f5", borderRadius: 8, padding: "16px 14px", display: "flex", flexDirection: "column", gap: 6 }}>
      <p style={{ fontWeight: 600, fontSize: 12, color: L, margin: 0, lineHeight: 1.3 }}>{title}</p>
      <p style={{ fontSize: 11, color: L2, margin: 0, lineHeight: 1.65 }}>{desc}</p>
    </div>
  );
}

function NumItem({ n: _, title, desc, last = false }: { n: string; title: string; desc: string; last?: boolean }) {
  return (
    <div style={{ paddingBottom: last ? 0 : 20, marginBottom: last ? 0 : 20, borderBottom: last ? "none" : "1px solid rgba(0,0,0,0.06)" }}>
      <p style={{ fontWeight: 600, fontSize: 13, color: L, margin: "0 0 6px" }}>{title}</p>
      <p style={{ fontSize: 12, color: L2, lineHeight: 1.65, margin: 0 }}>{desc}</p>
    </div>
  );
}

function MethodItem({ title, desc, last = false }: { title: string; desc: string; last?: boolean }) {
  return (
    <div style={{ background: "#f5f5f5", borderRadius: 6, padding: "12px 16px", marginBottom: last ? 0 : 6 }}>
      <p style={{ fontWeight: 600, fontSize: 12, color: L, margin: "0 0 4px" }}>{title}</p>
      <p style={{ fontSize: 11, color: L2, lineHeight: 1.65, margin: 0 }}>{desc}</p>
    </div>
  );
}

function Bullet({ text }: { text: string }) {
  return <p style={{ fontSize: 12, color: L2, lineHeight: 1.65, margin: "0 0 6px" }}>{text}</p>;
}

function PersonaCard({ name, role, desc }: { name: string; role: string; desc: string }) {
  return (
    <div style={{ background: "#f9f9f9", borderRadius: 10, padding: "18px 20px" }}>
      <p style={{ fontWeight: 600, fontSize: 13, color: L, margin: "0 0 2px" }}>{name}</p>
      <p style={{ fontSize: 11, fontWeight: 500, color: L3, margin: "0 0 12px" }}>{role}</p>
      <p style={{ fontSize: 12, color: L2, lineHeight: 1.65, margin: 0 }}>{desc}</p>
    </div>
  );
}

function ImgPlaceholder({ h = 300, label = "" }: { h?: number; label?: string }) {
  return (
    <div style={{ width: "100%", height: h, background: F3, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
      {label && <span style={{ fontSize: 11, color: L3 }}>{label}</span>}
    </div>
  );
}

/* ══════════════════════════════════════════════════════
   SECTIONS SPÉCIFIQUES (PATTERN LISIÈRE)
══════════════════════════════════════════════════════ */

/* 02 — Diagnostic comparison */
function DiagnosticSection({ d }: { d: CaseDiagnostic }) {
  const divider = "1px solid rgba(255,255,255,0.12)";
  return (
    <div style={{ padding: "56px 0" }}>
      <SectionMark n={d.sectionN} label={d.sectionLabel} />
      <SectionH2>{d.sectionTitle}</SectionH2>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 32 }}>
        {/* Avant */}
        <div style={{ background: "#f5f5f5", borderRadius: 10, padding: "20px 20px 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 14 }}>
            <span style={{ fontWeight: 700, fontSize: 12, color: L }}>{d.before.label}</span>
            <span style={{ fontSize: 11, color: L3 }}>{d.before.meta}</span>
          </div>
          <p style={{ fontFamily: "ui-monospace, monospace", fontSize: 10, color: L2, background: "#e8e8e8", borderRadius: 4, padding: "6px 10px", margin: "0 0 16px", lineHeight: 1.6 }}>
            {d.before.flow}
          </p>
          <ul style={{ margin: 0, padding: 0, listStyle: "none" }}>
            {d.before.items.map((item, i) => (
              <li key={i} style={{ marginBottom: 6, paddingLeft: 2 }}>
                <span style={{ fontSize: 11, color: L2, lineHeight: 1.6 }}>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        {/* Après */}
        <div style={{ background: "#171717", borderRadius: 10, padding: "20px 20px 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 14 }}>
            <span style={{ fontWeight: 700, fontSize: 12, color: "#fff" }}>{d.after.label}</span>
            <span style={{ fontSize: 11, color: "rgba(255,255,255,0.45)" }}>{d.after.meta}</span>
          </div>
          <p style={{ fontFamily: "ui-monospace, monospace", fontSize: 10, color: "rgba(255,255,255,0.65)", background: "rgba(255,255,255,0.08)", borderRadius: 4, padding: "6px 10px", margin: "0 0 16px", lineHeight: 1.6 }}>
            {d.after.flow}
          </p>
          <ul style={{ margin: 0, padding: 0, listStyle: "none" }}>
            {d.after.items.map((item, i) => (
              <li key={i} style={{ marginBottom: 6, paddingLeft: 2 }}>
                <span style={{ fontSize: 11, color: "rgba(255,255,255,0.72)", lineHeight: 1.6 }}>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/* 03-05, 07 — Screenshot + annotations côte à côte */
function ScreenAnnotated({ s }: { s: CaseScreenSection }) {
  return (
    <div style={{ padding: "56px 0" }}>
      <SectionMark n={s.sectionN} label={s.sectionLabel} />
      <SectionH2 maxWidth={700}>{s.sectionTitle}</SectionH2>
      {s.subtitle && (
        <p style={{ fontSize: 13, color: L2, lineHeight: 1.75, margin: "0 0 32px", maxWidth: 640 }}>{s.subtitle}</p>
      )}
      <div style={{ display: "grid", gridTemplateColumns: "3fr 2fr", gap: 40, alignItems: "start" }}>
        <div style={{ borderRadius: 10, overflow: "hidden", boxShadow: "0 4px 32px rgba(0,0,0,0.10)" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={s.src} alt={s.sectionTitle} style={{ width: "100%", height: "auto", display: "block" }} />
        </div>
        <div>
          {s.annotations.map((ann, i) => (
            <AnnotationItem key={i} ann={ann} last={i === s.annotations.length - 1} />
          ))}
        </div>
      </div>
    </div>
  );
}

/* 06 — Mobile 3 screens + annotations */
function MobileSectionComp({ m }: { m: CaseMobileSection }) {
  return (
    <div style={{ padding: "56px 0" }}>
      <SectionMark n={m.sectionN} label={m.sectionLabel} />
      <SectionH2 maxWidth={700}>{m.sectionTitle}</SectionH2>
      {m.subtitle && (
        <p style={{ fontSize: 13, color: L2, lineHeight: 1.75, margin: "0 0 36px", maxWidth: 640 }}>{m.subtitle}</p>
      )}
      {/* 3 écrans mobiles côte à côte */}
      <div style={{ display: "flex", gap: 20, maxWidth: "78%", margin: "0 auto 44px" }}>
        {m.screens.map((sc, i) => (
          <div key={i} style={{ flex: 1 }}>
            <div style={{ borderRadius: 20, overflow: "hidden", boxShadow: "0 8px 32px rgba(0,0,0,0.12)" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={sc.src} alt={sc.caption} style={{ width: "100%", height: "auto", display: "block" }} />
            </div>
            <p style={{ fontSize: 10, color: L3, margin: "10px 0 0", textAlign: "center", lineHeight: 1.5 }}>{sc.caption}</p>
          </div>
        ))}
      </div>
      {/* Annotations A-E en grille 2 colonnes */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {m.annotations.map((ann, i) => (
          <AnnotationItem key={i} ann={ann} />
        ))}
      </div>
    </div>
  );
}

/* 08 — Tableau specs technique */
function SpecsTableSection({ st }: { st: { sectionN: string; sectionLabel: string; sectionTitle: string; subtitle?: string; rows: CaseSpecsRow[] } }) {
  return (
    <div style={{ padding: "56px 0" }}>
      <SectionMark n={st.sectionN} label={st.sectionLabel} />
      <SectionH2>{st.sectionTitle}</SectionH2>
      {st.subtitle && <p style={{ fontSize: 13, color: L2, lineHeight: 1.75, margin: "0 0 24px", maxWidth: 580 }}>{st.subtitle}</p>}
      <table style={{ width: "100%", borderCollapse: "collapse", marginTop: 8 }}>
        <thead>
          <tr style={{ background: "#f5f5f5" }}>
            {["Sujet", "Choix retenu", "Impact sur l'expérience"].map(h => (
              <th key={h} style={{ padding: "10px 14px", textAlign: "left", fontSize: 10, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: L3, borderBottom: S }}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {st.rows.map((row, i) => (
            <tr key={i} style={{ borderBottom: S }}>
              <td style={{ padding: "12px 14px", fontSize: 12, fontWeight: 600, color: L, verticalAlign: "top", width: "15%" }}>{row.subject}</td>
              <td style={{ padding: "12px 14px", fontSize: 12, color: L2, lineHeight: 1.65, verticalAlign: "top", width: "45%" }}>{row.choice}</td>
              <td style={{ padding: "12px 14px", fontSize: 12, color: L2, lineHeight: 1.65, verticalAlign: "top", width: "40%" }}>{row.impact}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* 09 — Tableau microcopie Avant / Après */
function MicrocopySection({ mt }: { mt: { sectionN: string; sectionLabel: string; sectionTitle: string; rows: CaseMicrocopyRow[] } }) {
  return (
    <div style={{ padding: "56px 0" }}>
      <SectionMark n={mt.sectionN} label={mt.sectionLabel} />
      <SectionH2>{mt.sectionTitle}</SectionH2>
      <table style={{ width: "100%", borderCollapse: "collapse", marginTop: 24 }}>
        <thead>
          <tr style={{ background: "#f5f5f5" }}>
            {["Emplacement", "Avant", "Après"].map(h => (
              <th key={h} style={{ padding: "10px 14px", textAlign: "left", fontSize: 10, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: L3, borderBottom: S }}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {mt.rows.map((row, i) => (
            <tr key={i} style={{ borderBottom: S }}>
              <td style={{ padding: "11px 14px", fontSize: 12, color: L3, verticalAlign: "top", width: "20%" }}>{row.location}</td>
              <td style={{ padding: "11px 14px", fontSize: 12, color: A, verticalAlign: "top", width: "35%", lineHeight: 1.6 }}>{row.before}</td>
              <td style={{ padding: "11px 14px", fontSize: 12, color: L2, verticalAlign: "top", width: "45%", lineHeight: 1.6 }}>{row.after}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* 10 + 11 — Accessibilité & Mesure côte à côte */
function AccessibilityMeasure({
  acc,
  mea,
}: {
  acc: { sectionN: string; sectionLabel: string; title: string; items: string[] };
  mea: { sectionN: string; sectionLabel: string; title: string; subtitle?: string; metrics: string[] };
}) {
  return (
    <div style={{ padding: "56px 0" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56, alignItems: "start" }}>
        {/* Accessibilité */}
        <div>
          <SectionMark n={acc.sectionN} label={acc.sectionLabel} />
          <SectionH2>{acc.title}</SectionH2>
          <ul style={{ margin: "16px 0 0", padding: 0, listStyle: "none" }}>
            {acc.items.map((item, i) => (
              <li key={i} style={{ marginBottom: 8, paddingLeft: 2 }}>
                <span style={{ fontSize: 12, color: L2, lineHeight: 1.65 }}>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        {/* Mesure */}
        <div>
          <SectionMark n={mea.sectionN} label={mea.sectionLabel} />
          <SectionH2>{mea.title}</SectionH2>
          {mea.subtitle && <p style={{ fontSize: 13, color: L2, lineHeight: 1.75, margin: "0 0 20px" }}>{mea.subtitle}</p>}
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <tbody>
              {mea.metrics.map((metric, i) => (
                <tr key={i} style={{ borderBottom: S }}>
                  <td style={{ padding: "10px 0", fontSize: 12, color: L2, lineHeight: 1.5 }}>{metric}</td>
                  <td style={{ padding: "10px 0", fontSize: 11, color: L3, textAlign: "right", whiteSpace: "nowrap" }}>[à mesurer]</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════
   SECTIONS SPÉCIFIQUES (PATTERN TOOLBOX)
══════════════════════════════════════════════════════ */

function DoubleDiamond() {
  const cx = 180; const cy = 160;
  const pts = { L: [0, cy], T: [cx, 0], R: [cx * 2, cy], B: [cx, cy * 2] } as const;
  const p = (arr: readonly number[]) => arr.join(",");
  const phases = [
    { name: "Découvrir",   color: "#C2693F", poly: `${p(pts.L)} ${p(pts.T)} ${p([cx, cy])}`, tx: 60,  ty: 70  },
    { name: "Développer",  color: "#3D7AB5", poly: `${p(pts.T)} ${p(pts.R)} ${p([cx, cy])}`, tx: cx*1.4, ty: 70  },
    { name: "Livrer",      color: "#3D9B72", poly: `${p(pts.R)} ${p(pts.B)} ${p([cx, cy])}`, tx: cx*1.4, ty: cy*1.6 },
    { name: "Définir",     color: "#B08830", poly: `${p(pts.L)} ${p([cx, cy])} ${p(pts.B)}`, tx: 60,  ty: cy*1.6 },
  ];
  const labels = [
    { text: "Explorer", x: 14,     y: cy + 14, anchor: "start"  },
    { text: "Problème défini", x: cx, y: 14,     anchor: "middle" },
    { text: "Bonne solution", x: cx * 2 - 14, y: cy + 14, anchor: "end" },
    { text: "Idées générées", x: cx, y: cy * 2 + 18, anchor: "middle" },
  ];
  return (
    <svg viewBox={`-20 -20 ${cx*2+40} ${cy*2+40}`} style={{ width: "100%", maxWidth: 400, margin: "32px auto 0", display: "block" }}>
      {phases.map(ph => (
        <polygon key={ph.name} points={ph.poly} fill={ph.color} fillOpacity={0.15} stroke={ph.color} strokeWidth={1.5} />
      ))}
      {/* Grid lines */}
      <line x1={pts.L[0]} y1={pts.L[1]} x2={pts.R[0]} y2={pts.R[1]} stroke="#ccc" strokeWidth={0.5} />
      <line x1={pts.T[0]} y1={pts.T[1]} x2={pts.B[0]} y2={pts.B[1]} stroke="#ccc" strokeWidth={0.5} />
      {/* Phase labels */}
      {phases.map(ph => (
        <text key={ph.name} x={ph.tx} y={ph.ty} textAnchor="middle" fill={ph.color} fontSize={10} fontWeight={700} fontFamily="'Clash Display', sans-serif">
          {ph.name}
        </text>
      ))}
      {/* Corner labels */}
      {labels.map((lb, i) => (
        <text key={i} x={lb.x} y={lb.y} textAnchor={lb.anchor as "start"|"middle"|"end"} fill="#999" fontSize={8} fontFamily="'Inter', sans-serif">
          {lb.text}
        </text>
      ))}
    </svg>
  );
}

function ToolboxPhaseSection({ phase }: { phase: ToolboxPhase }) {
  return (
    <div style={{ padding: "56px 0" }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 20 }}>
        <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: phase.color }}>{phase.n} — {phase.name}</span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 56, alignItems: "start" }}>
        <SectionH2 maxWidth={340}>{phase.name}</SectionH2>
        <p style={{ fontSize: 13, color: L2, lineHeight: 1.8, margin: 0 }}>{phase.intro}</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10, marginTop: 32 }}>
        {phase.methods.map((m, i) => (
          <div key={i} style={{ background: "#f7f7f7", borderRadius: 10, padding: "18px 16px", borderTop: `3px solid ${phase.color}` }}>
            <p style={{ fontWeight: 600, fontSize: 12, color: L, margin: "0 0 8px", lineHeight: 1.35 }}>{m.title}</p>
            <p style={{ fontSize: 11, color: L2, lineHeight: 1.7, margin: 0 }}>{m.desc}</p>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 20 }}>
        {phase.tools.map(t => (
          <span key={t} style={{ fontSize: 10, fontWeight: 500, color: phase.color, background: `${phase.color}14`, borderRadius: 20, padding: "3px 10px" }}>{t}</span>
        ))}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════
   SECTIONS SPÉCIFIQUES (PATTERN KINEO)
══════════════════════════════════════════════════════ */

function KineoStatsBlock({ data }: { data: { intro: string; footnote?: string; stats: KineoStat[] } }) {
  return (
    <div style={{ background: "#f7f7f7", borderRadius: 12, padding: "48px 48px 40px", margin: "0 0 0" }}>
      <p style={{ fontFamily: "'Clash Display', sans-serif", fontWeight: 600, fontSize: "clamp(16px, 1.6vw, 22px)", color: L, lineHeight: 1.3, margin: "0 0 40px", maxWidth: 580 }}>
        {data.intro}
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 32 }}>
        {data.stats.map((s, i) => (
          <div key={i}>
            <p style={{ fontFamily: "'Clash Display', sans-serif", fontWeight: 700, fontSize: "clamp(32px, 3.5vw, 52px)", letterSpacing: "-0.04em", color: L, margin: "0 0 8px", lineHeight: 1 }}>
              {s.value}
            </p>
            <p style={{ fontSize: 12, color: L2, lineHeight: 1.65, margin: 0 }}>{s.label}</p>
          </div>
        ))}
      </div>
      {data.footnote && <p style={{ fontSize: 10, color: L3, margin: "24px 0 0", lineHeight: 1.5 }}>{data.footnote}</p>}
    </div>
  );
}

function KineoPointDeVue({ data }: { data: { sectionN: string; sectionLabel: string; title: string; cols: Array<{ title: string; desc: string }> } }) {
  return (
    <div style={{ padding: "56px 0" }}>
      <SectionMark n={data.sectionN} label={data.sectionLabel} />
      <SectionH2 maxWidth={720}>{data.title}</SectionH2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20, marginTop: 32 }}>
        {data.cols.map((col, i) => (
          <div key={i} style={{ background: "#f7f7f7", borderRadius: 10, padding: "20px 18px" }}>
            <p style={{ fontWeight: 600, fontSize: 13, color: L, margin: "0 0 10px", lineHeight: 1.35 }}>{col.title}</p>
            <p style={{ fontSize: 12, color: L2, lineHeight: 1.7, margin: 0 }}>{col.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function KineoPatientSection({ data }: { data: { sectionN: string; sectionLabel: string; title: string; subtitle?: string; screens: Array<{ src: string; caption: string }> } }) {
  return (
    <div style={{ padding: "56px 0" }}>
      <SectionMark n={data.sectionN} label={data.sectionLabel} />
      <SectionH2 maxWidth={720}>{data.title}</SectionH2>
      {data.subtitle && <p style={{ fontSize: 13, color: L2, lineHeight: 1.75, margin: "0 0 40px", maxWidth: 640 }}>{data.subtitle}</p>}
      <div style={{ display: "flex", gap: 16, overflowX: "auto", paddingBottom: 4 }}>
        {data.screens.map((sc, i) => (
          <div key={i} style={{ flex: "0 0 auto", width: "calc((100% - 80px) / 6)" }}>
            <div style={{ borderRadius: 20, overflow: "hidden", boxShadow: "0 8px 24px rgba(0,0,0,0.12)" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={sc.src} alt={sc.caption} style={{ width: "100%", height: "auto", display: "block" }} />
            </div>
            <p style={{ fontSize: 10, color: L3, margin: "10px 0 0", textAlign: "center", lineHeight: 1.4 }}>{sc.caption}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function KineoPraticienSection({ data }: { data: { sectionN: string; sectionLabel: string; title: string; subtitle?: string; srcs: string[] } }) {
  const [main, ...rest] = data.srcs;
  return (
    <div style={{ padding: "56px 0" }}>
      <SectionMark n={data.sectionN} label={data.sectionLabel} />
      <SectionH2 maxWidth={720}>{data.title}</SectionH2>
      {data.subtitle && <p style={{ fontSize: 13, color: L2, lineHeight: 1.75, margin: "0 0 32px", maxWidth: 640 }}>{data.subtitle}</p>}
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ borderRadius: 10, overflow: "hidden", boxShadow: "0 4px 32px rgba(0,0,0,0.10)" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={main} alt={data.title} style={{ width: "100%", height: "auto", display: "block" }} />
        </div>
        {rest.length > 0 && (
          <div style={{ display: "grid", gridTemplateColumns: `repeat(${rest.length}, 1fr)`, gap: 16 }}>
            {rest.map((src, i) => (
              <div key={i} style={{ borderRadius: 10, overflow: "hidden", boxShadow: "0 4px 32px rgba(0,0,0,0.10)" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt="" style={{ width: "100%", height: "auto", display: "block" }} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function KineoMethodologySection({ data }: { data: { sectionN: string; sectionLabel: string; title: string; steps: Array<{ n: string; label: string; desc: string }> } }) {
  return (
    <div style={{ padding: "56px 0", borderTop: "1px solid rgba(0,0,0,0.06)" }}>
      <SectionMark n={data.sectionN} label={data.sectionLabel} />
      <SectionH2 maxWidth={720}>{data.title}</SectionH2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 16, marginTop: 32 }}>
        {data.steps.map((step, i) => (
          <div key={i} style={{ background: "#f7f7f7", borderRadius: 10, padding: "20px 20px" }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginBottom: 10 }}>
              <span style={{ fontFamily: "'Clash Display', sans-serif", fontWeight: 700, fontSize: 28, letterSpacing: "-0.04em", color: A, lineHeight: 1 }}>{step.n}</span>
              <span style={{ fontWeight: 700, fontSize: 13, color: L, lineHeight: 1.2 }}>{step.label}</span>
            </div>
            <p style={{ fontSize: 12, color: L2, lineHeight: 1.75, margin: 0 }}>{step.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function KineoResultsSection({ data }: { data: { sectionN: string; sectionLabel: string; title: string; metrics: Array<{ value: string; label: string; detail?: string }> } }) {
  return (
    <div style={{ padding: "56px 0", borderTop: "1px solid rgba(0,0,0,0.06)" }}>
      <SectionMark n={data.sectionN} label={data.sectionLabel} />
      <SectionH2 maxWidth={720}>{data.title}</SectionH2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 20, marginTop: 32 }}>
        {data.metrics.map((m, i) => (
          <div key={i} style={{ background: "#171717", borderRadius: 10, padding: "24px 22px" }}>
            <p style={{ fontFamily: "'Clash Display', sans-serif", fontWeight: 700, fontSize: "clamp(36px, 4vw, 56px)", letterSpacing: "-0.04em", color: A, margin: "0 0 10px", lineHeight: 1 }}>
              {m.value}
            </p>
            <p style={{ fontSize: 13, color: "rgba(255,255,255,0.75)", lineHeight: 1.6, margin: 0 }}>{m.label}</p>
            {m.detail && <p style={{ fontSize: 10, color: "rgba(255,255,255,0.35)", margin: "8px 0 0", lineHeight: 1.4 }}>{m.detail}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}

function KineoMesureSection({ data }: { data: { sectionN: string; sectionLabel: string; title: string; metrics: string[] } }) {
  return (
    <div style={{ padding: "56px 0" }}>
      <SectionMark n={data.sectionN} label={data.sectionLabel} />
      <SectionH2 maxWidth={720}>{data.title}</SectionH2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10, marginTop: 32 }}>
        {data.metrics.map((metric, i) => (
          <div key={i} style={{ background: "#f7f7f7", borderRadius: 10, padding: "18px 16px" }}>
            <p style={{ fontSize: 12, color: L2, lineHeight: 1.65, margin: "0 0 12px" }}>{metric}</p>
            <span style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: L3, border: S, borderRadius: 4, padding: "3px 8px" }}>[à mesurer]</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function KineoInsightSection({ data }: { data: { sectionN: string; sectionLabel: string; quote: string; before: { label: string; body: string }; after: { label: string; body: string } } }) {
  return (
    <div style={{ padding: "56px 0", borderTop: "1px solid rgba(0,0,0,0.06)" }}>
      <SectionMark n={data.sectionN} label={data.sectionLabel} />
      {/* Pull quote */}
      <div style={{ background: "#171717", borderRadius: 12, padding: "36px 40px", marginBottom: 28 }}>
        <p style={{ fontFamily: "'Clash Display', sans-serif", fontWeight: 600, fontSize: "clamp(18px, 2vw, 26px)", letterSpacing: "-0.02em", color: "#fff", lineHeight: 1.3, margin: 0, maxWidth: 680 }}>
          <span style={{ color: A, marginRight: 10 }}>"</span>{data.quote}<span style={{ color: A, marginLeft: 6 }}>"</span>
        </p>
      </div>
      {/* Before / After */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {[data.before, data.after].map((side, i) => (
          <div key={i} style={{ background: i === 0 ? "#f7f7f7" : "rgba(196,61,32,0.06)", borderRadius: 10, padding: "22px 20px", borderLeft: i === 1 ? `3px solid ${A}` : "3px solid transparent" }}>
            <p style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: i === 0 ? L3 : A, margin: "0 0 10px" }}>{side.label}</p>
            <p style={{ fontSize: 13, color: L2, lineHeight: 1.75, margin: 0 }}>{side.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function KineoDecisionsSection({ data }: { data: { sectionN: string; sectionLabel: string; title: string; items: Array<{ n: string; title: string; challenge: string; choice: string; why: string; rejected?: string }> } }) {
  return (
    <div style={{ padding: "56px 0", borderTop: "1px solid rgba(0,0,0,0.06)" }}>
      <SectionMark n={data.sectionN} label={data.sectionLabel} />
      <SectionH2 maxWidth={720}>{data.title}</SectionH2>
      <div style={{ display: "flex", flexDirection: "column", gap: 20, marginTop: 32 }}>
        {data.items.map((item, i) => (
          <div key={i} style={{ background: "#f7f7f7", borderRadius: 12, padding: "28px 28px" }}>
            {/* Header */}
            <div style={{ display: "flex", alignItems: "baseline", gap: 14, marginBottom: 18 }}>
              <span style={{ fontFamily: "'Clash Display', sans-serif", fontWeight: 700, fontSize: 36, letterSpacing: "-0.04em", color: A, lineHeight: 1, flexShrink: 0 }}>{item.n}</span>
              <p style={{ fontWeight: 700, fontSize: 15, color: L, margin: 0, lineHeight: 1.3 }}>{item.title}</p>
            </div>
            {/* Three cols: challenge / choice / why */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16, marginBottom: item.rejected ? 16 : 0 }}>
              {[
                { label: "Le défi", body: item.challenge },
                { label: "Le choix", body: item.choice },
                { label: "Pourquoi ça tient", body: item.why },
              ].map((col, j) => (
                <div key={j}>
                  <p style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: L3, margin: "0 0 8px" }}>{col.label}</p>
                  <p style={{ fontSize: 12, color: L2, lineHeight: 1.75, margin: 0 }}>{col.body}</p>
                </div>
              ))}
            </div>
            {/* Rejected alternative */}
            {item.rejected && (
              <div style={{ borderTop: "1px solid rgba(0,0,0,0.06)", paddingTop: 14, display: "flex", gap: 10, alignItems: "flex-start" }}>
                <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(196,61,32,0.5)", flexShrink: 0, paddingTop: 1 }}>Rejeté</span>
                <p style={{ fontSize: 11, color: L3, lineHeight: 1.65, margin: 0 }}>{item.rejected}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function KineoRetroSection({ data }: { data: { sectionN: string; sectionLabel: string; title: string; items: Array<{ title: string; body: string }> } }) {
  return (
    <div style={{ padding: "56px 0", borderTop: "1px solid rgba(0,0,0,0.06)" }}>
      <SectionMark n={data.sectionN} label={data.sectionLabel} />
      <SectionH2 maxWidth={720}>{data.title}</SectionH2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginTop: 32 }}>
        {data.items.map((item, i) => (
          <div key={i} style={{ background: "#f7f7f7", borderRadius: 10, padding: "22px 20px" }}>
            <p style={{ fontWeight: 700, fontSize: 13, color: L, margin: "0 0 10px", lineHeight: 1.35 }}>{item.title}</p>
            <p style={{ fontSize: 12, color: L2, lineHeight: 1.75, margin: 0 }}>{item.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Screenshots génériques (projets sans screensWithAnnotations) ── */
function GenericScreenshots({ screenshots }: { screenshots: CaseScreenshot[] }) {
  const groups: Array<CaseScreenshot | CaseScreenshot[]> = [];
  let i = 0;
  while (i < screenshots.length) {
    if (screenshots[i].mobile) {
      const mob: CaseScreenshot[] = [screenshots[i]];
      while (i + 1 < screenshots.length && screenshots[i + 1].mobile) { i++; mob.push(screenshots[i]); }
      groups.push(mob);
    } else {
      groups.push(screenshots[i]);
    }
    i++;
  }
  return (
    <>
      {groups.map((item, idx) => {
        if (Array.isArray(item)) {
          return (
            <div key={idx} style={{ display: "flex", gap: 20, maxWidth: "76%", margin: "0 auto 48px" }}>
              {item.map((ms, j) => (
                <div key={j} style={{ flex: 1 }}>
                  <div style={{ borderRadius: 20, overflow: "hidden", boxShadow: "0 8px 32px rgba(0,0,0,0.12)" }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={ms.src} alt={ms.caption} style={{ width: "100%", height: "auto", display: "block" }} />
                  </div>
                  <p style={{ fontSize: 11, color: L3, margin: "10px 0 0", textAlign: "center", lineHeight: 1.5 }}>{ms.caption}</p>
                </div>
              ))}
            </div>
          );
        }
        return (
          <div key={idx} style={{ marginBottom: 48 }}>
            <div style={{ borderRadius: 10, overflow: "hidden", boxShadow: "0 4px 32px rgba(0,0,0,0.10)" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.src} alt={item.caption} style={{ width: "100%", height: "auto", display: "block" }} />
            </div>
            {item.caption && <p style={{ fontSize: 11, color: L3, margin: "10px 0 0", textAlign: "center" }}>{item.caption}</p>}
          </div>
        );
      })}
    </>
  );
}

/* ══════════════════════════════════════════════════════
   PAYNOW LAYOUT
══════════════════════════════════════════════════════ */
function PaynowSections({ cc, isEn }: { cc: CaseContent; isEn: boolean }) {
  const div: React.CSSProperties = { padding: "56px 0" };
  const challenges  = cc.paynowChallenges       ?? [];
  const insights    = cc.paynowInsights          ?? [];
  const principles  = cc.paynowDesignPrinciples  ?? [];
  const flows       = cc.userFlows               ?? [];
  const modules     = cc.paynowModules           ?? [];
  const objectives  = cc.objectives              ?? [];
  const methods     = cc.methodologies           ?? [];
  const personas    = cc.personas                ?? [];
  const outcomes    = cc.outcomes                ?? [];
  const learnings   = cc.learnings               ?? [];

  return (
    <>
      {/* 02 Context & Challenge */}
      <div style={div}>
        <SectionMark n="02" label={isEn ? "Context & Challenge" : "Contexte & Défi"} />
        <div style={{ display: "grid", gridTemplateColumns: "2fr 3fr", gap: 56, alignItems: "start" }}>
          <SectionH2>{cc.missionTitle}</SectionH2>
          <div>
            {(cc.missionParagraphs ?? []).map((p, i, arr) => (
              <p key={i} style={{ fontSize: 13, color: L2, lineHeight: 1.75, margin: i < arr.length - 1 ? "0 0 12px" : 0 }}>{p}</p>
            ))}
          </div>
        </div>
        {challenges.length > 0 && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, marginTop: 32 }}>
            {challenges.map(ch => <Card key={ch.n} {...ch} />)}
          </div>
        )}
      </div>

      {/* 03 Objectives */}
      <div style={div}>
        <SectionMark n="03" label={isEn ? "Objectives" : "Objectifs"} />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
          {objectives.map(o => <Card key={o.n} {...o} />)}
        </div>
      </div>

      {/* 04 Research */}
      <div style={div}>
        <SectionMark n="04" label={isEn ? "Research & Exploration" : "Recherche & Exploration"} />
        {cc.researchIntro && <p style={{ fontSize: 13, color: L2, lineHeight: 1.75, margin: "0 0 20px", maxWidth: 640 }}>{cc.researchIntro}</p>}
        <div>
          {methods.map((m, i) => <MethodItem key={m.title} {...m} last={i === methods.length - 1} />)}
        </div>
      </div>

      {/* 05 Key Findings */}
      {insights.length > 0 && (
        <div style={div}>
          <SectionMark n="05" label={isEn ? "Key Findings" : "Insights clés"} />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {insights.map(ins => (
              <div key={ins.n} style={{ background: "#f5f5f5", borderRadius: 8, padding: "18px 16px" }}>
                <p style={{ fontWeight: 600, fontSize: 12, color: L, margin: "0 0 12px", lineHeight: 1.4 }}>{ins.title}</p>
                <p style={{ fontSize: 9, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: A, margin: "0 0 4px" }}>
                  {isEn ? "Design Opportunity" : "Opportunité design"}
                </p>
                <p style={{ fontSize: 11, color: L2, lineHeight: 1.65, margin: 0 }}>{ins.opportunity}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 06 Personas */}
      {personas.length > 0 && (
        <div style={div}>
          <SectionMark n="06" label="Personas" />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 10 }}>
            {personas.map((p, i) => <PersonaCard key={i} {...p} />)}
          </div>
        </div>
      )}

      {/* 07 Design Strategy */}
      {principles.length > 0 && (
        <div style={div}>
          <SectionMark n="07" label={isEn ? "Design Strategy" : "Stratégie design"} />
          <div style={{ maxWidth: 740 }}>
            {principles.map((pr, i) => <NumItem key={pr.n} {...pr} last={i === principles.length - 1} />)}
          </div>
        </div>
      )}

      {/* 08 IA & User Flows */}
      {flows.length > 0 && (
        <div style={div}>
          <SectionMark n="08" label={isEn ? "IA & User Flows" : "AI & User Flows"} />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {flows.map((flow, fi) => (
              <div key={fi} style={{ background: "#f5f5f5", borderRadius: 8, padding: "18px 16px" }}>
                <p style={{ fontWeight: 600, fontSize: 12, color: L, margin: "0 0 14px" }}>{flow.title}</p>
                <ol style={{ margin: 0, padding: 0, listStyle: "none" }}>
                  {flow.steps.map((step, si) => (
                    <li key={si} style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: si < flow.steps.length - 1 ? 10 : 0 }}>
                      <span style={{ flexShrink: 0, width: 18, height: 18, borderRadius: "50%", background: A, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 8, fontWeight: 800, color: "#fff", marginTop: 1 }}>{si + 1}</span>
                      <p style={{ fontSize: 11, color: L2, lineHeight: 1.65, margin: 0 }}>{step}</p>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 09 Final Solution */}
      {modules.length > 0 && (
        <div style={div}>
          <SectionMark n="09" label={isEn ? "Final Solution" : "Solution finale"} />
          {modules.map((mod, mi) => (
            <div
              key={mi}
              style={{
                marginBottom: mi < modules.length - 1 ? 48 : 0,
                paddingBottom: mi < modules.length - 1 ? 48 : 0,
                borderBottom: mi < modules.length - 1 ? "1px solid var(--color-sep-opaque)" : "none",
              }}
            >
              <div style={{ marginBottom: 20 }}>
                <p style={{ fontFamily: "'Clash Display', sans-serif", fontWeight: 700, fontSize: 18, color: L, margin: "0 0 4px", letterSpacing: "-0.02em" }}>{mod.title}</p>
                <p style={{ fontSize: 13, color: L3, margin: 0 }}>{mod.subtitle}</p>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, marginBottom: 24 }}>
                <div style={{ background: "#f5f5f5", borderRadius: 8, padding: "14px 14px" }}>
                  <p style={{ fontSize: 9, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: L3, margin: "0 0 6px" }}>{isEn ? "Problem" : "Problème"}</p>
                  <p style={{ fontSize: 11, color: L2, lineHeight: 1.65, margin: 0 }}>{mod.problem}</p>
                </div>
                <div style={{ background: "#171717", borderRadius: 8, padding: "14px 14px" }}>
                  <p style={{ fontSize: 9, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.4)", margin: "0 0 6px" }}>{isEn ? "UX Decision" : "Décision UX"}</p>
                  <p style={{ fontSize: 11, color: "rgba(255,255,255,0.72)", lineHeight: 1.65, margin: 0 }}>{mod.decision}</p>
                </div>
                <div style={{ background: "#f5f5f5", borderRadius: 8, padding: "14px 14px" }}>
                  <p style={{ fontSize: 9, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: L3, margin: "0 0 6px" }}>Solution</p>
                  <p style={{ fontSize: 11, color: L2, lineHeight: 1.65, margin: 0 }}>{mod.solution}</p>
                </div>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={mod.src}
                alt={mod.title}
                style={{ width: "100%", maxWidth: 900, borderRadius: 10, border: "1px solid var(--color-sep-opaque)", display: "block" }}
              />
            </div>
          ))}
        </div>
      )}

      {/* 10 Results & Learnings */}
      <div style={div}>
        <SectionMark n="10" label={isEn ? "Results & Learnings" : "Résultats & Apprentissages"} />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
          {outcomes.map((o, i) => <PlainCard key={i} {...o} />)}
        </div>
        <div style={{ maxWidth: 740, marginTop: 40 }}>
          {learnings.map((l, i) => <NumItem key={l.n} {...l} last={i === learnings.length - 1} />)}
        </div>
      </div>
    </>
  );
}

/* ══════════════════════════════════════════════════════
   MAIN COMPONENT
══════════════════════════════════════════════════════ */
export default function ProjectPageContent({ slug }: { slug: string }) {
  const router = useRouter();
  const { lang } = useLang();
  const tLang = lang === "en" ? "en" : "fr";

  const scrollRef = useRef<HTMLDivElement>(null);
  const [scrollPct, setScrollPct] = useState(0);

  const tileIdx  = PROJECT_TILES.findIndex(t => t.slug === slug);
  const tile: Tile | undefined              = PROJECT_TILES[tileIdx];
  const content: ProjectContent | undefined = tile ? MODAL_CONTENT[tile.id]?.[tLang] : undefined;

  const hasPrev  = tileIdx > 0;
  const hasNext  = tileIdx < PROJECT_TILES.length - 1;
  const prevSlug = hasPrev ? PROJECT_TILES[tileIdx - 1].slug : null;
  const nextSlug = hasNext ? PROJECT_TILES[tileIdx + 1].slug : null;
  const projectType = TILE_TYPES[tile?.id ?? 0]?.[tLang] ?? "";
  const isEn = lang === "en";

  function goBack() { setNavDir("left");  router.push("/"); }
  function goPrev() { if (!prevSlug) return; setNavDir("left");  router.push(`/projets/${prevSlug}`); }
  function goNext() { if (!nextSlug) return; setNavDir("right"); router.push(`/projets/${nextSlug}`); }

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.key === "Escape")     goBack();
      if (e.key === "ArrowLeft")  goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tileIdx, prevSlug, nextSlug]);

  function handleScroll() {
    const el = scrollRef.current;
    if (!el) return;
    const max = el.scrollHeight - el.clientHeight;
    setScrollPct(max > 0 ? el.scrollTop / max : 0);
  }

  const cc = CASE_CONTENT[tile.id]?.[tLang] ?? {};

  /* Un projet existe s'il a un tile ET soit un MODAL_CONTENT soit un CASE_CONTENT */
  const hasCaseContent = Object.keys(cc).length > 0;

  if (!tile || (!content && !hasCaseContent)) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p style={{ fontSize: 14, color: L3 }}>Projet introuvable.</p>
      </div>
    );
  }

  const wrap: React.CSSProperties = { maxWidth: 1200, margin: "0 auto", padding: "0 48px" };
  const divider: React.CSSProperties = { padding: "56px 0" };

  /* ─── Données ─────────────────────────── */
  const heroParagraphs    = cc.heroParagraphs    ?? [LP_M];
  const missionParagraphs = cc.missionParagraphs ?? [LP_L, LP_M];
  const meta              = cc.meta;
  const missionTitle      = cc.missionTitle;
  const conclusion        = cc.conclusion;

  /* Layout custom (Lisière) quand screenSections est présent */
  const isCustom   = !!cc.screenSections;
  /* Layout custom (Kineo) quand kineoStats est présent */
  const isKineo    = !!cc.kineoStats;
  /* Layout custom (Toolbox) quand toolboxPhases est présent */
  const isToolbox  = !!cc.toolboxPhases;
  /* Layout custom (PayNow) quand paynowModules est présent */
  const isPaynow   = !!cc.paynowModules;
  /* Titre de page surchargé */
  const pageTitle  = cc.heroTitle ?? tile.title;

  /* ─── Données génériques ─────────────── */
  const objectives = cc.objectives ?? [
    { n: "01", title: isEn ? "Simplify User Growth Monitoring" : "Simplifier le suivi utilisateur", desc: LP_S, dark: true },
    { n: "02", title: isEn ? "Centralize Core Information"     : "Centraliser l'information clé",   desc: LP_S },
    { n: "03", title: isEn ? "Create a Reassuring Experience"  : "Créer une expérience rassurante", desc: LP_S },
    { n: "04", title: isEn ? "Support Between Sessions"        : "Accompagner entre les sessions",  desc: LP_S },
  ];
  const strategicValues = cc.strategicValues ?? [
    { n: "01", title: isEn ? "Reduce Information Loss"     : "Réduire la perte d'information", desc: LP_M },
    { n: "02", title: isEn ? "Improve Shared Follow Up"    : "Améliorer le suivi partagé",      desc: LP_M },
    { n: "03", title: isEn ? "Build Full Trust Through UX" : "Créer de la confiance par l'UX", desc: LP_M },
  ];
  const challengeParagraphs = cc.challengeParagraphs ?? [LP_L, LP_M];
  const methodologies = cc.methodologies ?? [
    { title: isEn ? "Benchmark Analysis"   : "Analyse benchmark",    desc: LP_S },
    { title: isEn ? "User Flow"            : "Parcours utilisateur",  desc: LP_S },
    { title: isEn ? "Wireframing"          : "Wireframing",           desc: LP_S },
    { title: isEn ? "High-Fidelity Design" : "Design haute fidélité", desc: LP_S },
    { title: isEn ? "User Testing"         : "Tests utilisateurs",    desc: LP_S },
  ];
  const userNeeds           = cc.insightNeeds         ?? [LP_XS, LP_XS, LP_XS, LP_XS];
  const designOpportunities = cc.insightOpportunities ?? [LP_XS, LP_XS, LP_XS, LP_XS];
  const personas            = cc.personas             ?? [];
  const hasPersonas         = personas.length > 0;
  const features = cc.features ?? [
    { title: isEn ? "User Profile"         : "Profil utilisateur",   desc: LP_S },
    { title: isEn ? "Data Tracking"        : "Suivi des données",     desc: LP_S },
    { title: isEn ? "Medical Notes"        : "Notes médicales",       desc: LP_S },
    { title: isEn ? "Appointment Reminder" : "Rappel de rendez-vous", desc: LP_S },
  ];
  const screenshots         = cc.screenshots         ?? [];
  const technicalParagraphs = cc.technicalParagraphs ?? [LP_M, LP_M];
  const designParagraphs    = cc.designParagraphs    ?? [LP_M];
  const outcomes = cc.outcomes ?? [
    { title: isEn ? "Functional Application"    : "Application fonctionnelle", desc: LP_S },
    { title: isEn ? "Simplified Follow Up"      : "Suivi simplifié",           desc: LP_S },
    { title: isEn ? "Reassuring Experience"     : "Expérience rassurante",     desc: LP_S },
    { title: isEn ? "Stronger Product Thinking" : "Vision produit renforcée",  desc: LP_S },
  ];
  const learnings = cc.learnings ?? [
    { n: "01", title: isEn ? "Trust is a Core Part of UX"             : "La confiance est au cœur de l'UX",         desc: LP_M },
    { n: "02", title: isEn ? "Navigation Must Feel Effortless"        : "La navigation doit être fluide",            desc: LP_M },
    { n: "03", title: isEn ? "Design Makes Information Approachable"  : "Le design rend l'info accessible",          desc: LP_M },
    { n: "04", title: isEn ? "Building Changed the Way I Designed"    : "Construire a changé ma façon de designer",  desc: LP_M },
    { n: "05", title: isEn ? "A Product Requires Vision and Execution": "Un produit demande vision et exécution",    desc: LP_M },
  ];
  const n = (base: number) => String(hasPersonas ? base : base - 1).padStart(2, "0");

  return (
    <>
      {/* Barre de progression */}
      <div style={{ position: "fixed", top: 56, left: 0, right: 0, height: 2, zIndex: 200, background: F3, pointerEvents: "none" }}>
        <div style={{ height: "100%", background: A, width: `${scrollPct * 100}%`, transition: "width 0.1s linear" }} />
      </div>

      <div ref={scrollRef} data-page-root="" onScroll={handleScroll} style={{ minHeight: "100dvh", background: "#fff", paddingBottom: 80 }}>
        <div style={wrap}>

          {/* ── Nav ─────────────────────────────────────────── */}
          <div style={{ paddingTop: 72, paddingBottom: 36 }}>
            <button onClick={goBack} style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "none", border: "none", cursor: "pointer", padding: 0 }}>
              <span style={{ width: 28, height: 28, border: S, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="12" height="12" viewBox="0 0 14 14" fill="none" stroke={L} strokeWidth="2.2" strokeLinecap="round"><polyline points="9,2 4,7 9,12"/></svg>
              </span>
              <span style={{ fontSize: 13, fontWeight: 500, color: L }}>{isEn ? "Back" : "Retour"}</span>
            </button>
          </div>

          {/* ══ HERO ══════════════════════════════════════════ */}
          <div style={{ paddingBottom: 64 }}>
            {/* Tags */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 24 }}>
              {tile.label && (
                <span data-tweak-id={`${tile.slug}-label`} style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: L3, border: S, borderRadius: 20, padding: "4px 12px" }}>
                  {tile.label}
                </span>
              )}
              {projectType.split("·").filter(Boolean).map((t, i) => (
                <span key={i} style={{ fontSize: 10, fontWeight: 500, color: L3, border: S, borderRadius: 20, padding: "4px 12px" }}>
                  {t.trim()}
                </span>
              ))}
            </div>

            {/* Titre + meta en 2 colonnes */}
            <div style={{ display: "grid", gridTemplateColumns: meta ? "1fr 220px" : "1fr", gap: 96, alignItems: "start" }}>
              {/* Gauche : titre + paragraphes */}
              <div>
                <h1 data-tweak-id={`${tile.slug}-title`} style={{ fontFamily: "'Clash Display', sans-serif", fontWeight: 700, fontSize: "clamp(42px, 5.5vw, 72px)", letterSpacing: "-0.04em", lineHeight: 1.05, color: L, margin: "0 0 24px" }}>
                  {pageTitle}
                </h1>
                {heroParagraphs.map((p, i) => (
                  <p key={i} data-tweak-id={i === 0 ? `${tile.slug}-badge` : undefined} style={{ fontSize: 15, color: L2, lineHeight: 1.75, margin: "0 0 8px" }}>{p}</p>
                ))}
              </div>

              {/* Droite : meta empilé */}
              {meta && (
                <div style={{ display: "flex", flexDirection: "column", gap: 20, paddingTop: 6 }}>
                  {[
                    { label: isEn ? "Role"    : "Rôle",      value: meta.role },
                    { label: isEn ? "Scope"   : "Périmètre", value: meta.scope },
                    { label: isEn ? "Tools"   : "Outils",    value: meta.tools },
                    { label: isEn ? "Context" : "Contexte",  value: meta.context },
                  ].map(({ label, value }) => (
                    <div key={label} style={{ borderTop: "1px solid rgba(0,0,0,0.07)", paddingTop: 14 }}>
                      <p style={{ fontSize: 9, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: L3, margin: "0 0 5px" }}>{label}</p>
                      <p style={{ fontSize: 12, color: L2, lineHeight: 1.6, margin: 0 }}>{value}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* ══ LAYOUT TOOLBOX ════════════════════════════════ */}
          {isToolbox ? (
            <>
              <DoubleDiamond />
              {cc.toolboxPhases?.map(phase => (
                <ToolboxPhaseSection key={phase.n} phase={phase} />
              ))}
              {cc.toolboxCompanions && cc.toolboxCompanions.length > 0 && (
                <div style={{ padding: "56px 0" }}>
                  <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: L3, margin: "0 0 24px" }}>
                    {isEn ? "What accompanies every phase" : "Ce qui accompagne chaque phase"}
                  </p>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
                    {cc.toolboxCompanions.map((c, i) => (
                      <div key={i} style={{ background: "#f7f7f7", borderRadius: 10, padding: "18px 16px" }}>
                        <p style={{ fontWeight: 600, fontSize: 12, color: L, margin: "0 0 8px" }}>{c.title}</p>
                        <p style={{ fontSize: 11, color: L2, lineHeight: 1.7, margin: 0 }}>{c.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          ) : isKineo ? (
            <>
              {cc.kineoStats && <KineoStatsBlock data={cc.kineoStats} />}
              {cc.kineoPointDeVue && <KineoPointDeVue data={cc.kineoPointDeVue} />}
              {cc.kineoInsight && <KineoInsightSection data={cc.kineoInsight} />}
              {cc.kineoMethodology && <KineoMethodologySection data={cc.kineoMethodology} />}
              {cc.kineoDecisions && <KineoDecisionsSection data={cc.kineoDecisions} />}
              {cc.kineoPatientSection && <KineoPatientSection data={cc.kineoPatientSection} />}
              {cc.kineoPraticienSection && <KineoPraticienSection data={cc.kineoPraticienSection} />}
              {cc.kineoResults && <KineoResultsSection data={cc.kineoResults} />}
              {cc.kineoRetro && <KineoRetroSection data={cc.kineoRetro} />}
              {cc.kineoMesure && <KineoMesureSection data={cc.kineoMesure} />}
            </>
          ) : isPaynow ? (

            <PaynowSections cc={cc} isEn={isEn} />

          ) : (

          <>

          {/* ══ 01 — MISSION / LE PROBLÈME ════════════════════ */}
          <div style={divider}>
            <SectionMark n="01" label={isEn ? "Mission & Problem" : "Mission & Problème"} />
            {missionTitle ? (
              <div style={{ display: "grid", gridTemplateColumns: "2fr 3fr", gap: 56, alignItems: "start" }}>
                <SectionH2>{missionTitle}</SectionH2>
                <div>
                  {missionParagraphs.map((p, i) => (
                    <p key={i} style={{ fontSize: 13, color: L2, lineHeight: 1.75, margin: i < missionParagraphs.length - 1 ? "0 0 12px" : 0 }}>{p}</p>
                  ))}
                </div>
              </div>
            ) : (
              <div style={{ maxWidth: 740 }}>
                {missionParagraphs.map((p, i) => (
                  <p key={i} style={{ fontSize: 13, color: L2, lineHeight: 1.75, margin: i < missionParagraphs.length - 1 ? "0 0 12px" : 0 }}>{p}</p>
                ))}
              </div>
            )}
          </div>

          {/* ══ LAYOUT CUSTOM (Lisière) ════════════════════════ */}
          {isCustom ? (
            <>
              {cc.diagnostic && <DiagnosticSection d={cc.diagnostic} />}

              {cc.screenSections?.slice(0, 3).map(s => (
                <ScreenAnnotated key={s.sectionN} s={s} />
              ))}

              {cc.mobileSection && <MobileSectionComp m={cc.mobileSection} />}

              {cc.screenSections?.slice(3).map(s => (
                <ScreenAnnotated key={s.sectionN} s={s} />
              ))}

              {cc.specsTable && <SpecsTableSection st={cc.specsTable} />}

              {cc.microcopyTable && <MicrocopySection mt={cc.microcopyTable} />}

              {cc.accessibility && cc.measure && (
                <AccessibilityMeasure acc={cc.accessibility} mea={cc.measure} />
              )}
            </>
          ) : (
            /* ══ LAYOUT GÉNÉRIQUE ═════════════════════════════ */
            <>
              <div style={divider}>
                <SectionMark n="02" label={isEn ? "Objectives" : "Objectifs"} />
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
                  {objectives.map(o => <Card key={o.n} {...o} />)}
                </div>
              </div>

              <div style={divider}>
                <SectionMark n="03" label={isEn ? "Strategic Value" : "Valeur stratégique"} />
                <div style={{ maxWidth: 740 }}>
                  {strategicValues.map((v, i) => (
                    <NumItem key={v.n} {...v} last={i === strategicValues.length - 1} />
                  ))}
                </div>
              </div>

              <div style={divider}>
                <SectionMark n="04" label={isEn ? "The Challenge" : "Le défi"} />
                <div style={{ maxWidth: 740 }}>
                  {challengeParagraphs.map((p, i) => (
                    <p key={i} style={{ fontSize: 13, color: L2, lineHeight: 1.75, margin: i < challengeParagraphs.length - 1 ? "0 0 10px" : 0 }}>{p}</p>
                  ))}
                </div>
              </div>

              <div style={divider}>
                <SectionMark n="05" label={isEn ? "Research & Exploration" : "Recherche & Exploration"} />
                {cc.researchIntro && <p style={{ fontSize: 13, color: L2, lineHeight: 1.75, margin: "0 0 20px", maxWidth: 640 }}>{cc.researchIntro}</p>}
                <div>
                  {methodologies.map((m, i) => <MethodItem key={m.title} {...m} last={i === methodologies.length - 1} />)}
                </div>
              </div>

              <div style={divider}>
                <SectionMark n="06" label={isEn ? "Key Insights" : "Insights clés"} />
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48 }}>
                  <div>
                    <p style={{ fontWeight: 600, fontSize: 12, color: L, margin: "0 0 10px" }}>{isEn ? "User Needs Identified:" : "Besoins identifiés :"}</p>
                    {userNeeds.map((t, i) => <Bullet key={i} text={t} />)}
                  </div>
                  <div>
                    <p style={{ fontWeight: 600, fontSize: 12, color: L, margin: "0 0 10px" }}>{isEn ? "Design Opportunities:" : "Opportunités design :"}</p>
                    {designOpportunities.map((t, i) => <Bullet key={i} text={t} />)}
                  </div>
                </div>
              </div>

              {hasPersonas && (
                <div style={divider}>
                  <SectionMark n="07" label="Personas" />
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 10 }}>
                    {personas.map((p, i) => <PersonaCard key={i} {...p} />)}
                  </div>
                </div>
              )}

              <div style={divider}>
                <SectionMark n={n(8)} label={isEn ? "Core Features" : "Fonctionnalités"} />
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
                  {features.map((f, i) => <PlainCard key={i} {...f} />)}
                </div>
              </div>

              {screenshots.length > 0 && (
                <div style={divider}>
                  <SectionMark n={n(9)} label={isEn ? "Screens" : "Écrans"} />
                  <GenericScreenshots screenshots={screenshots} />
                </div>
              )}

              <div style={divider}>
                <SectionMark n={n(10)} label={isEn ? "Technical Implementation" : "Implémentation technique"} />
                <div style={{ maxWidth: 740 }}>
                  {technicalParagraphs.map((p, i) => (
                    <p key={i} style={{ fontSize: 13, color: L2, lineHeight: 1.75, margin: i < technicalParagraphs.length - 1 ? "0 0 10px" : 0 }}>{p}</p>
                  ))}
                </div>
              </div>

              <div style={divider}>
                <SectionMark n={n(11)} label={isEn ? "Design Direction" : "Direction design"} />
                <div style={{ maxWidth: 740 }}>
                  {designParagraphs.map((p, i) => (
                    <p key={i} style={{ fontSize: 13, color: L2, lineHeight: 1.75, margin: i < designParagraphs.length - 1 ? "0 0 10px" : 0 }}>{p}</p>
                  ))}
                </div>
              </div>

              <div style={divider}>
                <SectionMark n={n(12)} label={isEn ? "Outcomes" : "Résultats"} />
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
                  {outcomes.map((o, i) => <PlainCard key={i} {...o} />)}
                </div>
              </div>

              <div style={divider}>
                <SectionMark n={n(13)} label={isEn ? "My Learnings" : "Apprentissages"} />
                <div style={{ maxWidth: 740 }}>
                  {learnings.map((l, i) => <NumItem key={l.n} {...l} last={i === learnings.length - 1} />)}
                </div>
              </div>
            </>
          )}

          </>
          )} {/* fin isKineo */}
        </div>

        {/* ══ CONCLUSION ════════════════════════════════════ */}
        {conclusion && (
          <div style={{ background: "#171717", padding: "80px 0", marginTop: 32 }}>
            <div style={{ ...wrap, display: "grid", gridTemplateColumns: "1fr auto", gap: 48, alignItems: "end" }}>
              <div>
                <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: A, margin: "0 0 20px" }}>
                  {isEn ? "What I take away" : "Ce que je retiens"}
                </p>
                <blockquote style={{ fontFamily: "'Clash Display', sans-serif", fontWeight: 700, fontSize: "clamp(22px, 2.8vw, 36px)", letterSpacing: "-0.025em", lineHeight: 1.25, color: "#fff", margin: 0 }}>
                  {conclusion}
                </blockquote>
              </div>
              {cc.conclusionAttribution && (
                <p style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", lineHeight: 1.6, margin: 0, flexShrink: 0, textAlign: "right", maxWidth: 200 }}>
                  {cc.conclusionAttribution}
                </p>
              )}
            </div>
          </div>
        )}

        {/* ── Prev / Next ───────────────────────────────── */}
        <div style={{ ...wrap, marginTop: 64 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "28px 0" }}>
            {hasPrev ? (
              <button onClick={goPrev} style={{ display: "flex", alignItems: "center", gap: 12, background: "none", border: "none", cursor: "pointer", padding: 0 }}>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke={L} strokeWidth="2.2" strokeLinecap="round"><polyline points="9,2 4,7 9,12"/></svg>
                <div>
                  <p style={{ fontSize: 10, fontWeight: 600, color: L3, letterSpacing: "0.08em", textTransform: "uppercase", margin: "0 0 2px" }}>{isEn ? "Previous Project" : "Projet précédent"}</p>
                  <p style={{ fontSize: 14, fontWeight: 600, color: L, margin: 0 }}>{PROJECT_TILES[tileIdx - 1]?.title}</p>
                </div>
              </button>
            ) : <div />}

            {hasNext ? (
              <button onClick={goNext} style={{ display: "flex", alignItems: "center", gap: 12, background: "none", border: "none", cursor: "pointer", padding: 0 }}>
                <div style={{ textAlign: "right" }}>
                  <p style={{ fontSize: 10, fontWeight: 600, color: L3, letterSpacing: "0.08em", textTransform: "uppercase", margin: "0 0 2px" }}>{isEn ? "Next Project" : "Projet suivant"}</p>
                  <p style={{ fontSize: 14, fontWeight: 600, color: L, margin: 0 }}>{PROJECT_TILES[tileIdx + 1]?.title}</p>
                </div>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke={L} strokeWidth="2.2" strokeLinecap="round"><polyline points="5,2 10,7 5,12"/></svg>
              </button>
            ) : <div />}
          </div>
        </div>

      </div>
    </>
  );
}
