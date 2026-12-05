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

const FONT_SANS  = "var(--font-inter),'Inter',sans-serif";
const FONT_TITLE = "'Clash Display','Cabinet Grotesk',sans-serif";
const FONT_SERIF = "var(--font-nova-accent)";

/* ── ProcessTimeline ───────────────────────────────────────────── */
function ProcessTimeline({ block, isFirstVisible }: { block: Extract<ModalBlock, { type: "process-timeline" }>; isFirstVisible?: boolean }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const step = block.steps[activeIdx];
  const n = block.steps.length;
  const arrowPct = ((activeIdx * 2 + 1) / (n * 2)) * 100;
  const hasImages = step.images && step.images.length > 0;

  return (
    <div style={{ margin: isFirstVisible ? "0 0 48px" : "72px 0 48px" }}>

      {/* ── Frise ───────────────────────── */}
      <div style={{ position: "relative", display: "flex", justifyContent: "space-around", alignItems: "flex-start" }}>
        {/* Ligne de connexion */}
        <div style={{
          position: "absolute", top: 19, left: "10%", right: "10%",
          height: 1, background: "#e8e9ed", zIndex: 0,
        }}/>

        {block.steps.map((s, si) => {
          const isActive = si === activeIdx;
          return (
            <button key={si} onClick={() => setActiveIdx(si)} style={{
              display: "flex", flexDirection: "column", alignItems: "center", gap: 8,
              background: "none", border: "none", cursor: "pointer",
              position: "relative", zIndex: 1, padding: "0 6px",
            }}>
              <div style={{
                width: 38, height: 38, borderRadius: "50%",
                background: isActive ? "#C43D20" : "#fff",
                border: `2px solid ${isActive ? "#C43D20" : "#e8e9ed"}`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontFamily: FONT_TITLE, fontWeight: 800, fontSize: 13,
                color: isActive ? "#fff" : "#adb1bb",
                boxShadow: isActive ? "0 2px 10px rgba(196,61,32,0.25)" : "none",
                transition: "all 0.2s ease",
              }}>
                {si + 1}
              </div>
              <span style={{
                fontFamily: FONT_SANS, fontSize: 10, letterSpacing: "0.07em",
                textTransform: "uppercase", fontWeight: isActive ? 700 : 400,
                color: isActive ? "#171717" : "#adb1bb",
                textAlign: "center", lineHeight: 1.3,
                transition: "color 0.2s, font-weight 0.2s",
              }}>
                {s.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* ── Flèche vers la bulle active ─── */}
      <div style={{ position: "relative", height: 10, marginTop: 6 }}>
        <div style={{
          position: "absolute",
          left: `calc(${arrowPct}% - 7px)`,
          top: 0,
          width: 0, height: 0,
          borderLeft: "7px solid transparent",
          borderRight: "7px solid transparent",
          borderBottom: "7px solid #e8e9ed",
          transition: "left 0.25s ease",
        }}/>
      </div>

      {/* ── Panneau de contenu ──────────── */}
      <div style={{ background: "#F5F7FA", borderRadius: "0 16px 16px 16px", padding: "22px 28px", border: "1px solid #e8e9ed" }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 10 }}>
          <span style={{ fontFamily: FONT_TITLE, fontWeight: 800, fontSize: 10, color: "#C43D20", letterSpacing: "0.08em", textTransform: "uppercase" }}>
            {String(activeIdx + 1).padStart(2, "0")}
          </span>
          <h3 style={{ fontFamily: FONT_TITLE, fontWeight: 800, fontSize: 16, color: "#171717", letterSpacing: "-0.03em", margin: 0 }}>
            {step.label}
          </h3>
        </div>
        <p style={{ fontFamily: FONT_SANS, fontSize: 13.5, color: "#3c3f46", lineHeight: 1.72, margin: hasImages ? "0 0 18px" : 0 }}>
          {step.description}
        </p>
        {hasImages && (
          <div style={{ display: "grid", gridTemplateColumns: step.images!.length === 1 ? "1fr" : "1fr 1fr", gap: 10 }}>
            {step.images!.map((img, ii) => (
              <div key={ii} style={{ borderRadius: 10, overflow: "hidden", minHeight: 110 }}>
                {img.src
                  // eslint-disable-next-line @next/next/no-img-element
                  ? <img src={img.src} alt={img.alt} style={{ width: "100%", height: "auto", display: "block" }} />
                  : <div style={{ minHeight: 110, background: "#e8e9ed", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <span style={{ fontFamily: FONT_SANS, fontSize: 12, color: "#adb1bb", textAlign: "center", padding: "0 12px" }}>{img.alt}</span>
                    </div>
                }
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}

/* ── renderBlock ───────────────────────────────────────────────── */
function RenderBlock({ block, i, metricsBlockIndex, isFirstVisible }: { block: ModalBlock; i: number; metricsBlockIndex: number; isFirstVisible?: boolean }) {
  if (block.type === "meta") return null;

  if (block.type === "metrics") {
    if (i === metricsBlockIndex) return null; // first metrics block → sidebar only
    return (
      <div style={{ display: "grid", gridTemplateColumns: `repeat(${Math.min(block.items.length, 3)}, 1fr)`, gap: 10, margin: "24px 0 32px" }}>
        {block.items.map((m, j) => (
          <div key={j} style={{ background: "#F5F7FA", borderRadius: 12, padding: "20px 16px", textAlign: "center", border: "1px solid #e8e9ed" }}>
            <div style={{ fontFamily: FONT_TITLE, fontWeight: 800, fontSize: 32, color: m.color ?? "#C43D20", lineHeight: 1, marginBottom: 6, letterSpacing: "-0.03em" }}>{m.value}</div>
            <div style={{ fontFamily: FONT_SANS, fontSize: 11, color: "#5c5f66", lineHeight: 1.4 }}>{m.label}</div>
          </div>
        ))}
      </div>
    );
  }

  if (block.type === "section-header") {
    return (
      <h2 style={{ fontFamily: FONT_TITLE, fontWeight: 700, fontSize: 20, color: "#171717", letterSpacing: "-0.03em", margin: isFirstVisible ? "0 0 20px" : "64px 0 20px", lineHeight: 1.2 }}>
        {block.number && <span style={{ color: "#C43D20", marginRight: 8 }}>{block.number}.</span>}{block.title}
      </h2>
    );
  }

  if (block.type === "subheader") {
    return (
      <h3 style={{ fontFamily: FONT_TITLE, fontWeight: 700, fontSize: 15, color: "#171717", letterSpacing: "-0.02em", margin: "32px 0 10px", lineHeight: 1.3 }}>
        {block.title}
      </h3>
    );
  }

  if (block.type === "text") {
    return (
      <p style={{ fontFamily: FONT_SANS, fontSize: 15, color: "#3c3f46", lineHeight: 1.82, margin: "0 0 20px" }}>
        {block.body}
      </p>
    );
  }

  if (block.type === "image") {
    return (
      <div style={{ margin: "24px 0 32px" }}>
        <div style={{
          width: "100%", minHeight: 280,
          background: block.imageSrc ? "transparent" : "#F5F7FA",
          borderRadius: 14, overflow: "hidden",
          display: "flex", alignItems: "center", justifyContent: "center",
          border: block.imageSrc ? "none" : "2px dashed #dde0e6",
        }}>
          {block.imageSrc ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={block.imageSrc} alt={block.imageAlt} style={{ width: "100%", height: "auto", display: "block" }} />
          ) : (
            <div style={{ textAlign: "center", padding: "40px 24px" }}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#c8ccd4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ margin: "0 auto 12px", display: "block" }}>
                <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>
              </svg>
              <span style={{ fontFamily: FONT_SERIF, fontStyle: "italic", fontSize: 15, color: "#adb1bb" }}>{block.imageAlt}</span>
            </div>
          )}
        </div>
        {block.caption && <p style={{ fontFamily: FONT_SANS, fontSize: 11, color: "#9ca3af", margin: "8px 0 0", letterSpacing: "0.01em" }}>{block.caption}</p>}
      </div>
    );
  }

  if (block.type === "highlight") {
    return (
      <div style={{ margin: "28px 0 32px", padding: "24px 28px 26px", background: "#faf8f5", borderRadius: 14 }}>
        <span style={{ fontFamily: FONT_SERIF, fontStyle: "italic", fontSize: 56, lineHeight: 0.6, color: "#C43D20", display: "block", marginBottom: 12 }}>"</span>
        <p style={{ fontFamily: FONT_SERIF, fontStyle: "italic", fontSize: 22, lineHeight: 1.55, color: "#171717", margin: 0 }}>{block.text}</p>
      </div>
    );
  }

  if (block.type === "image-text") {
    if (!block.imageSrc && !block.imageAlt) {
      return (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, margin: "24px 0 32px" }}>
          <div style={{ background: "#F5F7FA", borderRadius: 12, padding: "20px 20px", border: "1px solid #e8e9ed" }}>
            {block.leftText && <p style={{ fontFamily: FONT_SANS, fontSize: 13.5, lineHeight: 1.75, color: "#3c3f46", margin: 0, whiteSpace: "pre-line" }}>{block.leftText}</p>}
          </div>
          <div style={{ background: "#F5F7FA", borderRadius: 12, padding: "20px 20px", border: "1px solid #e8e9ed" }}>
            {block.rightText && <p style={{ fontFamily: FONT_SANS, fontSize: 13.5, lineHeight: 1.75, color: "#3c3f46", margin: 0, whiteSpace: "pre-line" }}>{block.rightText}</p>}
          </div>
        </div>
      );
    }
    return (
      <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr 1fr", gap: 20, alignItems: "flex-start", margin: "24px 0 32px" }}>
        <div>
          {block.leftText && <p style={{ fontFamily: FONT_SERIF, fontStyle: "italic", fontSize: 14, lineHeight: 1.65, color: "#5c5f66", margin: 0 }}>{block.leftText}</p>}
        </div>
        <div>
          <div style={{
            width: "100%", minHeight: 200,
            background: block.imageSrc ? "transparent" : "#F5F7FA",
            borderRadius: 10, overflow: "hidden",
            display: "flex", alignItems: "center", justifyContent: "center",
            border: block.imageSrc ? "none" : "2px dashed #dde0e6",
          }}>
            {block.imageSrc ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={block.imageSrc} alt={block.imageAlt} style={{ width: "100%", height: "auto", display: "block" }} />
            ) : (
              <span style={{ fontFamily: FONT_SERIF, fontStyle: "italic", fontSize: 14, color: "#adb1bb", padding: "0 12px", textAlign: "center" }}>{block.imageAlt}</span>
            )}
          </div>
        </div>
        <div>
          {block.rightText && <p style={{ fontFamily: FONT_SERIF, fontStyle: "italic", fontSize: 14, lineHeight: 1.65, color: "#5c5f66", margin: 0 }}>{block.rightText}</p>}
        </div>
      </div>
    );
  }

  if (block.type === "microcopy") {
    return (
      <div style={{ margin: "20px 0 28px" }}>
        <div style={{ background: "#171717", borderRadius: 12, padding: "20px 24px" }}>
          <p style={{ fontFamily: FONT_SERIF, fontStyle: "italic", fontSize: 20, color: "#F5F7FA", lineHeight: 1.55, margin: 0 }}>{block.text}</p>
        </div>
        <p style={{ fontFamily: FONT_SANS, fontSize: 11, color: "#9ca3af", margin: "7px 0 0", lineHeight: 1.4 }}>
          {block.label}{block.note ? ` — ${block.note}` : ""}
        </p>
      </div>
    );
  }

  if (block.type === "persona-cards") {
    const cardStyle = (bg: string, titleColor: string, bodyColor: string) => ({
      background: bg, borderRadius: 16, padding: "20px 22px",
    });
    return (
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, margin: "16px 0 24px" }}>
        <div style={cardStyle("#FCEEF5", "#3A0E2A", "#5c3048")}>
          <p style={{ fontFamily: FONT_TITLE, fontWeight: 700, fontSize: 14, color: "#3A0E2A", margin: "0 0 10px" }}>{block.left.title}</p>
          <p style={{ fontFamily: FONT_SANS, fontSize: 13.5, color: "#5c3048", lineHeight: 1.65, margin: 0 }}>{block.left.body}</p>
        </div>
        <div style={cardStyle("#EDF7EE", "#1A3D28", "#2d5a3d")}>
          <p style={{ fontFamily: FONT_TITLE, fontWeight: 700, fontSize: 14, color: "#1A3D28", margin: "0 0 10px" }}>{block.right.title}</p>
          <p style={{ fontFamily: FONT_SANS, fontSize: 13.5, color: "#2d5a3d", lineHeight: 1.65, margin: 0 }}>{block.right.body}</p>
        </div>
      </div>
    );
  }

  if (block.type === "images-pair") {
    const renderImg = (img: { src?: string; alt: string }) => (
      <div style={{ borderRadius: 12, overflow: "hidden", background: img.src ? "transparent" : "#F5F7FA", border: img.src ? "none" : "2px dashed #dde0e6", minHeight: 160, display: "flex", alignItems: "center", justifyContent: "center" }}>
        {img.src
          // eslint-disable-next-line @next/next/no-img-element
          ? <img src={img.src} alt={img.alt} style={{ width: "100%", height: "auto", display: "block" }} />
          : <span style={{ fontFamily: FONT_SERIF, fontStyle: "italic", fontSize: 13, color: "#adb1bb", padding: "0 12px", textAlign: "center" }}>{img.alt}</span>
        }
      </div>
    );
    return (
      <div style={{ margin: "24px 0 32px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {renderImg(block.left)}
          {renderImg(block.right)}
        </div>
        {block.caption && <p style={{ fontFamily: FONT_SANS, fontSize: 11.5, color: "#9ca3af", margin: "8px 0 0", lineHeight: 1.5 }}>{block.caption}</p>}
      </div>
    );
  }

  if (block.type === "funnel-diagram") {
    const stepCard = (s: { title: string; desc: string }, bg: string, borderColor: string, titleColor: string) => (
      <div style={{ background: bg, border: `1px solid ${borderColor}`, borderRadius: 10, padding: "11px 14px" }}>
        <p style={{ fontFamily: FONT_TITLE, fontWeight: 700, fontSize: 12.5, color: titleColor, margin: "0 0 3px" }}>{s.title}</p>
        <p style={{ fontFamily: FONT_SANS, fontSize: 11.5, color: titleColor, opacity: 0.75, lineHeight: 1.5, margin: 0 }}>{s.desc}</p>
      </div>
    );
    return (
      <div style={{ margin: "24px 0 32px", background: "#FBF7F2", borderRadius: 16, padding: "24px 20px" }}>
        {/* Entry */}
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 20 }}>
          <div style={{ background: "#3A0E2A", borderRadius: 12, padding: "12px 24px", textAlign: "center", maxWidth: 320 }}>
            <p style={{ fontFamily: FONT_TITLE, fontWeight: 700, fontSize: 13, color: "#fff", margin: "0 0 4px" }}>{block.entry}</p>
            <p style={{ fontFamily: FONT_SANS, fontSize: 11.5, color: "rgba(255,255,255,0.72)", lineHeight: 1.4, margin: 0 }}>{block.entryDesc}</p>
          </div>
        </div>
        {/* Two columns */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 20 }}>
          {/* Ma famille */}
          <div style={{ background: "#FCEEF5", borderRadius: 12, padding: "14px 14px" }}>
            <p style={{ fontFamily: FONT_TITLE, fontWeight: 700, fontSize: 13, color: "#3A0E2A", margin: "0 0 10px" }}>{block.leftLabel}</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {block.leftSteps.map((s, si) => stepCard(s, "#fff", "#F5D0E4", "#3A0E2A"))}
            </div>
          </div>
          {/* Ma structure */}
          <div style={{ background: "#EDF7EE", borderRadius: 12, padding: "14px 14px" }}>
            <p style={{ fontFamily: FONT_TITLE, fontWeight: 700, fontSize: 13, color: "#1A3D28", margin: "0 0 10px" }}>{block.rightLabel}</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {block.rightSteps.map((s, si) => stepCard(s, "#fff", "#B7DFC0", "#1A3D28"))}
            </div>
          </div>
        </div>
        {/* Common */}
        <div style={{ display: "flex", justifyContent: "center" }}>
          <div style={{ background: "#fff", border: "1px solid #e8e9ed", borderRadius: 12, padding: "12px 24px", textAlign: "center", maxWidth: 400 }}>
            <p style={{ fontFamily: FONT_TITLE, fontWeight: 700, fontSize: 12.5, color: "#171717", margin: "0 0 4px" }}>{block.commonTitle}</p>
            <p style={{ fontFamily: FONT_SANS, fontSize: 11.5, color: "#5c5f66", lineHeight: 1.5, margin: 0 }}>{block.commonDesc}</p>
          </div>
        </div>
      </div>
    );
  }

  if (block.type === "split") {
    const paragraphs = block.body.split("\n\n");
    const hasCards = block.cards && block.cards.length > 0;
    return (
      <div style={{ display: "grid", gridTemplateColumns: "2fr 3fr", gap: 40, margin: isFirstVisible ? "0 0 32px" : "72px 0 32px", alignItems: "flex-start" }}>
        <h2 style={{ fontFamily: FONT_TITLE, fontWeight: 800, fontSize: 32, color: "#171717", letterSpacing: "-0.04em", lineHeight: 1.2, margin: 0 }}>
          {block.title}
        </h2>
        <div>
          {paragraphs.map((p, idx) => (
            <p key={idx} style={{ fontFamily: FONT_SANS, fontSize: 15, color: "#3c3f46", lineHeight: 1.82, margin: idx < paragraphs.length - 1 || hasCards ? "0 0 16px" : 0 }}>
              {p}
            </p>
          ))}
          {hasCards && (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              {block.cards!.map((card, ci) => (
                <div key={ci} style={{
                  background: card.color === "green" ? "#EDF7EE" : "#FCEEF5",
                  borderRadius: 16, padding: "20px 22px",
                }}>
                  <p style={{ fontFamily: FONT_TITLE, fontWeight: 700, fontSize: 14, color: card.color === "green" ? "#1A3D28" : "#3A0E2A", margin: "0 0 10px" }}>{card.title}</p>
                  <p style={{ fontFamily: FONT_SANS, fontSize: 13.5, color: card.color === "green" ? "#2d5a3d" : "#5c3048", lineHeight: 1.65, margin: 0 }}>{card.body}</p>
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
      <div style={{ margin: isFirstVisible ? "0 0 56px" : "32px 0 56px", background: block.bg, borderRadius: 20, padding: "28px 24px 24px", overflow: "hidden" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {block.images.slice(0, 2).map((img, idx) => (
            <div key={idx} style={{ borderRadius: 12, overflow: "hidden", boxShadow: "0 4px 20px rgba(0,0,0,0.12)" }}>
              {img.src ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={img.src} alt={img.alt} style={{ width: "100%", height: "auto", display: "block" }} />
              ) : (
                <div style={{ minHeight: 200, display: "flex", alignItems: "center", justifyContent: "center", background: "#F5F7FA" }}>
                  <span style={{ fontFamily: FONT_SANS, fontSize: 13, color: "#adb1bb", padding: "0 12px", textAlign: "center" }}>{img.alt}</span>
                </div>
              )}
            </div>
          ))}
        </div>
        {(block.captionLabel || block.caption) && (
          <p style={{ fontFamily: FONT_SANS, fontSize: 13, color: "#3c3f46", margin: "16px 0 0", lineHeight: 1.65 }}>
            {block.captionLabel && <strong style={{ fontWeight: 700 }}>{block.captionLabel} </strong>}
            {block.caption}
          </p>
        )}
      </div>
    );
  }

  if (block.type === "process-timeline") {
    return <ProcessTimeline block={block} isFirstVisible={isFirstVisible} />;
  }

  if (block.type === "callout") {
    return (
      <div style={{ margin: "24px 0 32px", background: "#FEF9F0", border: "1px solid #FCEED8", borderRadius: 14, padding: "20px 24px" }}>
        <p style={{ fontFamily: FONT_SANS, fontSize: 14, color: "#3c3f46", lineHeight: 1.75, margin: 0 }}>
          <strong style={{ fontWeight: 700 }}>{block.label} </strong>
          {block.text}
        </p>
      </div>
    );
  }

  if (block.type === "color-swatches") {
    return (
      <div style={{ margin: "16px 0 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, marginBottom: 10 }}>
          {block.items.map((item, idx) => (
            <div key={idx} style={{ background: item.bg, borderRadius: 10, padding: "14px 12px 12px", minHeight: 68, display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
              <p style={{ fontFamily: FONT_TITLE, fontWeight: 700, fontSize: 12, color: item.fg, margin: "0 0 2px" }}>{item.label}</p>
              <p style={{ fontFamily: FONT_SANS, fontSize: 11, color: item.fg, opacity: 0.85, margin: 0 }}>{item.ratio}</p>
            </div>
          ))}
        </div>
        {block.note && <p style={{ fontFamily: FONT_SANS, fontSize: 11.5, color: "#5c5f66", margin: 0 }}>{block.note}</p>}
      </div>
    );
  }

  return null;
}

/* ── Sidebar ───────────────────────────────────────────────────── */
function Sidebar({ content, metaBlock, sidebarMetrics, lang, hideMeta }: {
  content: ProjectContent;
  metaBlock: Extract<ModalBlock, { type: "meta" }> | undefined;
  sidebarMetrics: Array<{ value: string; label: string; color?: string }>;
  lang: string;
  hideMeta?: boolean;
}) {
  return (
    <aside style={{
      width: 240, flexShrink: 0,
      alignSelf: "flex-start",
      borderLeft: "1px solid #f0f0f2", paddingLeft: 28,
      display: "flex", flexDirection: "column", gap: 0,
    }}>
      {sidebarMetrics.length > 0 && (
        <div style={{ marginBottom: 24 }}>
          {sidebarMetrics.slice(0, 3).map((m, si) => (
            <div key={si} style={{ paddingBottom: si < 2 ? 16 : 0, marginBottom: si < 2 ? 16 : 0, borderBottom: si < 2 ? "1px solid #f0f0f2" : "none" }}>
              <div style={{ fontFamily: FONT_TITLE, fontWeight: 800, fontSize: 28, color: "#171717", letterSpacing: "-0.04em", lineHeight: 1 }}>{m.value}</div>
              <div style={{ fontFamily: FONT_SANS, fontSize: 11, color: "#9ca3af", marginTop: 5, lineHeight: 1.3 }}>{m.label}</div>
            </div>
          ))}
        </div>
      )}

      {!hideMeta && (metaBlock ? (
        <div style={{ paddingTop: 20, borderTop: "1px solid #f0f0f2", marginBottom: 20 }}>
          <p style={{ fontFamily: FONT_SANS, fontSize: 11.5, color: "#3c3f46", lineHeight: 1.7, margin: "0 0 4px" }}>{metaBlock.role}</p>
          <p style={{ fontFamily: FONT_SANS, fontSize: 11, color: "#9ca3af", margin: "0 0 2px" }}>{metaBlock.duration} · {metaBlock.scope}</p>
          <p style={{ fontFamily: FONT_SANS, fontSize: 11, color: "#9ca3af", margin: 0 }}>{metaBlock.tools.join(" · ")}</p>
        </div>
      ) : content.badge ? (
        <div style={{ paddingTop: 20, borderTop: "1px solid #f0f0f2", marginBottom: 20 }}>
          <p style={{ fontFamily: FONT_SANS, fontSize: 11.5, color: "#3c3f46", lineHeight: 1.7, margin: 0 }}>{content.badge}</p>
        </div>
      ) : null)}

      {content.phases && content.phases.length > 0 && (
        <ol style={{ margin: "0 0 20px", paddingLeft: 15, display: "flex", flexDirection: "column", gap: 4, borderTop: "1px solid #f0f0f2", paddingTop: 20 }}>
          {content.phases.map((p, pi) => (
            <li key={pi} style={{ fontFamily: FONT_SANS, fontSize: 11, color: "#5c5f66", lineHeight: 1.65 }}>{p.label}</li>
          ))}
        </ol>
      )}

      {(content.liveUrl || content.repoUrl) && (
        <div style={{ display: "flex", flexDirection: "column", gap: 8, paddingTop: 20, borderTop: "1px solid #f0f0f2" }}>
          {content.liveUrl && (
            <a href={content.liveUrl} target="_blank" rel="noopener noreferrer"
              style={{ display: "block", textAlign: "center", padding: "11px 16px", background: "#171717", borderRadius: 10, color: "#fff", fontFamily: FONT_SANS, fontWeight: 700, fontSize: 12, textDecoration: "none" }}>
              {lang === "en" ? "View project →" : "Voir le projet →"}
            </a>
          )}
          {content.repoUrl && (
            <a href={content.repoUrl} target="_blank" rel="noopener noreferrer"
              style={{ display: "block", textAlign: "center", padding: "11px 16px", border: "1px solid #e8e9ed", borderRadius: 10, color: "#171717", fontFamily: FONT_SANS, fontWeight: 700, fontSize: 12, textDecoration: "none" }}>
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
  const router  = useRouter();
  const { lang } = useLang();
  const tLang   = lang === "en" ? "en" : "fr";

  const scrollRef  = useRef<HTMLDivElement>(null);
  const [scrollPct, setScrollPct] = useState(0);

  const tileIdx   = PROJECT_TILES.findIndex(t => t.slug === slug);
  const tile: Tile | undefined = PROJECT_TILES[tileIdx];
  const content   = tile ? MODAL_CONTENT[tile.id]?.[tLang] : undefined;

  const hasPrev = tileIdx > 0;
  const hasNext = tileIdx < PROJECT_TILES.length - 1;
  const prevSlug = hasPrev ? PROJECT_TILES[tileIdx - 1].slug : null;
  const nextSlug = hasNext ? PROJECT_TILES[tileIdx + 1].slug : null;

  const metaBlock     = content?.blocks?.find((b): b is Extract<ModalBlock, { type: "meta" }>    => b.type === "meta");
  const metricsBlock  = content?.blocks?.find((b): b is Extract<ModalBlock, { type: "metrics" }> => b.type === "metrics");
  const metricsBlockIndex = content?.blocks?.findIndex(b => b.type === "metrics") ?? -1;
  const sidebarMetrics = metricsBlock?.items ?? content?.metrics ?? [];
  const firstVisibleIdx = content?.blocks?.findIndex((b, bi) =>
    b.type !== "meta" && !(b.type === "metrics" && bi === metricsBlockIndex)
  ) ?? -1;

  function goBack() {
    setNavDir("left");
    router.push("/");
  }

  function goPrev() {
    if (!prevSlug) return;
    setNavDir("left");
    router.push(`/projets/${prevSlug}`);
  }

  function goNext() {
    if (!nextSlug) return;
    setNavDir("right");
    router.push(`/projets/${nextSlug}`);
  }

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

  if (!tile || !content) {
    return (
      <div style={{ minHeight: "100dvh", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT_SANS }}>
        <p style={{ color: "#9ca3af" }}>Projet introuvable.</p>
      </div>
    );
  }

  /* ── Progress bar (position: fixed, bas de la nav) ─── */
  const progressBar = (
    <div style={{
      position: "fixed", top: 56, left: 0, right: 0,
      height: 2, zIndex: 200,
      background: "#f0f0f2",
      pointerEvents: "none",
    }}>
      <div style={{ height: "100%", background: "#C43D20", width: `${scrollPct * 100}%`, transition: "width 0.1s linear" }} />
    </div>
  );

  /* ── Page nav bar (Prev / Next) ───────────────────── */
  const pageNav = (
    <div style={{
      position: "fixed", top: 60, right: "max(24px, calc(50% - 580px))",
      zIndex: 190, display: "flex", alignItems: "center", gap: 6,
    }}>
      <button
        onClick={goPrev} disabled={!hasPrev}
        style={{
          display: "flex", alignItems: "center", gap: 5,
          fontFamily: FONT_SANS, fontWeight: 700, fontSize: 11,
          color: hasPrev ? "#171717" : "#c8ccd4",
          background: "rgba(255,255,255,0.8)", backdropFilter: "blur(10px)",
          border: "1px solid " + (hasPrev ? "#e8e9ed" : "transparent"),
          borderRadius: 20, padding: "6px 14px", cursor: hasPrev ? "pointer" : "default",
        }}
      >
        <svg width="11" height="11" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><polyline points="9,2 4,7 9,12"/></svg>
        Prev
      </button>
      <button
        onClick={goNext} disabled={!hasNext}
        style={{
          display: "flex", alignItems: "center", gap: 5,
          fontFamily: FONT_SANS, fontWeight: 700, fontSize: 11,
          color: hasNext ? "#171717" : "#c8ccd4",
          background: "rgba(255,255,255,0.8)", backdropFilter: "blur(10px)",
          border: "1px solid " + (hasNext ? "#e8e9ed" : "transparent"),
          borderRadius: 20, padding: "6px 14px", cursor: hasNext ? "pointer" : "default",
        }}
      >
        Next
        <svg width="11" height="11" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><polyline points="5,2 10,7 5,12"/></svg>
      </button>
    </div>
  );

  return (
    <>
      {progressBar}
      {pageNav}

      <div
        ref={scrollRef}
        onScroll={handleScroll}
        style={{ minHeight: "100dvh", background: "#fff", overscrollBehavior: "none" }}
      >
        {/* ── Hero ou intro éditoriale ─────────────────── */}
        {content.noHero ? (
          <div style={{ marginTop: 58, background: "#fff", borderBottom: "1px solid #f0f0f2" }}>
            <div style={{ maxWidth: 1160, margin: "0 auto", padding: "0 32px" }}>
              <div style={{ display: "grid", gridTemplateColumns: content.introImages?.length ? "3fr 2fr" : "1fr", gap: content.introImages?.length ? 48 : 0, alignItems: "center" }}>

                {/* Texte */}
                <div style={{ padding: "72px 0 44px" }}>
                  <p style={{ fontFamily: FONT_SANS, fontWeight: 700, fontSize: 10, letterSpacing: "0.07em", color: "#C43D20", margin: "0 0 16px", textTransform: "uppercase" }}>
                    {tile.label}
                  </p>
                  <h1 style={{ fontFamily: FONT_TITLE, fontWeight: 800, fontSize: "clamp(40px, 5.5vw, 72px)", color: "#171717", letterSpacing: "-0.045em", margin: "0 0 24px", lineHeight: 1.1 }}>
                    {tile.title}{content.contextTitle ? ` : ${content.contextTitle}` : ""}
                  </h1>
                  <p style={{ fontFamily: FONT_SANS, fontSize: 15, color: "#5c5f66", lineHeight: 1.75, margin: "0 0 36px" }}>
                    {content.contextBody}
                  </p>
                  {metaBlock && (
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20, paddingTop: 24, borderTop: "1px solid #f0f0f2" }}>
                      {([
                        { lbl: lang === "en" ? "Scope" : "Périmètre", val: metaBlock.scope },
                        { lbl: lang === "en" ? "Role" : "Rôle", val: metaBlock.role },
                        { lbl: "Nature", val: metaBlock.status },
                        { lbl: lang === "en" ? "Tools" : "Outils", val: metaBlock.tools.join(", ") },
                      ] as { lbl: string; val: string }[]).map(({ lbl, val }) => (
                        <div key={lbl}>
                          <p style={{ fontFamily: FONT_SANS, fontWeight: 700, fontSize: 10, letterSpacing: "0.07em", color: "#C43D20", margin: "0 0 5px", textTransform: "uppercase" }}>{lbl}</p>
                          <p style={{ fontFamily: FONT_SANS, fontSize: 12, color: "#3c3f46", lineHeight: 1.55, margin: 0 }}>{val}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Images */}
                {content.introImages?.length ? (
                  <div style={{ display: "grid", gridTemplateColumns: content.introImages.length >= 2 ? "1fr 1fr" : "1fr", gap: 10, alignSelf: "stretch", padding: "24px 0" }}>
                    {content.introImages.slice(0, 2).map((src, imgIdx) => (
                      <div key={imgIdx} style={{ borderRadius: 14, overflow: "hidden", background: "#F5F7FA", minHeight: 240 }}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={src} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", display: "block" }} />
                      </div>
                    ))}
                  </div>
                ) : null}

              </div>
            </div>
          </div>
        ) : (
          <div style={{ marginTop: 58, borderBottom: "1px solid #f0f0f2", background: "#fff" }}>
            <div style={{ maxWidth: 1160, margin: "0 auto", padding: "0 32px", display: "grid", gridTemplateColumns: "1fr 1fr", minHeight: 360, alignItems: "stretch" }}>
              {/* Gauche — texte */}
              <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: "64px 56px 64px 0" }}>
                <p style={{ fontFamily: FONT_SANS, fontWeight: 700, fontSize: 10, letterSpacing: "0.08em", color: "#C43D20", margin: "0 0 16px", textTransform: "uppercase" }}>
                  {tile.label}
                </p>
                <h1 style={{ fontFamily: FONT_TITLE, fontWeight: 800, fontSize: "clamp(36px, 4.5vw, 60px)", color: "#171717", letterSpacing: "-0.045em", margin: "0 0 16px", lineHeight: 1.08 }}>
                  {tile.title}
                </h1>
                {content.badge && (
                  <p style={{ fontFamily: FONT_SANS, fontSize: 14, color: "#5c5f66", margin: 0, lineHeight: 1.6 }}>
                    {content.badge}
                  </p>
                )}
              </div>
              {/* Droite — image ou browser mockup */}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", background: tile.coverBg ?? "#F5F7FA", padding: tile.heroMockup ? "32px 32px 0" : "0" }}>
                {tile.coverImage && tile.heroMockup ? (
                  <div style={{ width: "100%", borderRadius: "10px 10px 0 0", overflow: "hidden", boxShadow: "0 8px 40px rgba(0,0,0,0.18)", background: "#fff" }}>
                    {/* Barre browser */}
                    <div style={{ background: "#EBEBEB", padding: "8px 14px", display: "flex", alignItems: "center", gap: 6 }}>
                      <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#FF5F57" }} />
                      <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#FFBD2E" }} />
                      <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#28C840" }} />
                      <div style={{ flex: 1, background: "#fff", borderRadius: 4, padding: "3px 10px", marginLeft: 8 }}>
                        <span style={{ fontFamily: FONT_SANS, fontSize: 10, color: "#9ca3af" }}>pennyjuice.fr</span>
                      </div>
                    </div>
                    {/* Screenshot */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={tile.coverImage} alt={tile.title} style={{ width: "100%", height: "auto", display: "block" }} />
                  </div>
                ) : tile.coverImage ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={tile.coverImage} alt={tile.title} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top", display: "block" }} />
                ) : null}
              </div>
            </div>
          </div>
        )}

        {/* ── Body ─────────────────────────────────────────── */}
        <div style={{ maxWidth: 1160, margin: "0 auto", padding: "40px 32px 120px" }}>
          <div style={{ display: "flex", gap: 48, alignItems: "flex-start" }}>

            {/* ── Main column ─────────────────────── */}
            <div style={{ flex: 1, minWidth: 0 }}>
              {content.blocks ? (
                content.blocks.map((block, i) => (
                  <RenderBlock key={i} block={block} i={i} metricsBlockIndex={metricsBlockIndex} isFirstVisible={i === firstVisibleIdx} />
                ))
              ) : (
                <>
                  {/* 01 — Contexte */}
                  {content.contextTitle && (
                    <h2 style={{ fontFamily: FONT_TITLE, fontWeight: 700, fontSize: 20, color: "#171717", letterSpacing: "-0.03em", margin: "0 0 20px", lineHeight: 1.2 }}>
                      <span style={{ color: "#C43D20", marginRight: 8 }}>01.</span>{content.contextTitle}
                    </h2>
                  )}
                  {content.contextBody && (
                    <p style={{ fontFamily: FONT_SANS, fontSize: 15, color: "#3c3f46", lineHeight: 1.82, margin: "0 0 48px" }}>{content.contextBody}</p>
                  )}

                  {/* 02 — Défis */}
                  {content.issues && content.issues.length > 0 && (
                    <>
                      <h2 style={{ fontFamily: FONT_TITLE, fontWeight: 700, fontSize: 20, color: "#171717", letterSpacing: "-0.03em", margin: "0 0 20px", lineHeight: 1.2 }}>
                        <span style={{ color: "#C43D20", marginRight: 8 }}>02.</span>
                        {lang === "en" ? "Challenges" : "Défis"}
                      </h2>
                      <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 48 }}>
                        {content.issues.map((issue, ii) => (
                          <div key={ii} style={{ padding: "18px 22px", background: issue.accent ? "#171717" : "#F5F7FA", borderRadius: 12, border: issue.accent ? "none" : "1px solid #e8e9ed" }}>
                            {issue.tag && <p style={{ fontFamily: FONT_SANS, fontWeight: 700, fontSize: 10, color: issue.accent ? "#C43D20" : "#9ca3af", letterSpacing: "0.07em", margin: "0 0 6px", textTransform: "uppercase" }}>{issue.tag}</p>}
                            <p style={{ fontFamily: FONT_TITLE, fontWeight: 700, fontSize: 15, color: issue.accent ? "#fff" : "#171717", margin: "0 0 6px", lineHeight: 1.3 }}>{issue.title}</p>
                            <p style={{ fontFamily: FONT_SANS, fontSize: 14, color: issue.accent ? "rgba(255,255,255,0.72)" : "#5c5f66", margin: 0, lineHeight: 1.65 }}>{issue.desc}</p>
                          </div>
                        ))}
                      </div>
                    </>
                  )}

                  {/* 03 — Processus */}
                  {content.phases && content.phases.length > 0 && (
                    <>
                      <h2 style={{ fontFamily: FONT_TITLE, fontWeight: 700, fontSize: 20, color: "#171717", letterSpacing: "-0.03em", margin: "0 0 20px", lineHeight: 1.2 }}>
                        <span style={{ color: "#C43D20", marginRight: 8 }}>03.</span>
                        {lang === "en" ? "Process" : "Processus"}
                      </h2>
                      <div style={{ display: "flex", flexDirection: "column", marginBottom: 48 }}>
                        {content.phases.map((phase, pi) => (
                          <div key={pi} style={{ display: "flex", gap: 20, padding: "16px 0", borderBottom: "1px solid #f0f0f2" }}>
                            <span style={{ fontFamily: FONT_TITLE, fontWeight: 800, fontSize: 11, color: "#C43D20", letterSpacing: "0.05em", flexShrink: 0, marginTop: 2, minWidth: 22 }}>{phase.id}</span>
                            <div>
                              <p style={{ fontFamily: FONT_TITLE, fontWeight: 700, fontSize: 14, color: "#171717", margin: "0 0 4px" }}>{phase.label}</p>
                              <p style={{ fontFamily: FONT_SANS, fontSize: 13, color: "#5c5f66", margin: 0, lineHeight: 1.65 }}>{phase.deliverables}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </>
                  )}

                  {/* 04 — Rétrospective */}
                  {content.retro && (
                    <>
                      <h2 style={{ fontFamily: FONT_TITLE, fontWeight: 700, fontSize: 20, color: "#171717", letterSpacing: "-0.03em", margin: "0 0 20px", lineHeight: 1.2 }}>
                        <span style={{ color: "#C43D20", marginRight: 8 }}>04.</span>
                        {lang === "en" ? "Retrospective" : "Rétrospective"}
                      </h2>
                      <div style={{ margin: "0 0 32px", padding: "24px 28px 26px", background: "#faf8f5", borderRadius: 14 }}>
                        <span style={{ fontFamily: FONT_SERIF, fontStyle: "italic", fontSize: 52, lineHeight: 0.6, color: "#C43D20", display: "block", marginBottom: 12 }}>"</span>
                        <p style={{ fontFamily: FONT_SERIF, fontStyle: "italic", fontSize: 20, lineHeight: 1.55, color: "#171717", margin: 0 }}>{content.retro}</p>
                      </div>
                    </>
                  )}
                </>
              )}
            </div>

            {/* ── Sidebar ─────────────────────────── */}
            {!content.noSidebar && (
              <Sidebar content={content} metaBlock={metaBlock} sidebarMetrics={sidebarMetrics} lang={lang} hideMeta={!!content.noHero} />
            )}
          </div>

          {/* ── Footer nav prev/next ─────────────── */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 64, paddingTop: 32, borderTop: "1px solid #f0f0f2" }}>
            {hasPrev ? (
              <button onClick={goPrev} style={{ display: "flex", alignItems: "center", gap: 10, background: "none", border: "none", cursor: "pointer", padding: 0 }}>
                <div style={{ width: 36, height: 36, borderRadius: "50%", background: "#F5F7FA", border: "1px solid #e8e9ed", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="#171717" strokeWidth="2.2" strokeLinecap="round"><polyline points="9,2 4,7 9,12"/></svg>
                </div>
                <div style={{ textAlign: "left" }}>
                  <p style={{ fontFamily: FONT_SANS, fontSize: 10, color: "#9ca3af", margin: "0 0 2px", letterSpacing: "0.05em", textTransform: "uppercase" }}>{lang === "en" ? "Previous" : "Précédent"}</p>
                  <p style={{ fontFamily: FONT_TITLE, fontWeight: 700, fontSize: 14, color: "#171717", margin: 0 }}>{PROJECT_TILES[tileIdx - 1]?.title}</p>
                </div>
              </button>
            ) : <div />}

            {hasNext ? (
              <button onClick={goNext} style={{ display: "flex", alignItems: "center", gap: 10, background: "none", border: "none", cursor: "pointer", padding: 0 }}>
                <div style={{ textAlign: "right" }}>
                  <p style={{ fontFamily: FONT_SANS, fontSize: 10, color: "#9ca3af", margin: "0 0 2px", letterSpacing: "0.05em", textTransform: "uppercase" }}>{lang === "en" ? "Next" : "Suivant"}</p>
                  <p style={{ fontFamily: FONT_TITLE, fontWeight: 700, fontSize: 14, color: "#171717", margin: 0 }}>{PROJECT_TILES[tileIdx + 1]?.title}</p>
                </div>
                <div style={{ width: 36, height: 36, borderRadius: "50%", background: "#F5F7FA", border: "1px solid #e8e9ed", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="#171717" strokeWidth="2.2" strokeLinecap="round"><polyline points="5,2 10,7 5,12"/></svg>
                </div>
              </button>
            ) : <div />}
          </div>
        </div>
      </div>
    </>
  );
}
