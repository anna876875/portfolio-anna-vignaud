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
  type ModalBlock,
  type ProjectContent,
} from "@/lib/projects-data";

/* ══════════════════════════════════════════════════════════════════
   SECTION GROUPING — regroupe les blocs en sections étiquetées
══════════════════════════════════════════════════════════════════ */
type SectionGroup = {
  label: string;
  number?: string;
  blocks: ModalBlock[];
};

function groupIntoSections(blocks: ModalBlock[]): SectionGroup[] {
  const groups: SectionGroup[] = [];
  let current: SectionGroup | null = null;

  function flush() {
    if (current && current.blocks.length > 0) groups.push(current);
    current = null;
  }

  for (const block of blocks) {
    if (block.type === "meta" || block.type === "case-hero" || block.type === "next-case") continue;

    if (block.type === "section-header") {
      flush();
      current = { label: block.title, number: block.number, blocks: [] };
      continue;
    }
    if (block.type === "case-summary") { flush(); groups.push({ label: "Contexte", blocks: [block] }); continue; }
    if (block.type === "decisions")    { flush(); groups.push({ label: "Décisions", blocks: [block] }); continue; }
    if (block.type === "case-recap")   { flush(); groups.push({ label: "Résultats", blocks: [block] }); continue; }
    if (block.type === "process-timeline") { flush(); groups.push({ label: "Processus", blocks: [block] }); continue; }

    if (!current) current = { label: "", blocks: [] };
    current.blocks.push(block);
  }
  flush();
  return groups;
}

/* ══════════════════════════════════════════════════════════════════
   PROCESS TIMELINE — composant interactif
══════════════════════════════════════════════════════════════════ */
function ProcessTimeline({ block }: { block: Extract<ModalBlock, { type: "process-timeline" }> }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const step = block.steps[activeIdx];
  const n = block.steps.length;
  const arrowPct = ((activeIdx * 2 + 1) / (n * 2)) * 100;
  const hasImages = step.images && step.images.length > 0;
  return (
    <div>
      <div style={{ position: "relative", display: "flex", justifyContent: "space-around", alignItems: "flex-start" }}>
        <div style={{ position: "absolute", top: 20, left: "10%", right: "10%", height: 1, background: "var(--color-sep-opaque)" }} />
        {block.steps.map((s, si) => {
          const isActive = si === activeIdx;
          return (
            <button key={si} onClick={() => setActiveIdx(si)} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, background: "none", border: "none", cursor: "pointer", position: "relative", zIndex: 1, padding: "0 8px" }}>
              <div style={{ width: 40, height: 40, borderRadius: "50%", background: isActive ? "var(--color-accent)" : "#fff", border: `1.5px solid ${isActive ? "var(--color-accent)" : "var(--color-sep-opaque)"}`, display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.2s" }}>
                <span style={{ fontFamily: "'Clash Display', sans-serif", fontWeight: 700, fontSize: 13, color: isActive ? "#fff" : "var(--color-label-3)" }}>{si + 1}</span>
              </div>
              <span className="hig-caption2" style={{ fontWeight: isActive ? 600 : 400, color: isActive ? "var(--color-label)" : "var(--color-label-3)", textAlign: "center", textTransform: "uppercase", letterSpacing: "0.07em", transition: "color 0.2s" }}>{s.label}</span>
            </button>
          );
        })}
      </div>
      <div style={{ position: "relative", height: 10, marginTop: 4 }}>
        <div style={{ position: "absolute", left: `calc(${arrowPct}% - 7px)`, top: 0, width: 0, height: 0, borderLeft: "7px solid transparent", borderRight: "7px solid transparent", borderBottom: "7px solid var(--color-sep-opaque)", transition: "left 0.25s ease" }} />
      </div>
      <div style={{ background: "var(--color-fill-4)", borderRadius: "0 12px 12px 12px", padding: "24px 28px", border: "1px solid var(--color-sep-opaque)", marginTop: 0 }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginBottom: 10 }}>
          <span style={{ fontFamily: "'Clash Display', sans-serif", fontWeight: 700, fontSize: 10, color: "var(--color-accent)", letterSpacing: "0.1em", textTransform: "uppercase" }}>{String(activeIdx + 1).padStart(2, "0")}</span>
          <h3 className="hig-title3" style={{ color: "var(--color-label)", margin: 0 }}>{step.label}</h3>
        </div>
        <p className="hig-body" style={{ color: "var(--color-label-2)", lineHeight: 1.75, margin: hasImages ? "0 0 20px" : 0, maxWidth: 560 }}>{step.description}</p>
        {hasImages && (
          <div style={{ display: "grid", gridTemplateColumns: step.images!.length === 1 ? "1fr" : "1fr 1fr", gap: 10 }}>
            {step.images!.map((img, ii) => (
              <div key={ii} style={{ borderRadius: 8, overflow: "hidden", background: "var(--color-fill-3)" }}>
                {img.src
                  // eslint-disable-next-line @next/next/no-img-element
                  ? <img src={img.src} alt={img.alt} style={{ width: "100%", height: "auto", display: "block" }} />
                  : <div style={{ minHeight: 100, display: "flex", alignItems: "center", justifyContent: "center" }}><span className="hig-caption2" style={{ color: "var(--color-label-3)" }}>{img.alt}</span></div>
                }
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   BLOCK CONTENT — rendu d'un bloc dans la colonne contenu
══════════════════════════════════════════════════════════════════ */
function BlockContent({ block }: { block: ModalBlock }) {
  if (block.type === "meta" || block.type === "case-hero" || block.type === "next-case") return null;

  /* Métriques — grille de stats */
  if (block.type === "metrics") {
    return (
      <div style={{ display: "grid", gridTemplateColumns: `repeat(${Math.min(block.items.length, 4)}, 1fr)`, gap: 1, margin: "0 0 20px", border: "1px solid var(--color-sep-opaque)", borderRadius: 10, overflow: "hidden" }}>
        {block.items.map((m, i) => (
          <div key={i} style={{ padding: "20px 16px", background: "#fff", borderRight: i < block.items.length - 1 ? "1px solid var(--color-sep-opaque)" : "none" }}>
            <div style={{ fontFamily: "'Clash Display', sans-serif", fontWeight: 700, fontSize: 28, letterSpacing: "-0.03em", color: m.color ?? "var(--color-accent)", lineHeight: 1, marginBottom: 4 }}>{m.value}</div>
            <div className="hig-caption2" style={{ color: "var(--color-label-3)" }}>{m.label}</div>
          </div>
        ))}
      </div>
    );
  }

  /* Texte corps */
  if (block.type === "text") {
    return <p className="hig-body" style={{ color: "var(--color-label-2)", lineHeight: 1.75, margin: "0 0 14px" }}>{block.body}</p>;
  }

  /* Highlight — citation */
  if (block.type === "highlight") {
    return (
      <div style={{ margin: "0 0 16px", paddingLeft: 14, borderLeft: "2px solid var(--color-accent)" }}>
        <p className="hig-body" style={{ fontStyle: "italic", color: "var(--color-label)", lineHeight: 1.7, margin: 0 }}>{block.text}</p>
      </div>
    );
  }

  /* Sous-titre */
  if (block.type === "subheader") {
    return <h3 className="hig-footnote" style={{ fontWeight: 700, letterSpacing: "0.07em", textTransform: "uppercase", color: "var(--color-label-3)", margin: "20px 0 8px" }}>{block.title}</h3>;
  }

  /* Image */
  if (block.type === "image") {
    return (
      <div style={{ margin: "0 0 16px" }}>
        <div style={{ width: "100%", borderRadius: 8, overflow: "hidden", background: "var(--color-fill-3)" }}>
          {block.imageSrc
            // eslint-disable-next-line @next/next/no-img-element
            ? <img src={block.imageSrc} alt={block.imageAlt} style={{ width: "100%", height: "auto", display: "block" }} />
            : <div style={{ padding: "40px 20px", textAlign: "center" }}><span className="hig-caption2" style={{ color: "var(--color-label-3)" }}>{block.imageAlt}</span></div>
          }
        </div>
        {block.caption && <p className="hig-caption1" style={{ color: "var(--color-label-3)", margin: "6px 0 0" }}>{block.caption}</p>}
      </div>
    );
  }

  /* Image-texte — image + 2 colonnes texte */
  if (block.type === "image-text") {
    return (
      <div style={{ margin: "0 0 16px" }}>
        {block.imageSrc
          // eslint-disable-next-line @next/next/no-img-element
          ? <img src={block.imageSrc} alt={block.imageAlt} style={{ width: "100%", height: "auto", display: "block", borderRadius: 8, marginBottom: 10 }} />
          : <div style={{ background: "var(--color-fill-3)", borderRadius: 8, padding: "16px", textAlign: "center", marginBottom: 10 }}><span className="hig-caption2" style={{ color: "var(--color-label-3)" }}>{block.imageAlt}</span></div>
        }
        {(block.leftText || block.rightText) && (
          <div style={{ display: "grid", gridTemplateColumns: block.leftText && block.rightText ? "1fr 1fr" : "1fr", gap: 8 }}>
            {block.leftText && <div style={{ background: "var(--color-fill-4)", borderRadius: 6, padding: "12px 14px", border: "1px solid var(--color-sep-opaque)" }}><p className="hig-footnote" style={{ color: "var(--color-label-2)", lineHeight: 1.6, margin: 0 }}>{block.leftText}</p></div>}
            {block.rightText && <div style={{ background: "var(--color-fill-4)", borderRadius: 6, padding: "12px 14px", border: "1px solid var(--color-sep-opaque)" }}><p className="hig-footnote" style={{ color: "var(--color-label-2)", lineHeight: 1.6, margin: 0 }}>{block.rightText}</p></div>}
          </div>
        )}
      </div>
    );
  }

  /* Microcopy */
  if (block.type === "microcopy") {
    return (
      <div style={{ margin: "0 0 16px" }}>
        <div style={{ background: "var(--color-label)", borderRadius: 8, padding: "16px 20px" }}>
          <p className="hig-body" style={{ fontStyle: "italic", color: "#fff", lineHeight: 1.5, margin: 0 }}>{block.text}</p>
        </div>
        <p className="hig-caption2" style={{ color: "var(--color-label-3)", margin: "6px 0 0" }}>{block.label}{block.note ? ` — ${block.note}` : ""}</p>
      </div>
    );
  }

  /* Callout */
  if (block.type === "callout") {
    return (
      <div style={{ margin: "0 0 16px", background: "var(--color-fill-4)", border: "1px solid var(--color-sep-opaque)", borderRadius: 8, padding: "16px 18px" }}>
        <p className="hig-callout" style={{ color: "var(--color-label-2)", lineHeight: 1.75, margin: 0 }}>
          <strong style={{ fontWeight: 600, color: "var(--color-label)" }}>{block.label} </strong>
          {block.text}
        </p>
      </div>
    );
  }

  /* Split */
  if (block.type === "split") {
    const paras = block.body.split("\n\n");
    return (
      <div style={{ margin: "0 0 16px" }}>
        {block.title && <h3 className="hig-title3" style={{ color: "var(--color-label)", margin: "0 0 10px" }}>{block.title}</h3>}
        {paras.map((p, idx) => <p key={idx} className="hig-body" style={{ color: "var(--color-label-2)", lineHeight: 1.75, margin: "0 0 12px" }}>{p}</p>)}
        {block.cards && block.cards.length > 0 && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 8 }}>
            {block.cards.map((card, ci) => (
              <div key={ci} style={{ background: card.color === "green" ? "color-mix(in srgb, var(--color-green) 10%, transparent)" : "color-mix(in srgb, var(--color-accent) 8%, transparent)", borderRadius: 8, padding: "14px 16px", border: `1px solid ${card.color === "green" ? "color-mix(in srgb, var(--color-green) 25%, transparent)" : "color-mix(in srgb, var(--color-accent) 20%, transparent)"}` }}>
                <p className="hig-footnote" style={{ fontWeight: 600, color: card.color === "green" ? "var(--color-green)" : "var(--color-accent)", margin: "0 0 6px" }}>{card.title}</p>
                <p className="hig-footnote" style={{ color: "var(--color-label-2)", lineHeight: 1.6, margin: 0 }}>{card.body}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  /* Showcase */
  if (block.type === "showcase") {
    return (
      <div style={{ margin: "0 0 16px", background: block.bg, borderRadius: 10, padding: "20px 16px 16px", overflow: "hidden" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {block.images.slice(0, 2).map((img, idx) => (
            <div key={idx} style={{ borderRadius: 8, overflow: "hidden", boxShadow: "0 4px 16px rgba(0,0,0,0.1)" }}>
              {img.src
                // eslint-disable-next-line @next/next/no-img-element
                ? <img src={img.src} alt={img.alt} style={{ width: "100%", height: "auto", display: "block" }} />
                : <div style={{ minHeight: 140, background: "var(--color-fill-3)", display: "flex", alignItems: "center", justifyContent: "center" }}><span className="hig-caption2" style={{ color: "var(--color-label-3)" }}>{img.alt}</span></div>
              }
            </div>
          ))}
        </div>
        {(block.captionLabel || block.caption) && (
          <p className="hig-footnote" style={{ color: "var(--color-label-2)", margin: "12px 0 0", lineHeight: 1.6 }}>
            {block.captionLabel && <strong style={{ fontWeight: 600 }}>{block.captionLabel} </strong>}
            {block.caption}
          </p>
        )}
      </div>
    );
  }

  /* Persona cards */
  if (block.type === "persona-cards") {
    return (
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, margin: "0 0 16px" }}>
        <div style={{ background: "color-mix(in srgb, var(--color-pink) 10%, transparent)", borderRadius: 10, padding: "16px 18px", border: "1px solid color-mix(in srgb, var(--color-pink) 25%, transparent)" }}>
          <p className="hig-footnote" style={{ fontWeight: 700, color: "var(--color-pink)", margin: "0 0 6px" }}>{block.left.title}</p>
          <p className="hig-footnote" style={{ color: "var(--color-label-2)", lineHeight: 1.6, margin: 0 }}>{block.left.body}</p>
        </div>
        <div style={{ background: "color-mix(in srgb, var(--color-green) 10%, transparent)", borderRadius: 10, padding: "16px 18px", border: "1px solid color-mix(in srgb, var(--color-green) 25%, transparent)" }}>
          <p className="hig-footnote" style={{ fontWeight: 700, color: "var(--color-green)", margin: "0 0 6px" }}>{block.right.title}</p>
          <p className="hig-footnote" style={{ color: "var(--color-label-2)", lineHeight: 1.6, margin: 0 }}>{block.right.body}</p>
        </div>
      </div>
    );
  }

  /* Images pair */
  if (block.type === "images-pair") {
    const renderImg = (img: { src?: string; alt: string }) => (
      <div style={{ borderRadius: 8, overflow: "hidden", background: "var(--color-fill-3)" }}>
        {img.src
          // eslint-disable-next-line @next/next/no-img-element
          ? <img src={img.src} alt={img.alt} style={{ width: "100%", height: "auto", display: "block" }} />
          : <div style={{ minHeight: 120, display: "flex", alignItems: "center", justifyContent: "center" }}><span className="hig-caption2" style={{ color: "var(--color-label-3)" }}>{img.alt}</span></div>
        }
      </div>
    );
    return (
      <div style={{ margin: "0 0 16px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {renderImg(block.left)} {renderImg(block.right)}
        </div>
        {block.caption && <p className="hig-caption1" style={{ color: "var(--color-label-3)", margin: "6px 0 0" }}>{block.caption}</p>}
      </div>
    );
  }

  /* Funnel diagram */
  if (block.type === "funnel-diagram") {
    return (
      <div style={{ margin: "0 0 16px", background: "var(--color-fill-4)", borderRadius: 10, padding: "20px 16px", border: "1px solid var(--color-sep-opaque)" }}>
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 16 }}>
          <div style={{ background: "var(--color-label)", borderRadius: 8, padding: "10px 20px", textAlign: "center", maxWidth: 280 }}>
            <p className="hig-footnote" style={{ fontWeight: 700, color: "#fff", margin: "0 0 3px" }}>{block.entry}</p>
            <p className="hig-caption2" style={{ color: "rgba(255,255,255,0.65)", margin: 0 }}>{block.entryDesc}</p>
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 16 }}>
          {[{ label: block.leftLabel, steps: block.leftSteps, color: "var(--color-pink)" }, { label: block.rightLabel, steps: block.rightSteps, color: "var(--color-green)" }].map((col, ci) => (
            <div key={ci} style={{ background: `color-mix(in srgb, ${col.color} 8%, transparent)`, borderRadius: 8, padding: 12, border: `1px solid color-mix(in srgb, ${col.color} 20%, transparent)` }}>
              <p className="hig-caption1" style={{ fontWeight: 700, color: col.color, margin: "0 0 8px" }}>{col.label}</p>
              {col.steps.map((s, si) => (
                <div key={si} style={{ background: "#fff", borderRadius: 6, padding: "8px 10px", marginBottom: 6, border: `1px solid color-mix(in srgb, ${col.color} 20%, transparent)` }}>
                  <p className="hig-caption2" style={{ fontWeight: 600, color: "var(--color-label)", margin: "0 0 2px" }}>{s.title}</p>
                  <p className="hig-caption2" style={{ color: "var(--color-label-3)", margin: 0 }}>{s.desc}</p>
                </div>
              ))}
            </div>
          ))}
        </div>
        <div style={{ display: "flex", justifyContent: "center" }}>
          <div style={{ background: "#fff", border: "1px solid var(--color-sep-opaque)", borderRadius: 8, padding: "10px 20px", textAlign: "center" }}>
            <p className="hig-caption1" style={{ fontWeight: 600, color: "var(--color-label)", margin: "0 0 3px" }}>{block.commonTitle}</p>
            <p className="hig-caption2" style={{ color: "var(--color-label-3)", margin: 0 }}>{block.commonDesc}</p>
          </div>
        </div>
      </div>
    );
  }

  /* Color swatches */
  if (block.type === "color-swatches") {
    return (
      <div style={{ margin: "0 0 16px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 6, marginBottom: 8 }}>
          {block.items.map((item, idx) => (
            <div key={idx} style={{ background: item.bg, borderRadius: 8, padding: "14px 12px", minHeight: 60, display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
              <p className="hig-caption2" style={{ fontWeight: 700, color: item.fg, margin: "0 0 2px" }}>{item.label}</p>
              <p className="hig-caption2" style={{ color: item.fg, opacity: 0.75, margin: 0 }}>{item.ratio}</p>
            </div>
          ))}
        </div>
        {block.note && <p className="hig-caption2" style={{ color: "var(--color-label-3)", margin: 0 }}>{block.note}</p>}
      </div>
    );
  }

  /* Process timeline */
  if (block.type === "process-timeline") {
    return <div style={{ margin: "0 0 16px" }}><ProcessTimeline block={block} /></div>;
  }

  /* ── Case blocks ──────────────────────────────────── */

  /* case-summary — 3 colonnes : problème | approche | résultat + cibles + contraintes */
  if (block.type === "case-summary") {
    return (
      <div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 1, marginBottom: 20, border: "1px solid var(--color-sep-opaque)", borderRadius: 8, overflow: "hidden" }}>
          {[
            { label: "Problème", text: block.problem, accent: true },
            { label: "Approche", text: block.answer, accent: false },
            { label: "Résultat visé", text: block.result, accent: false },
          ].map((col, ci) => (
            <div key={ci} style={{ padding: "16px 14px", background: col.accent ? "var(--color-label)" : "#fff", borderRight: ci < 2 ? "1px solid var(--color-sep-opaque)" : "none" }}>
              <p className="hig-caption2" style={{ fontWeight: 700, letterSpacing: "0.07em", textTransform: "uppercase", color: col.accent ? "rgba(255,255,255,0.55)" : "var(--color-label-3)", margin: "0 0 6px" }}>{col.label}</p>
              <p className="hig-footnote" style={{ color: col.accent ? "#fff" : "var(--color-label)", lineHeight: 1.6, margin: 0 }}>{col.text}</p>
            </div>
          ))}
        </div>
        {block.targets.length > 0 && (
          <div style={{ marginBottom: 16 }}>
            <p className="hig-caption2" style={{ fontWeight: 700, letterSpacing: "0.07em", textTransform: "uppercase", color: "var(--color-label-3)", margin: "0 0 8px" }}>Utilisateurs cibles</p>
            {block.targets.map((t, ti) => (
              <div key={ti} style={{ display: "flex", gap: 12, padding: "10px 0", borderBottom: "1px solid var(--color-sep-opaque)" }}>
                <span className="hig-footnote" style={{ fontWeight: 600, color: "var(--color-label)", flexShrink: 0, minWidth: 160 }}>{t.label}</span>
                <span className="hig-footnote" style={{ color: "var(--color-label-2)", lineHeight: 1.6 }}>{t.desc}</span>
              </div>
            ))}
          </div>
        )}
        {block.constraints.length > 0 && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            {block.constraints.map((c, ci) => (
              <span key={ci} className="hig-caption2" style={{ background: "var(--color-fill-4)", border: "1px solid var(--color-sep-opaque)", borderRadius: 20, padding: "3px 10px", color: "var(--color-label-2)" }}>{c}</span>
            ))}
          </div>
        )}
      </div>
    );
  }

  /* decisions — liste numérotée avec images */
  if (block.type === "decisions") {
    return (
      <div>
        {block.items.map((item, di) => (
          <div key={di} style={{ paddingBottom: 28, marginBottom: 28, borderBottom: di < block.items.length - 1 ? "1px solid var(--color-sep-opaque)" : "none" }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginBottom: 8 }}>
              <span className="hig-caption2" style={{ fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--color-accent)", flexShrink: 0 }}>#{String(di + 1).padStart(2, "0")}</span>
              <h3 className="hig-title3" style={{ color: "var(--color-label)", margin: 0 }}>{item.title}</h3>
            </div>
            <p className="hig-body" style={{ color: "var(--color-label-2)", lineHeight: 1.75, margin: "0 0 6px" }}>{item.text}</p>
            <p className="hig-footnote" style={{ color: "var(--color-accent)", fontStyle: "italic", margin: "0 0 14px" }}>→ {item.why}</p>
            {item.images && item.images.length > 0 && (
              <div style={{ display: item.stackedImages ? "flex" : "grid", flexDirection: "column", gridTemplateColumns: !item.stackedImages && item.images.length > 1 ? "1fr 1fr" : "1fr", gap: 8 }}>
                {item.images.map((img, ii) => (
                  <div key={ii} style={{ borderRadius: 8, overflow: "hidden", background: "var(--color-fill-3)" }}>
                    {img.src
                      // eslint-disable-next-line @next/next/no-img-element
                      ? <img src={img.src} alt={img.alt} style={{ width: "100%", height: "auto", display: "block" }} />
                      : <div style={{ minHeight: 100, display: "flex", alignItems: "center", justifyContent: "center" }}><span className="hig-caption2" style={{ color: "var(--color-label-3)" }}>{img.alt}</span></div>
                    }
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    );
  }

  /* case-recap — livrables + résultats + enseignements */
  if (block.type === "case-recap") {
    return (
      <div>
        {block.deliverables.length > 0 && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 1, marginBottom: 20, border: "1px solid var(--color-sep-opaque)", borderRadius: 8, overflow: "hidden" }}>
            {block.deliverables.map((d, di) => (
              <div key={di} style={{ padding: "14px 16px", background: "#fff", borderRight: di % 2 === 0 ? "1px solid var(--color-sep-opaque)" : "none", borderBottom: di < block.deliverables.length - 2 ? "1px solid var(--color-sep-opaque)" : "none" }}>
                <p className="hig-caption2" style={{ fontWeight: 700, letterSpacing: "0.07em", textTransform: "uppercase", color: "var(--color-accent)", margin: "0 0 4px" }}>{d.tag}</p>
                <p className="hig-footnote" style={{ color: "var(--color-label-2)", lineHeight: 1.6, margin: 0 }}>{d.text}</p>
              </div>
            ))}
          </div>
        )}
        {block.resultsDemonstrates && (
          <div style={{ marginBottom: 12, paddingLeft: 14, borderLeft: "2px solid var(--color-accent)" }}>
            <p className="hig-caption2" style={{ fontWeight: 700, letterSpacing: "0.07em", textTransform: "uppercase", color: "var(--color-label-3)", margin: "0 0 4px" }}>Ce que ça démontre</p>
            <p className="hig-footnote" style={{ color: "var(--color-label)", lineHeight: 1.6, margin: 0 }}>{block.resultsDemonstrates}</p>
          </div>
        )}
        {block.resultsToMeasure && (
          <div style={{ marginBottom: 16, paddingLeft: 14, borderLeft: "2px solid var(--color-sep-opaque)" }}>
            <p className="hig-caption2" style={{ fontWeight: 700, letterSpacing: "0.07em", textTransform: "uppercase", color: "var(--color-label-3)", margin: "0 0 4px" }}>À mesurer</p>
            <p className="hig-footnote" style={{ color: "var(--color-label-2)", lineHeight: 1.6, margin: 0 }}>{block.resultsToMeasure}</p>
          </div>
        )}
        {block.takeaways.length > 0 && (
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <p className="hig-caption2" style={{ fontWeight: 700, letterSpacing: "0.07em", textTransform: "uppercase", color: "var(--color-label-3)", margin: "0 0 4px" }}>Enseignements</p>
            {block.takeaways.map((t, ti) => (
              <div key={ti} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                <span style={{ color: "var(--color-accent)", flexShrink: 0 }}>→</span>
                <p className="hig-body" style={{ color: "var(--color-label)", lineHeight: 1.7, margin: 0 }}>{t}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  return null;
}

/* ══════════════════════════════════════════════════════════════════
   MAIN COMPONENT
══════════════════════════════════════════════════════════════════ */
export default function ProjectPageContent({ slug }: { slug: string }) {
  const router = useRouter();
  const { lang } = useLang();
  const tLang = lang === "en" ? "en" : "fr";

  const scrollRef = useRef<HTMLDivElement>(null);
  const [scrollPct, setScrollPct] = useState(0);

  const tileIdx = PROJECT_TILES.findIndex(t => t.slug === slug);
  const tile: Tile | undefined = PROJECT_TILES[tileIdx];
  const content: ProjectContent | undefined = tile ? MODAL_CONTENT[tile.id]?.[tLang] : undefined;

  const hasPrev = tileIdx > 0;
  const hasNext = tileIdx < PROJECT_TILES.length - 1;
  const prevSlug = hasPrev ? PROJECT_TILES[tileIdx - 1].slug : null;
  const nextSlug = hasNext ? PROJECT_TILES[tileIdx + 1].slug : null;

  const metaBlock = content?.blocks?.find((b): b is Extract<ModalBlock, { type: "meta" }> => b.type === "meta");
  const projectType = TILE_TYPES[tile?.id ?? 0]?.[tLang] ?? "";

  const heroTags = [
    metaBlock?.role,
    metaBlock?.scope,
    ...(metaBlock?.tools?.slice(0, 2) ?? []),
  ].filter((v): v is string => !!v && v.trim().length > 0);

  const sections = content?.blocks ? groupIntoSections(content.blocks) : [];

  function goBack() { setNavDir("left"); router.push("/"); }
  function goPrev() { if (!prevSlug) return; setNavDir("left"); router.push(`/projets/${prevSlug}`); }
  function goNext() { if (!nextSlug) return; setNavDir("right"); router.push(`/projets/${nextSlug}`); }

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.key === "Escape") goBack();
      if (e.key === "ArrowLeft") goPrev();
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

  if (!tile || !content) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="hig-body" style={{ color: "var(--color-label-3)" }}>Projet introuvable.</p>
      </div>
    );
  }

  /* Shared container style */
  const container: React.CSSProperties = {
    maxWidth: "var(--layout-xl)",
    margin: "0 auto",
    padding: "0 var(--sp-10)",
  };

  /* Two-column section row */
  const sectionRow: React.CSSProperties = {
    display: "grid",
    gridTemplateColumns: "160px 1fr",
    gap: "var(--sp-10)",
    padding: "var(--sp-8) 0",
    borderTop: "1px solid var(--color-sep-opaque)",
  };

  return (
    <>
      {/* Progress bar */}
      <div style={{ position: "fixed", top: 56, left: 0, right: 0, height: 2, zIndex: 200, background: "var(--color-sep-opaque)", pointerEvents: "none" }}>
        <div style={{ height: "100%", background: "var(--color-accent)", width: `${scrollPct * 100}%`, transition: "width 0.1s linear" }} />
      </div>

      <div
        ref={scrollRef}
        onScroll={handleScroll}
        data-page-root=""
        style={{ minHeight: "100dvh", background: "#fff", paddingBottom: "var(--sp-20)" }}
      >
        <div style={{ ...container, paddingTop: 72 }}>

          {/* ── Nav top ──────────────────────────────────────────── */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "var(--sp-8)" }}>
            <button
              onClick={goBack}
              style={{ display: "inline-flex", alignItems: "center", gap: 7, background: "none", border: "none", cursor: "pointer", padding: 0 }}
            >
              <svg width="16" height="16" viewBox="0 0 14 14" fill="none" stroke="var(--color-label)" strokeWidth="2.2" strokeLinecap="round"><polyline points="9,2 4,7 9,12"/></svg>
              <span className="hig-footnote" style={{ color: "var(--color-label)", fontWeight: 500 }}>
                {lang === "en" ? "Back" : "Retour"}
              </span>
            </button>
            <a
              href="mailto:vignaudanna87520@gmail.com"
              style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "none", border: "1px solid var(--color-sep-opaque)", borderRadius: 20, padding: "6px 14px", textDecoration: "none", cursor: "pointer" }}
            >
              <span className="hig-footnote" style={{ color: "var(--color-label)", fontWeight: 500 }}>
                {lang === "en" ? "Get In Touch" : "Me contacter"} →
              </span>
            </a>
          </div>

          {/* ── Hero — titre gauche, mockup droite ───────────────── */}
          <div style={{ display: "grid", gridTemplateColumns: tile.coverImage ? "1fr 400px" : "1fr", gap: "var(--sp-10)", alignItems: "start", paddingBottom: "var(--sp-8)", borderBottom: "1px solid var(--color-sep-opaque)" }}>

            {/* Gauche : catégorie + titre + tags + description */}
            <div>
              {/* Category tag */}
              {tile.label && (
                <span className="hig-caption2" style={{ display: "inline-block", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--color-label)", border: "1px solid var(--color-sep-opaque)", borderRadius: 20, padding: "3px 10px", marginBottom: "var(--sp-4)" }}>
                  {tile.label}
                </span>
              )}

              {/* Titre principal */}
              <h1
                data-tweak-id={`${slug}-title`}
                style={{ fontFamily: "'Clash Display', sans-serif", fontWeight: 700, fontSize: "clamp(32px, 3.5vw, 52px)", letterSpacing: "-0.04em", lineHeight: 1.08, color: "var(--color-label)", margin: "0 0 var(--sp-4)", maxWidth: 560 }}
              >
                {tile.title}
              </h1>

              {/* Type / rôle / outils — petite ligne */}
              {heroTags.length > 0 && (
                <p className="hig-caption2" style={{ color: "var(--color-label-3)", letterSpacing: "0.07em", textTransform: "uppercase", margin: "0 0 var(--sp-5)" }}>
                  {heroTags.join(" · ")}
                </p>
              )}

              {/* Badge / sous-titre */}
              {content.badge && (
                <p
                  data-tweak-id={`${slug}-badge`}
                  className="hig-body"
                  style={{ color: "var(--color-label-2)", lineHeight: 1.75, margin: "0 0 var(--sp-3)", maxWidth: 480 }}
                >
                  {content.badge}
                </p>
              )}

              {/* contextBody si disponible */}
              {content.contextBody && (
                <p className="hig-body" style={{ color: "var(--color-label-2)", lineHeight: 1.75, margin: 0, maxWidth: 480 }}>
                  {content.contextBody}
                </p>
              )}
            </div>

            {/* Droite : mockup */}
            {tile.coverImage && (
              <div style={{ position: "sticky", top: 80 }}>
                {tile.heroMockup ? (
                  <div style={{ borderRadius: "10px 10px 0 0", overflow: "hidden", boxShadow: "0 8px 48px rgba(0,0,0,0.12)" }}>
                    <div style={{ background: "#EBEBEB", padding: "8px 14px", display: "flex", alignItems: "center", gap: 6 }}>
                      {["#FF5F57","#FFBD2E","#28C840"].map(c => <div key={c} style={{ width: 10, height: 10, borderRadius: "50%", background: c }} />)}
                      <div style={{ flex: 1, background: "#fff", borderRadius: 4, padding: "3px 10px", marginLeft: 8 }}>
                        <span className="hig-caption2" style={{ color: "var(--color-label-3)" }}>{slug}.fr</span>
                      </div>
                    </div>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={tile.coverImage} alt={tile.title} style={{ width: "100%", height: "auto", display: "block" }} />
                  </div>
                ) : (
                  <div style={{ borderRadius: 12, overflow: "hidden" }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={tile.coverImage} alt={tile.title} style={{ width: "100%", height: "auto", display: "block" }} />
                  </div>
                )}
              </div>
            )}
          </div>

          {/* ── Sections — deux colonnes ─────────────────────────── */}
          {sections.length > 0 ? (
            sections.map((group, gi) => (
              <div key={gi} style={sectionRow}>
                {/* Colonne gauche : étiquette */}
                <div style={{ paddingTop: 2 }}>
                  {group.label && (
                    <p className="hig-caption2" style={{ fontWeight: 600, letterSpacing: "0.07em", textTransform: "uppercase", color: "var(--color-label-3)", margin: 0, lineHeight: 1.4 }}>
                      {group.number ? `${group.number} · ` : ""}{group.label}
                    </p>
                  )}
                </div>
                {/* Colonne droite : contenu */}
                <div>
                  {group.blocks.map((block, bi) => (
                    <BlockContent key={bi} block={block} />
                  ))}
                </div>
              </div>
            ))
          ) : (
            /* Fallback structure legacy : issues + phases + metrics + retro */
            <>
              {/* Métriques */}
              {content.metrics.length > 0 && (
                <div style={sectionRow}>
                  <div />
                  <div style={{ display: "grid", gridTemplateColumns: `repeat(${Math.min(content.metrics.length, 4)}, 1fr)`, gap: 1, border: "1px solid var(--color-sep-opaque)", borderRadius: 10, overflow: "hidden" }}>
                    {content.metrics.map((m, i) => (
                      <div key={i} style={{ padding: "20px 16px", background: "#fff", borderRight: i < content.metrics.length - 1 ? "1px solid var(--color-sep-opaque)" : "none" }}>
                        <div style={{ fontFamily: "'Clash Display', sans-serif", fontWeight: 700, fontSize: 28, letterSpacing: "-0.03em", color: m.color ?? "var(--color-accent)", lineHeight: 1, marginBottom: 4 }}>{m.value}</div>
                        <div className="hig-caption2" style={{ color: "var(--color-label-3)" }}>{m.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Contexte */}
              {(content.contextTitle || content.contextBody) && (
                <div style={sectionRow}>
                  <div style={{ paddingTop: 2 }}>
                    <p className="hig-caption2" style={{ fontWeight: 600, letterSpacing: "0.07em", textTransform: "uppercase", color: "var(--color-label-3)", margin: 0 }}>
                      {lang === "en" ? "Context" : "Contexte"}
                    </p>
                  </div>
                  <div>
                    {content.contextTitle && (
                      <h2 style={{ fontFamily: "'Clash Display', sans-serif", fontWeight: 700, fontSize: 26, letterSpacing: "-0.03em", color: "var(--color-label)", margin: "0 0 10px", lineHeight: 1.15 }}>
                        {content.contextTitle}
                      </h2>
                    )}
                    {content.contextBody && (
                      <p className="hig-body" style={{ color: "var(--color-label-2)", lineHeight: 1.75, margin: 0 }}>{content.contextBody}</p>
                    )}
                  </div>
                </div>
              )}

              {/* Enjeux */}
              {content.issues.length > 0 && (
                <div style={sectionRow}>
                  <div style={{ paddingTop: 2 }}>
                    <p className="hig-caption2" style={{ fontWeight: 600, letterSpacing: "0.07em", textTransform: "uppercase", color: "var(--color-label-3)", margin: 0 }}>
                      {lang === "en" ? "Challenges" : "Enjeux"}
                    </p>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    {content.issues.map((issue, ii) => (
                      <div key={ii} style={{ padding: "14px 16px", background: issue.accent ? "var(--color-label)" : "var(--color-fill-4)", borderRadius: 8, border: issue.accent ? "none" : "1px solid var(--color-sep-opaque)" }}>
                        {issue.tag && (
                          <p className="hig-caption2" style={{ fontWeight: 700, letterSpacing: "0.07em", textTransform: "uppercase", color: issue.accent ? "rgba(255,255,255,0.5)" : "var(--color-accent)", margin: "0 0 4px" }}>
                            {issue.tag}
                          </p>
                        )}
                        <p className="hig-footnote" style={{ fontWeight: 600, color: issue.accent ? "#fff" : "var(--color-label)", margin: "0 0 4px", lineHeight: 1.3 }}>{issue.title}</p>
                        <p className="hig-footnote" style={{ color: issue.accent ? "rgba(255,255,255,0.7)" : "var(--color-label-2)", margin: 0, lineHeight: 1.6 }}>{issue.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Processus */}
              {content.phases.length > 0 && (
                <div style={sectionRow}>
                  <div style={{ paddingTop: 2 }}>
                    <p className="hig-caption2" style={{ fontWeight: 600, letterSpacing: "0.07em", textTransform: "uppercase", color: "var(--color-label-3)", margin: 0 }}>
                      {lang === "en" ? "Process" : "Processus"}
                    </p>
                  </div>
                  <div>
                    {content.phases.map((phase, pi) => (
                      <div key={pi} style={{ paddingBottom: 14, marginBottom: 14, borderBottom: pi < content.phases.length - 1 ? "1px solid var(--color-sep-opaque)" : "none" }}>
                        <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginBottom: 4 }}>
                          <span className="hig-caption2" style={{ fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--color-accent)", flexShrink: 0 }}>#{phase.id}</span>
                          <span className="hig-footnote" style={{ fontWeight: 600, color: "var(--color-label)" }}>{phase.label}</span>
                        </div>
                        <p className="hig-footnote" style={{ color: "var(--color-label-2)", lineHeight: 1.6, margin: 0 }}>{phase.deliverables}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Rétrospective */}
              {content.retro && (
                <div style={sectionRow}>
                  <div style={{ paddingTop: 2 }}>
                    <p className="hig-caption2" style={{ fontWeight: 600, letterSpacing: "0.07em", textTransform: "uppercase", color: "var(--color-label-3)", margin: 0 }}>
                      {lang === "en" ? "Retrospective" : "Rétro"}
                    </p>
                  </div>
                  <div style={{ paddingLeft: 14, borderLeft: "2px solid var(--color-accent)" }}>
                    <p className="hig-body" style={{ fontStyle: "italic", color: "var(--color-label)", lineHeight: 1.75, margin: 0 }}>{content.retro}</p>
                  </div>
                </div>
              )}
            </>
          )}

        </div>

        {/* ── Prev / Next ──────────────────────────────────────── */}
        <div style={{ ...container, borderTop: "1px solid var(--color-sep-opaque)", marginTop: "var(--sp-16)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "var(--sp-8) 0" }}>
            {hasPrev ? (
              <button onClick={goPrev} style={{ display: "flex", alignItems: "center", gap: 12, background: "none", border: "none", cursor: "pointer", padding: 0 }}>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="var(--color-label)" strokeWidth="2.2" strokeLinecap="round"><polyline points="9,2 4,7 9,12"/></svg>
                <div style={{ textAlign: "left" }}>
                  <p className="hig-caption2" style={{ color: "var(--color-label-3)", margin: "0 0 2px", letterSpacing: "0.07em", textTransform: "uppercase" }}>
                    {lang === "en" ? "Previous" : "Précédent"}
                  </p>
                  <p className="hig-subhead" style={{ fontWeight: 600, color: "var(--color-label)", margin: 0 }}>{PROJECT_TILES[tileIdx - 1]?.title}</p>
                </div>
              </button>
            ) : <div />}

            {hasNext ? (
              <button onClick={goNext} style={{ display: "flex", alignItems: "center", gap: 12, background: "none", border: "none", cursor: "pointer", padding: 0 }}>
                <div style={{ textAlign: "right" }}>
                  <p className="hig-caption2" style={{ color: "var(--color-label-3)", margin: "0 0 2px", letterSpacing: "0.07em", textTransform: "uppercase" }}>
                    {lang === "en" ? "Next" : "Suivant"}
                  </p>
                  <p className="hig-subhead" style={{ fontWeight: 600, color: "var(--color-label)", margin: 0 }}>{PROJECT_TILES[tileIdx + 1]?.title}</p>
                </div>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="var(--color-label)" strokeWidth="2.2" strokeLinecap="round"><polyline points="5,2 10,7 5,12"/></svg>
              </button>
            ) : <div />}
          </div>
        </div>

      </div>
    </>
  );
}
