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
   PROCESS TIMELINE
══════════════════════════════════════════════════════════════════ */
function ProcessTimeline({ block, slug }: { block: Extract<ModalBlock, { type: "process-timeline" }>; isFirstVisible?: boolean; slug?: string }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const step = block.steps[activeIdx];
  const n = block.steps.length;
  const arrowPct = ((activeIdx * 2 + 1) / (n * 2)) * 100;
  const hasImages = step.images && step.images.length > 0;

  return (
    <div style={{ padding: "48px 0 32px" }}>
      {/* Frise */}
      <div style={{ position: "relative", display: "flex", justifyContent: "space-around", alignItems: "flex-start" }}>
        <div style={{ position: "absolute", top: 20, left: "10%", right: "10%", height: 1, background: "var(--color-sep-opaque)", zIndex: 0 }} />
        {block.steps.map((s, si) => {
          const isActive = si === activeIdx;
          return (
            <button key={si} onClick={() => setActiveIdx(si)} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10, background: "none", border: "none", cursor: "pointer", position: "relative", zIndex: 1, padding: "0 8px" }}>
              <div style={{ width: 40, height: 40, borderRadius: "50%", background: isActive ? "var(--color-accent)" : "#fff", border: `1.5px solid ${isActive ? "var(--color-accent)" : "var(--color-sep-opaque)"}`, display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.2s ease" }}>
                <span style={{ fontFamily: "'Clash Display', sans-serif", fontWeight: 700, fontSize: 13, color: isActive ? "#fff" : "var(--color-label-3)" }}>{si + 1}</span>
              </div>
              <span data-tweak-id={slug ? `${slug}-step-${si}-label` : undefined} className="hig-caption2" style={{ fontWeight: isActive ? 600 : 400, color: isActive ? "var(--color-label)" : "var(--color-label-3)", textAlign: "center", lineHeight: 1.3, textTransform: "uppercase", letterSpacing: "0.07em", transition: "color 0.2s" }}>
                {s.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Flèche */}
      <div style={{ position: "relative", height: 10, marginTop: 6 }}>
        <div style={{ position: "absolute", left: `calc(${arrowPct}% - 7px)`, top: 0, width: 0, height: 0, borderLeft: "7px solid transparent", borderRight: "7px solid transparent", borderBottom: "7px solid var(--color-sep-opaque)", transition: "left 0.25s ease" }} />
      </div>

      {/* Contenu */}
      <div style={{ background: "var(--color-fill-4)", borderRadius: "0 16px 16px 16px", padding: "32px", border: "1px solid var(--color-sep-opaque)" }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginBottom: 12 }}>
          <span style={{ fontFamily: "'Clash Display', sans-serif", fontWeight: 700, fontSize: 10, color: "var(--color-accent)", letterSpacing: "0.1em", textTransform: "uppercase" }}>
            {String(activeIdx + 1).padStart(2, "0")}
          </span>
          <h3 data-tweak-id={slug ? `${slug}-step-${activeIdx}-label` : undefined} className="hig-title3" style={{ color: "var(--color-label)", margin: 0 }}>
            {step.label}
          </h3>
        </div>
        <p data-tweak-id={slug ? `${slug}-step-${activeIdx}-desc` : undefined} className="hig-body" style={{ color: "var(--color-label-2)", lineHeight: 1.75, margin: hasImages ? "0 0 24px" : 0, maxWidth: 640 }}>
          {step.description}
        </p>
        {hasImages && (
          <div style={{ display: "grid", gridTemplateColumns: step.images!.length === 1 ? "1fr" : "1fr 1fr", gap: 12 }}>
            {step.images!.map((img, ii) => (
              <div key={ii} style={{ borderRadius: 12, overflow: "hidden", background: "var(--color-fill-3)" }}>
                {img.src
                  // eslint-disable-next-line @next/next/no-img-element
                  ? <img src={img.src} alt={img.alt} style={{ width: "100%", height: "auto", display: "block" }} />
                  : <div style={{ minHeight: 140, display: "flex", alignItems: "center", justifyContent: "center" }}><span className="hig-footnote" style={{ color: "var(--color-label-3)", padding: "0 16px", textAlign: "center" }}>{img.alt}</span></div>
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
   RENDER BLOCK — colonne unique, pas de sidebar
══════════════════════════════════════════════════════════════════ */
function RenderBlock({ block, i, metricsBlockIndex, isFirstVisible, slug }: {
  block: ModalBlock; i: number; metricsBlockIndex: number; isFirstVisible?: boolean; slug?: string;
}) {
  if (block.type === "meta") return null;

  /* Métriques inline — 3 colonnes */
  if (block.type === "metrics") {
    if (i === metricsBlockIndex) return null;
    return (
      <div style={{ display: "grid", gridTemplateColumns: `repeat(${Math.min(block.items.length, 3)}, 1fr)`, gap: 12, margin: "32px 0 40px" }}>
        {block.items.map((m, j) => (
          <div key={j} style={{ background: "var(--color-fill-4)", borderRadius: 12, padding: "24px 20px", textAlign: "center", border: "1px solid var(--color-sep-opaque)" }}>
            <div className="hig-largetitle" style={{ color: m.color ?? "var(--color-accent)", lineHeight: 1, marginBottom: 8, letterSpacing: "-0.03em" }}>{m.value}</div>
            <div className="hig-caption2" style={{ color: "var(--color-label-3)" }}>{m.label}</div>
          </div>
        ))}
      </div>
    );
  }

  /* Section header — style "01 | Titre" */
  if (block.type === "section-header") {
    return (
      <h2
        className="hig-title1"
        style={{ color: "var(--color-label)", margin: isFirstVisible ? "0 0 var(--sp-4)" : "var(--sp-10) 0 var(--sp-4)", lineHeight: 1.1, letterSpacing: "-0.03em" }}
      >
        {block.number && (
          <span style={{ fontFamily: "'Inter', sans-serif", fontWeight: 400, fontSize: "0.55em", color: "var(--color-accent)", letterSpacing: "0.08em", textTransform: "uppercase", verticalAlign: "middle", marginRight: 12 }}>
            {block.number.replace(".", "")} |
          </span>
        )}
        {block.title}
      </h2>
    );
  }

  if (block.type === "subheader") {
    return (
      <h3 className="hig-title3" style={{ color: "var(--color-label)", margin: "40px 0 12px" }}>
        {block.title}
      </h3>
    );
  }

  if (block.type === "text") {
    return (
      <p className="hig-body" style={{ color: "var(--color-label-2)", lineHeight: 1.8, margin: "0 0 24px" }}>
        {block.body}
      </p>
    );
  }

  if (block.type === "image") {
    return (
      <div style={{ margin: "32px 0 40px" }}>
        <div style={{ width: "100%", minHeight: 280, borderRadius: 14, overflow: "hidden", background: block.imageSrc ? "transparent" : "var(--color-fill-3)", border: block.imageSrc ? "none" : "1px dashed var(--color-sep-opaque)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          {block.imageSrc
            // eslint-disable-next-line @next/next/no-img-element
            ? <img src={block.imageSrc} alt={block.imageAlt} style={{ width: "100%", height: "auto", display: "block" }} />
            : <span className="hig-footnote" style={{ color: "var(--color-label-3)", padding: "40px 24px", textAlign: "center" }}>{block.imageAlt}</span>
          }
        </div>
        {block.caption && (
          <p className="hig-caption1" style={{ color: "var(--color-label-3)", margin: "8px 0 0", lineHeight: 1.5 }}>
            {block.caption}
          </p>
        )}
      </div>
    );
  }

  if (block.type === "highlight") {
    return (
      <div style={{ margin: "40px 0", padding: "28px 32px", background: "var(--color-fill-4)", borderRadius: 14, borderLeft: "3px solid var(--color-accent)" }}>
        <p className="hig-title3" style={{ fontStyle: "italic", color: "var(--color-label)", margin: 0, lineHeight: 1.55 }}>
          {block.text}
        </p>
      </div>
    );
  }

  /* Split : rendu colonne unique dans ce template */
  if (block.type === "split") {
    const paragraphs = block.body.split("\n\n");
    const hasCards = block.cards && block.cards.length > 0;
    return (
      <div style={{ margin: isFirstVisible ? "0 0 var(--sp-8)" : "var(--sp-10) 0 var(--sp-8)" }}>
        <h2 className="hig-title1" style={{ color: "var(--color-label)", margin: "0 0 var(--sp-4)", letterSpacing: "-0.03em", lineHeight: 1.1 }}>
          {block.title}
        </h2>
        <div>
          {paragraphs.map((p, idx) => (
            <p key={idx} className="hig-body" style={{ color: "var(--color-label-2)", lineHeight: 1.8, margin: idx < paragraphs.length - 1 || hasCards ? "0 0 16px" : 0 }}>
              {p}
            </p>
          ))}
          {hasCards && (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 16 }}>
              {block.cards!.map((card, ci) => (
                <div key={ci} style={{ background: card.color === "green" ? "color-mix(in srgb, var(--color-green) 10%, transparent)" : "color-mix(in srgb, var(--color-accent) 8%, transparent)", borderRadius: 12, padding: 20, border: `1px solid ${card.color === "green" ? "color-mix(in srgb, var(--color-green) 25%, transparent)" : "color-mix(in srgb, var(--color-accent) 20%, transparent)"}` }}>
                  <p className="hig-footnote" style={{ fontWeight: 600, color: card.color === "green" ? "var(--color-green)" : "var(--color-accent)", margin: "0 0 8px" }}>{card.title}</p>
                  <p className="hig-footnote" style={{ color: "var(--color-label-2)", lineHeight: 1.65, margin: 0 }}>{card.body}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  if (block.type === "showcase") {
    return (
      <div style={{ margin: isFirstVisible ? "0 0 56px" : "32px 0 56px", background: block.bg, borderRadius: 20, padding: "32px 24px 24px", overflow: "hidden" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {block.images.slice(0, 2).map((img, idx) => (
            <div key={idx} style={{ borderRadius: 10, overflow: "hidden", boxShadow: "0 4px 20px rgba(0,0,0,0.12)" }}>
              {img.src
                // eslint-disable-next-line @next/next/no-img-element
                ? <img src={img.src} alt={img.alt} style={{ width: "100%", height: "auto", display: "block" }} />
                : <div style={{ minHeight: 180, background: "var(--color-fill-3)", display: "flex", alignItems: "center", justifyContent: "center" }}><span className="hig-footnote" style={{ color: "var(--color-label-3)", padding: "0 16px", textAlign: "center" }}>{img.alt}</span></div>
              }
            </div>
          ))}
        </div>
        {(block.captionLabel || block.caption) && (
          <p className="hig-footnote" style={{ color: "var(--color-label-2)", margin: "16px 0 0", lineHeight: 1.65 }}>
            {block.captionLabel && <strong style={{ fontWeight: 600 }}>{block.captionLabel} </strong>}
            {block.caption}
          </p>
        )}
      </div>
    );
  }

  if (block.type === "process-timeline") {
    return <ProcessTimeline block={block} isFirstVisible={isFirstVisible} slug={slug} />;
  }

  if (block.type === "callout") {
    return (
      <div style={{ margin: "24px 0 32px", background: "var(--color-fill-4)", border: "1px solid var(--color-sep-opaque)", borderRadius: 14, padding: "20px 24px" }}>
        <p className="hig-callout" style={{ color: "var(--color-label-2)", lineHeight: 1.75, margin: 0 }}>
          <strong style={{ fontWeight: 600, color: "var(--color-label)" }}>{block.label} </strong>
          {block.text}
        </p>
      </div>
    );
  }

  if (block.type === "persona-cards") {
    return (
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, margin: "16px 0 24px" }}>
        <div style={{ background: "color-mix(in srgb, var(--color-pink) 10%, transparent)", borderRadius: 16, padding: 20, border: "1px solid color-mix(in srgb, var(--color-pink) 25%, transparent)" }}>
          <p className="hig-footnote" style={{ fontWeight: 700, color: "var(--color-pink)", margin: "0 0 8px" }}>{block.left.title}</p>
          <p className="hig-footnote" style={{ color: "var(--color-label-2)", lineHeight: 1.65, margin: 0 }}>{block.left.body}</p>
        </div>
        <div style={{ background: "color-mix(in srgb, var(--color-green) 10%, transparent)", borderRadius: 16, padding: 20, border: "1px solid color-mix(in srgb, var(--color-green) 25%, transparent)" }}>
          <p className="hig-footnote" style={{ fontWeight: 700, color: "var(--color-green)", margin: "0 0 8px" }}>{block.right.title}</p>
          <p className="hig-footnote" style={{ color: "var(--color-label-2)", lineHeight: 1.65, margin: 0 }}>{block.right.body}</p>
        </div>
      </div>
    );
  }

  if (block.type === "images-pair") {
    const renderImg = (img: { src?: string; alt: string }) => (
      <div style={{ borderRadius: 12, overflow: "hidden", background: "var(--color-fill-3)", minHeight: 160, display: "flex", alignItems: "center", justifyContent: "center" }}>
        {img.src
          // eslint-disable-next-line @next/next/no-img-element
          ? <img src={img.src} alt={img.alt} style={{ width: "100%", height: "auto", display: "block" }} />
          : <span className="hig-footnote" style={{ color: "var(--color-label-3)", padding: "0 16px", textAlign: "center" }}>{img.alt}</span>
        }
      </div>
    );
    return (
      <div style={{ margin: "24px 0 32px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {renderImg(block.left)}
          {renderImg(block.right)}
        </div>
        {block.caption && (
          <p className="hig-caption1" style={{ color: "var(--color-label-3)", margin: "8px 0 0", lineHeight: 1.5 }}>
            {block.caption}
          </p>
        )}
      </div>
    );
  }

  if (block.type === "funnel-diagram") {
    return (
      <div style={{ margin: "24px 0 32px", background: "var(--color-fill-4)", borderRadius: 16, padding: "24px 20px" }}>
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 20 }}>
          <div style={{ background: "var(--color-label)", borderRadius: 12, padding: "12px 24px", textAlign: "center", maxWidth: 320 }}>
            <p className="hig-footnote" style={{ fontWeight: 700, color: "#fff", margin: "0 0 4px" }}>{block.entry}</p>
            <p className="hig-caption2" style={{ color: "rgba(255,255,255,0.65)", lineHeight: 1.4, margin: 0 }}>{block.entryDesc}</p>
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 20 }}>
          <div style={{ background: "color-mix(in srgb, var(--color-pink) 8%, transparent)", borderRadius: 12, padding: 16, border: "1px solid color-mix(in srgb, var(--color-pink) 20%, transparent)" }}>
            <p className="hig-caption1" style={{ fontWeight: 700, color: "var(--color-pink)", margin: "0 0 12px" }}>{block.leftLabel}</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {block.leftSteps.map((s, si) => (
                <div key={si} style={{ background: "#fff", borderRadius: 8, padding: "8px 12px", border: "1px solid color-mix(in srgb, var(--color-pink) 20%, transparent)" }}>
                  <p className="hig-caption2" style={{ fontWeight: 600, color: "var(--color-label)", margin: "0 0 2px" }}>{s.title}</p>
                  <p className="hig-caption2" style={{ color: "var(--color-label-3)", lineHeight: 1.4, margin: 0 }}>{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
          <div style={{ background: "color-mix(in srgb, var(--color-green) 8%, transparent)", borderRadius: 12, padding: 16, border: "1px solid color-mix(in srgb, var(--color-green) 20%, transparent)" }}>
            <p className="hig-caption1" style={{ fontWeight: 700, color: "var(--color-green)", margin: "0 0 12px" }}>{block.rightLabel}</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {block.rightSteps.map((s, si) => (
                <div key={si} style={{ background: "#fff", borderRadius: 8, padding: "8px 12px", border: "1px solid color-mix(in srgb, var(--color-green) 20%, transparent)" }}>
                  <p className="hig-caption2" style={{ fontWeight: 600, color: "var(--color-label)", margin: "0 0 2px" }}>{s.title}</p>
                  <p className="hig-caption2" style={{ color: "var(--color-label-3)", lineHeight: 1.4, margin: 0 }}>{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "center" }}>
          <div style={{ background: "#fff", border: "1px solid var(--color-sep-opaque)", borderRadius: 12, padding: "12px 24px", textAlign: "center", maxWidth: 400 }}>
            <p className="hig-caption1" style={{ fontWeight: 600, color: "var(--color-label)", margin: "0 0 4px" }}>{block.commonTitle}</p>
            <p className="hig-caption2" style={{ color: "var(--color-label-3)", lineHeight: 1.5, margin: 0 }}>{block.commonDesc}</p>
          </div>
        </div>
      </div>
    );
  }

  if (block.type === "microcopy") {
    return (
      <div style={{ margin: "20px 0 32px" }}>
        <div style={{ background: "var(--color-label)", borderRadius: 12, padding: "20px 24px" }}>
          <p className="hig-title3" style={{ fontStyle: "italic", color: "#fff", lineHeight: 1.55, margin: 0 }}>{block.text}</p>
        </div>
        <p className="hig-caption2" style={{ color: "var(--color-label-3)", margin: "8px 0 0", lineHeight: 1.4 }}>
          {block.label}{block.note ? ` — ${block.note}` : ""}
        </p>
      </div>
    );
  }

  if (block.type === "color-swatches") {
    return (
      <div style={{ margin: "16px 0 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, marginBottom: 12 }}>
          {block.items.map((item, idx) => (
            <div key={idx} style={{ background: item.bg, borderRadius: 10, padding: "16px 12px", minHeight: 68, display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
              <p className="hig-caption2" style={{ fontWeight: 700, color: item.fg, margin: "0 0 2px" }}>{item.label}</p>
              <p className="hig-caption2" style={{ color: item.fg, opacity: 0.75, margin: 0 }}>{item.ratio}</p>
            </div>
          ))}
        </div>
        {block.note && <p className="hig-caption2" style={{ color: "var(--color-label-3)", margin: 0 }}>{block.note}</p>}
      </div>
    );
  }

  /* image-text — comparaison côte à côte */
  if (block.type === "image-text") {
    const hasImg = !!block.imageSrc;
    const hasTwoTexts = !!(block.leftText && block.rightText);
    return (
      <div style={{ margin: "24px 0 32px" }}>
        {hasImg && (
          <div style={{ borderRadius: 12, overflow: "hidden", marginBottom: 12 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={block.imageSrc} alt={block.imageAlt} style={{ width: "100%", height: "auto", display: "block" }} />
          </div>
        )}
        {!hasImg && (
          <div style={{ background: "var(--color-fill-3)", borderRadius: 12, padding: "16px 20px", marginBottom: 12, minHeight: 80, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span className="hig-footnote" style={{ color: "var(--color-label-3)", textAlign: "center" }}>{block.imageAlt}</span>
          </div>
        )}
        {hasTwoTexts ? (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div style={{ background: "var(--color-fill-4)", borderRadius: 10, padding: "14px 16px", border: "1px solid var(--color-sep-opaque)" }}>
              <p className="hig-footnote" style={{ color: "var(--color-label-2)", lineHeight: 1.65, margin: 0 }}>{block.leftText}</p>
            </div>
            <div style={{ background: "var(--color-fill-4)", borderRadius: 10, padding: "14px 16px", border: "1px solid var(--color-sep-opaque)" }}>
              <p className="hig-footnote" style={{ color: "var(--color-label-2)", lineHeight: 1.65, margin: 0 }}>{block.rightText}</p>
            </div>
          </div>
        ) : (block.leftText || block.rightText) ? (
          <p className="hig-footnote" style={{ color: "var(--color-label-2)", lineHeight: 1.65, margin: 0 }}>{block.leftText ?? block.rightText}</p>
        ) : null}
      </div>
    );
  }

  /* case-hero — le challenge est déjà dans le hero de page, on affiche juste les images si présentes */
  if (block.type === "case-hero") {
    if (!block.desktopSrc) return null;
    return (
      <div style={{ margin: "0 0 40px" }}>
        <div style={{ borderRadius: 12, overflow: "hidden", boxShadow: "0 4px 24px rgba(0,0,0,0.1)" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={block.desktopSrc} alt={block.desktopAlt} style={{ width: "100%", height: "auto", display: "block" }} />
        </div>
        {block.mobileSrc && (
          <div style={{ marginTop: 12, maxWidth: 240, borderRadius: 12, overflow: "hidden", boxShadow: "0 4px 24px rgba(0,0,0,0.1)" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={block.mobileSrc} alt={block.mobileAlt ?? ""} style={{ width: "100%", height: "auto", display: "block" }} />
          </div>
        )}
      </div>
    );
  }

  /* case-summary — contexte structuré : problème / approche / résultat + cibles + contraintes */
  if (block.type === "case-summary") {
    return (
      <div style={{ margin: isFirstVisible ? "0 0 var(--sp-8)" : "var(--sp-10) 0 var(--sp-8)" }}>
        <h2 className="hig-title1" style={{ fontFamily: "'Clash Display', sans-serif", letterSpacing: "-0.03em", color: "var(--color-label)", margin: "0 0 var(--sp-4)", lineHeight: 1.1 }}>
          <span style={{ fontFamily: "'Inter', sans-serif", fontWeight: 400, fontSize: "0.55em", color: "var(--color-accent)", letterSpacing: "0.08em", textTransform: "uppercase", verticalAlign: "middle", marginRight: 10 }}>01 |</span>
          Contexte
        </h2>
        {/* Ligne 3 colonnes : problème | réponse | résultat */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: "var(--sp-8)" }}>
          {[
            { label: "Problème", text: block.problem },
            { label: "Approche", text: block.answer },
            { label: "Résultat visé", text: block.result },
          ].map((col, ci) => (
            <div key={ci} style={{ background: ci === 0 ? "color-mix(in srgb, var(--color-accent) 7%, transparent)" : "var(--color-fill-4)", borderRadius: 12, padding: "20px 18px", border: `1px solid ${ci === 0 ? "color-mix(in srgb, var(--color-accent) 18%, transparent)" : "var(--color-sep-opaque)"}` }}>
              <p className="hig-caption2" style={{ fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: ci === 0 ? "var(--color-accent)" : "var(--color-label-3)", margin: "0 0 8px" }}>{col.label}</p>
              <p className="hig-footnote" style={{ color: "var(--color-label)", lineHeight: 1.65, margin: 0 }}>{col.text}</p>
            </div>
          ))}
        </div>

        {/* Cibles */}
        {block.targets.length > 0 && (
          <div style={{ marginBottom: "var(--sp-5)" }}>
            <p className="hig-caption2" style={{ fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--color-label-3)", margin: "0 0 10px" }}>Utilisateurs cibles</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {block.targets.map((t, ti) => (
                <div key={ti} style={{ background: "var(--color-fill-4)", borderRadius: 10, padding: "12px 16px", border: "1px solid var(--color-sep-opaque)", display: "flex", gap: 12 }}>
                  <span className="hig-footnote" style={{ fontWeight: 600, color: "var(--color-label)", flexShrink: 0, minWidth: 160 }}>{t.label}</span>
                  <span className="hig-footnote" style={{ color: "var(--color-label-2)", lineHeight: 1.6 }}>{t.desc}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Contraintes */}
        {block.constraints.length > 0 && (
          <div style={{ background: "var(--color-fill-4)", borderRadius: 10, padding: "14px 16px", border: "1px solid var(--color-sep-opaque)" }}>
            <p className="hig-caption2" style={{ fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--color-label-3)", margin: "0 0 10px" }}>Contraintes</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {block.constraints.map((c, ci) => (
                <span key={ci} className="hig-caption2" style={{ background: "#fff", border: "1px solid var(--color-sep-opaque)", borderRadius: 20, padding: "4px 12px", color: "var(--color-label-2)" }}>{c}</span>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  /* decisions — liste de décisions avec titre, texte, raison, images avant/après */
  if (block.type === "decisions") {
    return (
      <div style={{ margin: isFirstVisible ? "0 0 var(--sp-8)" : "0 0 var(--sp-8)" }}>
        <h2 className="hig-title1" style={{ fontFamily: "'Clash Display', sans-serif", letterSpacing: "-0.03em", color: "var(--color-label)", margin: "var(--sp-10) 0 var(--sp-6)", lineHeight: 1.1 }}>
          <span style={{ fontFamily: "'Inter', sans-serif", fontWeight: 400, fontSize: "0.55em", color: "var(--color-accent)", letterSpacing: "0.08em", textTransform: "uppercase", verticalAlign: "middle", marginRight: 10 }}>02 |</span>
          Décisions
        </h2>
        {block.items.map((item, di) => (
          <div key={di} style={{ marginBottom: "var(--sp-8)", paddingBottom: "var(--sp-8)", borderBottom: di < block.items.length - 1 ? "1px solid var(--color-sep-opaque)" : "none" }}>
            {/* Numéro + titre */}
            <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 12 }}>
              <span className="hig-caption2" style={{ fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--color-accent)", flexShrink: 0 }}>
                {String(di + 1).padStart(2, "0")}
              </span>
              <h3 className="hig-title2" style={{ fontFamily: "'Clash Display', sans-serif", color: "var(--color-label)", margin: 0, letterSpacing: "-0.02em" }}>
                {item.title}
              </h3>
            </div>

            {/* Description */}
            <p className="hig-body" style={{ color: "var(--color-label-2)", lineHeight: 1.75, margin: "0 0 10px" }}>{item.text}</p>

            {/* Raison — style citation */}
            <p className="hig-footnote" style={{ color: "var(--color-accent)", fontStyle: "italic", margin: "0 0 20px" }}>→ {item.why}</p>

            {/* Images */}
            {item.images && item.images.length > 0 && (
              <div style={{ display: item.stackedImages ? "flex" : "grid", flexDirection: item.stackedImages ? "column" : undefined, gridTemplateColumns: !item.stackedImages && item.images.length > 1 ? (item.reversed ? "1fr 1fr" : "1fr") : "1fr", gap: 10 }}>
                {item.images.map((img, ii) => (
                  <div key={ii} style={{ borderRadius: 10, overflow: "hidden", background: "var(--color-fill-3)" }}>
                    {img.src
                      // eslint-disable-next-line @next/next/no-img-element
                      ? <img src={img.src} alt={img.alt} style={{ width: "100%", height: "auto", display: "block" }} />
                      : <div style={{ minHeight: 120, display: "flex", alignItems: "center", justifyContent: "center" }}><span className="hig-footnote" style={{ color: "var(--color-label-3)", padding: "0 16px", textAlign: "center" }}>{img.alt}</span></div>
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

  /* case-recap — livrables, résultats et enseignements */
  if (block.type === "case-recap") {
    return (
      <div style={{ margin: isFirstVisible ? "0 0 48px" : "0 0 var(--sp-12)" }}>
        <h2 className="hig-title1" style={{ fontFamily: "'Clash Display', sans-serif", letterSpacing: "-0.03em", color: "var(--color-label)", margin: "var(--sp-10) 0 var(--sp-6)", lineHeight: 1.1 }}>
          <span style={{ fontFamily: "'Inter', sans-serif", fontWeight: 400, fontSize: "0.55em", color: "var(--color-accent)", letterSpacing: "0.08em", textTransform: "uppercase", verticalAlign: "middle", marginRight: 10 }}>03 |</span>
          Livrables & résultats
        </h2>
        {/* Livrables */}
        {block.deliverables.length > 0 && (
          <div style={{ marginBottom: "var(--sp-8)" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 10 }}>
              {block.deliverables.map((d, di) => (
                <div key={di} style={{ background: "var(--color-fill-4)", borderRadius: 10, padding: "16px 18px", border: "1px solid var(--color-sep-opaque)" }}>
                  <p className="hig-caption2" style={{ fontWeight: 700, letterSpacing: "0.07em", textTransform: "uppercase", color: "var(--color-accent)", margin: "0 0 6px" }}>{d.tag}</p>
                  <p className="hig-footnote" style={{ color: "var(--color-label-2)", lineHeight: 1.6, margin: 0 }}>{d.text}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Ce que ça démontre */}
        {block.resultsDemonstrates && (
          <div style={{ marginBottom: "var(--sp-5)", padding: "20px 24px", background: "var(--color-fill-4)", borderRadius: 12, borderLeft: "3px solid var(--color-accent)" }}>
            <p className="hig-caption2" style={{ fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--color-label-3)", margin: "0 0 8px" }}>Ce que ça démontre</p>
            <p className="hig-body" style={{ color: "var(--color-label)", lineHeight: 1.7, margin: 0 }}>{block.resultsDemonstrates}</p>
          </div>
        )}

        {/* Ce qu'il faudrait mesurer */}
        {block.resultsToMeasure && (
          <div style={{ marginBottom: "var(--sp-5)", padding: "20px 24px", background: "var(--color-fill-4)", borderRadius: 12, border: "1px solid var(--color-sep-opaque)" }}>
            <p className="hig-caption2" style={{ fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--color-label-3)", margin: "0 0 8px" }}>À mesurer</p>
            <p className="hig-body" style={{ color: "var(--color-label-2)", lineHeight: 1.7, margin: 0 }}>{block.resultsToMeasure}</p>
          </div>
        )}

        {/* Enseignements */}
        {block.takeaways.length > 0 && (
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {block.takeaways.map((t, ti) => (
              <div key={ti} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                <span style={{ color: "var(--color-accent)", flexShrink: 0, marginTop: 2 }}>→</span>
                <p className="hig-body" style={{ color: "var(--color-label)", lineHeight: 1.7, margin: 0 }}>{t}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  /* next-case — déjà géré par la nav Précédent/Suivant de la page */
  if (block.type === "next-case") return null;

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
  const metricsBlock = content?.blocks?.find((b): b is Extract<ModalBlock, { type: "metrics" }> => b.type === "metrics");
  const metricsBlockIndex = content?.blocks?.findIndex(b => b.type === "metrics") ?? -1;
  const firstVisibleIdx = content?.blocks?.findIndex((b, bi) =>
    b.type !== "meta" && !(b.type === "metrics" && bi === metricsBlockIndex)
  ) ?? -1;

  const projectType = TILE_TYPES[tile?.id ?? 0]?.[tLang] ?? "";

  /* Tags à afficher dans le hero */
  const heroTags = [
    metaBlock?.role,
    metaBlock?.scope,
    ...(metaBlock?.tools?.slice(0, 2) ?? []),
  ].filter((v): v is string => !!v && v.trim().length > 0);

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

  /* ── Progress bar ── */
  const progressBar = (
    <div style={{ position: "fixed", top: 56, left: 0, right: 0, height: 2, zIndex: 200, background: "var(--color-sep-opaque)", pointerEvents: "none" }}>
      <div style={{ height: "100%", background: "var(--color-accent)", width: `${scrollPct * 100}%`, transition: "width 0.1s linear" }} />
    </div>
  );

  /* ── Nav prev/next flottante ── */
  const pageNav = (
    <div style={{ position: "fixed", top: 60, right: "max(24px, calc(50% - 400px))", zIndex: 190, display: "flex", alignItems: "center", gap: 6 }}>
      <button onClick={goPrev} disabled={!hasPrev} style={{ display: "flex", alignItems: "center", gap: 5, background: "rgba(255,255,255,0.85)", backdropFilter: "blur(12px)", border: "1px solid " + (hasPrev ? "var(--color-sep-opaque)" : "transparent"), borderRadius: 20, padding: "6px 14px", cursor: hasPrev ? "pointer" : "default" }}>
        <svg width="11" height="11" viewBox="0 0 14 14" fill="none" stroke={hasPrev ? "var(--color-label)" : "var(--color-label-4)"} strokeWidth="2.2" strokeLinecap="round"><polyline points="9,2 4,7 9,12"/></svg>
        <span className="hig-caption2" style={{ fontWeight: 700, color: hasPrev ? "var(--color-label)" : "var(--color-label-4)" }}>Prev</span>
      </button>
      <button onClick={goNext} disabled={!hasNext} style={{ display: "flex", alignItems: "center", gap: 5, background: "rgba(255,255,255,0.85)", backdropFilter: "blur(12px)", border: "1px solid " + (hasNext ? "var(--color-sep-opaque)" : "transparent"), borderRadius: 20, padding: "6px 14px", cursor: hasNext ? "pointer" : "default" }}>
        <span className="hig-caption2" style={{ fontWeight: 700, color: hasNext ? "var(--color-label)" : "var(--color-label-4)" }}>Next</span>
        <svg width="11" height="11" viewBox="0 0 14 14" fill="none" stroke={hasNext ? "var(--color-label)" : "var(--color-label-4)"} strokeWidth="2.2" strokeLinecap="round"><polyline points="5,2 10,7 5,12"/></svg>
      </button>
    </div>
  );

  return (
    <>
      {progressBar}
      {pageNav}

      <div ref={scrollRef} onScroll={handleScroll} data-page-root="" style={{ minHeight: "100dvh", background: "#fff" }}>

        {/* ════════════════════════════════════════════════════════
            HERO — pleine largeur avec colonne de contenu centrée
        ════════════════════════════════════════════════════════ */}
        <section style={{ background: "#fff", marginTop: 58, borderBottom: "1px solid var(--color-sep-opaque)" }}>

          {/* Colonne de texte centrée */}
          <div style={{ maxWidth: "var(--layout-md)", margin: "0 auto", padding: "var(--sp-10) var(--sp-5) var(--sp-8)" }}>

            {/* Retour */}
            <button
              onClick={goBack}
              style={{ display: "inline-flex", alignItems: "center", gap: 7, background: "none", border: "none", cursor: "pointer", padding: 0, marginBottom: "var(--sp-8)" }}
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="var(--color-label-3)" strokeWidth="2.2" strokeLinecap="round"><polyline points="9,2 4,7 9,12"/></svg>
              <span className="hig-footnote" style={{ color: "var(--color-label-3)", fontWeight: 500 }}>
                {lang === "en" ? "Back to projects" : "Retour aux projets"}
              </span>
            </button>

            {/* Eyebrow */}
            {projectType && (
              <p className="hig-caption2" style={{ fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--color-accent)", margin: "0 0 var(--sp-3)" }}>
                {tile.label} · {projectType}
              </p>
            )}

            {/* Titre principal — Clash Display, taille DS */}
            <h1
              data-tweak-id={`${slug}-title`}
              style={{ fontFamily: "'Clash Display', sans-serif", fontWeight: 700, fontSize: 48, letterSpacing: "-0.04em", lineHeight: 1.08, color: "var(--color-label)", margin: "0 0 var(--sp-4)" }}
            >
              {tile.title}
            </h1>

            {/* Sous-titre */}
            {content.badge && (
              <p
                data-tweak-id={`${slug}-badge`}
                className="hig-body"
                style={{ color: "var(--color-label-2)", lineHeight: 1.6, margin: "0 0 var(--sp-6)" }}
              >
                {content.badge}
              </p>
            )}

            {/* Tags — bold uppercase, 1 par ligne, style Chaïma */}
            {heroTags.length > 0 && (
              <div style={{ display: "flex", flexDirection: "column", gap: "var(--sp-2)", margin: "0 0 var(--sp-8)" }}>
                {heroTags.map((tag, i) => (
                  <p
                    key={i}
                    className="hig-caption2"
                    style={{ fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--color-label)", margin: 0 }}
                  >
                    {tag}
                  </p>
                ))}
              </div>
            )}

            {/* Séparateur accent */}
            <div style={{ width: 40, height: 2, background: "var(--color-accent)" }} />
          </div>

          {/* Image hero — plus large que la colonne de texte */}
          {tile.coverImage && (
            <div style={{ maxWidth: "var(--layout-lg)", margin: "0 auto", padding: "0 var(--sp-5)" }}>
              {tile.heroMockup ? (
                <div style={{ borderRadius: "10px 10px 0 0", overflow: "hidden", boxShadow: "0 8px 48px rgba(0,0,0,0.12)" }}>
                  <div style={{ background: "#EBEBEB", padding: "8px 14px", display: "flex", alignItems: "center", gap: 6 }}>
                    <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#FF5F57" }} />
                    <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#FFBD2E" }} />
                    <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#28C840" }} />
                    <div style={{ flex: 1, background: "#fff", borderRadius: 4, padding: "3px 10px", marginLeft: 8 }}>
                      <span className="hig-caption2" style={{ color: "var(--color-label-3)" }}>pennyjuice.fr</span>
                    </div>
                  </div>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={tile.coverImage} alt={tile.title} style={{ width: "100%", height: "auto", display: "block" }} />
                </div>
              ) : (
                <div style={{ borderRadius: "10px 10px 0 0", overflow: "hidden" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={tile.coverImage} alt={tile.title} style={{ width: "100%", height: "auto", display: "block", maxHeight: 480, objectFit: "cover", objectPosition: "center top" }} />
                </div>
              )}
            </div>
          )}
        </section>

        {/* ════════════════════════════════════════════════════════
            CORPS — colonne unique centrée, variables DS
        ════════════════════════════════════════════════════════ */}
        <div style={{ maxWidth: "var(--layout-md)", margin: "0 auto", padding: "var(--sp-10) var(--sp-5) var(--sp-8)" }}>
          {content.blocks ? (
            content.blocks.map((block, i) => (
              <RenderBlock key={i} block={block} i={i} metricsBlockIndex={metricsBlockIndex} isFirstVisible={i === firstVisibleIdx} slug={slug} />
            ))
          ) : (
            /* Fallback si pas de blocks structurés */
            <>
              {content.contextTitle && (
                <h2 style={{ fontFamily: "'Clash Display', sans-serif", fontWeight: 700, fontSize: 36, letterSpacing: "-0.03em", color: "var(--color-label)", margin: "0 0 20px", lineHeight: 1.1 }}>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontWeight: 400, fontSize: "0.55em", color: "var(--color-accent)", letterSpacing: "0.08em", textTransform: "uppercase", verticalAlign: "middle", marginRight: 12 }}>01 |</span>
                  {content.contextTitle}
                </h2>
              )}
              {content.contextBody && (
                <p className="hig-body" style={{ color: "var(--color-label-2)", lineHeight: 1.8, margin: "0 0 48px" }}>{content.contextBody}</p>
              )}
              {content.issues && content.issues.length > 0 && (
                <>
                  <h2 style={{ fontFamily: "'Clash Display', sans-serif", fontWeight: 700, fontSize: 36, letterSpacing: "-0.03em", color: "var(--color-label)", margin: "var(--sp-10) 0 var(--sp-4)", lineHeight: 1.1 }}>
                    <span style={{ fontFamily: "'Inter', sans-serif", fontWeight: 400, fontSize: "0.55em", color: "var(--color-accent)", letterSpacing: "0.08em", textTransform: "uppercase", verticalAlign: "middle", marginRight: 12 }}>02 |</span>
                    {lang === "en" ? "Challenges" : "Défis"}
                  </h2>
                  <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 48 }}>
                    {content.issues.map((issue, ii) => (
                      <div key={ii} style={{ padding: "20px 24px", background: issue.accent ? "var(--color-label)" : "var(--color-fill-4)", borderRadius: 12, border: issue.accent ? "none" : "1px solid var(--color-sep-opaque)" }}>
                        {issue.tag && <p className="hig-caption2 font-semibold uppercase tracking-[0.07em]" style={{ color: issue.accent ? "var(--color-accent)" : "var(--color-label-3)", margin: "0 0 6px" }}>{issue.tag}</p>}
                        <p className="hig-subhead" style={{ fontWeight: 600, color: issue.accent ? "#fff" : "var(--color-label)", margin: "0 0 6px", lineHeight: 1.3 }}>{issue.title}</p>
                        <p className="hig-footnote" style={{ color: issue.accent ? "rgba(255,255,255,0.72)" : "var(--color-label-2)", margin: 0, lineHeight: 1.65 }}>{issue.desc}</p>
                      </div>
                    ))}
                  </div>
                </>
              )}
              {content.retro && (
                <>
                  <h2 style={{ fontFamily: "'Clash Display', sans-serif", fontWeight: 700, fontSize: 36, letterSpacing: "-0.03em", color: "var(--color-label)", margin: "var(--sp-10) 0 var(--sp-4)", lineHeight: 1.1 }}>
                    <span style={{ fontFamily: "'Inter', sans-serif", fontWeight: 400, fontSize: "0.55em", color: "var(--color-accent)", letterSpacing: "0.08em", textTransform: "uppercase", verticalAlign: "middle", marginRight: 12 }}>04 |</span>
                    {lang === "en" ? "Retrospective" : "Rétrospective"}
                  </h2>
                  <div style={{ margin: "0 0 32px", padding: "24px 32px", background: "var(--color-fill-4)", borderRadius: 14, borderLeft: "3px solid var(--color-accent)" }}>
                    <p className="hig-title3" style={{ fontStyle: "italic", color: "var(--color-label)", margin: 0, lineHeight: 1.6 }}>{content.retro}</p>
                  </div>
                </>
              )}
            </>
          )}
        </div>

        {/* ════════════════════════════════════════════════════════
            FOOTER NAV — Précédent / Suivant
        ════════════════════════════════════════════════════════ */}
        <div style={{ maxWidth: "var(--layout-md)", margin: "0 auto", padding: "0 var(--sp-5) var(--sp-20)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 32, borderTop: "1px solid var(--color-sep-opaque)" }}>
            {hasPrev ? (
              <button onClick={goPrev} style={{ display: "flex", alignItems: "center", gap: 12, background: "none", border: "none", cursor: "pointer", padding: 0 }}>
                <div style={{ width: 36, height: 36, borderRadius: "50%", background: "var(--color-fill-4)", border: "1px solid var(--color-sep-opaque)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="var(--color-label)" strokeWidth="2.2" strokeLinecap="round"><polyline points="9,2 4,7 9,12"/></svg>
                </div>
                <div style={{ textAlign: "left" }}>
                  <p className="hig-caption2 uppercase tracking-[0.05em]" style={{ color: "var(--color-label-3)", margin: "0 0 2px" }}>{lang === "en" ? "Previous" : "Précédent"}</p>
                  <p className="hig-subhead font-semibold" style={{ color: "var(--color-label)", margin: 0 }}>{PROJECT_TILES[tileIdx - 1]?.title}</p>
                </div>
              </button>
            ) : <div />}

            {hasNext ? (
              <button onClick={goNext} style={{ display: "flex", alignItems: "center", gap: 12, background: "none", border: "none", cursor: "pointer", padding: 0 }}>
                <div style={{ textAlign: "right" }}>
                  <p className="hig-caption2 uppercase tracking-[0.05em]" style={{ color: "var(--color-label-3)", margin: "0 0 2px" }}>{lang === "en" ? "Next" : "Suivant"}</p>
                  <p className="hig-subhead font-semibold" style={{ color: "var(--color-label)", margin: 0 }}>{PROJECT_TILES[tileIdx + 1]?.title}</p>
                </div>
                <div style={{ width: 36, height: 36, borderRadius: "50%", background: "var(--color-fill-4)", border: "1px solid var(--color-sep-opaque)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="var(--color-label)" strokeWidth="2.2" strokeLinecap="round"><polyline points="5,2 10,7 5,12"/></svg>
                </div>
              </button>
            ) : <div />}
          </div>
        </div>

      </div>
    </>
  );
}
