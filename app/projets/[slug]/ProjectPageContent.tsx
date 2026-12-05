"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useLang } from "@/components/ui/LanguageContext";
import { setNavDir } from "@/components/ui/navDir";
import {
  PROJECT_TILES,
  MODAL_CONTENT,
  type Tile,
  type ModalBlock,
  type ProjectContent,
} from "@/lib/projects-data";

/* ── ProcessTimeline ───────────────────────────────────────────── */
function ProcessTimeline({ block, slug }: { block: Extract<ModalBlock, { type: "process-timeline" }>; isFirstVisible?: boolean; slug?: string }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const step = block.steps[activeIdx];
  const n = block.steps.length;
  const arrowPct = ((activeIdx * 2 + 1) / (n * 2)) * 100;
  const hasImages = step.images && step.images.length > 0;

  return (
    <div style={{ padding: "var(--sp-16) 0" }}>

      {/* ── Frise ───────────────────────────────────── */}
      <div style={{ position: "relative", display: "flex", justifyContent: "space-around", alignItems: "flex-start" }}>
        {/* Ligne de connexion */}
        <div style={{
          position: "absolute", top: 20, left: "10%", right: "10%",
          height: 1, background: "var(--color-sep-opaque)", zIndex: 0,
        }} />

        {block.steps.map((s, si) => {
          const isActive = si === activeIdx;
          return (
            <button
              key={si}
              onClick={() => setActiveIdx(si)}
              style={{
                display: "flex", flexDirection: "column", alignItems: "center", gap: 10,
                background: "none", border: "none", cursor: "pointer",
                position: "relative", zIndex: 1, padding: "0 8px",
              }}
            >
              <div style={{
                width: 40, height: 40, borderRadius: "50%",
                background: isActive ? "var(--color-accent)" : "#fff",
                border: `1.5px solid ${isActive ? "var(--color-accent)" : "var(--color-sep-opaque)"}`,
                display: "flex", alignItems: "center", justifyContent: "center",
                boxShadow: isActive ? "0 2px 12px color-mix(in srgb, var(--color-accent) 30%, transparent)" : "none",
                transition: "all 0.2s ease",
              }}>
                <span style={{
                  fontFamily: "'Clash Display', sans-serif",
                  fontWeight: 700, fontSize: 13,
                  color: isActive ? "#fff" : "var(--color-label-3)",
                }}>
                  {si + 1}
                </span>
              </div>
              <span
                data-tweak-id={slug ? `${slug}-step-${si}-label` : undefined}
                className="hig-caption2"
                style={{
                  fontWeight: isActive ? 600 : 400,
                  color: isActive ? "var(--color-label)" : "var(--color-label-3)",
                  textAlign: "center", lineHeight: 1.3,
                  textTransform: "uppercase", letterSpacing: "0.07em",
                  transition: "color 0.2s",
                }}
              >
                {s.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* ── Flèche ──────────────────────────────────── */}
      <div style={{ position: "relative", height: 10, marginTop: 6 }}>
        <div style={{
          position: "absolute",
          left: `calc(${arrowPct}% - 7px)`,
          top: 0,
          width: 0, height: 0,
          borderLeft: "7px solid transparent",
          borderRight: "7px solid transparent",
          borderBottom: "7px solid var(--color-sep-opaque)",
          transition: "left 0.25s ease",
        }} />
      </div>

      {/* ── Panneau de contenu ──────────────────────── */}
      <div style={{
        background: "var(--color-fill-4)",
        borderRadius: "0 16px 16px 16px",
        padding: "var(--sp-8) var(--sp-8)",
        border: "1px solid var(--color-sep-opaque)",
      }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginBottom: "var(--sp-4)" }}>
          <span style={{
            fontFamily: "'Clash Display', sans-serif",
            fontWeight: 700, fontSize: 10,
            color: "var(--color-accent)",
            letterSpacing: "0.1em", textTransform: "uppercase",
          }}>
            {String(activeIdx + 1).padStart(2, "0")}
          </span>
          <h3
            data-tweak-id={slug ? `${slug}-step-${activeIdx}-label` : undefined}
            className="hig-title3"
            style={{ color: "var(--color-label)", margin: 0 }}
          >
            {step.label}
          </h3>
        </div>

        <p
          data-tweak-id={slug ? `${slug}-step-${activeIdx}-desc` : undefined}
          className="hig-body"
          style={{
            color: "var(--color-label-2)",
            lineHeight: 1.75,
            margin: hasImages ? "0 0 var(--sp-6)" : 0,
            maxWidth: 680,
          }}
        >
          {step.description}
        </p>

        {hasImages && (
          <div style={{
            display: "grid",
            gridTemplateColumns: step.images!.length === 1 ? "1fr" : "1fr 1fr",
            gap: "var(--sp-3)",
          }}>
            {step.images!.map((img, ii) => (
              <div key={ii} style={{ borderRadius: 12, overflow: "hidden", background: "var(--color-fill-3)" }}>
                {img.src
                  // eslint-disable-next-line @next/next/no-img-element
                  ? <img src={img.src} alt={img.alt} style={{ width: "100%", height: "auto", display: "block" }} />
                  : (
                    <div style={{ minHeight: 140, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <span className="hig-footnote" style={{ color: "var(--color-label-3)", padding: "0 16px", textAlign: "center" }}>
                        {img.alt}
                      </span>
                    </div>
                  )
                }
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}

/* ── RenderBlock ───────────────────────────────────────────────── */
function RenderBlock({ block, i, metricsBlockIndex, isFirstVisible, slug }: {
  block: ModalBlock; i: number; metricsBlockIndex: number; isFirstVisible?: boolean; slug?: string;
}) {
  if (block.type === "meta") return null;

  if (block.type === "metrics") {
    if (i === metricsBlockIndex) return null;
    return (
      <div style={{ display: "grid", gridTemplateColumns: `repeat(${Math.min(block.items.length, 3)}, 1fr)`, gap: "var(--sp-3)", margin: "var(--sp-6) 0 var(--sp-8)" }}>
        {block.items.map((m, j) => (
          <div key={j} style={{ background: "var(--color-fill-4)", borderRadius: 12, padding: "var(--sp-5) var(--sp-4)", textAlign: "center", border: "1px solid var(--color-sep-opaque)" }}>
            <div className="hig-largetitle" style={{ color: m.color ?? "var(--color-accent)", lineHeight: 1, marginBottom: "var(--sp-2)", letterSpacing: "-0.03em" }}>{m.value}</div>
            <div className="hig-caption2" style={{ color: "var(--color-label-3)" }}>{m.label}</div>
          </div>
        ))}
      </div>
    );
  }

  if (block.type === "section-header") {
    return (
      <h2
        className="hig-title2"
        style={{ color: "var(--color-label)", margin: isFirstVisible ? "0 0 var(--sp-5)" : "var(--sp-16) 0 var(--sp-5)", lineHeight: 1.2 }}
      >
        {block.number && <span style={{ color: "var(--color-accent)", marginRight: 8 }}>{block.number}.</span>}
        {block.title}
      </h2>
    );
  }

  if (block.type === "subheader") {
    return (
      <h3 className="hig-title3" style={{ color: "var(--color-label)", margin: "var(--sp-8) 0 var(--sp-3)" }}>
        {block.title}
      </h3>
    );
  }

  if (block.type === "text") {
    return (
      <p className="hig-body" style={{ color: "var(--color-label-2)", lineHeight: 1.8, margin: "0 0 var(--sp-5)" }}>
        {block.body}
      </p>
    );
  }

  if (block.type === "image") {
    return (
      <div style={{ margin: "var(--sp-6) 0 var(--sp-8)" }}>
        <div style={{
          width: "100%", minHeight: 280, borderRadius: 14, overflow: "hidden",
          background: block.imageSrc ? "transparent" : "var(--color-fill-3)",
          border: block.imageSrc ? "none" : "1px dashed var(--color-sep-opaque)",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          {block.imageSrc
            // eslint-disable-next-line @next/next/no-img-element
            ? <img src={block.imageSrc} alt={block.imageAlt} style={{ width: "100%", height: "auto", display: "block" }} />
            : (
              <span className="hig-footnote" style={{ color: "var(--color-label-3)", padding: "40px 24px", textAlign: "center" }}>
                {block.imageAlt}
              </span>
            )
          }
        </div>
        {block.caption && (
          <p className="hig-caption1" style={{ color: "var(--color-label-3)", margin: "var(--sp-2) 0 0" }}>
            {block.caption}
          </p>
        )}
      </div>
    );
  }

  if (block.type === "highlight") {
    return (
      <div style={{ margin: "var(--sp-8) 0", padding: "var(--sp-6) var(--sp-8)", background: "var(--color-fill-4)", borderRadius: 14, borderLeft: "3px solid var(--color-accent)" }}>
        <p className="hig-title3" style={{ fontStyle: "italic", color: "var(--color-label)", margin: 0, lineHeight: 1.5 }}>
          {block.text}
        </p>
      </div>
    );
  }

  if (block.type === "split") {
    const paragraphs = block.body.split("\n\n");
    const hasCards = block.cards && block.cards.length > 0;
    return (
      <div style={{ display: "grid", gridTemplateColumns: "2fr 3fr", gap: "var(--sp-12)", margin: isFirstVisible ? "0 0 var(--sp-8)" : "var(--sp-16) 0 var(--sp-8)", alignItems: "flex-start" }}>
        <h2 className="hig-title1" style={{ color: "var(--color-label)", margin: 0 }}>
          {block.title}
        </h2>
        <div>
          {paragraphs.map((p, idx) => (
            <p key={idx} className="hig-body" style={{ color: "var(--color-label-2)", lineHeight: 1.8, margin: idx < paragraphs.length - 1 || hasCards ? "0 0 var(--sp-4)" : 0 }}>
              {p}
            </p>
          ))}
          {hasCards && (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--sp-3)" }}>
              {block.cards!.map((card, ci) => (
                <div key={ci} style={{
                  background: card.color === "green" ? "color-mix(in srgb, var(--color-green) 10%, transparent)" : "color-mix(in srgb, var(--color-accent) 8%, transparent)",
                  borderRadius: 12, padding: "var(--sp-5)",
                  border: `1px solid ${card.color === "green" ? "color-mix(in srgb, var(--color-green) 25%, transparent)" : "color-mix(in srgb, var(--color-accent) 20%, transparent)"}`,
                }}>
                  <p className="hig-footnote" style={{ fontWeight: 600, color: card.color === "green" ? "var(--color-green)" : "var(--color-accent)", margin: "0 0 var(--sp-2)" }}>
                    {card.title}
                  </p>
                  <p className="hig-footnote" style={{ color: "var(--color-label-2)", lineHeight: 1.65, margin: 0 }}>
                    {card.body}
                  </p>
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
      <div style={{ margin: isFirstVisible ? "0 0 var(--sp-14)" : "var(--sp-8) 0 var(--sp-14)", background: block.bg, borderRadius: 20, padding: "var(--sp-8) var(--sp-6) var(--sp-6)", overflow: "hidden" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--sp-3)" }}>
          {block.images.slice(0, 2).map((img, idx) => (
            <div key={idx} style={{ borderRadius: 10, overflow: "hidden", boxShadow: "0 4px 20px rgba(0,0,0,0.12)" }}>
              {img.src
                // eslint-disable-next-line @next/next/no-img-element
                ? <img src={img.src} alt={img.alt} style={{ width: "100%", height: "auto", display: "block" }} />
                : (
                  <div style={{ minHeight: 180, background: "var(--color-fill-3)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <span className="hig-footnote" style={{ color: "var(--color-label-3)", padding: "0 16px", textAlign: "center" }}>{img.alt}</span>
                  </div>
                )
              }
            </div>
          ))}
        </div>
        {(block.captionLabel || block.caption) && (
          <p className="hig-footnote" style={{ color: "var(--color-label-2)", margin: "var(--sp-4) 0 0", lineHeight: 1.65 }}>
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
      <div style={{ margin: "var(--sp-6) 0 var(--sp-8)", background: "var(--color-fill-4)", border: "1px solid var(--color-sep-opaque)", borderRadius: 14, padding: "var(--sp-5) var(--sp-6)" }}>
        <p className="hig-callout" style={{ color: "var(--color-label-2)", lineHeight: 1.75, margin: 0 }}>
          <strong style={{ fontWeight: 600, color: "var(--color-label)" }}>{block.label} </strong>
          {block.text}
        </p>
      </div>
    );
  }

  if (block.type === "persona-cards") {
    return (
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--sp-3)", margin: "var(--sp-4) 0 var(--sp-6)" }}>
        <div style={{ background: "color-mix(in srgb, var(--color-pink) 10%, transparent)", borderRadius: 16, padding: "var(--sp-5)", border: "1px solid color-mix(in srgb, var(--color-pink) 25%, transparent)" }}>
          <p className="hig-footnote" style={{ fontWeight: 700, color: "var(--color-pink)", margin: "0 0 var(--sp-2)" }}>{block.left.title}</p>
          <p className="hig-footnote" style={{ color: "var(--color-label-2)", lineHeight: 1.65, margin: 0 }}>{block.left.body}</p>
        </div>
        <div style={{ background: "color-mix(in srgb, var(--color-green) 10%, transparent)", borderRadius: 16, padding: "var(--sp-5)", border: "1px solid color-mix(in srgb, var(--color-green) 25%, transparent)" }}>
          <p className="hig-footnote" style={{ fontWeight: 700, color: "var(--color-green)", margin: "0 0 var(--sp-2)" }}>{block.right.title}</p>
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
      <div style={{ margin: "var(--sp-6) 0 var(--sp-8)" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--sp-3)" }}>
          {renderImg(block.left)}
          {renderImg(block.right)}
        </div>
        {block.caption && (
          <p className="hig-caption1" style={{ color: "var(--color-label-3)", margin: "var(--sp-2) 0 0", lineHeight: 1.5 }}>
            {block.caption}
          </p>
        )}
      </div>
    );
  }

  if (block.type === "funnel-diagram") {
    return (
      <div style={{ margin: "var(--sp-6) 0 var(--sp-8)", background: "var(--color-fill-4)", borderRadius: 16, padding: "var(--sp-6) var(--sp-5)" }}>
        <div style={{ display: "flex", justifyContent: "center", marginBottom: "var(--sp-5)" }}>
          <div style={{ background: "var(--color-label)", borderRadius: 12, padding: "var(--sp-3) var(--sp-6)", textAlign: "center", maxWidth: 320 }}>
            <p className="hig-footnote" style={{ fontWeight: 700, color: "#fff", margin: "0 0 4px" }}>{block.entry}</p>
            <p className="hig-caption2" style={{ color: "rgba(255,255,255,0.65)", lineHeight: 1.4, margin: 0 }}>{block.entryDesc}</p>
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--sp-3)", marginBottom: "var(--sp-5)" }}>
          <div style={{ background: "color-mix(in srgb, var(--color-pink) 8%, transparent)", borderRadius: 12, padding: "var(--sp-4)", border: "1px solid color-mix(in srgb, var(--color-pink) 20%, transparent)" }}>
            <p className="hig-caption1" style={{ fontWeight: 700, color: "var(--color-pink)", margin: "0 0 var(--sp-3)" }}>{block.leftLabel}</p>
            <div style={{ display: "flex", flexDirection: "column", gap: "var(--sp-2)" }}>
              {block.leftSteps.map((s, si) => (
                <div key={si} style={{ background: "#fff", borderRadius: 8, padding: "var(--sp-2) var(--sp-3)", border: "1px solid color-mix(in srgb, var(--color-pink) 20%, transparent)" }}>
                  <p className="hig-caption2" style={{ fontWeight: 600, color: "var(--color-label)", margin: "0 0 2px" }}>{s.title}</p>
                  <p className="hig-caption2" style={{ color: "var(--color-label-3)", lineHeight: 1.4, margin: 0 }}>{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
          <div style={{ background: "color-mix(in srgb, var(--color-green) 8%, transparent)", borderRadius: 12, padding: "var(--sp-4)", border: "1px solid color-mix(in srgb, var(--color-green) 20%, transparent)" }}>
            <p className="hig-caption1" style={{ fontWeight: 700, color: "var(--color-green)", margin: "0 0 var(--sp-3)" }}>{block.rightLabel}</p>
            <div style={{ display: "flex", flexDirection: "column", gap: "var(--sp-2)" }}>
              {block.rightSteps.map((s, si) => (
                <div key={si} style={{ background: "#fff", borderRadius: 8, padding: "var(--sp-2) var(--sp-3)", border: "1px solid color-mix(in srgb, var(--color-green) 20%, transparent)" }}>
                  <p className="hig-caption2" style={{ fontWeight: 600, color: "var(--color-label)", margin: "0 0 2px" }}>{s.title}</p>
                  <p className="hig-caption2" style={{ color: "var(--color-label-3)", lineHeight: 1.4, margin: 0 }}>{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "center" }}>
          <div style={{ background: "#fff", border: "1px solid var(--color-sep-opaque)", borderRadius: 12, padding: "var(--sp-3) var(--sp-6)", textAlign: "center", maxWidth: 400 }}>
            <p className="hig-caption1" style={{ fontWeight: 600, color: "var(--color-label)", margin: "0 0 4px" }}>{block.commonTitle}</p>
            <p className="hig-caption2" style={{ color: "var(--color-label-3)", lineHeight: 1.5, margin: 0 }}>{block.commonDesc}</p>
          </div>
        </div>
      </div>
    );
  }

  if (block.type === "microcopy") {
    return (
      <div style={{ margin: "var(--sp-5) 0 var(--sp-8)" }}>
        <div style={{ background: "var(--color-label)", borderRadius: 12, padding: "var(--sp-5) var(--sp-6)" }}>
          <p className="hig-title3" style={{ fontStyle: "italic", color: "#fff", lineHeight: 1.55, margin: 0 }}>{block.text}</p>
        </div>
        <p className="hig-caption2" style={{ color: "var(--color-label-3)", margin: "var(--sp-2) 0 0", lineHeight: 1.4 }}>
          {block.label}{block.note ? ` — ${block.note}` : ""}
        </p>
      </div>
    );
  }

  if (block.type === "color-swatches") {
    return (
      <div style={{ margin: "var(--sp-4) 0 var(--sp-6)" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "var(--sp-2)", marginBottom: "var(--sp-3)" }}>
          {block.items.map((item, idx) => (
            <div key={idx} style={{ background: item.bg, borderRadius: 10, padding: "var(--sp-4) var(--sp-3)", minHeight: 68, display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
              <p className="hig-caption2" style={{ fontWeight: 700, color: item.fg, margin: "0 0 2px" }}>{item.label}</p>
              <p className="hig-caption2" style={{ color: item.fg, opacity: 0.75, margin: 0 }}>{item.ratio}</p>
            </div>
          ))}
        </div>
        {block.note && <p className="hig-caption2" style={{ color: "var(--color-label-3)", margin: 0 }}>{block.note}</p>}
      </div>
    );
  }

  return null;
}

/* ── Sidebar ───────────────────────────────────────────────────── */
function Sidebar({ content, metaBlock, sidebarMetrics, lang }: {
  content: ProjectContent;
  metaBlock: Extract<ModalBlock, { type: "meta" }> | undefined;
  sidebarMetrics: Array<{ value: string; label: string; color?: string }>;
  lang: string;
}) {
  return (
    <aside style={{
      width: 220, flexShrink: 0,
      alignSelf: "flex-start",
      borderLeft: "1px solid var(--color-sep-opaque)",
      paddingLeft: "var(--sp-8)",
    }}>
      {sidebarMetrics.length > 0 && (
        <div style={{ marginBottom: "var(--sp-6)" }}>
          {sidebarMetrics.slice(0, 3).map((m, si) => (
            <div key={si} style={{ paddingBottom: si < 2 ? "var(--sp-4)" : 0, marginBottom: si < 2 ? "var(--sp-4)" : 0, borderBottom: si < 2 ? "1px solid var(--color-sep-opaque)" : "none" }}>
              <div className="hig-largetitle" style={{ color: "var(--color-label)", letterSpacing: "-0.04em", lineHeight: 1 }}>{m.value}</div>
              <div className="hig-caption2" style={{ color: "var(--color-label-3)", marginTop: "var(--sp-1)", lineHeight: 1.3 }}>{m.label}</div>
            </div>
          ))}
        </div>
      )}

      {metaBlock && (
        <div style={{ paddingTop: "var(--sp-5)", borderTop: "1px solid var(--color-sep-opaque)", marginBottom: "var(--sp-5)" }}>
          <p className="hig-footnote" style={{ color: "var(--color-label-2)", lineHeight: 1.7, margin: "0 0 4px" }}>{metaBlock.role}</p>
          <p className="hig-caption1" style={{ color: "var(--color-label-3)", margin: "0 0 2px" }}>{metaBlock.duration} · {metaBlock.scope}</p>
          <p className="hig-caption1" style={{ color: "var(--color-label-3)", margin: 0 }}>{metaBlock.tools.join(" · ")}</p>
        </div>
      )}

      {content.phases && content.phases.length > 0 && (
        <ol style={{ margin: "0 0 var(--sp-5)", paddingLeft: 15, display: "flex", flexDirection: "column", gap: "var(--sp-1)", borderTop: "1px solid var(--color-sep-opaque)", paddingTop: "var(--sp-5)" }}>
          {content.phases.map((p, pi) => (
            <li key={pi} className="hig-caption1" style={{ color: "var(--color-label-3)", lineHeight: 1.65 }}>{p.label}</li>
          ))}
        </ol>
      )}

      {(content.liveUrl || content.repoUrl) && (
        <div style={{ display: "flex", flexDirection: "column", gap: "var(--sp-2)", paddingTop: "var(--sp-5)", borderTop: "1px solid var(--color-sep-opaque)" }}>
          {content.liveUrl && (
            <a href={content.liveUrl} target="_blank" rel="noopener noreferrer"
              className="hig-footnote"
              style={{ display: "block", textAlign: "center", padding: "var(--sp-3) var(--sp-4)", background: "var(--color-label)", borderRadius: 10, color: "#fff", fontWeight: 700, textDecoration: "none" }}>
              {lang === "en" ? "View project →" : "Voir le projet →"}
            </a>
          )}
          {content.repoUrl && (
            <a href={content.repoUrl} target="_blank" rel="noopener noreferrer"
              className="hig-footnote"
              style={{ display: "block", textAlign: "center", padding: "var(--sp-3) var(--sp-4)", border: "1px solid var(--color-sep-opaque)", borderRadius: 10, color: "var(--color-label)", fontWeight: 700, textDecoration: "none" }}>
              GitHub →
            </a>
          )}
        </div>
      )}
    </aside>
  );
}

/* ── Main exported client component ───────────────────────────── */
export default function ProjectPageContent({ slug }: { slug: string }) {
  const router = useRouter();
  const { lang } = useLang();
  const tLang = lang === "en" ? "en" : "fr";

  const scrollRef = useRef<HTMLDivElement>(null);
  const [scrollPct, setScrollPct] = useState(0);

  const tileIdx = PROJECT_TILES.findIndex(t => t.slug === slug);
  const tile: Tile | undefined = PROJECT_TILES[tileIdx];
  const content = tile ? MODAL_CONTENT[tile.id]?.[tLang] : undefined;

  const hasPrev = tileIdx > 0;
  const hasNext = tileIdx < PROJECT_TILES.length - 1;
  const prevSlug = hasPrev ? PROJECT_TILES[tileIdx - 1].slug : null;
  const nextSlug = hasNext ? PROJECT_TILES[tileIdx + 1].slug : null;

  const metaBlock = content?.blocks?.find((b): b is Extract<ModalBlock, { type: "meta" }> => b.type === "meta");
  const metricsBlock = content?.blocks?.find((b): b is Extract<ModalBlock, { type: "metrics" }> => b.type === "metrics");
  const metricsBlockIndex = content?.blocks?.findIndex(b => b.type === "metrics") ?? -1;
  const sidebarMetrics = metricsBlock?.items ?? content?.metrics ?? [];
  const firstVisibleIdx = content?.blocks?.findIndex((b, bi) =>
    b.type !== "meta" && !(b.type === "metrics" && bi === metricsBlockIndex)
  ) ?? -1;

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

  /* ── Progress bar ─── */
  const progressBar = (
    <div style={{ position: "fixed", top: 56, left: 0, right: 0, height: 2, zIndex: 200, background: "var(--color-sep-opaque)", pointerEvents: "none" }}>
      <div style={{ height: "100%", background: "var(--color-accent)", width: `${scrollPct * 100}%`, transition: "width 0.1s linear" }} />
    </div>
  );

  /* ── Page nav (Prev / Next) ─── */
  const pageNav = (
    <div style={{ position: "fixed", top: 60, right: "max(24px, calc(50% - 580px))", zIndex: 190, display: "flex", alignItems: "center", gap: 6 }}>
      <button onClick={goPrev} disabled={!hasPrev} style={{
        display: "flex", alignItems: "center", gap: 5,
        background: "rgba(255,255,255,0.85)", backdropFilter: "blur(12px)",
        border: "1px solid " + (hasPrev ? "var(--color-sep-opaque)" : "transparent"),
        borderRadius: 20, padding: "6px 14px", cursor: hasPrev ? "pointer" : "default",
      }}>
        <svg width="11" height="11" viewBox="0 0 14 14" fill="none" stroke={hasPrev ? "var(--color-label)" : "var(--color-label-4)"} strokeWidth="2.2" strokeLinecap="round"><polyline points="9,2 4,7 9,12"/></svg>
        <span className="hig-caption2" style={{ fontWeight: 700, color: hasPrev ? "var(--color-label)" : "var(--color-label-4)" }}>Prev</span>
      </button>
      <button onClick={goNext} disabled={!hasNext} style={{
        display: "flex", alignItems: "center", gap: 5,
        background: "rgba(255,255,255,0.85)", backdropFilter: "blur(12px)",
        border: "1px solid " + (hasNext ? "var(--color-sep-opaque)" : "transparent"),
        borderRadius: 20, padding: "6px 14px", cursor: hasNext ? "pointer" : "default",
      }}>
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

        {/* ── Hero ─────────────────────────────────────────────── */}
        {content.noHero ? (
          /* Hero éditorial texte seul */
          <section style={{ marginTop: 58, background: "#fff", borderBottom: "1px solid var(--color-sep-opaque)" }}>
            <div className="max-w-[var(--layout-xl)] mx-auto px-[var(--sp-5)]">
              <div style={{ padding: "var(--sp-20) 0 var(--sp-16)", maxWidth: 760 }}>
                <p className="hig-caption2 font-semibold uppercase tracking-[0.1em]" style={{ color: "var(--color-accent)", marginBottom: "var(--sp-4)" }}>
                  {tile.label}
                </p>
                <h1 className="hig-largetitle font-bold" style={{ color: "var(--color-label)", letterSpacing: "-0.04em", lineHeight: 1.08, marginBottom: "var(--sp-4)" }}>
                  {tile.title}{content.contextTitle ? ` : ${content.contextTitle}` : ""}
                </h1>
                {content.contextBody && (
                  <p className="hig-title3" style={{ color: "var(--color-label-2)", lineHeight: 1.6, fontWeight: 400, marginBottom: "var(--sp-8)" }}>
                    {content.contextBody}
                  </p>
                )}
                {metaBlock && (
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "var(--sp-6)", paddingTop: "var(--sp-6)", borderTop: "1px solid var(--color-sep-opaque)" }}>
                    {([
                      { lbl: lang === "en" ? "Scope" : "Périmètre", val: metaBlock.scope },
                      { lbl: lang === "en" ? "Role" : "Rôle", val: metaBlock.role },
                      { lbl: "Nature", val: metaBlock.status },
                      { lbl: lang === "en" ? "Tools" : "Outils", val: metaBlock.tools.join(", ") },
                    ] as { lbl: string; val: string }[]).map(({ lbl, val }) => (
                      <div key={lbl}>
                        <p className="hig-caption2 font-semibold uppercase tracking-[0.08em]" style={{ color: "var(--color-accent)", margin: "0 0 6px" }}>{lbl}</p>
                        <p className="hig-footnote" style={{ color: "var(--color-label-2)", lineHeight: 1.55, margin: 0 }}>{val}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </section>
        ) : (
          /* Hero split : texte gauche / image droite */
          <section style={{ marginTop: 58, background: "#fff", borderBottom: "1px solid var(--color-sep-opaque)" }}>
            <div className="max-w-[var(--layout-xl)] mx-auto px-[var(--sp-5)]" style={{ display: "grid", gridTemplateColumns: tile.coverImage ? "1fr 1fr" : "1fr", minHeight: 480, alignItems: "stretch" }}>
              {/* Gauche — texte */}
              <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: "var(--sp-20) var(--sp-12) var(--sp-20) 0" }}>
                <p data-tweak-id={`${slug}-label`} className="hig-caption2 font-semibold uppercase tracking-[0.1em]" style={{ color: "var(--color-accent)", marginBottom: "var(--sp-4)" }}>
                  {tile.label}
                </p>
                <h1 data-tweak-id={`${slug}-title`} className="hig-largetitle font-bold" style={{ color: "var(--color-label)", letterSpacing: "-0.04em", lineHeight: 1.08, marginBottom: "var(--sp-4)" }}>
                  {tile.title}
                </h1>
                {content.badge && (
                  <p data-tweak-id={`${slug}-badge`} className="hig-subhead" style={{ color: "var(--color-label-2)", lineHeight: 1.6 }}>
                    {content.badge}
                  </p>
                )}
              </div>
              {/* Droite — image / browser mockup */}
              {tile.coverImage && (
                <div style={{ display: "flex", alignItems: "center", justifyContent: "center", background: "#fff", padding: tile.heroMockup ? "var(--sp-10) var(--sp-10) 0" : "var(--sp-6)" }}>
                  {tile.heroMockup ? (
                    <div style={{ width: "100%", borderRadius: "10px 10px 0 0", overflow: "hidden", boxShadow: "0 8px 48px rgba(0,0,0,0.12)", background: "#fff" }}>
                      {/* Barre browser */}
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
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={tile.coverImage} alt={tile.title} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top", display: "block" }} />
                  )}
                </div>
              )}
            </div>
          </section>
        )}

        {/* ── Meta strip (si meta block + hero standard) ─────── */}
        {!content.noHero && metaBlock && (
          <section style={{ background: "var(--color-fill-4)", borderBottom: "1px solid var(--color-sep-opaque)" }}>
            <div className="max-w-[var(--layout-xl)] mx-auto px-[var(--sp-5)]">
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "var(--sp-8)", padding: "var(--sp-6) 0" }}>
                {([
                  { lbl: lang === "en" ? "Scope" : "Périmètre", val: metaBlock.scope,            tid: `${slug}-meta-scope`  },
                  { lbl: lang === "en" ? "Role" : "Rôle",        val: metaBlock.role,             tid: `${slug}-meta-role`   },
                  { lbl: "Nature",                               val: metaBlock.status,           tid: `${slug}-meta-status` },
                  { lbl: lang === "en" ? "Tools" : "Outils",     val: metaBlock.tools.join(", "), tid: `${slug}-meta-tools`  },
                ] as { lbl: string; val: string; tid: string }[]).map(({ lbl, val, tid }) => (
                  <div key={lbl}>
                    <p className="hig-caption2 font-semibold uppercase tracking-[0.08em]" style={{ color: "var(--color-accent)", margin: "0 0 5px" }}>{lbl}</p>
                    <p data-tweak-id={tid} className="hig-footnote" style={{ color: "var(--color-label-2)", lineHeight: 1.55, margin: 0 }}>{val}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ── Body ─────────────────────────────────────────────── */}
        <div className="max-w-[var(--layout-xl)] mx-auto px-[var(--sp-5)]" style={{ padding: "var(--sp-12) max(var(--sp-5), calc(50% - 580px)) var(--sp-24)" }}>
          <div style={{ display: "flex", gap: "var(--sp-12)", alignItems: "flex-start" }}>

            {/* ── Colonne principale ───────────────── */}
            <div style={{ flex: 1, minWidth: 0 }}>
              {content.blocks ? (
                content.blocks.map((block, i) => (
                  <RenderBlock key={i} block={block} i={i} metricsBlockIndex={metricsBlockIndex} isFirstVisible={i === firstVisibleIdx} slug={slug} />
                ))
              ) : (
                <>
                  {content.contextTitle && (
                    <h2 className="hig-title2" style={{ color: "var(--color-label)", margin: "0 0 var(--sp-5)", lineHeight: 1.2 }}>
                      <span style={{ color: "var(--color-accent)", marginRight: 8 }}>01.</span>{content.contextTitle}
                    </h2>
                  )}
                  {content.contextBody && (
                    <p className="hig-body" style={{ color: "var(--color-label-2)", lineHeight: 1.8, margin: "0 0 var(--sp-12)" }}>{content.contextBody}</p>
                  )}
                  {content.issues && content.issues.length > 0 && (
                    <>
                      <h2 className="hig-title2" style={{ color: "var(--color-label)", margin: "0 0 var(--sp-5)", lineHeight: 1.2 }}>
                        <span style={{ color: "var(--color-accent)", marginRight: 8 }}>02.</span>
                        {lang === "en" ? "Challenges" : "Défis"}
                      </h2>
                      <div style={{ display: "flex", flexDirection: "column", gap: "var(--sp-3)", marginBottom: "var(--sp-12)" }}>
                        {content.issues.map((issue, ii) => (
                          <div key={ii} style={{ padding: "var(--sp-5) var(--sp-6)", background: issue.accent ? "var(--color-label)" : "var(--color-fill-4)", borderRadius: 12, border: issue.accent ? "none" : "1px solid var(--color-sep-opaque)" }}>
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
                      <h2 className="hig-title2" style={{ color: "var(--color-label)", margin: "0 0 var(--sp-5)", lineHeight: 1.2 }}>
                        <span style={{ color: "var(--color-accent)", marginRight: 8 }}>04.</span>
                        {lang === "en" ? "Retrospective" : "Rétrospective"}
                      </h2>
                      <div style={{ margin: "0 0 var(--sp-8)", padding: "var(--sp-6) var(--sp-8)", background: "var(--color-fill-4)", borderRadius: 14, borderLeft: "3px solid var(--color-accent)" }}>
                        <p className="hig-title3" style={{ fontStyle: "italic", color: "var(--color-label)", margin: 0, lineHeight: 1.6 }}>{content.retro}</p>
                      </div>
                    </>
                  )}
                </>
              )}
            </div>

            {/* ── Sidebar ──────────────────────────── */}
            {!content.noSidebar && (
              <Sidebar content={content} metaBlock={metaBlock} sidebarMetrics={sidebarMetrics} lang={lang} />
            )}
          </div>

          {/* ── Footer nav prev/next ─────────────── */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "var(--sp-16)", paddingTop: "var(--sp-8)", borderTop: "1px solid var(--color-sep-opaque)" }}>
            {hasPrev ? (
              <button onClick={goPrev} style={{ display: "flex", alignItems: "center", gap: "var(--sp-3)", background: "none", border: "none", cursor: "pointer", padding: 0 }}>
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
              <button onClick={goNext} style={{ display: "flex", alignItems: "center", gap: "var(--sp-3)", background: "none", border: "none", cursor: "pointer", padding: 0 }}>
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
