"use client";
import {
  useState, useEffect, useLayoutEffect, useRef, useCallback,
  type CSSProperties,
} from "react";
import { usePathname } from "next/navigation";
import { useTweakCtx } from "@/lib/tweak-context";

/* ── Style tokens ──────────────────────────────────────────────────── */
const panelBg  = "rgba(248,248,248,0.98)";
const panelBd  = "1px solid rgba(0,0,0,0.09)";
const rouge    = "#C43D20";
const muted    = "rgba(0,0,0,0.38)";
const ink      = "#171717";
const PANEL_W  = 240;
const PROPS_W  = 260;

const inp: CSSProperties = {
  background: "rgba(0,0,0,0.05)", border: "1px solid rgba(0,0,0,0.11)",
  borderRadius: 5, color: ink, fontSize: 12, padding: "4px 8px",
  fontFamily: "'Inter',sans-serif", width: "100%", outline: "none",
  boxSizing: "border-box",
};

const DS_COLORS = [
  "#171717", "#C43D20", "#FFFFFF", "#F5F5F7",
  "#5c5f66", "#000000", "#0d99ff", "#8B5CF6",
];

const DS_FONTS = [
  { value: "'Clash Display', sans-serif", label: "Clash Display" },
  { value: "'Inter', sans-serif",         label: "Inter"          },
  { value: "'Caveat', cursive",           label: "Caveat"         },
];

/* ── Helpers ───────────────────────────────────────────────────────── */
function parsePxNum(v: string | number | null | undefined): number | null {
  if (v == null) return null;
  const m = String(v).trim().match(/^(\d+(?:\.\d+)?)(?:px)?$/);
  return m ? Number(m[1]) : null;
}

function toHex(rgb: string): string {
  const m = rgb.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
  if (!m) return rgb.startsWith("#") ? rgb : "#000000";
  const h = (n: string) => parseInt(n).toString(16).padStart(2, "0");
  return "#" + h(m[1]) + h(m[2]) + h(m[3]);
}

function genStableId(el: HTMLElement): string {
  const tag  = el.tagName.toLowerCase();
  const cls  = Array.from(el.classList).slice(0, 2).join("-");
  const text = (el.textContent ?? "").trim().slice(0, 20)
    .replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "").toLowerCase();
  const base = `auto-${tag}${cls ? "-" + cls : ""}${text ? "-" + text : ""}`;
  return base.slice(0, 60);
}

function inferLabel(el: HTMLElement): string {
  const tag  = el.tagName.toLowerCase();
  const cls  = Array.from(el.classList).slice(0, 1).join("");

  // Detect separator divs (border-top / border-bottom, no or short text)
  const isSep = tag === "hr" || (
    tag === "div" &&
    (el.style.borderTop || el.style.borderBottom) &&
    (el.textContent ?? "").trim().length < 10
  );
  if (isSep) return "── séparateur";

  const text = (el.textContent ?? "").trim().slice(0, 32);
  if (text) return `${tag} · ${text}`;
  if (cls)  return `${tag}.${cls}`;
  return tag;
}

/* ── PageElement type ──────────────────────────────────────────────── */
interface PageElement {
  id:        string;
  tag:       string;
  label:     string;
  depth:     number;   // 0 = top-level in scroll root, 1 = children
  parentId?: string;
}

/* ════════════════════════════════════════════════════════════════════
   MAIN COMPONENT
   ════════════════════════════════════════════════════════════════════ */
export function TweakEditor() {
  const {
    tweaks, cssVars, blockOrder, domInsertions,
    editMode, setEditMode,
    selectedId, setSelectedId,
    setTweak, setCssVar, setBlockOrder,
    dirty, pendingCount, save,
  } = useTweakCtx();

  const pathname     = usePathname();
  const overlayRef   = useRef<HTMLDivElement>(null);
  const [saving, setSaving]       = useState(false);
  const [toast,  setToast]        = useState<{ msg: string; ok: boolean } | null>(null);
  const [elements, setElements]   = useState<PageElement[]>([]);
  const [expanded, setExpanded]   = useState<Set<string>>(new Set());

  /* ── Scan DOM to build element tree ─────────────────────────────── */
  const scanElements = useCallback(() => {
    const root = document.querySelector("[data-page-scroll]") as HTMLElement
      ?? document.body;
    const result: PageElement[] = [];

    // Selector for all meaningful descendants — any depth
    // Note: separators in this codebase are <div style="border-top:..."> not <hr>
    const MEANINGFUL = [
      "h1","h2","h3","h4","h5","h6",
      "p",
      "section","article","header","footer","nav","main",
      "hr",
      "blockquote","figcaption",
      // Div separators / section wrappers with border-top or border-bottom
      "div[style*='border-top']",
      "div[style*='border-bottom']",
      "[data-tweak-id]",
    ].join(",");

    const topNodes = Array.from(root.children) as HTMLElement[];
    for (const el of topNodes) {
      if (el.closest("[data-tweak-editor]")) continue;
      let id = el.getAttribute("data-tweak-id");
      if (!id) { id = genStableId(el); el.setAttribute("data-tweak-id", id); }
      result.push({ id, tag: el.tagName.toLowerCase(), label: inferLabel(el), depth: 0 });

      // All meaningful descendants — no depth limit, just max 80 per section
      const kids = Array.from(el.querySelectorAll<HTMLElement>(MEANINGFUL))
        .filter(child => {
          if (child.closest("[data-tweak-editor]")) return false;
          if (child === el || child === root) return false;
          // Skip empty <p> (no visible text)
          if (child.tagName === "P" && (child.textContent ?? "").trim().length < 2) return false;
          return true;
        })
        .slice(0, 80);

      for (const child of kids) {
        let cid = child.getAttribute("data-tweak-id");
        if (!cid) { cid = genStableId(child); child.setAttribute("data-tweak-id", cid); }
        // Avoid duplicates (same element in both depth-0 list and depth-1)
        if (result.some(r => r.id === cid)) continue;
        result.push({ id: cid, tag: child.tagName.toLowerCase(), label: inferLabel(child), depth: 1, parentId: id });
      }
    }

    // Also pick up any top-level [data-tweak-id] elements not yet included
    const allTagged = Array.from(root.querySelectorAll<HTMLElement>("[data-tweak-id]"))
      .filter(el =>
        !el.closest("[data-tweak-editor]") &&
        !result.some(r => r.id === el.getAttribute("data-tweak-id"))
      );
    for (const el of allTagged) {
      const cid = el.getAttribute("data-tweak-id")!;
      // Find which top-level section it belongs to
      const parentSection = result.find(r => r.depth === 0 &&
        document.querySelector(`[data-tweak-id="${r.id}"]`)?.contains(el)
      );
      result.push({ id: cid, tag: el.tagName.toLowerCase(), label: inferLabel(el),
        depth: parentSection ? 1 : 0, parentId: parentSection?.id });
    }

    setElements(result);
  }, []);

  useEffect(() => {
    if (!editMode) { setElements([]); return; }
    // Wait for React hydration + layout before scanning
    const t = setTimeout(scanElements, 400);
    return () => clearTimeout(t);
  }, [editMode, pathname, scanElements]);

  /* ── Move element ↑/↓ via actual DOM siblings ───────────────────── */
  const moveElement = useCallback((id: string, dir: -1 | 1) => {
    const srcEl = document.querySelector(`[data-tweak-id="${id}"]`) as HTMLElement | null;
    if (!srcEl?.parentElement) return;
    const parent = srcEl.parentElement;
    const domSiblings = Array.from(parent.children) as HTMLElement[];
    const srcIdx = domSiblings.indexOf(srcEl);
    const tgtIdx = srcIdx + dir;
    if (tgtIdx < 0 || tgtIdx >= domSiblings.length) return;
    const tgtEl = domSiblings[tgtIdx];
    if (tgtEl.closest("[data-tweak-editor]")) return;

    if (dir === -1) {
      parent.insertBefore(srcEl, tgtEl);
    } else {
      parent.insertBefore(tgtEl, srcEl);
    }

    // Persist block order
    let pid = parent.getAttribute("data-tweak-id");
    if (!pid) { pid = genStableId(parent); parent.setAttribute("data-tweak-id", pid); }
    const childIds = Array.from(parent.querySelectorAll(":scope > [data-tweak-id]"))
      .map(c => c.getAttribute("data-tweak-id")!);
    setBlockOrder({ ...blockOrder, [pid]: childIds });
    scanElements();
  }, [blockOrder, setBlockOrder, scanElements]);

  /* ── CSS injection — editor layout (top bar + left panel + right panel) ── */
  useEffect(() => {
    const EL_ID = "tweak-editor-css";
    document.getElementById(EL_ID)?.remove();
    if (!editMode) return;
    const left  = `${PANEL_W}px`;
    const right = selectedId ? `${PROPS_W}px` : "0px";
    const s = document.createElement("style");
    s.id = EL_ID;
    s.textContent = `
      [data-tweak-id] {
        outline: 1.5px dashed rgba(196,61,32,0.35) !important;
        outline-offset: 2px;
      }
      [data-tweak-id]:hover {
        outline: 2px solid ${rouge} !important;
        cursor: pointer !important;
      }
      [data-tweak-selected="true"] {
        outline: 2px solid ${rouge} !important;
        box-shadow: 0 0 0 4px rgba(196,61,32,0.1) !important;
      }
      [data-page-scroll] {
        top:      44px !important;
        left:     ${left}  !important;
        right:    ${right} !important;
        bottom:   0 !important;
        position: fixed !important;
        overflow-y: auto !important;
        background: #fff !important;
        box-shadow: 0 0 0 1px rgba(0,0,0,0.1), 0 8px 48px rgba(0,0,0,0.18) !important;
      }
      html, body { background: #e8e8e8 !important; overflow: hidden !important; }
    `;
    document.head.appendChild(s);
    return () => { document.getElementById(EL_ID)?.remove(); };
  }, [editMode, selectedId]);

  /* ── CSS vars injection ──────────────────────────────────────────── */
  useLayoutEffect(() => {
    const EL_ID = "tweak-css-vars";
    let el = document.getElementById(EL_ID) as HTMLStyleElement | null;
    if (!el) { el = document.createElement("style"); el.id = EL_ID; document.head.appendChild(el); }
    const rules = Object.entries(cssVars).map(([k, v]) => `${k}: ${v};`).join("\n");
    el.textContent = rules ? `:root { ${rules} }` : "";
  }, [cssVars]);

  /* ── Style tweaks injection ──────────────────────────────────────── */
  useLayoutEffect(() => {
    const EL_ID = "tweak-styles";
    let el = document.getElementById(EL_ID) as HTMLStyleElement | null;
    if (!el) { el = document.createElement("style"); el.id = EL_ID; document.head.appendChild(el); }
    const rules = Object.entries(tweaks).map(([id, tw]) => {
      const props: string[] = [];
      if (tw.hidden) props.push("display: none !important");
      for (const [k, v] of Object.entries(tw.style ?? {})) {
        if (!v && v !== 0) continue;
        const key = k.replace(/([A-Z])/g, m => "-" + m.toLowerCase());
        const raw = String(v);
        const val = (typeof v === "number" || /^\d+(?:\.\d+)?$/.test(raw)) ? `${raw}px` : raw;
        props.push(`${key}: ${val} !important`);
      }
      return props.length ? `[data-tweak-id="${id}"] { ${props.join("; ")} }` : "";
    }).filter(Boolean).join("\n");
    el.textContent = rules;
  }, [tweaks]);

  /* ── Text tweaks live injection ──────────────────────────────────── */
  useLayoutEffect(() => {
    for (const [id, tw] of Object.entries(tweaks)) {
      if (!tw.text) continue;
      const el = document.querySelector(`[data-tweak-id="${id}"]`) as HTMLElement | null;
      if (el && el.innerHTML !== tw.text) el.innerHTML = tw.text;
    }
  });

  /* ── blockOrder restore ──────────────────────────────────────────── */
  useEffect(() => {
    if (Object.keys(blockOrder).length === 0) return;
    for (const [parentId, childIds] of Object.entries(blockOrder)) {
      const parent = document.querySelector(`[data-tweak-id="${parentId}"]`);
      if (!parent) continue;
      for (const childId of childIds) {
        const child = parent.querySelector(`:scope > [data-tweak-id="${childId}"]`);
        if (child) parent.appendChild(child);
      }
    }
  }, [blockOrder, pathname]);

  /* ── domInsertions restore ───────────────────────────────────────── */
  useEffect(() => {
    if (domInsertions.length === 0) return;
    for (const ins of domInsertions) {
      if (document.querySelector(`[data-tweak-id="${ins.id}"]`)) continue;
      const beforeEl = document.querySelector(`[data-tweak-id="${ins.before}"]`);
      if (!beforeEl?.parentElement) continue;
      const el = document.createElement(ins.tag);
      el.setAttribute("data-tweak-id", ins.id);
      el.innerHTML = ins.html;
      const tw = tweaks[ins.id];
      if (tw?.style) {
        for (const [k, v] of Object.entries(tw.style ?? {})) {
          if (v != null) (el.style as unknown as Record<string, string>)[k] = String(v);
        }
      }
      beforeEl.parentElement.insertBefore(el, beforeEl);
    }
  }, [domInsertions, tweaks, pathname]);

  /* ── Selection highlight ─────────────────────────────────────────── */
  useEffect(() => {
    document.querySelectorAll("[data-tweak-selected]").forEach(e => e.removeAttribute("data-tweak-selected"));
    if (selectedId) document.querySelector(`[data-tweak-id="${selectedId}"]`)?.setAttribute("data-tweak-selected", "true");
  }, [selectedId]);

  /* ── Keyboard ────────────────────────────────────────────────────── */
  useEffect(() => {
    if (!editMode) return;
    const h = (e: KeyboardEvent) => { if (e.key === "Escape") setSelectedId(null); };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [editMode, setSelectedId]);

  /* ── Save ────────────────────────────────────────────────────────── */
  async function handleSave() {
    setSaving(true);
    const r = await save();
    setSaving(false);
    setToast({ msg: r.ok ? "✓ Sauvegardé" : `Erreur : ${r.error}`, ok: !!r.ok });
    setTimeout(() => setToast(null), 3500);
  }

  /* ── Click on page (via overlay) → select element ───────────────── */
  const handleOverlayClick = useCallback((e: React.MouseEvent) => {
    const overlay = overlayRef.current;
    if (!overlay) return;
    overlay.style.pointerEvents = "none";
    const hit = document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null;
    overlay.style.pointerEvents = "auto";
    if (!hit) return;
    if (hit.closest("[data-tweak-editor]")) return;

    const tagged = hit.closest("[data-tweak-id]") as HTMLElement | null;
    if (tagged?.dataset?.tweakId) {
      setSelectedId(tagged.dataset.tweakId);
      return;
    }

    // Auto-assign ID and select
    const TEXT_TAGS = new Set(["P","H1","H2","H3","H4","H5","H6","SPAN","A","LI","LABEL","FIGCAPTION","BLOCKQUOTE","HR","BUTTON","STRONG","EM"]);
    const candidate = TEXT_TAGS.has(hit.tagName)
      ? hit
      : (hit.closest("[style*='background'],[style*='border-radius'],[style*='padding']") as HTMLElement | null)
        ?? (hit.closest("div,section,article,main,header,footer") as HTMLElement | null)
        ?? hit;

    if (!candidate || candidate === document.body) { setSelectedId(null); return; }
    if (candidate.closest("[data-tweak-editor]")) return;

    const id = genStableId(candidate);
    candidate.setAttribute("data-tweak-id", id);
    setTweak(id, { label: inferLabel(candidate), style: {} });
    setSelectedId(id);
    // Rescan sidebar to include new element
    setTimeout(scanElements, 50);
  }, [setSelectedId, setTweak, scanElements]);

  /* ── Closed state ────────────────────────────────────────────────── */
  if (!editMode) {
    return (
      <button
        data-tweak-editor="1"
        onClick={() => setEditMode(true)}
        title="Ouvrir l'éditeur"
        style={{
          position: "fixed", bottom: 18, right: 18, zIndex: 9999,
          width: 38, height: 38, borderRadius: "50%",
          background: ink, border: "none", cursor: "pointer",
          display: "flex", alignItems: "center", justifyContent: "center",
          boxShadow: "0 4px 14px rgba(0,0,0,0.35)",
        }}
        onMouseEnter={e => { e.currentTarget.style.background = rouge; }}
        onMouseLeave={e => { e.currentTarget.style.background = ink; }}
      >
        <PenIcon />
      </button>
    );
  }

  /* ── Edit mode layout ────────────────────────────────────────────── */
  return (
    <>
      {/* Click-capture overlay — transparent, just for selection */}
      <div
        ref={overlayRef}
        data-tweak-editor="1"
        onClick={handleOverlayClick}
        style={{
          position: "fixed", inset: 0, zIndex: 9000,
          cursor: "crosshair", pointerEvents: "auto",
          // Don't block scroll — let scroll events pass through
        }}
        onWheel={e => {
          const scroll = document.querySelector("[data-page-scroll]") as HTMLElement | null;
          if (scroll) { scroll.scrollTop += e.deltaY; }
        }}
      />

      {/* TOP BAR */}
      <div
        data-tweak-editor="1"
        style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 9999,
          height: 44, background: panelBg, backdropFilter: "blur(16px)",
          borderBottom: panelBd,
          display: "flex", alignItems: "center", gap: 8, padding: "0 12px",
          fontFamily: "'Inter',sans-serif",
        }}
      >
        <TopBtn onClick={() => { setEditMode(false); setSelectedId(null); }}>✕ Fermer</TopBtn>

        <span style={{ flex: 1, fontSize: 11, color: muted, textAlign: "center", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
          {selectedId
            ? (tweaks[selectedId]?.label ?? selectedId)
            : "Cliquer un élément pour le sélectionner"}
        </span>

        {dirty && (
          <span style={{ fontSize: 10, color: rouge, fontWeight: 600, fontFamily: "'Inter',sans-serif" }}>
            {pendingCount} modif.
          </span>
        )}
        <TopBtn
          active={false}
          onClick={handleSave}
          style={{ background: saving ? undefined : rouge, color: "#fff", borderColor: rouge }}
        >
          {saving ? "…" : "💾 Sauvegarder"}
        </TopBtn>
      </div>

      {/* LEFT SIDEBAR — Structure */}
      <div
        data-tweak-editor="1"
        style={{
          position: "fixed", top: 44, left: 0, bottom: 0,
          width: PANEL_W, zIndex: 9999,
          background: panelBg, backdropFilter: "blur(16px)",
          borderRight: panelBd,
          display: "flex", flexDirection: "column",
          fontFamily: "'Inter',sans-serif",
          overflowY: "auto",
        }}
      >
        {/* Sidebar header */}
        <div style={{ padding: "10px 12px 8px", borderBottom: panelBd, flexShrink: 0 }}>
          <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.08em",
            textTransform: "uppercase", color: muted }}>
            Structure
          </span>
          <button
            onClick={scanElements}
            style={{ float: "right", background: "none", border: "none", cursor: "pointer",
              color: muted, fontSize: 11, padding: 0, fontFamily: "'Inter',sans-serif" }}
            title="Rafraîchir"
          >↻</button>
        </div>

        {/* Element list */}
        <div style={{ flex: 1, overflowY: "auto", padding: "4px 0" }}>
          {elements.length === 0 && (
            <p style={{ fontSize: 11, color: muted, padding: "12px 12px", margin: 0 }}>
              Chargement…
            </p>
          )}
          {elements.map((item, idx) => {
            const isSelected = selectedId === item.id;
            const tw = tweaks[item.id] ?? {};
            const isHidden = !!tw.hidden;
            // Check real DOM siblings
            const domEl    = document.querySelector(`[data-tweak-id="${item.id}"]`) as HTMLElement | null;
            const prevSib  = domEl?.previousElementSibling as HTMLElement | null;
            const nextSib  = domEl?.nextElementSibling as HTMLElement | null;
            const canUp    = !!prevSib && !prevSib.closest("[data-tweak-editor]");
            const canDown  = !!nextSib && !nextSib.closest("[data-tweak-editor]");

            // Show depth-1 items only if parent is expanded
            if (item.depth === 1) {
              const parent = elements.find(e => e.id === item.parentId);
              if (!parent) return null;
              if (!expanded.has(item.parentId!)) return null;
            }

            return (
              <div
                key={item.id + idx}
                style={{
                  display: "flex", alignItems: "center",
                  padding: `3px 8px 3px ${8 + item.depth * 14}px`,
                  background: isSelected ? "rgba(196,61,32,0.08)" : "transparent",
                  borderLeft: isSelected ? `2px solid ${rouge}` : "2px solid transparent",
                  gap: 3, minHeight: 28,
                  opacity: isHidden ? 0.4 : 1,
                }}
              >
                {/* Expand/collapse for depth-0 items */}
                {item.depth === 0 && (
                  <button
                    onClick={() => setExpanded(prev => {
                      const next = new Set(prev);
                      if (next.has(item.id)) next.delete(item.id); else next.add(item.id);
                      return next;
                    })}
                    style={{ background: "none", border: "none", cursor: "pointer",
                      color: muted, fontSize: 10, padding: "0 2px 0 0", lineHeight: 1,
                      flexShrink: 0, width: 12 }}
                  >
                    {expanded.has(item.id) ? "▾" : "▸"}
                  </button>
                )}
                {item.depth === 1 && <span style={{ width: 12, flexShrink: 0 }} />}

                {/* Label */}
                <button
                  onClick={() => setSelectedId(isSelected ? null : item.id)}
                  style={{
                    background: "none", border: "none", cursor: "pointer",
                    flex: 1, textAlign: "left", overflow: "hidden", textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                    fontSize: item.depth === 0 ? 11 : 10,
                    fontWeight: item.depth === 0 ? 600 : 400,
                    color: isSelected ? rouge : ink,
                    fontFamily: "'Inter',sans-serif",
                    padding: 0,
                  }}
                  title={item.label}
                >
                  <span style={{ color: muted, fontSize: 9, marginRight: 3 }}>{item.tag}</span>
                  {inferTextPreview(item.id)}
                </button>

                {/* Controls */}
                <div style={{ display: "flex", gap: 1, flexShrink: 0 }}>
                  <SmBtn disabled={!canUp}   onClick={() => moveElement(item.id, -1)} title="Monter">↑</SmBtn>
                  <SmBtn disabled={!canDown} onClick={() => moveElement(item.id, 1)}  title="Descendre">↓</SmBtn>
                  <SmBtn onClick={() => {
                    setTweak(item.id, { hidden: !isHidden, style: {} });
                  }} title={isHidden ? "Afficher" : "Masquer"} style={{ color: isHidden ? rouge : muted }}>
                    {isHidden ? "○" : "●"}
                  </SmBtn>
                  <SmBtn onClick={() => {
                    document.querySelector(`[data-tweak-id="${item.id}"]`)?.remove();
                    setTweak(item.id, { hidden: true, style: {} });
                    setElements(prev => prev.filter(e => e.id !== item.id));
                    if (selectedId === item.id) setSelectedId(null);
                  }} title="Supprimer" style={{ color: rouge }}>✕</SmBtn>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* RIGHT PANEL — Properties */}
      {selectedId && (
        <PropertiesPanel
          key={selectedId}
          id={selectedId}
          tweak={tweaks[selectedId] ?? {}}
          onUpdate={partial => setTweak(selectedId, partial)}
          onClose={() => setSelectedId(null)}
        />
      )}

      {/* Toast */}
      {toast && (
        <div
          data-tweak-editor="1"
          style={{
            position: "fixed", bottom: 18, right: 18, zIndex: 10001,
            background: toast.ok ? "#171717" : rouge,
            color: "#fff", padding: "8px 16px", borderRadius: 8,
            fontSize: 12, fontFamily: "'Inter',sans-serif",
            boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
          }}
        >
          {toast.msg}
        </div>
      )}
    </>
  );
}

/* Helper to get a preview of element text from DOM */
function inferTextPreview(id: string): string {
  const el = document.querySelector(`[data-tweak-id="${id}"]`);
  const text = (el?.textContent ?? "").trim().slice(0, 28);
  return text || id.slice(0, 20);
}

/* ════════════════════════════════════════════════════════════════════
   PROPERTIES PANEL
   ════════════════════════════════════════════════════════════════════ */
function PropertiesPanel({
  id, tweak, onUpdate, onClose,
}: {
  id: string;
  tweak: { text?: string; style?: CSSProperties; hidden?: boolean };
  onUpdate: (partial: { text?: string; style?: CSSProperties }) => void;
  onClose: () => void;
}) {
  const [comp, setComp] = useState<Record<string, string>>({});

  /* Read computed styles */
  const readComp = useCallback(() => {
    const el = document.querySelector(`[data-tweak-id="${id}"]`) as HTMLElement | null;
    if (!el) return;
    const cs = window.getComputedStyle(el);
    const round = (v: string) => v.replace(/(\d+\.\d{3,})/g, m => String(Math.round(Number(m) * 100) / 100));
    setComp({
      fontSize:      round(cs.fontSize),
      fontFamily:    cs.fontFamily.split(",")[0].replace(/['"]/g, "").trim(),
      fontWeight:    cs.fontWeight,
      color:         toHex(cs.color),
      background:    toHex(cs.backgroundColor),
      paddingTop:    round(cs.paddingTop),
      paddingRight:  round(cs.paddingRight),
      paddingBottom: round(cs.paddingBottom),
      paddingLeft:   round(cs.paddingLeft),
      borderRadius:  round(cs.borderRadius),
      display:       cs.display,
      flexDirection: cs.flexDirection,
      gap:           cs.gap !== "normal" ? cs.gap : "",
      lineHeight:    round(cs.lineHeight),
      letterSpacing: cs.letterSpacing,
      textAlign:     cs.textAlign,
      opacity:       cs.opacity,
      width:         round(cs.width),
      height:        round(cs.height),
    });
  }, [id]);

  useLayoutEffect(() => { readComp(); }, [readComp]);

  const s = (tweak.style ?? {}) as Record<string, string | number>;

  /* Apply style + reread */
  function set(prop: string, value: string | number) {
    const domEl = document.querySelector(`[data-tweak-id="${id}"]`) as HTMLElement | null;
    if (domEl) {
      const cssProp = prop.replace(/([A-Z])/g, m => "-" + m.toLowerCase());
      if (value) domEl.style.setProperty(cssProp, String(value), "important");
      else       domEl.style.removeProperty(cssProp);
      readComp();
    }
    onUpdate({ style: { [prop]: value || undefined } });
  }

  function setMulti(patches: Record<string, string>) {
    const domEl = document.querySelector(`[data-tweak-id="${id}"]`) as HTMLElement | null;
    const styleUpdate: Record<string, string | undefined> = {};
    for (const [prop, value] of Object.entries(patches)) {
      const cssProp = prop.replace(/([A-Z])/g, m => "-" + m.toLowerCase());
      if (domEl) {
        if (value) domEl.style.setProperty(cssProp, value, "important");
        else        domEl.style.removeProperty(cssProp);
      }
      styleUpdate[prop] = value || undefined;
    }
    if (domEl) readComp();
    onUpdate({ style: styleUpdate as CSSProperties });
  }

  const initText = tweak.text
    ?? (document.querySelector(`[data-tweak-id="${id}"]`) as HTMLElement | null)?.innerHTML
    ?? "";

  const isFlexGrid = /^(flex|grid|inline-flex|inline-grid)$/.test(String(s.display || comp.display || ""));

  return (
    <div
      data-tweak-editor="1"
      style={{
        position: "fixed", top: 44, right: 0, bottom: 0,
        width: PROPS_W, zIndex: 9999,
        background: panelBg, backdropFilter: "blur(16px)",
        borderLeft: panelBd,
        display: "flex", flexDirection: "column",
        fontFamily: "'Inter',sans-serif",
        overflowY: "auto",
      }}
    >
      {/* Header */}
      <div style={{ padding: "10px 12px 8px", borderBottom: panelBd, flexShrink: 0,
        display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.08em",
          textTransform: "uppercase", color: muted }}>Propriétés</span>
        <button onClick={onClose} style={{ background: "none", border: "none",
          cursor: "pointer", color: muted, fontSize: 14, padding: 0, lineHeight: 1 }}>✕</button>
      </div>

      {/* ── Contenu ── */}
      <Sec title="Contenu">
        <label style={{ fontSize: 10, color: muted, display: "block", marginBottom: 4 }}>Texte HTML</label>
        <textarea
          defaultValue={initText}
          rows={3}
          style={{ ...inp, resize: "vertical", fontSize: 11 }}
          onChange={e => {
            const domEl = document.querySelector(`[data-tweak-id="${id}"]`) as HTMLElement | null;
            if (domEl) domEl.innerHTML = e.target.value;
            onUpdate({ text: e.target.value });
          }}
        />
      </Sec>

      {/* ── Typographie ── */}
      <Sec title="Typographie">
        <Row label="Taille">
          <input type="number" style={{ ...inp, width: 70 }}
            value={parsePxNum(String(s.fontSize ?? comp.fontSize ?? "")) ?? ""}
            onChange={e => set("fontSize", e.target.value ? `${e.target.value}px` : "")}
          />
          <span style={{ fontSize: 10, color: muted }}>px</span>
        </Row>

        <Row label="Graisse">
          <select style={{ ...inp }} value={String(s.fontWeight || comp.fontWeight || "400")}
            onChange={e => set("fontWeight", e.target.value)}>
            {["100","200","300","400","500","600","700","800","900"].map(w => (
              <option key={w} value={w}>{w}</option>
            ))}
          </select>
        </Row>

        <Row label="Police">
          <select style={{ ...inp }} value={String(s.fontFamily || comp.fontFamily || "")}
            onChange={e => set("fontFamily", e.target.value)}>
            <option value="">— auto —</option>
            {DS_FONTS.map(f => <option key={f.value} value={f.value}>{f.label}</option>)}
          </select>
        </Row>

        <Row label="Couleur">
          <input type="color"
            value={String(s.color || comp.color || "#000000")}
            onChange={e => set("color", e.target.value)}
            style={{ width: 32, height: 24, padding: 0, border: panelBd, borderRadius: 4, cursor: "pointer" }}
          />
          <div style={{ display: "flex", flexWrap: "wrap", gap: 3 }}>
            {DS_COLORS.map(hex => (
              <button key={hex} onClick={() => set("color", hex)}
                style={{ width: 16, height: 16, borderRadius: 3, background: hex,
                  border: `1px solid rgba(0,0,0,0.15)`, cursor: "pointer", padding: 0 }} />
            ))}
          </div>
        </Row>

        <Row label="Align">
          {(["left","center","right"] as const).map(a => (
            <button key={a} onClick={() => set("textAlign", a)}
              style={{ flex: 1, background: String(s.textAlign||comp.textAlign||"") === a ? rouge : "rgba(0,0,0,0.05)",
                border: "none", borderRadius: 4, cursor: "pointer", fontSize: 10,
                color: String(s.textAlign||comp.textAlign||"") === a ? "#fff" : ink, padding: "3px 0" }}>
              {a === "left" ? "⟵" : a === "center" ? "⟺" : "⟶"}
            </button>
          ))}
        </Row>
      </Sec>

      {/* ── Apparence ── */}
      <Sec title="Apparence">
        <Row label="Fond">
          <input type="color"
            value={String(s.background || comp.background || "#ffffff")}
            onChange={e => set("background", e.target.value)}
            style={{ width: 32, height: 24, padding: 0, border: panelBd, borderRadius: 4, cursor: "pointer" }}
          />
          <div style={{ display: "flex", flexWrap: "wrap", gap: 3 }}>
            {DS_COLORS.map(hex => (
              <button key={hex} onClick={() => set("background", hex)}
                style={{ width: 16, height: 16, borderRadius: 3, background: hex,
                  border: `1px solid rgba(0,0,0,0.15)`, cursor: "pointer", padding: 0 }} />
            ))}
          </div>
        </Row>
        <button
          onClick={() => setMulti({ background: "transparent", backgroundColor: "transparent" })}
          style={{ background: "none", border: "none", cursor: "pointer",
            fontSize: 10, color: muted, padding: "2px 0", fontFamily: "'Inter',sans-serif" }}>
          × Pas de fond
        </button>

        <Row label="Radius">
          <input type="number" style={{ ...inp, width: 70 }}
            value={parsePxNum(String(s.borderRadius ?? comp.borderRadius ?? "")) ?? ""}
            onChange={e => set("borderRadius", e.target.value ? `${e.target.value}px` : "")}
          />
          <span style={{ fontSize: 10, color: muted }}>px</span>
        </Row>

        <Row label="Opacité">
          <input type="range" min="0" max="1" step="0.05"
            value={Number(s.opacity ?? comp.opacity ?? 1)}
            onChange={e => set("opacity", e.target.value)}
            style={{ flex: 1 }}
          />
          <span style={{ fontSize: 10, color: muted, width: 28 }}>
            {Math.round(Number(s.opacity ?? comp.opacity ?? 1) * 100)}%
          </span>
        </Row>
      </Sec>

      {/* ── Espacement ── */}
      <Sec title="Espacement">
        {/* Padding — 4 inputs */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
          {(["paddingTop","paddingRight","paddingBottom","paddingLeft"] as const).map(prop => (
            <div key={prop}>
              <label style={{ fontSize: 9, color: muted, display: "block", marginBottom: 2 }}>
                {prop.replace("padding", "P ").toUpperCase().slice(0, 4)}
              </label>
              <input type="number" style={{ ...inp }}
                value={parsePxNum(String(s[prop] ?? comp[prop] ?? "")) ?? ""}
                onChange={e => set(prop, e.target.value ? `${e.target.value}px` : "")}
              />
            </div>
          ))}
        </div>

        {/* Quick presets */}
        <div style={{ display: "flex", gap: 4, marginTop: 6, flexWrap: "wrap" }}>
          {[0, 8, 16, 24, 32, 48].map(v => (
            <button key={v} onClick={() => setMulti({
              paddingTop: `${v}px`, paddingRight: `${v}px`,
              paddingBottom: `${v}px`, paddingLeft: `${v}px`,
            })}
              style={{ background: "rgba(0,0,0,0.05)", border: "none", borderRadius: 4,
                cursor: "pointer", fontSize: 10, padding: "2px 7px", fontFamily: "'Inter',sans-serif" }}>
              {v}
            </button>
          ))}
        </div>
      </Sec>

      {/* ── Auto Layout ── */}
      <Sec title="Auto Layout">
        {/* Enable toggle */}
        <div style={{ display: "flex", gap: 4, marginBottom: 8 }}>
          {(["flex","grid","block"] as const).map(d => (
            <button key={d} onClick={() => set("display", d)}
              style={{ flex: 1, background: String(s.display||comp.display||"") === d ? rouge : "rgba(0,0,0,0.05)",
                border: "none", borderRadius: 4, cursor: "pointer", fontSize: 10,
                color: String(s.display||comp.display||"") === d ? "#fff" : ink, padding: "4px 0" }}>
              {d}
            </button>
          ))}
        </div>

        {isFlexGrid && (
          <>
            <Row label="Direction">
              {(["row","column"] as const).map(d => (
                <button key={d} onClick={() => set("flexDirection", d)}
                  style={{ flex: 1, background: String(s.flexDirection||comp.flexDirection||"") === d ? ink : "rgba(0,0,0,0.05)",
                    border: "none", borderRadius: 4, cursor: "pointer", fontSize: 10,
                    color: String(s.flexDirection||comp.flexDirection||"") === d ? "#fff" : ink, padding: "4px 0" }}>
                  {d === "row" ? "→ Ligne" : "↓ Col"}
                </button>
              ))}
            </Row>

            <Row label="Gap">
              <input type="number" style={{ ...inp, width: 70 }}
                value={parsePxNum(String(s.gap ?? comp.gap ?? "")) ?? ""}
                onChange={e => set("gap", e.target.value ? `${e.target.value}px` : "")}
              />
              <span style={{ fontSize: 10, color: muted }}>px</span>
            </Row>

            <Row label="Align">
              <select style={{ ...inp }} value={String(s.alignItems||comp.alignItems||"")}
                onChange={e => set("alignItems", e.target.value)}>
                {["flex-start","center","flex-end","stretch","baseline"].map(v =>
                  <option key={v} value={v}>{v}</option>
                )}
              </select>
            </Row>

            <Row label="Justify">
              <select style={{ ...inp }} value={String(s.justifyContent||comp.justifyContent||"")}
                onChange={e => set("justifyContent", e.target.value)}>
                {["flex-start","center","flex-end","space-between","space-around"].map(v =>
                  <option key={v} value={v}>{v}</option>
                )}
              </select>
            </Row>
          </>
        )}
      </Sec>

      {/* ── Taille ── */}
      <Sec title="Dimensions">
        <Row label="Largeur">
          <input type="text" style={{ ...inp }}
            defaultValue={String(s.width || "")}
            placeholder={comp.width || "auto"}
            onBlur={e => set("width", e.target.value)}
          />
        </Row>
        <Row label="Hauteur">
          <input type="text" style={{ ...inp }}
            defaultValue={String(s.height || "")}
            placeholder={comp.height || "auto"}
            onBlur={e => set("height", e.target.value)}
          />
        </Row>
      </Sec>
    </div>
  );
}

/* ════════════════════════════════════════════════════════════════════
   MICRO COMPONENTS
   ════════════════════════════════════════════════════════════════════ */

function PenIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 20h9M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z" />
    </svg>
  );
}

function TopBtn({ children, onClick, active, style }: {
  children: React.ReactNode; onClick: () => void; active?: boolean;
  style?: CSSProperties;
}) {
  return (
    <button
      data-tweak-editor="1"
      onClick={onClick}
      style={{
        background: active ? ink : "rgba(0,0,0,0.06)",
        border: "1px solid rgba(0,0,0,0.1)", borderRadius: 6,
        color: active ? "#fff" : ink, cursor: "pointer",
        fontSize: 11, fontWeight: 500, padding: "4px 10px",
        fontFamily: "'Inter',sans-serif", lineHeight: 1.3,
        ...style,
      }}
    >
      {children}
    </button>
  );
}

function SmBtn({ children, onClick, disabled, title, style }: {
  children: React.ReactNode; onClick: () => void;
  disabled?: boolean; title?: string; style?: CSSProperties;
}) {
  return (
    <button
      onClick={disabled ? undefined : onClick}
      title={title}
      style={{
        background: "none", border: "none",
        cursor: disabled ? "not-allowed" : "pointer",
        color: disabled ? "rgba(0,0,0,0.18)" : muted,
        fontSize: 11, padding: "2px 3px", lineHeight: 1,
        fontFamily: "'Inter',sans-serif",
        ...style,
      }}
    >
      {children}
    </button>
  );
}

function Sec({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ padding: "10px 12px", borderBottom: panelBd }}>
      <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.08em",
        textTransform: "uppercase", color: muted, marginBottom: 8,
        fontFamily: "'Inter',sans-serif" }}>
        {title}
      </div>
      {children}
    </div>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
      <span style={{ fontSize: 10, color: muted, width: 50, flexShrink: 0,
        fontFamily: "'Inter',sans-serif" }}>
        {label}
      </span>
      <div style={{ display: "flex", alignItems: "center", gap: 4, flex: 1 }}>
        {children}
      </div>
    </div>
  );
}
