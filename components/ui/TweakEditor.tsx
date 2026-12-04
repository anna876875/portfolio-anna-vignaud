"use client";
import {
  useState, useEffect, useLayoutEffect, useRef, useCallback,
  type CSSProperties,
} from "react";
import { useTweakCtx, type TweakAddition } from "@/lib/tweak-context";

/* ── Style tokens ──────────────────────────────────────────────────── */
const panelBg   = "rgba(18,18,18,0.97)";
const panelBd   = "1px solid rgba(255,255,255,0.08)";
const rouge     = "#C43D20";
const muted     = "rgba(255,255,255,0.4)";
const subtle    = "rgba(255,255,255,0.65)";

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

/* ── Design System ───────────────────────────────────────────────── */
const DS_COLORS = [
  { hex: "#171717", label: "Noir" },
  { hex: "#C43D20", label: "Rouge" },
  { hex: "#FFFFFF", label: "Blanc" },
  { hex: "#5c5f66", label: "Gris" },
];

const DS_FONTS = [
  { value: "'Clash Display', sans-serif", label: "Clash Display", hint: "Titres · 48–88px · 700 · −5%", weight: "700" },
  { value: "'Inter', sans-serif",         label: "Inter",         hint: "Corps · 14–18px · 400–600",   weight: "400" },
  { value: "'Caveat', cursive",           label: "Caveat",        hint: "Geste · 28–48px · 400–600",   weight: "400" },
];

/* ── Quick-access registry (pre-wired React elements) ─────────────── */
const REGISTRY: Record<string, string> = {
  "hero-open-for":   "Badge Open For",
  "hero-h1":         "Titre H1",
  "hero-vibe-coder": "Span vibe coder",
  "hero-subtext":    "Sous-titre",
  "hero-stats":      "Stats",
};
const REACT_MANAGED = new Set(Object.keys(REGISTRY));

/* ── Helpers ──────────────────────────────────────────────────────── */
function toHex(v: string) {
  if (!v) return "#000000";
  if (/^#[0-9a-f]{6}$/i.test(v)) return v;
  if (/^#[0-9a-f]{3}$/i.test(v)) return v;
  if (v.length > 7 && v.startsWith("#")) return v.slice(0, 7);
  return "#000000";
}

function parsePxNum(v: string): number | null {
  const m = v.trim().match(/^(\d+(?:\.\d+)?)(?:px)?$/);
  return m ? Number(m[1]) : null;
}

function parseTX(t: string) {
  const m = t.match(/translate\((-?[\d.]+)px/);
  return m ? Number(m[1]) : 0;
}
function parseTY(t: string) {
  const m = t.match(/translate\(-?[\d.]+px,\s*(-?[\d.]+)px\)/);
  return m ? Number(m[1]) : 0;
}
function buildTransform(x: number, y: number) {
  return x === 0 && y === 0 ? "" : `translate(${x}px, ${y}px)`;
}

function genStableId(el: HTMLElement): string {
  const existing = el.getAttribute("data-tweak-id");
  if (existing) return existing;
  const tag  = el.tagName.toLowerCase();
  const text = (el.textContent ?? "").trim().slice(0, 24)
    .replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "").toLowerCase();
  const base = `auto-${tag}${text ? "-" + text : ""}`;
  let id = base, n = 2;
  while (
    document.querySelector(`[data-tweak-id="${id}"]`) !== null &&
    document.querySelector(`[data-tweak-id="${id}"]`) !== el
  ) { id = `${base}-${n++}`; }
  return id;
}

function inferLabel(el: HTMLElement): string {
  const tag  = el.tagName.toUpperCase();
  const text = (el.textContent ?? "").trim().slice(0, 36);
  return text ? `${tag} "${text}${text.length >= 36 ? "…" : ""}"` : tag;
}

function getCurrentHtml(id: string): string {
  if (typeof document === "undefined") return "";
  const el = document.querySelector(`[data-tweak-id="${id}"]`) as HTMLElement | null;
  return el?.innerHTML ?? "";
}

/* ══════════════════════════════════════════════════════════════════
   MAIN COMPONENT
══════════════════════════════════════════════════════════════════ */
export function TweakEditor() {
  const ctx = useTweakCtx();
  const {
    editMode, setEditMode, modalOpen, setModalOpen,
    selectedId, setSelectedId,
    tweaks, setTweak, resetTweak, dirty, pendingCount, save,
    additions, addAddition, updateAddition, removeAddition,
  } = ctx;

  const [saving, setSaving]       = useState(false);
  const [toast, setToast]         = useState<{ msg: string; ok: boolean } | null>(null);
  const [showLayers, setShowLayers] = useState(true);
  const overlayRef                  = useRef<HTMLDivElement>(null);
  const editingIdRef                = useRef<string | null>(null);

  /* Auto-collapse panels when modal opens */
  useEffect(() => {
    if (modalOpen) {
      setShowLayers(false);
      setSelectedId(null);
      editingIdRef.current = null;
    }
  }, [modalOpen, setSelectedId]);

  /* Modal content selection — capture-phase listener so stopPropagation in modal card doesn't block it */
  useEffect(() => {
    if (!editMode || !modalOpen) return;
    const hasDirectText = (el: Element) =>
      Array.from(el.childNodes).some(n =>
        n.nodeType === Node.TEXT_NODE && (n.textContent ?? "").trim().length > 0
      );
    const TEXT_SEL = "p, h1, h2, h3, h4, h5, h6, span, a, li, label, figcaption, blockquote";

    const handler = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest("[data-modal-nav]")) return;
      const modalCard = document.querySelector("[data-modal-card]");
      if (!modalCard?.contains(target)) return;

      const tagged = target.closest("[data-tweak-id]") as HTMLElement | null;
      if (tagged?.dataset.tweakId) {
        setSelectedId(tagged.dataset.tweakId);
        setShowLayers(true);
        return;
      }

      let candidate = (target.closest(TEXT_SEL) as HTMLElement | null);
      if (!candidate && hasDirectText(target)) candidate = target;
      if (!candidate || candidate.closest("[data-modal-nav]")) return;

      const id = genStableId(candidate);
      const label = inferLabel(candidate);
      candidate.setAttribute("data-tweak-id", id);
      setTweak(id, { label, style: {} });
      setSelectedId(id);
      setShowLayers(true);
      editingIdRef.current = null;
    };
    document.addEventListener("click", handler, true);
    return () => document.removeEventListener("click", handler, true);
  }, [editMode, modalOpen, setSelectedId, setTweak]);

  /* Inject outline / selection / page-resize CSS */
  useEffect(() => {
    const EL_ID = "tweak-editor-css";
    document.getElementById(EL_ID)?.remove();
    if (!editMode) return;
    const left  = showLayers ? "210px" : "0px";
    const right = selectedId ? "264px" : "0px";
    const s = document.createElement("style");
    s.id = EL_ID;
    s.textContent = `
      [data-tweak-id] {
        outline: 1.5px dashed rgba(196,61,32,0.4) !important;
        outline-offset: 2px;
        pointer-events: auto !important;
      }
      [data-tweak-id]:hover {
        outline: 2px solid ${rouge} !important;
      }
      [data-tweak-selected="true"] {
        outline: 2px solid ${rouge} !important;
        box-shadow: 0 0 0 4px rgba(196,61,32,0.12) !important;
      }
      [data-page-root] {
        top:   44px !important;
        left:  ${left}  !important;
        right: ${right} !important;
        transition: top .2s, left .2s, right .2s !important;
      }
      ${modalOpen ? "[data-modal-card] { z-index: 9999 !important; }" : ""}
    `;
    document.head.appendChild(s);
    return () => { document.getElementById(EL_ID)?.remove(); };
  }, [editMode, showLayers, selectedId, modalOpen]);

  /* Inject CSS for style tweaks (all elements, including auto-discovered) */
  useEffect(() => {
    const EL_ID = "tweak-styles";
    let el = document.getElementById(EL_ID);
    if (!el) {
      el = document.createElement("style");
      el.id = EL_ID;
      document.head.appendChild(el);
    }
    const rules = Object.entries(tweaks)
      .map(([id, tw]) => {
        const props: string[] = [];
        if (tw.hidden) props.push("display: none !important");
        for (const [k, v] of Object.entries(tw.style ?? {})) {
          if (!v && v !== 0) continue;
          const key = k.replace(/([A-Z])/g, m => "-" + m.toLowerCase());
          // bare number strings like "50" or "54" are treated as px
          const raw = String(v);
          const val = (typeof v === "number" || /^\d+(?:\.\d+)?$/.test(raw))
            ? `${raw}px`
            : raw;
          props.push(`${key}: ${val} !important`);
        }
        return props.length ? `[data-tweak-id="${id}"] { ${props.join("; ")} }` : "";
      })
      .filter(Boolean).join("\n");
    el.textContent = rules;
    return () => { document.getElementById(EL_ID)?.remove(); };
  }, [tweaks]);

  /* Apply text tweaks to non-React DOM elements — useLayoutEffect = avant le paint,
     évite le flash où React remet le contenu original entre deux renders */
  useLayoutEffect(() => {
    for (const [id, tw] of Object.entries(tweaks)) {
      if (!tw.text || REACT_MANAGED.has(id) || id === editingIdRef.current) continue;
      const el = document.querySelector(`[data-tweak-id="${id}"]`) as HTMLElement | null;
      if (!el) continue;
      if (el.innerHTML !== tw.text) el.innerHTML = tw.text;
    }
  });

  /* Keep selection highlight in sync */
  useEffect(() => {
    document.querySelectorAll("[data-tweak-selected]").forEach(e => e.removeAttribute("data-tweak-selected"));
    if (selectedId) document.querySelector(`[data-tweak-id="${selectedId}"]`)?.setAttribute("data-tweak-selected", "true");
  }, [selectedId]);

  /* Keyboard: Escape deselects */
  useEffect(() => {
    if (!editMode) return;
    const h = (e: KeyboardEvent) => { if (e.key === "Escape") { setSelectedId(null); editingIdRef.current = null; } };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [editMode, setSelectedId]);

  /* Overlay click — universal element discovery */
  const handleOverlayClick = useCallback((e: React.MouseEvent) => {
    const overlay = overlayRef.current;
    if (!overlay) return;
    overlay.style.pointerEvents = "none";
    const hit = document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null;
    overlay.style.pointerEvents = "auto";
    if (!hit) return;

    // Already tagged?
    const tagged = hit.closest("[data-tweak-id]") as HTMLElement | null;
    if (tagged?.dataset.tweakId) {
      setSelectedId(tagged.dataset.tweakId);
      editingIdRef.current = null;
      return;
    }

    // Find the most relevant editable element:
    // 1. Prefer semantic text-level elements
    // 2. If hit itself has direct text content (e.g. classless divs in tiles), use it
    // 3. Fall back to nearest block element with a class
    const hasDirectText = (el: Element) =>
      Array.from(el.childNodes).some(n =>
        n.nodeType === Node.TEXT_NODE && (n.textContent ?? "").trim().length > 0
      );

    const TEXT_SEL = "p, h1, h2, h3, h4, h5, h6, span, a, li, label, figcaption, blockquote";

    let candidate: HTMLElement | null =
      (hit.closest(TEXT_SEL) as HTMLElement | null) ??
      (hasDirectText(hit) ? hit : null) ??
      (hit.closest("div[class], section, article, button") as HTMLElement | null);

    // Walk up once if hit is an inline element with no text of its own (e.g. SVG child)
    if (!candidate) {
      let cur: HTMLElement | null = hit.parentElement;
      while (cur && cur !== document.body) {
        if (cur.dataset?.tweakEditor !== undefined) break;
        if (hasDirectText(cur)) { candidate = cur; break; }
        cur = cur.parentElement;
      }
    }

    if (!candidate || candidate === document.body || candidate === document.documentElement) {
      // No text element found — if inside a tile slot, open the project modal
      const tileSlot = hit.closest("[data-tid]") as HTMLElement | null;
      if (tileSlot?.dataset.tid) {
        window.dispatchEvent(new CustomEvent("tweak:open-modal", {
          detail: { tileId: parseInt(tileSlot.dataset.tid) },
        }));
      }
      return;
    }
    if (candidate.dataset?.tweakEditor !== undefined) return;

    const id    = genStableId(candidate);
    const label = inferLabel(candidate);
    candidate.setAttribute("data-tweak-id", id);
    setTweak(id, { label, style: {} });
    setSelectedId(id);
    editingIdRef.current = null;
  }, [setTweak, setSelectedId]);

  async function handleSave() {
    setSaving(true);
    const r = await save();
    setSaving(false);
    setToast({ msg: r.ok ? "✓ Pushé sur GitHub" : `Erreur : ${r.error}`, ok: !!r.ok });
    setTimeout(() => setToast(null), 4000);
  }

  /* ── Toggle button (closed state) ─────────────────────────────── */
  if (!editMode) {
    return (
      <>
        <button
          data-tweak-editor="1"
          onClick={() => setEditMode(true)}
          title="Ouvrir l'éditeur"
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
        {additions.map(a => (
          <AdditionEl key={a.id} a={a} editMode={false}
            onUpdate={p => updateAddition(a.id, p)} onRemove={() => removeAddition(a.id)} />
        ))}
      </>
    );
  }

  const selectedTweak = selectedId ? (tweaks[selectedId] ?? {}) : null;

  /* ── Full editor UI ─────────────────────────────────────────────── */
  return (
    <>
      {/* Click-capture overlay — disabled when modal is open so the modal receives direct interactions */}
      <div
        ref={overlayRef}
        data-tweak-editor="1"
        onClick={modalOpen ? undefined : handleOverlayClick}
        style={{
          position: "fixed", inset: 0, zIndex: 9995,
          cursor: modalOpen ? "default" : "crosshair",
          pointerEvents: modalOpen ? "none" : "auto",
        }}
      />

      {/* TOP BAR */}
      <div
        data-tweak-editor="1"
        style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 9998,
          height: 44, background: panelBg, backdropFilter: "blur(16px)",
          borderBottom: panelBd,
          display: "flex", alignItems: "center", gap: 8, padding: "0 12px",
          fontFamily: "'Inter',sans-serif",
        }}
      >
        <TopBtn onClick={() => setEditMode(false)}>✕</TopBtn>
        <TopBtn
          active={showLayers}
          onClick={() => setShowLayers(v => !v)}
        >≡ Calques</TopBtn>

        <span style={{ fontSize: 11, color: selectedId ? "#fff" : muted, fontWeight: 500,
          flex: 1, textAlign: "center", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
          {selectedId
            ? (tweaks[selectedId]?.label ?? REGISTRY[selectedId] ?? selectedId)
            : "Cliquer un élément pour le sélectionner"}
        </span>

        {dirty && <span style={{ fontSize: 10, color: muted }}>{pendingCount} modif{pendingCount > 1 ? "s" : ""}</span>}
        {selectedId && (
          <TopBtn onClick={() => {
            if (selectedId.startsWith("auto-")) {
              document.querySelector(`[data-tweak-id="${selectedId}"]`)?.removeAttribute("data-tweak-id");
            }
            resetTweak(selectedId);
            setSelectedId(null);
          }}>↺ Reset</TopBtn>
        )}
        <button
          onClick={handleSave}
          disabled={saving || !dirty}
          style={{
            background: dirty ? rouge : "rgba(255,255,255,0.07)",
            border: `1px solid ${dirty ? rouge : "rgba(255,255,255,0.1)"}`,
            borderRadius: 6, color: "#fff", fontSize: 12, padding: "4px 12px",
            cursor: dirty ? "pointer" : "default", fontWeight: 700, fontFamily: "'Inter',sans-serif",
            opacity: saving ? 0.6 : 1,
          }}
        >
          {saving ? "Publication…" : dirty ? "↑ Publier" : "✓ À jour"}
        </button>
      </div>

      {/* LAYER PANEL */}
      {showLayers && (
        <div
          data-tweak-editor="1"
          style={{
            position: "fixed", left: 0, top: 44, bottom: 0, width: 210, zIndex: 9997,
            background: panelBg, backdropFilter: "blur(16px)",
            borderRight: panelBd, fontFamily: "'Inter',sans-serif",
            display: "flex", flexDirection: "column",
          }}
        >
          {/* Quick-access: pre-registered elements */}
          <SectionHeader>Page d'accueil</SectionHeader>
          <div>
            {Object.entries(REGISTRY).map(([id, label]) => (
              <LayerItem
                key={id} id={id} label={label}
                active={selectedId === id}
                modified={!!tweaks[id]}
                hidden={tweaks[id]?.hidden}
                onClick={() => { setSelectedId(id); editingIdRef.current = null; }}
                onToggleHide={() => setTweak(id, { hidden: !tweaks[id]?.hidden, style: {} })}
              />
            ))}
          </div>

          {/* Auto-discovered elements */}
          {Object.entries(tweaks).some(([id]) => !REGISTRY[id]) && (
            <>
              <SectionHeader>Découverts</SectionHeader>
              <div style={{ flex: 1, overflowY: "auto" }}>
                {Object.entries(tweaks)
                  .filter(([id]) => !REGISTRY[id])
                  .map(([id, tw]) => (
                    <LayerItem
                      key={id} id={id} label={tw.label ?? id}
                      active={selectedId === id}
                      modified
                      hidden={tw.hidden}
                      onClick={() => { setSelectedId(id); editingIdRef.current = null; }}
                      onToggleHide={() => setTweak(id, { hidden: !tw.hidden, style: {} })}
                    />
                  ))
                }
              </div>
            </>
          )}

          {/* Add element buttons */}
          <div style={{ padding: "10px 12px", borderTop: panelBd }}>
            <p style={{ fontSize: 9, fontWeight: 700, letterSpacing: "0.1em",
              textTransform: "uppercase", color: muted, margin: "0 0 8px" }}>Ajouter</p>
            <div style={{ display: "flex", gap: 6 }}>
              <AddBtn onClick={() => addAddition({
                id: `img-${Date.now()}`, type: "image", src: "",
                style: { position: "fixed", top: 120, left: 230, width: 200, height: 140, objectFit: "cover", borderRadius: 8, zIndex: 100 },
              })}>🖼 Image</AddBtn>
              <AddBtn onClick={() => addAddition({
                id: `shape-${Date.now()}`, type: "shape",
                style: { position: "fixed", top: 140, left: 250, width: 100, height: 100, background: rouge, borderRadius: 8, zIndex: 100 },
              })}>◼ Forme</AddBtn>
            </div>
          </div>
        </div>
      )}

      {/* PROPERTIES PANEL */}
      {selectedId && selectedTweak !== null && (
        <PropertiesPanel
          key={selectedId}
          id={selectedId}
          label={tweaks[selectedId]?.label ?? REGISTRY[selectedId] ?? selectedId}
          tweak={selectedTweak}
          isReactManaged={REACT_MANAGED.has(selectedId)}
          editingIdRef={editingIdRef}
          onUpdate={p => setTweak(selectedId, p)}
          onReset={() => {
            if (selectedId.startsWith("auto-")) {
              document.querySelector(`[data-tweak-id="${selectedId}"]`)?.removeAttribute("data-tweak-id");
            }
            resetTweak(selectedId);
            setSelectedId(null);
          }}
          onHide={() => setTweak(selectedId, { hidden: !selectedTweak.hidden, style: {} })}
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
            background: toast.ok ? "#1a2f1a" : rouge,
            border: `1px solid ${toast.ok ? "#2d7d2d" : rouge}`,
            color: "#fff", padding: "8px 20px", borderRadius: 20,
            fontSize: 13, fontWeight: 600, zIndex: 10000,
            boxShadow: "0 4px 20px rgba(0,0,0,0.4)", pointerEvents: "none",
          }}
        >
          {toast.msg}
        </div>
      )}
    </>
  );
}

/* ══════════════════════════════════════════════════════════════════
   PROPERTIES PANEL
══════════════════════════════════════════════════════════════════ */
function PropertiesPanel({ id, label, tweak, isReactManaged, editingIdRef, onUpdate, onReset, onHide }: {
  id: string;
  label: string;
  tweak: { text?: string; style?: CSSProperties; hidden?: boolean };
  isReactManaged: boolean;
  editingIdRef: React.MutableRefObject<string | null>;
  onUpdate(p: { text?: string; style?: CSSProperties; hidden?: boolean; label?: string }): void;
  onReset(): void;
  onHide(): void;
}) {
  const s = (tweak.style ?? {}) as Record<string, string | number | undefined>;
  const tx = parseTX(String(s.transform ?? ""));
  const ty = parseTY(String(s.transform ?? ""));

  function set(prop: string, value: string | number) {
    onUpdate({ style: { [prop]: value || undefined } });
  }

  // Initial HTML for the rich text editor
  const initHtml = tweak.text ?? (isReactManaged ? "" : getCurrentHtml(id));

  return (
    <div
      data-tweak-editor="1"
      style={{
        position: "fixed", right: 0, top: 44, bottom: 0, width: 264, zIndex: 9997,
        background: panelBg, backdropFilter: "blur(16px)",
        borderLeft: panelBd, fontFamily: "'Inter',sans-serif",
        display: "flex", flexDirection: "column", overflow: "hidden",
      }}
    >
      {/* Panel header */}
      <div style={{
        padding: "10px 12px", borderBottom: panelBd,
        display: "flex", justifyContent: "space-between", alignItems: "center", gap: 6,
      }}>
        <span style={{ fontSize: 11, fontWeight: 700, color: "#fff", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
          {label}
        </span>
        <div style={{ display: "flex", gap: 4, flexShrink: 0 }}>
          <button
            onClick={onHide}
            title={tweak.hidden ? "Afficher" : "Masquer"}
            style={{ ...iconBtnStyle, color: tweak.hidden ? rouge : muted }}
          >
            {tweak.hidden ? "🙈" : "👁"}
          </button>
          <button onClick={onReset} title="Réinitialiser" style={iconBtnStyle}>↺</button>
        </div>
      </div>

      <div style={{ flex: 1, overflowY: "auto", paddingBottom: 24 }}>

        {/* TEXT / RICH TEXT */}
        <PropSection label="Contenu">
          <RichTextEditor
            id={id}
            initialHtml={initHtml}
            editingIdRef={editingIdRef}
            onChange={html => onUpdate({ text: html })}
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
          <PropRow label="Famille">
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 3 }}>
              {DS_FONTS.map(f => (
                <button key={f.value} onClick={() => set("fontFamily", f.value)}
                  style={{
                    display: "flex", alignItems: "baseline", justifyContent: "space-between",
                    background: s.fontFamily === f.value ? "rgba(196,61,32,0.2)" : "rgba(255,255,255,0.05)",
                    border: `1px solid ${s.fontFamily === f.value ? rouge : "rgba(255,255,255,0.1)"}`,
                    borderRadius: 5, padding: "5px 8px", cursor: "pointer", textAlign: "left", width: "100%",
                  }}
                >
                  <span style={{ fontFamily: f.value, fontWeight: f.weight as "400"|"700", fontSize: 13, color: "#fff" }}>{f.label}</span>
                  <span style={{ fontSize: 9, color: muted, fontFamily: "'Inter',sans-serif" }}>{f.hint}</span>
                </button>
              ))}
            </div>
          </PropRow>
          <PropRow label="Couleur">
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 4 }}>
              {/* Design system swatches */}
              <div style={{ display: "flex", gap: 4 }}>
                {DS_COLORS.map(c => (
                  <button key={c.hex} title={`${c.label} ${c.hex}`}
                    onClick={() => set("color", c.hex)}
                    style={{
                      width: 22, height: 22, borderRadius: 4,
                      background: c.hex === "#FFFFFF" ? "#fff" : c.hex,
                      border: `2px solid ${s.color === c.hex ? rouge : "rgba(255,255,255,0.2)"}`,
                      cursor: "pointer", flexShrink: 0,
                    }} />
                ))}
              </div>
              <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
                <input type="color"
                  value={toHex(String(s.color ?? "#000000"))}
                  onChange={e => set("color", e.target.value)}
                  style={{ width: 28, height: 26, padding: 0, border: "none", borderRadius: 4, cursor: "pointer", flexShrink: 0 }} />
                <input type="text" style={{ ...inputBase, flex: 1 }}
                  value={String(s.color ?? "")} placeholder="#171717"
                  onChange={e => set("color", e.target.value)} />
              </div>
            </div>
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
          <PropRow label="Aligner">
            {(["left", "center", "right"] as const).map(a => (
              <button key={a}
                onClick={() => set("textAlign", a)}
                style={{
                  flex: 1, background: s.textAlign === a ? "rgba(196,61,32,0.3)" : "rgba(255,255,255,0.07)",
                  border: `1px solid ${s.textAlign === a ? rouge : "rgba(255,255,255,0.1)"}`,
                  borderRadius: 4, color: "#fff", fontSize: 11, cursor: "pointer", padding: "3px 0",
                }}
              >
                {a === "left" ? "⬅" : a === "center" ? "⬛" : "➡"}
              </button>
            ))}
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
          <PropRow label="Gap">
            <input type="text" style={inputBase}
              value={String(s.gap ?? "")} placeholder="8px"
              onChange={e => set("gap", e.target.value)} />
          </PropRow>
        </PropSection>

        {/* APPEARANCE */}
        <PropSection label="Apparence">
          <PropRow label="Fond">
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 4 }}>
              <div style={{ display: "flex", gap: 4 }}>
                {DS_COLORS.map(c => (
                  <button key={c.hex} title={`${c.label} ${c.hex}`}
                    onClick={() => set("background", c.hex)}
                    style={{
                      width: 22, height: 22, borderRadius: 4,
                      background: c.hex === "#FFFFFF" ? "#fff" : c.hex,
                      border: `2px solid ${s.background === c.hex ? rouge : "rgba(255,255,255,0.2)"}`,
                      cursor: "pointer", flexShrink: 0,
                    }} />
                ))}
              </div>
              <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
                <input type="color"
                  value={toHex(String(s.background ?? "#ffffff"))}
                  onChange={e => set("background", e.target.value)}
                  style={{ width: 28, height: 26, padding: 0, border: "none", borderRadius: 4, cursor: "pointer", flexShrink: 0 }} />
                <input type="text" style={{ ...inputBase, flex: 1 }}
                  value={String(s.background ?? "")} placeholder="transparent"
                  onChange={e => set("background", e.target.value)} />
              </div>
            </div>
          </PropRow>
          <PropRow label="Rayon">
            <input type="range" min={0} max={64} step={1}
              value={parsePxNum(String(s.borderRadius ?? "")) ?? 0}
              onChange={e => set("borderRadius", e.target.value + "px")}
              style={{ flex: 1, accentColor: rouge }} />
            <span style={{ fontSize: 11, color: muted, minWidth: 36, textAlign: "right" }}>
              {parsePxNum(String(s.borderRadius ?? "")) ?? 0}px
            </span>
          </PropRow>
          <PropRow label="Opacité">
            <input type="range" min="0" max="1" step="0.01"
              value={Number(s.opacity ?? 1)}
              onChange={e => set("opacity", e.target.value)}
              style={{ flex: 1, accentColor: rouge }} />
            <span style={{ fontSize: 11, color: muted, minWidth: 32, textAlign: "right" }}>
              {Math.round(Number(s.opacity ?? 1) * 100)}%
            </span>
          </PropRow>
        </PropSection>

        {/* POSITION */}
        <PropSection label="Décalage">
          <PropRow label="X">
            <input type="range" min={-300} max={300}
              value={tx}
              onChange={e => set("transform", buildTransform(Number(e.target.value), ty))}
              style={{ flex: 1, accentColor: rouge }} />
            <span style={{ fontSize: 11, color: muted, minWidth: 36, textAlign: "right" }}>{tx}px</span>
          </PropRow>
          <PropRow label="Y">
            <input type="range" min={-300} max={300}
              value={ty}
              onChange={e => set("transform", buildTransform(tx, Number(e.target.value)))}
              style={{ flex: 1, accentColor: rouge }} />
            <span style={{ fontSize: 11, color: muted, minWidth: 36, textAlign: "right" }}>{ty}px</span>
          </PropRow>
        </PropSection>

      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   RICH TEXT EDITOR
   contenteditable avec toolbar : Clash Display · Inter · Caveat · B · I · ×
══════════════════════════════════════════════════════════════════ */
function RichTextEditor({ id, initialHtml, editingIdRef, onChange }: {
  id: string;
  initialHtml: string;
  editingIdRef: React.MutableRefObject<string | null>;
  onChange(html: string): void;
}) {
  const ref            = useRef<HTMLDivElement>(null);
  const lastHtml       = useRef(initialHtml);
  const savedRange     = useRef<Range | null>(null);  // survit à la perte de focus
  const [selSize, setSelSize] = useState<number>(16);

  // Seed content on mount (key prop on PropertiesPanel garantit le remount sur changement d'id)
  useEffect(() => {
    if (ref.current) {
      ref.current.innerHTML = initialHtml;
      lastHtml.current = initialHtml;
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function sync() {
    const html = ref.current?.innerHTML ?? "";
    if (html !== lastHtml.current) {
      lastHtml.current = html;
      onChange(html);
    }
  }

  /* Sauvegarde la sélection avant que le focus quitte le contenteditable */
  function saveRange() {
    const sel = window.getSelection();
    if (sel && sel.rangeCount > 0 && ref.current?.contains(sel.anchorNode)) {
      savedRange.current = sel.getRangeAt(0).cloneRange();
    }
  }

  /* Restaure la sélection dans le contenteditable */
  function restoreRange(): boolean {
    if (!savedRange.current) return false;
    ref.current?.focus();
    const sel = window.getSelection();
    if (sel) {
      sel.removeAllRanges();
      sel.addRange(savedRange.current);
      return true;
    }
    return false;
  }

  /* Applique un style sur la sélection active (ou la sélection sauvegardée) */
  function applyToSelection(style: Partial<CSSStyleDeclaration>, useSaved = false) {
    let range: Range | null = null;

    if (useSaved) {
      if (!restoreRange()) return;
      range = savedRange.current;
    } else {
      const sel = window.getSelection();
      if (!sel || sel.rangeCount === 0 || sel.isCollapsed) return;
      range = sel.getRangeAt(0);
    }

    if (!range || !ref.current?.contains(range.commonAncestorContainer)) return;

    const span = document.createElement("span");
    Object.assign(span.style, style);
    try {
      range.surroundContents(span);
    } catch {
      const frag = range.extractContents();
      span.appendChild(frag);
      range.insertNode(span);
    }
    sync();
  }

  function deleteSelection() {
    const sel = window.getSelection();
    if (!sel || sel.isCollapsed) return;
    sel.getRangeAt(0).deleteContents();
    sync();
  }

  function clearAllFormat() {
    if (ref.current) {
      ref.current.innerHTML = ref.current.textContent ?? "";
      sync();
    }
  }

  return (
    <div>
      {/* Toolbar — ligne 1 : typographies DS + graisse + italique */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 3, marginBottom: 4 }}>
        {DS_FONTS.map(f => (
          <button key={f.value}
            title={`${f.label} · ${f.hint}`}
            onClick={() => applyToSelection({ fontFamily: f.value as string, fontWeight: f.weight as string })}
            style={{
              background: "rgba(255,255,255,0.07)",
              border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: 4, color: "#fff",
              fontSize: 11, padding: "3px 7px", cursor: "pointer", lineHeight: 1,
              fontFamily: f.value,
              fontWeight: f.weight as "400" | "700",
            }}
          >
            {f.label}
          </button>
        ))}
        <span style={{ width: 1, background: "rgba(255,255,255,0.1)", margin: "0 1px" }} />
        <FontToolBtn label="B" title="Gras"     onClick={() => applyToSelection({ fontWeight: "700" })}  style={{ fontWeight: "700" }} />
        <FontToolBtn label="I" title="Italique" onClick={() => applyToSelection({ fontStyle: "italic" })} style={{ fontStyle: "italic" }} />
      </div>

      {/* Toolbar — ligne 2 : taille sur sélection */}
      <div style={{ display: "flex", gap: 4, marginBottom: 4, alignItems: "center" }}>
        <span style={{ fontSize: 10, color: muted, flexShrink: 0 }}>Taille sel.</span>
        <input
          type="range" min={8} max={140} step={1}
          value={selSize}
          onMouseDown={saveRange}
          onChange={e => setSelSize(Number(e.target.value))}
          onMouseUp={e => applyToSelection({ fontSize: `${(e.target as HTMLInputElement).value}px` }, true)}
          style={{ flex: 1, accentColor: rouge }}
        />
        <input
          type="number" min={8} max={300}
          value={selSize}
          onMouseDown={saveRange}
          onChange={e => setSelSize(Number(e.target.value))}
          onKeyDown={e => {
            if (e.key === "Enter") {
              applyToSelection({ fontSize: `${selSize}px` }, true);
              e.preventDefault();
            }
          }}
          onBlur={() => applyToSelection({ fontSize: `${selSize}px` }, true)}
          style={{ ...inputBase, width: 44, textAlign: "center", padding: "3px 2px" }}
        />
        <span style={{ fontSize: 10, color: muted, flexShrink: 0 }}>px</span>
      </div>

      {/* Toolbar — ligne 3 : couleurs DS + suppression */}
      <div style={{ display: "flex", gap: 3, marginBottom: 6, alignItems: "center" }}>
        {DS_COLORS.map(c => (
          <button key={c.hex} title={`${c.label} ${c.hex}`}
            onClick={() => applyToSelection({ color: c.hex })}
            style={{
              width: 20, height: 20, borderRadius: 3,
              background: c.hex === "#FFFFFF" ? "#fff" : c.hex,
              border: "1.5px solid rgba(255,255,255,0.25)",
              cursor: "pointer", flexShrink: 0,
            }} />
        ))}
        <span style={{ width: 1, background: "rgba(255,255,255,0.1)", margin: "0 2px" }} />
        <FontToolBtn label="⌫" title="Supprimer sélection"   onClick={deleteSelection} />
        <FontToolBtn label="×" title="Effacer mise en forme" onClick={clearAllFormat} />
      </div>

      {/* Editable area */}
      <div
        ref={ref}
        contentEditable
        suppressContentEditableWarning
        onFocus={() => { editingIdRef.current = id; }}
        onBlur={() => { editingIdRef.current = null; sync(); }}
        onInput={sync}
        style={{
          minHeight: 72,
          background: "rgba(0,0,0,0.3)",
          border: "1px solid rgba(255,255,255,0.15)",
          borderRadius: 6,
          padding: "8px 10px",
          color: "#fff",
          fontSize: 12,
          lineHeight: 1.6,
          outline: "none",
          whiteSpace: "pre-wrap",
          wordBreak: "break-word",
          cursor: "text",
        }}
      />
      <p style={{ color: "#444", fontSize: 10, marginTop: 4, marginBottom: 0 }}>
        Sélectionne du texte · applique la typo · ⌫ supprime
      </p>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   ADDITION ELEMENT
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
      top:  Number((a.style as Record<string, number>).top  ?? 0),
      left: Number((a.style as Record<string, number>).left ?? 0),
    };
    e.preventDefault(); e.stopPropagation();
  }

  useEffect(() => {
    if (!dragging) return;
    const move = (e: MouseEvent) => onUpdate({ style: {
      top:  origin.current.top  + (e.clientY - origin.current.my),
      left: origin.current.left + (e.clientX - origin.current.mx),
    }});
    const up = () => setDragging(false);
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseup",   up);
    return () => { window.removeEventListener("mousemove", move); window.removeEventListener("mouseup", up); };
  }, [dragging, onUpdate]);

  const wrapStyle: CSSProperties = {
    ...a.style,
    position: "fixed",
    // en mode édition : au-dessus de l'overlay (9995) pour que × et drag fonctionnent
    zIndex: editMode ? 9996 : (a.style.zIndex as number ?? 100),
    cursor: editMode ? (dragging ? "grabbing" : "grab") : "default",
    userSelect: "none",
  };

  if (a.type === "image") {
    if (!a.src) {
      if (!editMode) return null;
      return (
        <div data-tweak-editor="1" onMouseDown={startDrag}
          style={{ ...wrapStyle, background: "rgba(196,61,32,0.08)",
            border: "2px dashed rgba(196,61,32,0.5)",
            display: "flex", flexDirection: "column", alignItems: "center",
            justifyContent: "center", gap: 8, padding: 16 }}>
          <span style={{ color: subtle, fontSize: 11, fontFamily: "'Inter',sans-serif" }}>URL de l'image</span>
          <input type="text" placeholder="https://…"
            onClick={e => e.stopPropagation()}
            onChange={e => onUpdate({ src: e.target.value })}
            style={{ ...inputBase, width: 160 }} />
          <button onClick={e => { e.stopPropagation(); onRemove(); }}
            style={{ background: rouge, border: "none", borderRadius: 6, color: "#fff",
              fontSize: 11, padding: "4px 10px", cursor: "pointer", fontFamily: "'Inter',sans-serif" }}>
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

/* ══════════════════════════════════════════════════════════════════
   MICRO-COMPONENTS
══════════════════════════════════════════════════════════════════ */
function TopBtn({ children, onClick, active }: {
  children: React.ReactNode; onClick(): void; active?: boolean;
}) {
  return (
    <button onClick={onClick} style={{
      background: active ? "rgba(196,61,32,0.2)" : "rgba(255,255,255,0.07)",
      border: `1px solid ${active ? "rgba(196,61,32,0.5)" : "rgba(255,255,255,0.1)"}`,
      borderRadius: 6, color: active ? rouge : "#fff",
      fontSize: 12, padding: "4px 10px", cursor: "pointer", fontFamily: "'Inter',sans-serif",
    }}>
      {children}
    </button>
  );
}

function SectionHeader({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ padding: "8px 12px 5px", borderBottom: panelBd }}>
      <span style={{ fontSize: 9, fontWeight: 700, letterSpacing: "0.1em",
        textTransform: "uppercase", color: muted }}>
        {children}
      </span>
    </div>
  );
}

function LayerItem({ id, label, active, modified, hidden, onClick, onToggleHide }: {
  id: string; label: string; active: boolean; modified: boolean; hidden?: boolean;
  onClick(): void; onToggleHide(): void;
}) {
  return (
    <div
      onClick={onClick}
      style={{
        display: "flex", alignItems: "center", gap: 4,
        padding: "6px 10px 6px 12px",
        background: active ? "rgba(196,61,32,0.15)" : "transparent",
        borderLeft: `2px solid ${active ? rouge : "transparent"}`,
        cursor: "pointer",
      }}
    >
      <span style={{ fontSize: 7, color: modified ? rouge : "rgba(255,255,255,0.15)", flexShrink: 0 }}>■</span>
      <span style={{
        flex: 1, fontSize: 11,
        color: hidden ? "#444" : active ? "#fff" : subtle,
        overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
      }}>
        {label}
      </span>
      <button
        onClick={e => { e.stopPropagation(); onToggleHide(); }}
        title={hidden ? "Afficher" : "Masquer"}
        style={{ background: "none", border: "none", cursor: "pointer",
          color: hidden ? "#555" : "#444", fontSize: 11, lineHeight: 1, padding: 2, flexShrink: 0 }}
      >
        {hidden ? "○" : "●"}
      </button>
    </div>
  );
}

function AddBtn({ children, onClick }: { children: React.ReactNode; onClick(): void }) {
  return (
    <button onClick={onClick} style={{
      flex: 1, background: "rgba(255,255,255,0.07)",
      border: "1px solid rgba(255,255,255,0.12)", borderRadius: 6,
      color: subtle, fontSize: 11, padding: "5px 6px", cursor: "pointer",
      fontFamily: "'Inter',sans-serif", textAlign: "center",
    }}>
      {children}
    </button>
  );
}

function PropSection({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div style={{ padding: "10px 12px 4px", borderTop: "1px solid rgba(255,255,255,0.05)", marginTop: 2 }}>
      <p style={{ fontSize: 9, fontWeight: 700, letterSpacing: "0.1em",
        textTransform: "uppercase", color: muted, margin: "0 0 8px" }}>{label}</p>
      <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>{children}</div>
    </div>
  );
}

function PropRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
      <span style={{ fontSize: 11, color: muted, minWidth: 56, flexShrink: 0 }}>{label}</span>
      <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 4 }}>{children}</div>
    </div>
  );
}

function FontSizeControl({ value, onChange }: { value: string; onChange(v: string): void }) {
  const pxNum = parsePxNum(value);
  if (pxNum !== null || value === "") {
    const num = pxNum ?? 16;
    return (
      <div style={{ display: "flex", alignItems: "center", gap: 5, width: "100%" }}>
        <input type="range" min={8} max={140} step={1} value={num}
          onChange={e => onChange(e.target.value + "px")}
          style={{ flex: 1, accentColor: rouge }} />
        <input type="number" min={8} max={300} value={num}
          onChange={e => onChange(e.target.value + "px")}
          style={{ ...inputBase, width: 44, textAlign: "center", padding: "5px 2px" }} />
        <span style={{ fontSize: 11, color: muted, flexShrink: 0 }}>px</span>
      </div>
    );
  }
  return (
    <input type="text" style={inputBase} value={value}
      placeholder="clamp(48px, 4.5vw, 88px)"
      onChange={e => onChange(e.target.value)} />
  );
}

function FontToolBtn({ label, title, onClick, style }: {
  label: string; title: string; onClick(): void; style?: CSSProperties;
}) {
  return (
    <button
      onClick={onClick}
      title={title}
      style={{
        background: "rgba(255,255,255,0.07)",
        border: "1px solid rgba(255,255,255,0.12)",
        borderRadius: 4, color: "#fff",
        fontSize: 10, padding: "3px 7px", cursor: "pointer",
        fontFamily: "'Inter',sans-serif", lineHeight: 1,
        ...style,
      }}
    >
      {label}
    </button>
  );
}

function DeleteBtn({ onRemove }: { onRemove(): void }) {
  return (
    <button
      onClick={e => { e.stopPropagation(); onRemove(); }}
      style={{
        position: "absolute", top: -8, right: -8,
        background: rouge, border: "none", borderRadius: "50%",
        width: 20, height: 20, color: "#fff", cursor: "pointer",
        fontSize: 11, display: "flex", alignItems: "center", justifyContent: "center",
      }}
    >✕</button>
  );
}

const iconBtnStyle: CSSProperties = {
  background: "none", border: "none", cursor: "pointer",
  color: muted, fontSize: 13, padding: "2px 5px",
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
