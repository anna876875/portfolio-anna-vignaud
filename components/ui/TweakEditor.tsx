"use client";
import { useState, useEffect, useRef, useCallback, type CSSProperties } from "react";
import { useTweakCtx, type TweakAddition } from "@/lib/tweak-context";

/* ── Registered editable elements ───────────────────────────────── */
const REGISTRY = [
  { id: "hero-open-for",   label: "Badge « Open For »" },
  { id: "hero-h1",         label: "Titre H1" },
  { id: "hero-vibe-coder", label: "Vibe coder (Caveat)" },
  { id: "hero-subtext",    label: "Sous-titre" },
  { id: "hero-stats",      label: "Stats" },
];

/* ── Style constants ─────────────────────────────────────────────── */
const panelBg    = "rgba(18,18,18,0.97)";
const panelBd    = "1px solid rgba(255,255,255,0.08)";
const rouge      = "#C43D20";
const textMuted  = "rgba(255,255,255,0.4)";
const textSecond = "rgba(255,255,255,0.65)";

const inputBase: CSSProperties = {
  background: "rgba(255,255,255,0.07)",
  border: "1px solid rgba(255,255,255,0.12)",
  borderRadius: 5,
  color: "#fff",
  fontSize: 12,
  padding: "5px 8px",
  fontFamily: "'Inter',sans-serif",
  width: "100%",
  outline: "none",
  boxSizing: "border-box",
};

const addBtnBase: CSSProperties = {
  flex: 1,
  background: "rgba(255,255,255,0.07)",
  border: "1px solid rgba(255,255,255,0.12)",
  borderRadius: 6,
  color: textSecond,
  fontSize: 11,
  padding: "5px 8px",
  cursor: "pointer",
  fontFamily: "'Inter',sans-serif",
  textAlign: "center" as const,
};

/* ── Helpers ─────────────────────────────────────────────────────── */
function toHex(val: string): string {
  if (!val) return "#000000";
  if (val.startsWith("#") && (val.length === 7 || val.length === 4)) return val;
  if (val.startsWith("#") && val.length > 7) return val.slice(0, 7);
  return "#000000";
}

function getDefaultText(id: string): string {
  if (typeof document === "undefined") return "";
  const el = document.querySelector(`[data-tweak-id="${id}"]`) as HTMLElement | null;
  return el?.textContent?.trim() ?? "";
}

/* Extract px number from "54", "54px", "54.5px" — returns null for complex values */
function parsePxNum(val: string): number | null {
  const m = val.trim().match(/^(\d+(?:\.\d+)?)(?:px)?$/);
  return m ? Number(m[1]) : null;
}

function parseTX(t: string): number {
  const m = t.match(/translate\((-?[\d.]+)px/);
  return m ? Number(m[1]) : 0;
}

function parseTY(t: string): number {
  const m = t.match(/translate\(-?[\d.]+px,\s*(-?[\d.]+)px\)/);
  return m ? Number(m[1]) : 0;
}

function buildTransform(x: number, y: number): string {
  return x === 0 && y === 0 ? "" : `translate(${x}px, ${y}px)`;
}

/* ══════════════════════════════════════════════════════════════════
   MAIN COMPONENT
══════════════════════════════════════════════════════════════════ */
export function TweakEditor() {
  const ctx = useTweakCtx();
  const {
    editMode, setEditMode, selectedId, setSelectedId,
    tweaks, setTweak, resetTweak, dirty, pendingCount, save,
    additions, addAddition, updateAddition, removeAddition,
  } = ctx;

  const [saving, setSaving] = useState(false);
  const [toast, setToast]   = useState<string | null>(null);
  const [showLayers, setShowLayers] = useState(true);
  const overlayRef = useRef<HTMLDivElement>(null);

  /* Inject CSS for hover / selection highlights + page resize */
  useEffect(() => {
    const id = "tweak-editor-css";
    document.getElementById(id)?.remove();
    if (!editMode) return;
    const left  = showLayers ? "210px" : "0px";
    const right = selectedId ? "256px" : "0px";
    const s = document.createElement("style");
    s.id = id;
    s.textContent = `
      [data-tweak-id] {
        outline: 1.5px dashed rgba(196,61,32,0.35) !important;
        outline-offset: 3px;
        pointer-events: auto !important;
      }
      [data-tweak-id]:hover {
        outline: 2px solid ${rouge} !important;
        outline-offset: 3px;
      }
      [data-tweak-selected="true"] {
        outline: 2px solid ${rouge} !important;
        outline-offset: 3px;
        box-shadow: 0 0 0 4px rgba(196,61,32,0.12) !important;
      }
      [data-page-root] {
        top:   44px  !important;
        left:  ${left}  !important;
        right: ${right} !important;
        transition: top 0.2s ease, left 0.2s ease, right 0.2s ease !important;
      }
    `;
    document.head.appendChild(s);
    return () => { document.getElementById(id)?.remove(); };
  }, [editMode, showLayers, selectedId]);

  /* Track selected element in DOM */
  useEffect(() => {
    document.querySelectorAll("[data-tweak-selected]").forEach(el => el.removeAttribute("data-tweak-selected"));
    if (selectedId) {
      const el = document.querySelector(`[data-tweak-id="${selectedId}"]`);
      el?.setAttribute("data-tweak-selected", "true");
    }
  }, [selectedId]);

  /* Overlay click: find element under cursor */
  const handleOverlayClick = useCallback((e: React.MouseEvent) => {
    const overlay = overlayRef.current;
    if (!overlay) return;
    overlay.style.pointerEvents = "none";
    const el = document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null;
    overlay.style.pointerEvents = "auto";

    if (!el) { setSelectedId(null); return; }
    const tweakEl = el.closest("[data-tweak-id]") as HTMLElement | null;
    setSelectedId(tweakEl?.dataset.tweakId ?? null);
  }, [setSelectedId]);

  async function handleSave() {
    setSaving(true);
    const result = await save();
    setSaving(false);
    setToast(result.ok ? "✓ Pushé sur GitHub" : `Erreur : ${result.error}`);
    setTimeout(() => setToast(null), 4000);
  }

  const selectedTweak = selectedId ? (tweaks[selectedId] ?? {}) : null;
  const selectedEntry = REGISTRY.find(r => r.id === selectedId);

  /* ── Toggle button (closed state) ───────────────────────────── */
  if (!editMode) {
    return (
      <>
        <button
          data-tweak-editor="1"
          onClick={() => setEditMode(true)}
          title="Ouvrir l'éditeur Tweaks"
          style={{
            position: "fixed", bottom: 18, right: 18, zIndex: 9999,
            width: 38, height: 38, borderRadius: "50%",
            background: "#171717", border: "none", cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 4px 14px rgba(0,0,0,0.35)",
          }}
          onMouseEnter={e => { e.currentTarget.style.background = rouge; }}
          onMouseLeave={e => { e.currentTarget.style.background = "#171717"; }}
        >
          <PenIcon />
        </button>
        {/* Always render additions (even outside edit mode) */}
        {additions.map(a => (
          <AdditionEl key={a.id} a={a} editMode={false}
            onUpdate={p => updateAddition(a.id, p)} onRemove={() => removeAddition(a.id)} />
        ))}
      </>
    );
  }

  /* ── Full editor UI ──────────────────────────────────────────── */
  return (
    <>
      {/* Transparent click-capture overlay */}
      <div
        ref={overlayRef}
        data-tweak-editor="1"
        onClick={handleOverlayClick}
        style={{
          position: "fixed", inset: 0, zIndex: 9995,
          cursor: "crosshair",
        }}
      />

      {/* TOP BAR */}
      <div
        data-tweak-editor="1"
        style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 9998,
          height: 44,
          background: panelBg,
          backdropFilter: "blur(16px)",
          borderBottom: panelBd,
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "0 14px",
          fontFamily: "'Inter',sans-serif",
        }}
      >
        {/* Left */}
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <button onClick={() => setEditMode(false)} style={topBtnStyle}>
            ✕ Quitter
          </button>
          <button
            onClick={() => setShowLayers(v => !v)}
            style={{ ...topBtnStyle, background: showLayers ? "rgba(196,61,32,0.25)" : "rgba(255,255,255,0.07)",
              borderColor: showLayers ? "rgba(196,61,32,0.5)" : "rgba(255,255,255,0.1)" }}
          >
            ≡ Calques
          </button>
        </div>

        {/* Center */}
        <span style={{ fontSize: 11, color: selectedEntry ? "#fff" : textMuted, fontWeight: 500 }}>
          {selectedEntry ? `● ${selectedEntry.label}` : "Cliquer un élément pour le sélectionner"}
        </span>

        {/* Right */}
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          {dirty && (
            <span style={{ fontSize: 11, color: textMuted }}>
              {pendingCount} modif{pendingCount > 1 ? "s" : ""}
            </span>
          )}
          {selectedId && (
            <button onClick={() => resetTweak(selectedId)} style={topBtnStyle}>
              ↺ Reset
            </button>
          )}
          <button
            onClick={handleSave}
            disabled={saving || !dirty}
            style={{
              ...topBtnStyle,
              background: dirty ? rouge : "rgba(255,255,255,0.07)",
              borderColor: dirty ? rouge : "rgba(255,255,255,0.1)",
              fontWeight: 700,
              opacity: saving ? 0.6 : 1,
              cursor: dirty ? "pointer" : "default",
            }}
          >
            {saving ? "Publication…" : dirty ? "↑ Publier" : "✓ À jour"}
          </button>
        </div>
      </div>

      {/* LAYER PANEL */}
      {showLayers && (
        <div
          data-tweak-editor="1"
          style={{
            position: "fixed", left: 0, top: 44, bottom: 0, width: 210, zIndex: 9997,
            background: panelBg,
            backdropFilter: "blur(16px)",
            borderRight: panelBd,
            display: "flex", flexDirection: "column",
            fontFamily: "'Inter',sans-serif",
          }}
        >
          <SectionHeader>Calques</SectionHeader>
          <div style={{ flex: 1, overflowY: "auto" }}>
            {REGISTRY.map(item => {
              const sel = selectedId === item.id;
              const mod = !!tweaks[item.id];
              return (
                <button key={item.id} onClick={() => setSelectedId(item.id)}
                  style={{
                    width: "100%", textAlign: "left", border: "none", cursor: "pointer",
                    padding: "8px 14px",
                    background: sel ? "rgba(196,61,32,0.18)" : "transparent",
                    borderLeft: `2px solid ${sel ? rouge : "transparent"}`,
                    display: "flex", alignItems: "center", gap: 8,
                    color: sel ? "#fff" : textSecond,
                    fontSize: 12, fontWeight: sel ? 600 : 400,
                  }}
                  onMouseEnter={e => { if (!sel) e.currentTarget.style.background = "rgba(255,255,255,0.05)"; }}
                  onMouseLeave={e => { if (!sel) e.currentTarget.style.background = "transparent"; }}
                >
                  <span style={{ fontSize: 7, color: mod ? rouge : "rgba(255,255,255,0.18)" }}>■</span>
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Add section */}
          <div style={{ padding: "12px 14px", borderTop: panelBd }}>
            <p style={{ fontSize: 9, fontWeight: 700, letterSpacing: "0.1em",
              textTransform: "uppercase", color: textMuted, margin: "0 0 8px" }}>
              Ajouter
            </p>
            <div style={{ display: "flex", gap: 6 }}>
              <button
                style={addBtnBase}
                onClick={() => addAddition({
                  id: `img-${Date.now()}`, type: "image", src: "",
                  style: { position: "fixed", top: 120, left: 240, width: 200, height: 140, objectFit: "cover", borderRadius: 8, zIndex: 100 },
                })}
              >
                🖼 Image
              </button>
              <button
                style={addBtnBase}
                onClick={() => addAddition({
                  id: `shape-${Date.now()}`, type: "shape",
                  style: { position: "fixed", top: 140, left: 260, width: 100, height: 100, background: rouge, borderRadius: 8, zIndex: 100 },
                })}
              >
                ◼ Forme
              </button>
            </div>
          </div>
        </div>
      )}

      {/* PROPERTIES PANEL */}
      {selectedId && selectedTweak !== null && (
        <PropertiesPanel
          id={selectedId}
          label={selectedEntry?.label ?? selectedId}
          tweak={selectedTweak}
          onUpdate={p => setTweak(selectedId, p)}
          onReset={() => resetTweak(selectedId)}
        />
      )}

      {/* ADDITIONS */}
      {additions.map(a => (
        <AdditionEl key={a.id} a={a} editMode
          onUpdate={p => updateAddition(a.id, p)} onRemove={() => removeAddition(a.id)} />
      ))}

      {/* TOAST */}
      {toast && (
        <div
          data-tweak-editor="1"
          style={{
            position: "fixed", bottom: 20, left: "50%", transform: "translateX(-50%)",
            background: toast.startsWith("✓") ? "#171717" : rouge,
            color: "#fff", padding: "8px 20px", borderRadius: 20,
            fontSize: 13, fontWeight: 600, zIndex: 10000,
            boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
            pointerEvents: "none",
          }}
        >
          {toast}
        </div>
      )}
    </>
  );
}

/* ══════════════════════════════════════════════════════════════════
   PROPERTIES PANEL
══════════════════════════════════════════════════════════════════ */
function PropertiesPanel({ id, label, tweak, onUpdate, onReset }: {
  id: string;
  label: string;
  tweak: { text?: string; style?: CSSProperties };
  onUpdate(p: { text?: string; style?: CSSProperties }): void;
  onReset(): void;
}) {
  const s = (tweak.style ?? {}) as Record<string, string | number | undefined>;

  function set(prop: string, value: string) {
    onUpdate({ style: { [prop]: value || undefined } });
  }

  const tx = parseTX(String(s.transform ?? ""));
  const ty = parseTY(String(s.transform ?? ""));

  return (
    <div
      data-tweak-editor="1"
      style={{
        position: "fixed", right: 0, top: 44, bottom: 0, width: 256, zIndex: 9997,
        background: panelBg,
        backdropFilter: "blur(16px)",
        borderLeft: panelBd,
        fontFamily: "'Inter',sans-serif",
        display: "flex", flexDirection: "column",
        overflow: "hidden",
      }}
    >
      {/* Panel header */}
      <div style={{ padding: "10px 14px", borderBottom: panelBd,
        display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: 11, fontWeight: 700, color: "#fff" }}>{label}</span>
        <button onClick={onReset}
          style={{ background: "none", border: "none", cursor: "pointer",
            color: textMuted, fontSize: 11, padding: "2px 6px" }}>
          ↺
        </button>
      </div>

      <div style={{ flex: 1, overflowY: "auto", paddingBottom: 24 }}>

        {/* TEXT */}
        <PropSection label="Texte">
          <textarea
            value={tweak.text ?? ""}
            placeholder={getDefaultText(id) || "Contenu…"}
            onChange={e => onUpdate({ text: e.target.value })}
            style={{ ...inputBase, minHeight: 56, resize: "vertical", lineHeight: 1.5 }}
          />
        </PropSection>

        {/* TYPOGRAPHY */}
        <PropSection label="Typographie">
          <PropRow label="Taille">
            <FontSizeControl
              value={String(s.fontSize ?? "")}
              onChange={v => set("fontSize", v)}
            />
          </PropRow>
          <PropRow label="Graisse">
            <select style={{ ...inputBase, cursor: "pointer" }}
              value={String(s.fontWeight ?? "")}
              onChange={e => set("fontWeight", e.target.value)}>
              <option value="">—</option>
              {[400, 500, 600, 700, 800, 900].map(w => <option key={w} value={w}>{w}</option>)}
            </select>
          </PropRow>
          <PropRow label="Couleur">
            <input type="color"
              value={toHex(String(s.color ?? "#000000"))}
              onChange={e => set("color", e.target.value)}
              style={{ width: 28, height: 26, padding: 0, border: "none", borderRadius: 4, cursor: "pointer", flexShrink: 0 }} />
            <input type="text" style={{ ...inputBase, flex: 1 }}
              value={String(s.color ?? "")} placeholder="#171717"
              onChange={e => set("color", e.target.value)} />
          </PropRow>
          <PropRow label="Tracking">
            <input type="text" style={inputBase}
              value={String(s.letterSpacing ?? "")} placeholder="-0.05em"
              onChange={e => set("letterSpacing", e.target.value)} />
          </PropRow>
          <PropRow label="Interligne">
            <input type="text" style={inputBase}
              value={String(s.lineHeight ?? "")} placeholder="1.6"
              onChange={e => set("lineHeight", e.target.value)} />
          </PropRow>
        </PropSection>

        {/* SPACING */}
        <PropSection label="Espacement">
          <PropRow label="Padding">
            <input type="text" style={inputBase}
              value={String(s.padding ?? "")} placeholder="8px 16px"
              onChange={e => set("padding", e.target.value)} />
          </PropRow>
          <PropRow label="Marge">
            <input type="text" style={inputBase}
              value={String(s.margin ?? "")} placeholder="0 0 14px"
              onChange={e => set("margin", e.target.value)} />
          </PropRow>
        </PropSection>

        {/* APPEARANCE */}
        <PropSection label="Apparence">
          <PropRow label="Fond">
            <input type="color"
              value={toHex(String(s.background ?? "#ffffff"))}
              onChange={e => set("background", e.target.value)}
              style={{ width: 28, height: 26, padding: 0, border: "none", borderRadius: 4, cursor: "pointer", flexShrink: 0 }} />
            <input type="text" style={{ ...inputBase, flex: 1 }}
              value={String(s.background ?? "")} placeholder="transparent"
              onChange={e => set("background", e.target.value)} />
          </PropRow>
          <PropRow label="Rayon">
            <input type="text" style={inputBase}
              value={String(s.borderRadius ?? "")} placeholder="0px"
              onChange={e => set("borderRadius", e.target.value)} />
          </PropRow>
          <PropRow label="Opacité">
            <input type="range" min="0" max="1" step="0.01"
              value={Number(s.opacity ?? 1)}
              onChange={e => set("opacity", e.target.value)}
              style={{ flex: 1 }} />
            <span style={{ fontSize: 11, color: textMuted, minWidth: 32, textAlign: "right" }}>
              {Math.round(Number(s.opacity ?? 1) * 100)}%
            </span>
          </PropRow>
        </PropSection>

        {/* POSITION */}
        <PropSection label="Décalage">
          <PropRow label="X">
            <input type="range" min="-300" max="300"
              value={tx}
              onChange={e => set("transform", buildTransform(Number(e.target.value), ty))}
              style={{ flex: 1 }} />
            <span style={{ fontSize: 11, color: textMuted, minWidth: 36, textAlign: "right" }}>{tx}px</span>
          </PropRow>
          <PropRow label="Y">
            <input type="range" min="-300" max="300"
              value={ty}
              onChange={e => set("transform", buildTransform(tx, Number(e.target.value)))}
              style={{ flex: 1 }} />
            <span style={{ fontSize: 11, color: textMuted, minWidth: 36, textAlign: "right" }}>{ty}px</span>
          </PropRow>
        </PropSection>

      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   ADDITION ELEMENT (image or shape)
══════════════════════════════════════════════════════════════════ */
function AdditionEl({ a, editMode, onUpdate, onRemove }: {
  a: TweakAddition;
  editMode: boolean;
  onUpdate(p: Partial<TweakAddition>): void;
  onRemove(): void;
}) {
  const [dragging, setDragging] = useState(false);
  const origin = useRef({ mx: 0, my: 0, top: 0, left: 0 });

  function startDrag(e: React.MouseEvent) {
    if (!editMode) return;
    setDragging(true);
    origin.current = {
      mx: e.clientX, my: e.clientY,
      top: Number((a.style as Record<string, number>).top ?? 0),
      left: Number((a.style as Record<string, number>).left ?? 0),
    };
    e.preventDefault();
    e.stopPropagation();
  }

  useEffect(() => {
    if (!dragging) return;
    function move(e: MouseEvent) {
      onUpdate({ style: {
        top:  origin.current.top  + (e.clientY - origin.current.my),
        left: origin.current.left + (e.clientX - origin.current.mx),
      }});
    }
    function up() { setDragging(false); }
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseup", up);
    return () => { window.removeEventListener("mousemove", move); window.removeEventListener("mouseup", up); };
  }, [dragging, onUpdate]);

  const wrapStyle: CSSProperties = {
    ...a.style,
    position: "fixed",
    cursor: editMode ? (dragging ? "grabbing" : "grab") : "default",
    userSelect: "none",
  };

  if (a.type === "image") {
    if (!a.src) {
      if (!editMode) return null;
      return (
        <div data-tweak-editor="1" style={{ ...wrapStyle, background: "rgba(196,61,32,0.08)",
          border: "2px dashed rgba(196,61,32,0.5)", display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center", gap: 8, padding: 16 }}
          onMouseDown={startDrag}>
          <span style={{ color: textSecond, fontSize: 11, fontFamily: "'Inter',sans-serif" }}>
            URL de l'image
          </span>
          <input type="text" placeholder="https://…"
            onClick={e => e.stopPropagation()}
            onChange={e => onUpdate({ src: e.target.value })}
            style={{ ...inputBase, width: 160 }} />
          <button onClick={e => { e.stopPropagation(); onRemove(); }} style={{ ...addBtnBase, width: "auto" }}>
            ✕ Supprimer
          </button>
        </div>
      );
    }
    return (
      <div data-tweak-editor="1" style={{ ...wrapStyle, overflow: "hidden" }} onMouseDown={startDrag}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={a.src} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
        {editMode && <DeleteBtn onRemove={onRemove} />}
      </div>
    );
  }

  return (
    <div data-tweak-editor="1" style={{ ...wrapStyle, position: "fixed" }} onMouseDown={startDrag}>
      {editMode && <DeleteBtn onRemove={onRemove} />}
    </div>
  );
}

/* ── Sub-components ──────────────────────────────────────────────── */
function DeleteBtn({ onRemove }: { onRemove(): void }) {
  return (
    <button
      onClick={e => { e.stopPropagation(); onRemove(); }}
      style={{
        position: "absolute", top: -8, right: -8,
        background: rouge, border: "none", borderRadius: "50%",
        width: 20, height: 20, color: "#fff",
        cursor: "pointer", fontSize: 11,
        display: "flex", alignItems: "center", justifyContent: "center",
        lineHeight: 1,
      }}
    >✕</button>
  );
}

/* ── Font size: slider + number if px value, text input for complex values ── */
function FontSizeControl({ value, onChange }: { value: string; onChange(v: string): void }) {
  const pxNum = parsePxNum(value);

  if (pxNum !== null || value === "") {
    const num = pxNum ?? 16;
    return (
      <div style={{ display: "flex", alignItems: "center", gap: 6, width: "100%" }}>
        <input
          type="range" min="8" max="140" step="1"
          value={num}
          onChange={e => onChange(e.target.value + "px")}
          style={{ flex: 1, accentColor: rouge }}
        />
        <input
          type="number" min="8" max="300"
          value={num}
          onChange={e => onChange(e.target.value + "px")}
          style={{ ...inputBase, width: 46, textAlign: "center", padding: "5px 4px" }}
        />
        <span style={{ fontSize: 11, color: textMuted, flexShrink: 0 }}>px</span>
      </div>
    );
  }

  return (
    <input type="text" style={inputBase} value={value}
      placeholder="clamp(48px, 4.5vw, 88px)"
      onChange={e => onChange(e.target.value)} />
  );
}

function SectionHeader({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ padding: "10px 14px 6px", borderBottom: panelBd }}>
      <span style={{ fontSize: 9, fontWeight: 700, letterSpacing: "0.1em",
        textTransform: "uppercase", color: textMuted }}>
        {children}
      </span>
    </div>
  );
}

function PropSection({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div style={{ padding: "12px 14px 4px", borderTop: "1px solid rgba(255,255,255,0.05)", marginTop: 4 }}>
      <p style={{ fontSize: 9, fontWeight: 700, letterSpacing: "0.1em",
        textTransform: "uppercase", color: textMuted, margin: "0 0 10px" }}>{label}</p>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>{children}</div>
    </div>
  );
}

function PropRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <span style={{ fontSize: 11, color: textMuted, minWidth: 60, flexShrink: 0 }}>{label}</span>
      <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 4 }}>{children}</div>
    </div>
  );
}

const topBtnStyle: CSSProperties = {
  background: "rgba(255,255,255,0.07)",
  border: "1px solid rgba(255,255,255,0.1)",
  borderRadius: 6,
  color: "#fff",
  fontSize: 12,
  padding: "4px 10px",
  cursor: "pointer",
  fontFamily: "'Inter',sans-serif",
};

function PenIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
      stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 20h9"/>
      <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
    </svg>
  );
}
