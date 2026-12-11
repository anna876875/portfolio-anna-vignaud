"use client";
import {
  useState, useEffect, useLayoutEffect, useRef, useCallback,
  type CSSProperties,
} from "react";
import { useRouter, usePathname } from "next/navigation";
import { useTweakCtx, type TweakAddition } from "@/lib/tweak-context";

/* ── Style tokens ──────────────────────────────────────────────────── */
const panelBg   = "rgba(246,246,246,0.98)";
const panelBd   = "1px solid rgba(0,0,0,0.09)";
const rouge     = "#C43D20";
const muted     = "rgba(0,0,0,0.38)";
const subtle    = "rgba(0,0,0,0.62)";
const ink       = "#171717";

const inputBase: CSSProperties = {
  background: "rgba(0,0,0,0.05)",
  border: "1px solid rgba(0,0,0,0.12)",
  borderRadius: 5,
  color: ink,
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

/* ── Icon library (Lucide subset, MIT) ──────────────────────────── */
const ICONS = [
  { name: "Flèche →",    d: "M5 12h14M12 5l7 7-7 7" },
  { name: "Flèche ←",    d: "M19 12H5M12 19l-7-7 7-7" },
  { name: "Flèche ↑",    d: "M12 19V5M5 12l7-7 7 7" },
  { name: "Flèche ↓",    d: "M12 5v14M19 12l-7 7-7-7" },
  { name: "Chevron →",   d: "M9 18l6-6-6-6" },
  { name: "Chevron ←",   d: "M15 18l-6-6 6-6" },
  { name: "Chevron ↑",   d: "M18 15l-6-6-6 6" },
  { name: "Chevron ↓",   d: "M6 9l6 6 6-6" },
  { name: "Plus",        d: "M12 5v14M5 12h14" },
  { name: "Croix",       d: "M18 6L6 18M6 6l12 12" },
  { name: "Check",       d: "M20 6L9 17l-5-5" },
  { name: "Chercher",    d: "M11 19a8 8 0 100-16 8 8 0 000 16zM21 21l-4.35-4.35" },
  { name: "Utilisateur", d: "M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z" },
  { name: "Paramètres",  d: "M12 15a3 3 0 100-6 3 3 0 000 6zM19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" },
  { name: "Email",       d: "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zM22 6l-10 7L2 6" },
  { name: "Lien",        d: "M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" },
  { name: "Partage",     d: "M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8M16 6l-4-4-4 4M12 2v13" },
  { name: "Télécharge",  d: "M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" },
  { name: "Corbeille",   d: "M3 6h18M19 6l-1 14H6L5 6M10 6V4h4v2" },
  { name: "Modifier",    d: "M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" },
  { name: "Copier",      d: "M20 9h-9a2 2 0 00-2 2v9a2 2 0 002 2h9a2 2 0 002-2v-9a2 2 0 00-2-2zM5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" },
  { name: "Étoile",      d: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" },
  { name: "Cœur",        d: "M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" },
  { name: "Cloche",      d: "M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0" },
  { name: "Téléphone",   d: "M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8 19.79 19.79 0 012 2.18 2 2 0 014 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.91 8.09a16 16 0 006 6l1.45-1.45a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" },
  { name: "Image",       d: "M19 3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V5a2 2 0 00-2-2zM8.5 10a1.5 1.5 0 100-3 1.5 1.5 0 000 3zM21 15l-5-5L5 21" },
  { name: "Globe",       d: "M12 2a10 10 0 100 20 10 10 0 000-20zM2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" },
  { name: "Menu",        d: "M3 12h18M3 6h18M3 18h18" },
  { name: "Maison",      d: "M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2zM9 22V12h6v10" },
  { name: "Localisation",d: "M12 22s-8-4.5-8-11.8A8 8 0 0112 2a8 8 0 018 8.2c0 7.3-8 11.8-8 11.8zM12 13a3 3 0 100-6 3 3 0 000 6z" },
  { name: "Éclair",      d: "M13 2L3 14h9l-1 8 10-12h-9l1-8z" },
  { name: "Verrou",      d: "M19 11H5a2 2 0 00-2 2v7a2 2 0 002 2h14a2 2 0 002-2v-7a2 2 0 00-2-2zM17 11V7a5 5 0 00-10 0v4" },
  { name: "Dossier",     d: "M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z" },
  { name: "Info",        d: "M12 22a10 10 0 100-20 10 10 0 000 20zM12 16v-4M12 8h.01" },
  { name: "Alerte",      d: "M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0zM12 9v4M12 17h.01" },
  { name: "Calendrier",  d: "M19 4H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V6a2 2 0 00-2-2zM16 2v4M8 2v4M3 10h18" },
  { name: "Horloge",     d: "M12 22a10 10 0 100-20 10 10 0 000 20zM12 6v6l4 2" },
  { name: "Carte-id",    d: "M2 9a3 3 0 013-3h14a3 3 0 013 3v9a3 3 0 01-3 3H5a3 3 0 01-3-3zM8 14a2 2 0 100-4 2 2 0 000 4zM4 20c0-2.21 1.79-4 4-4h0M14 11h4M14 15h3" },
];

/* ── Component templates ─────────────────────────────────────────── */
const COMPONENT_TEMPLATES = [
  {
    label: "Display",   icon: "D",
    html: "Display",
    style: { fontFamily: "'Clash Display',sans-serif", fontWeight: "700", fontSize: "80px", letterSpacing: "-0.04em", color: "#171717", lineHeight: "1.05" } as CSSProperties,
  },
  {
    label: "H1 Titre",  icon: "H1",
    html: "Titre principal",
    style: { fontFamily: "'Clash Display',sans-serif", fontWeight: "700", fontSize: "56px", letterSpacing: "-0.03em", color: "#171717", lineHeight: "1.1" } as CSSProperties,
  },
  {
    label: "H2",        icon: "H2",
    html: "Sous-titre",
    style: { fontFamily: "'Clash Display',sans-serif", fontWeight: "600", fontSize: "36px", letterSpacing: "-0.02em", color: "#171717", lineHeight: "1.2" } as CSSProperties,
  },
  {
    label: "H3",        icon: "H3",
    html: "Rubrique",
    style: { fontFamily: "'Inter',sans-serif", fontWeight: "600", fontSize: "22px", color: "#171717", lineHeight: "1.3" } as CSSProperties,
  },
  {
    label: "Corps",     icon: "¶",
    html: "Texte du paragraphe. Lorem ipsum dolor sit amet, consectetur.",
    style: { fontFamily: "'Inter',sans-serif", fontWeight: "400", fontSize: "16px", color: "#333", lineHeight: "1.7", maxWidth: "520px" } as CSSProperties,
  },
  {
    label: "Caption",   icon: "Aa",
    html: "LÉGENDE · ÉTIQUETTE",
    style: { fontFamily: "'Inter',sans-serif", fontWeight: "600", fontSize: "11px", letterSpacing: "0.1em", textTransform: "uppercase", color: "#666" } as CSSProperties,
  },
  {
    label: "Accent",    icon: "✦",
    html: "Texte accent",
    style: { fontFamily: "'Clash Display',sans-serif", fontWeight: "700", fontSize: "32px", color: "#C43D20", letterSpacing: "-0.02em" } as CSSProperties,
  },
  {
    label: "Geste",     icon: "G",
    html: "Écriture cursive",
    style: { fontFamily: "'Caveat',cursive", fontWeight: "400", fontSize: "40px", color: "#171717", lineHeight: "1.2" } as CSSProperties,
  },
  {
    label: "Carte",     icon: "▭",
    html: "Contenu de la carte",
    style: { background: "#fff", borderRadius: "14px", padding: "24px 28px", boxShadow: "0 1px 12px rgba(0,0,0,0.08)", fontSize: "16px", fontFamily: "'Inter',sans-serif", color: "#171717", minWidth: "240px" } as CSSProperties,
  },
  {
    label: "Sépar.",    icon: "—",
    html: "",
    style: { width: "240px", height: "1px", background: "rgba(0,0,0,0.12)" } as CSSProperties,
  },
];

/* ── Page tree registry ────────────────────────────────────────────── */
const PAGE_REGISTRY = [
  {
    id: "homepage", label: "Homepage", path: "/", icon: "⬟",
    elements: [
      { id: "hero-open-for",   label: "Badge « Open for »" },
      { id: "hero-h1",         label: "Titre H1 principal" },
      { id: "hero-vibe-coder", label: "Span accent coloré" },
      { id: "hero-subtext",    label: "Sous-titre corps" },
      { id: "hero-stats",      label: "Stats / chiffres" },
    ],
  },
  {
    id: "about", label: "À propos", path: "/about", icon: "◯",
    elements: [],
  },
  {
    id: "pennyjuice", label: "PennyJuice", path: "/projets/pennyjuice", icon: "▸",
    elements: [
      { id: "pennyjuice-label",        label: "Label PROJECT 07" },
      { id: "pennyjuice-title",        label: "Titre héro" },
      { id: "pennyjuice-badge",        label: "Badge rôle" },
      { id: "pennyjuice-meta-scope",   label: "Méta · Périmètre" },
      { id: "pennyjuice-meta-role",    label: "Méta · Rôle" },
      { id: "pennyjuice-meta-status",  label: "Méta · Nature" },
      { id: "pennyjuice-meta-tools",   label: "Méta · Outils" },
      { id: "pennyjuice-step-0-label", label: "Étape 1 · Empathie (titre)" },
      { id: "pennyjuice-step-0-desc",  label: "Étape 1 · Empathie (texte)" },
      { id: "pennyjuice-step-1-label", label: "Étape 2 · Définition (titre)" },
      { id: "pennyjuice-step-1-desc",  label: "Étape 2 · Définition (texte)" },
      { id: "pennyjuice-step-2-label", label: "Étape 3 · Idéation (titre)" },
      { id: "pennyjuice-step-2-desc",  label: "Étape 3 · Idéation (texte)" },
      { id: "pennyjuice-step-3-label", label: "Étape 4 · Prototypage (titre)" },
      { id: "pennyjuice-step-3-desc",  label: "Étape 4 · Prototypage (texte)" },
      { id: "pennyjuice-step-4-label", label: "Étape 5 · Test (titre)" },
      { id: "pennyjuice-step-4-desc",  label: "Étape 5 · Test (texte)" },
    ],
  },
  { id: "ecommerce",   label: "E-commerce",  path: "/projets/e-commerce",  icon: "▸", elements: [] },
  { id: "lcbft",       label: "LCB-FT",       path: "/projets/lcb-ft",      icon: "▸", elements: [] },
  { id: "paynow",      label: "PayNow",        path: "/projets/paynow",      icon: "▸", elements: [] },
  { id: "calendrier",  label: "Calendrier",    path: "/projets/calendrier",  icon: "▸", elements: [] },
  { id: "don-bosco",   label: "Don Bosco",     path: "/projets/don-bosco",   icon: "▸", elements: [] },
  { id: "tool-case",   label: "Tool-case",     path: "/projets/tool-case",   icon: "▸", elements: [] },
  { id: "medical-app", label: "Medical app",   path: "/projets/medical-app", icon: "▸", elements: [] },
  { id: "planning",    label: "Planning",      path: "/projets/planning",    icon: "▸", elements: [] },
  { id: "kineo",       label: "Kineo",         path: "/projets/kineo",       icon: "▸", elements: [] },
  { id: "rgaa",        label: "RGAA",          path: "/projets/rgaa",        icon: "▸", elements: [] },
  { id: "lcb-ft-demo", label: "LCB-FT démo",  path: "/lcb-ft",              icon: "▸", elements: [] },
];

/* Flat registry for backwards compat */
const REGISTRY: Record<string, string> = Object.fromEntries(
  PAGE_REGISTRY.flatMap(p => p.elements.map(e => [e.id, e.label]))
);
const REACT_MANAGED = new Set(Object.keys(REGISTRY));

/* ── Helpers ──────────────────────────────────────────────────────── */
function toHex(v: string) {
  if (!v) return "#000000";
  if (/^#[0-9a-f]{6}$/i.test(v)) return v;
  if (/^#[0-9a-f]{3}$/i.test(v)) return v;
  if (v.length > 7 && v.startsWith("#")) return v.slice(0, 7);
  const m = v.match(/^rgba?\((\d+),\s*(\d+),\s*(\d+)/);
  if (m) return "#" + [m[1], m[2], m[3]].map(x => Number(x).toString(16).padStart(2, "0")).join("");
  return "#000000";
}

function parsePxNum(v: string | number | null | undefined): number | null {
  if (v == null) return null;
  const m = String(v).trim().match(/^(\d+(?:\.\d+)?)(?:px)?$/);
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
    editMode, setEditMode,
    selectedId, setSelectedId,
    tweaks, setTweak, resetTweak, dirty, pendingCount, save,
    additions, addAddition, updateAddition, removeAddition,
    domInsertions, addDomInsertion, removeDomInsertion,
    cssVars, setCssVar,
    blockOrder, setBlockOrder,
  } = ctx;
  const router  = useRouter();
  const pathname = usePathname();

  const [saving, setSaving]           = useState(false);
  const [toast, setToast]             = useState<{ msg: string; ok: boolean } | null>(null);
  const [showLayers, setShowLayers]   = useState(true);
  const [zoom, setZoom]               = useState(1);
  const [reorderMode, setReorderMode]   = useState(false);
  const [insertMenu, setInsertMenu]     = useState(false);
  const [selRect, setSelRect]           = useState<{ top: number; left: number; width: number; height: number } | null>(null);
  const overlayRef                    = useRef<HTMLDivElement>(null);
  const editingIdRef                  = useRef<string | null>(null);
  const dragRef                       = useRef<{
    id: string; startMx: number; startMy: number;
    startTx: number; startTy: number;
    currentTx: number; currentTy: number;
    moved: boolean;
  } | null>(null);
  const reorderRef = useRef<{
    el: HTMLElement;
    id: string;
    ghost: HTMLElement;
    indicator: HTMLElement;
    offsetX: number;
    offsetY: number;
    targetEl: HTMLElement | null;
    insertBefore: boolean;
    containerDrop: boolean;   // true = drop INTO target (not before/after)
    containerEl: HTMLElement | null; // current highlighted container
    originParent: Element;
    originNext: Element | null;
  } | null>(null);

  /* Track bounding rect of selected element (rAF loop — stays in sync while dragging) */
  useEffect(() => {
    if (!selectedId || !editMode) { setSelRect(null); return; }
    let raf: number;
    function tick() {
      const el = document.querySelector(`[data-tweak-id="${selectedId}"]`) as HTMLElement | null;
      if (el) {
        const r = el.getBoundingClientRect();
        setSelRect({ top: r.top, left: r.left, width: r.width, height: r.height });
      }
      raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [selectedId, editMode]);

  /* Drag — DOM-direct for smooth 60fps, commit to React state on mouseup */
  useEffect(() => {
    if (!editMode) return;
    function onMove(e: MouseEvent) {
      const d = dragRef.current;
      if (!d) return;
      const rawDx = e.clientX - d.startMx;
      const rawDy = e.clientY - d.startMy;
      if (!d.moved && Math.abs(rawDx) + Math.abs(rawDy) < 4) return;
      if (!d.moved) {
        if (overlayRef.current) overlayRef.current.style.cursor = "grabbing";
      }
      d.moved = true;
      // divide by zoom: 1px mouse move = 1/zoom px in element's natural space
      d.currentTx = d.startTx + rawDx / zoom;
      d.currentTy = d.startTy + rawDy / zoom;
      const el = document.querySelector(`[data-tweak-id="${d.id}"]`) as HTMLElement | null;
      if (el) el.style.transform = buildTransform(d.currentTx, d.currentTy);
    }
    function onUp() {
      if (overlayRef.current) overlayRef.current.style.cursor = "crosshair";
      const d = dragRef.current;
      dragRef.current = null;
      if (!d) return;
      if (d.moved) {
        setTweak(d.id, { style: { transform: buildTransform(d.currentTx, d.currentTy) } });
      } else {
        setSelectedId(d.id);
        editingIdRef.current = null;
      }
    }
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    return () => { window.removeEventListener("mousemove", onMove); window.removeEventListener("mouseup", onUp); };
  }, [editMode, setTweak, setSelectedId]);

  /* ── Reorder drag (block-level DOM reordering) ─────────────────── */
  useEffect(() => {
    // Reorder drag is always active in edit mode (reorderMode just changes the visuals)
    if (!editMode) return;

    const FLOW = ["flex", "grid", "inline-flex", "inline-grid"];
    const isFlow = (el: Element | null) => FLOW.includes(getComputedStyle(el ?? document.body).display);

    function onPointerDown(e: PointerEvent) {
      if (e.button !== 0) return;
      // Pierce the overlay to find the real element beneath it
      const overlay = overlayRef.current;
      if (overlay) overlay.style.pointerEvents = "none";
      const hit = document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null;
      if (overlay) overlay.style.pointerEvents = "auto";
      if (!hit) return;
      // Skip if cursor is over TweakEditor panel/buttons (not the page)
      if (hit.closest("[data-tweak-editor]")) return;

      const STYLED = "[style*='background'],[style*='border-radius'],[style*='border-top'],[style*='border-bottom'],[style*='padding']";
      let el = hit.closest("[data-tweak-id]") as HTMLElement | null;
      if (!el) {
        const styled = hit.closest(STYLED) as HTMLElement | null;
        if (styled && !styled.closest("[data-tweak-editor]")) {
          styled.setAttribute("data-tweak-id", genStableId(styled));
          el = styled;
        }
      }
      if (!el) return;

      // Allow drag if: flex/grid child OR reorderMode OR it's a section/article/main
      const parentDisplay = getComputedStyle(el.parentElement ?? document.body).display;
      const isFlowChild   = FLOW.includes(parentDisplay);
      const isSectionLike = ["SECTION", "ARTICLE", "MAIN", "HEADER", "FOOTER"].includes(el.tagName);
      if (!isFlowChild && !reorderMode && !isSectionLike) return;

      e.preventDefault();
      e.stopPropagation();

      const id   = el.dataset.tweakId!;
      const rect = el.getBoundingClientRect();

      const parent = el.parentElement!;
      if (parent && parent !== document.body && !parent.getAttribute("data-tweak-id")) {
        parent.setAttribute("data-tweak-id", genStableId(parent));
      }

      const ghost = document.createElement("div");
      ghost.setAttribute("data-tweak-editor", "1");
      ghost.style.cssText = [
        "position:fixed",
        `top:${rect.top}px`, `left:${rect.left}px`,
        `width:${rect.width}px`, `height:${rect.height}px`,
        "opacity:0.5", "pointer-events:none", "z-index:100000",
        `border:2px solid ${rouge}`, "border-radius:4px", "box-sizing:border-box",
        `background:rgba(196,61,32,0.06)`, "backdrop-filter:blur(2px)",
      ].join(";");
      document.body.appendChild(ghost);

      const indicator = document.createElement("div");
      indicator.setAttribute("data-tweak-editor", "1");
      indicator.style.cssText = [
        "position:fixed", "height:3px", `background:${rouge}`, "border-radius:2px",
        "pointer-events:none", "z-index:100001", "display:none",
        `box-shadow:0 0 8px rgba(196,61,32,0.6)`,
      ].join(";");
      document.body.appendChild(indicator);

      el.setAttribute("data-reorder-dragging", "true");

      reorderRef.current = {
        el, id, ghost, indicator,
        offsetX: e.clientX - rect.left,
        offsetY: e.clientY - rect.top,
        targetEl: null, insertBefore: true,
        containerDrop: false, containerEl: null,
        originParent: parent, originNext: el.nextElementSibling,
      };
    }

    function clearContainerHighlight(d: NonNullable<typeof reorderRef.current>) {
      d.containerEl?.removeAttribute("data-drop-target");
      d.containerEl = null;
    }

    function onPointerMove(e: PointerEvent) {
      const d = reorderRef.current;
      if (!d) return;

      d.ghost.style.left = `${e.clientX - d.offsetX}px`;
      d.ghost.style.top  = `${e.clientY - d.offsetY}px`;

      // Pierce both the ghost and the overlay to get the real element under the cursor
      const overlay = overlayRef.current;
      if (overlay) overlay.style.pointerEvents = "none";
      d.ghost.style.visibility = "hidden";
      const rawHit = document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null;
      d.ghost.style.visibility = "visible";
      if (overlay) overlay.style.pointerEvents = "auto";

      if (!rawHit || rawHit.closest("[data-tweak-editor]")) {
        d.indicator.style.display = "none";
        clearContainerHighlight(d);
        d.targetEl = null; d.containerDrop = false;
        return;
      }

      const target = rawHit.closest("[data-tweak-id]") as HTMLElement | null;
      if (!target || target === d.el || d.el.contains(target)) {
        d.indicator.style.display = "none";
        clearContainerHighlight(d);
        d.targetEl = null; d.containerDrop = false;
        return;
      }

      // Determine if we're dropping INTO a container or BETWEEN siblings
      // Rule: target is a flex/grid container AND the raw hit is ON the container
      // itself (not on a direct-child tweak-id) → container drop
      const targetIsContainer = isFlow(target);
      const rawHitIsChildOfTarget = rawHit !== target &&
        rawHit.closest("[data-tweak-id]") !== target &&
        (rawHit.closest("[data-tweak-id]") as HTMLElement | null)?.parentElement === target;

      if (targetIsContainer && !rawHitIsChildOfTarget) {
        // --- Container drop mode ---
        d.containerDrop = true;
        d.targetEl = target;
        clearContainerHighlight(d);
        target.setAttribute("data-drop-target", "1");
        d.containerEl = target;
        d.indicator.style.display = "none";
      } else {
        // --- Sibling drop mode ---
        d.containerDrop = false;
        clearContainerHighlight(d);

        const targetRect = target.getBoundingClientRect();
        // Detect axis of parent layout
        const parentDir = getComputedStyle(target.parentElement ?? document.body).flexDirection;
        const isRow = parentDir === "row" || parentDir === "row-reverse" ||
          getComputedStyle(target.parentElement ?? document.body).display.includes("grid");

        if (isRow) {
          d.insertBefore = e.clientX < targetRect.left + targetRect.width / 2;
        } else {
          d.insertBefore = e.clientY < targetRect.top + targetRect.height / 2;
        }
        d.targetEl = target;

        const parentLayout = getComputedStyle(target.parentElement ?? document.body).display;
        const isGridLayout = parentLayout.includes("grid");

        if (isRow && !isGridLayout) {
          const x = d.insertBefore ? targetRect.left - 2 : targetRect.right + 2;
          d.indicator.style.width   = "3px";
          d.indicator.style.height  = `${targetRect.height}px`;
          d.indicator.style.top     = `${targetRect.top}px`;
          d.indicator.style.left    = `${x}px`;
        } else {
          const y = d.insertBefore ? targetRect.top - 2 : targetRect.bottom + 2;
          d.indicator.style.width   = `${targetRect.width}px`;
          d.indicator.style.height  = "3px";
          d.indicator.style.top     = `${y}px`;
          d.indicator.style.left    = `${targetRect.left}px`;
        }
        d.indicator.style.display = "block";
      }
    }

    function onPointerUp() {
      const d = reorderRef.current;
      reorderRef.current = null;
      if (!d) return;

      d.ghost.remove();
      d.indicator.remove();
      d.el.removeAttribute("data-reorder-dragging");
      clearContainerHighlight(d);

      if (!d.targetEl) return;

      const target = d.targetEl;

      if (d.containerDrop) {
        // Drop INTO the container — append as last child
        target.appendChild(d.el);
      } else {
        // Sibling reorder
        const newParent = target.parentElement!;
        if (d.insertBefore) {
          newParent.insertBefore(d.el, target);
        } else {
          newParent.insertBefore(d.el, target.nextElementSibling);
        }
      }

      // Record order for all affected parents
      const recordParentOrder = (p: Element) => {
        let pid = p.getAttribute("data-tweak-id");
        if (!pid && p !== document.body) {
          pid = genStableId(p as HTMLElement);
          p.setAttribute("data-tweak-id", pid);
        }
        if (!pid) return {};
        const childIds = Array.from(
          p.querySelectorAll(":scope > [data-tweak-id]")
        ).map(c => c.getAttribute("data-tweak-id")!);
        return { [pid]: childIds };
      };

      const finalParent = d.containerDrop ? target : (target.parentElement!);
      const newOrder = {
        ...blockOrder,
        ...recordParentOrder(finalParent),
        ...(d.originParent !== finalParent ? recordParentOrder(d.originParent) : {}),
      };
      setBlockOrder(newOrder);
    }

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("pointermove", onPointerMove);
    document.addEventListener("pointerup",   onPointerUp);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerup",   onPointerUp);
      // Clean up any dangling ghost/indicator if mode is toggled off mid-drag
      const d = reorderRef.current;
      if (d) {
        d.ghost.remove();
        d.indicator.remove();
        d.el.removeAttribute("data-reorder-dragging");
        reorderRef.current = null;
      }
    };
  }, [editMode, reorderMode, blockOrder, setBlockOrder]);

  /* Inject outline / selection / page-resize / canvas CSS */
  useEffect(() => {
    const EL_ID = "tweak-editor-css";
    document.getElementById(EL_ID)?.remove();
    if (!editMode) return;
    const left  = showLayers ? "210px" : "0px";
    const right = selectedId ? "264px" : "0px";
    const s = document.createElement("style");
    s.id = EL_ID;
    s.textContent = reorderMode ? `
      [data-tweak-id] {
        outline: 2px dashed rgba(196,61,32,0.5) !important;
        outline-offset: 3px;
        pointer-events: auto !important;
        cursor: grab !important;
        position: relative !important;
      }
      [data-tweak-id]:hover {
        outline: 2px solid ${rouge} !important;
        background: rgba(196,61,32,0.03) !important;
        cursor: grab !important;
      }
      [data-tweak-id][data-reorder-dragging] {
        opacity: 0.2 !important;
        outline: 2px solid ${rouge} !important;
      }
      [data-drop-target] {
        outline: 3px solid #0d99ff !important;
        outline-offset: 3px !important;
        background: rgba(13,153,255,0.04) !important;
      }
      [data-page-scroll] {
        top:      44px !important;
        left:     ${left}  !important;
        right:    ${right} !important;
        bottom:   0 !important;
        position: fixed !important;
        overflow-y: auto !important;
        background: #fff !important;
        box-shadow: 0 0 0 1px rgba(0,0,0,0.1), 0 8px 48px rgba(0,0,0,0.22) !important;
      }
      [data-page-root] { zoom: ${zoom}; transition: zoom .18s ease !important; }
      html, body { background: #2a2a2a !important; overflow: hidden !important; }
    ` : `
      [data-tweak-id] {
        outline: 1.5px dashed rgba(196,61,32,0.4) !important;
        outline-offset: 2px;
        pointer-events: auto !important;
        cursor: grab !important;
      }
      [data-tweak-id]:hover {
        outline: 2px solid ${rouge} !important;
        cursor: grab !important;
      }
      [data-tweak-selected="true"] {
        outline: 2px solid ${rouge} !important;
        box-shadow: 0 0 0 4px rgba(196,61,32,0.12) !important;
      }
      [data-drop-target] {
        outline: 3px solid #0d99ff !important;
        outline-offset: 3px !important;
        background: rgba(13,153,255,0.04) !important;
      }
      [data-page-scroll] {
        top:      44px !important;
        left:     ${left}  !important;
        right:    ${right} !important;
        bottom:   0 !important;
        position: fixed !important;
        overflow-y: auto !important;
        background: #fff !important;
        box-shadow: 0 0 0 1px rgba(0,0,0,0.1), 0 8px 48px rgba(0,0,0,0.22) !important;
      }
      [data-page-root] { zoom: ${zoom}; transition: zoom .18s ease !important; }
      html, body { background: #2a2a2a !important; overflow: hidden !important; }
    `;
    document.head.appendChild(s);
    return () => { document.getElementById(EL_ID)?.remove(); };
  }, [editMode, showLayers, selectedId, zoom, reorderMode]);

  /* Inject CSS vars overrides — useLayoutEffect for immediate paint */
  useLayoutEffect(() => {
    const EL_ID = "tweak-css-vars";
    let el = document.getElementById(EL_ID) as HTMLStyleElement | null;
    if (!el) { el = document.createElement("style"); el.id = EL_ID; document.head.appendChild(el); }
    const rules = Object.entries(cssVars).map(([k, v]) => `${k}: ${v};`).join("\n");
    el.textContent = rules ? `:root { ${rules} }` : "";
  }, [cssVars]);

  /* Inject CSS for style tweaks — useLayoutEffect so changes apply before the browser paints */
  useLayoutEffect(() => {
    const EL_ID = "tweak-styles";
    let el = document.getElementById(EL_ID) as HTMLStyleElement | null;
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

    // Auto-layout visual indicator: violet outline on containers with flex/grid applied via tweaks
    const EL_AL = "tweak-al-css";
    let alEl = document.getElementById(EL_AL) as HTMLStyleElement | null;
    if (!alEl) { alEl = document.createElement("style"); alEl.id = EL_AL; document.head.appendChild(alEl); }
    const alRules = Object.entries(tweaks)
      .filter(([_, tw]) => /^(flex|grid|inline-flex|inline-grid)$/.test(String(tw.style?.display ?? "")))
      .map(([id]) => `[data-tweak-id="${id}"][data-tweak-selected] { outline-color: #8B5CF6 !important; }
[data-tweak-id="${id}"] { outline: 1.5px dashed rgba(139,92,246,0.5) !important; outline-offset: 3px; }`)
      .join("\n");
    alEl.textContent = alRules;
  }, [tweaks]);

  /* Re-hydrate auto-IDs after every route change so saved tweaks apply on fresh page loads */
  useEffect(() => {
    const needIds = new Set(
      Object.keys(tweaks).filter(
        id => id.startsWith("auto-") && !document.querySelector(`[data-tweak-id="${id}"]`)
      )
    );
    if (needIds.size === 0) return;

    /* Seed with IDs already in the DOM (source-defined ones) */
    const usedIds = new Set<string>(
      Array.from(document.querySelectorAll<HTMLElement>("[data-tweak-id]"))
        .map(el => el.getAttribute("data-tweak-id")!)
    );

    const SEL = "p,h1,h2,h3,h4,h5,h6,span,a,li,label,figcaption,blockquote,button,div,section,article,hr";
    for (const el of Array.from(document.querySelectorAll<HTMLElement>(SEL))) {
      if (el.closest("[data-tweak-editor]")) continue;
      if (el.getAttribute("data-tweak-id")) continue;

      const tag  = el.tagName.toLowerCase();
      const text = (el.textContent ?? "").trim().slice(0, 24)
        .replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "").toLowerCase();
      const base = `auto-${tag}${text ? "-" + text : ""}`;
      let id = base; let n = 2;
      while (usedIds.has(id)) { id = `${base}-${n++}`; }
      usedIds.add(id);

      if (needIds.has(id)) {
        el.setAttribute("data-tweak-id", id);
        const tw = tweaks[id];
        if (tw?.text && el.innerHTML !== tw.text) el.innerHTML = tw.text;
        needIds.delete(id);
        if (needIds.size === 0) break;
      }
    }
  }, [tweaks, pathname]);

  /* Apply stored blockOrder to DOM after every navigation */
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

  /* Apply domInsertions — insert real DOM elements before target siblings */
  useEffect(() => {
    if (domInsertions.length === 0) return;
    for (const ins of domInsertions) {
      // Skip if already in DOM
      if (document.querySelector(`[data-tweak-id="${ins.id}"]`)) continue;
      const beforeEl = document.querySelector(`[data-tweak-id="${ins.before}"]`);
      if (!beforeEl || !beforeEl.parentElement) continue;
      const el = document.createElement(ins.tag);
      el.setAttribute("data-tweak-id", ins.id);
      el.innerHTML = ins.html;
      // Apply any saved style tweaks
      const tw = tweaks[ins.id];
      if (tw?.style) {
        for (const [k, v] of Object.entries(tw.style ?? {})) {
          if (v != null) (el.style as unknown as Record<string, string>)[k] = String(v);
        }
      }
      beforeEl.parentElement.insertBefore(el, beforeEl);
    }
  }, [domInsertions, tweaks, pathname]);

  /* Apply text tweaks live to all DOM elements — after every render so React can't revert */
  useLayoutEffect(() => {
    for (const [id, tw] of Object.entries(tweaks)) {
      if (!tw.text) continue;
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

  /* Overlay mousedown — select + start drag tracking */
  const handleOverlayMouseDown = useCallback((e: React.MouseEvent) => {
    const overlay = overlayRef.current;
    if (!overlay) return;
    overlay.style.pointerEvents = "none";
    const hit = document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null;
    overlay.style.pointerEvents = "auto";
    if (!hit) return;

    // Already tagged → start drag (select on mouseup if not moved)
    const tagged = hit.closest("[data-tweak-id]") as HTMLElement | null;
    if (tagged?.dataset.tweakId) {
      const id = tagged.dataset.tweakId;
      // If parent is flex/grid: skip translate drag → reorder drag (always-on) handles movement
      const parentDisplay = getComputedStyle(tagged.parentElement ?? document.body).display;
      const isFlowChild = ["flex", "grid", "inline-flex", "inline-grid"].includes(parentDisplay);
      if (!isFlowChild) {
        const tw = tweaks[id] ?? {};
        const s = (tw.style ?? {}) as Record<string, string>;
        const tx0 = parseTX(String(s.transform ?? ""));
        const ty0 = parseTY(String(s.transform ?? ""));
        dragRef.current = { id, startMx: e.clientX, startMy: e.clientY, startTx: tx0, startTy: ty0, currentTx: tx0, currentTy: ty0, moved: false };
      }
      // Pre-select visually
      setSelectedId(id);
      editingIdRef.current = null;
      return;
    }

    // Auto-discovery — priority: existing id > hit tagName > container > fallback
    const TEXT_TAGS = new Set(["P","H1","H2","H3","H4","H5","H6","SPAN","A","LI","LABEL","FIGCAPTION","BLOCKQUOTE","HR","BUTTON","STRONG","EM","CODE","PRE","TIME"]);
    const STYLED_SEL = "[style*='background'],[style*='border-radius'],[style*='border-top'],[style*='border-bottom'],[style*='padding']";
    const BLOCK_SEL  = "div, section, article, main, header, footer, nav, aside, figure";

    // 1. If hit is itself a text/inline element → select it directly (don't walk up)
    let candidate: HTMLElement | null = TEXT_TAGS.has(hit.tagName) ? hit : null;

    // 2. Walk up once: nearest styled block container
    if (!candidate) candidate = hit.closest(STYLED_SEL) as HTMLElement | null;

    // 3. Walk up: any block element with class or semantic tag
    if (!candidate) candidate = hit.closest(BLOCK_SEL) as HTMLElement | null;

    // 4. Absolute fallback — select whatever was clicked
    if (!candidate) candidate = hit;

    // Reject if inside the TweakEditor UI itself or is <body>/<html>
    if (!candidate || candidate === document.body || candidate === document.documentElement) {
      const tileSlot = hit.closest("[data-tid]") as HTMLElement | null;
      if (tileSlot?.dataset.tid) {
        window.dispatchEvent(new CustomEvent("tweak:open-modal", {
          detail: { tileId: parseInt(tileSlot.dataset.tid) },
        }));
      }
      setSelectedId(null);
      return;
    }
    if (candidate.dataset?.tweakEditor !== undefined) return;

    const id    = genStableId(candidate);
    const label = inferLabel(candidate);
    candidate.setAttribute("data-tweak-id", id);
    setTweak(id, { label, style: {} });
    setSelectedId(id);
    editingIdRef.current = null;
    dragRef.current = { id, startMx: e.clientX, startMy: e.clientY, startTx: 0, startTy: 0, currentTx: 0, currentTy: 0, moved: false };
  }, [tweaks, setTweak, setSelectedId]);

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
      {/* Click+drag-capture overlay */}
      <div
        ref={overlayRef}
        data-tweak-editor="1"
        onMouseDown={handleOverlayMouseDown}
        onWheel={e => {
          const scroll = document.querySelector("[data-page-scroll]") as HTMLElement | null;
          if (scroll) {
            scroll.scrollTop += e.deltaY;
            scroll.scrollLeft += e.deltaX;
          }
        }}
        style={{
          position: "fixed", inset: 0, zIndex: 99998,
          cursor: reorderMode ? "grab" : "crosshair",
          pointerEvents: "auto",
        }}
      />

      {/* SELECTION HANDLES — label chip + delete button, positioned on the selected element */}
      {selectedId && selRect && (
        <div
          data-tweak-editor="1"
          style={{
            position: "fixed",
            top: selRect.top,
            left: selRect.left,
            width: selRect.width,
            height: selRect.height,
            pointerEvents: "none",
            zIndex: 9996,
            boxSizing: "border-box",
          }}
        >
          {/* Label chip */}
          <div style={{
            position: "absolute", top: -22, left: 0,
            background: rouge, color: "#fff",
            fontSize: 9, fontWeight: 700, letterSpacing: "0.06em",
            padding: "2px 7px", borderRadius: "3px 3px 0 0",
            fontFamily: "'Inter',sans-serif",
            pointerEvents: "none",
            whiteSpace: "nowrap", maxWidth: 180,
            overflow: "hidden", textOverflow: "ellipsis",
          }}>
            {tweaks[selectedId]?.label ?? REGISTRY[selectedId] ?? selectedId}
          </div>
          {/* Delete button */}
          <button
            data-tweak-editor="1"
            onClick={e => {
              e.stopPropagation();
              // If it's a dom-inserted element: remove from DOM + list; otherwise just hide
              const isInserted = domInsertions.some(i => i.id === selectedId);
              if (isInserted) {
                document.querySelector(`[data-tweak-id="${selectedId}"]`)?.remove();
                removeDomInsertion(selectedId);
              } else {
                setTweak(selectedId, { hidden: true, style: {} });
              }
              setSelectedId(null);
            }}
            title="Supprimer l'élément"
            style={{
              position: "absolute", top: -12, right: -12,
              width: 24, height: 24, borderRadius: "50%",
              background: rouge, border: "2px solid #fff",
              color: "#fff", cursor: "pointer",
              fontSize: 11, fontWeight: 700,
              display: "flex", alignItems: "center", justifyContent: "center",
              pointerEvents: "auto",
              fontFamily: "'Inter',sans-serif", lineHeight: 1,
              boxShadow: "0 2px 8px rgba(0,0,0,0.5)",
              zIndex: 9997,
            }}
          >✕</button>
        </div>
      )}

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
        <TopBtn onClick={() => { setEditMode(false); setReorderMode(false); }}>✕</TopBtn>
        <TopBtn active={showLayers} onClick={() => setShowLayers(v => !v)}>≡ Calques</TopBtn>
        <TopBtn
          active={reorderMode}
          onClick={() => setReorderMode(v => !v)}
        >⠿ Réorganiser</TopBtn>

        {/* Insert menu */}
        <div style={{ position: "relative" }}>
          <TopBtn active={insertMenu} onClick={() => setInsertMenu(v => !v)}>+ Insérer</TopBtn>
          {insertMenu && (
            <div
              data-tweak-editor="1"
              style={{
                position: "absolute", top: "calc(100% + 6px)", left: 0,
                background: "#fff", border: "1px solid rgba(0,0,0,0.12)",
                borderRadius: 10, boxShadow: "0 8px 32px rgba(0,0,0,0.18)",
                padding: "6px", zIndex: 10001,
                display: "flex", flexDirection: "column", gap: 2, minWidth: 230,
              }}
            >
              {/* Section — groupement visuel */}
              <div style={{ padding: "4px 10px 2px", fontSize: 9, fontWeight: 700, letterSpacing: "0.1em",
                textTransform: "uppercase", color: muted, fontFamily: "'Inter',sans-serif" }}>Sections</div>

              {/* 5 section presets — avec valeurs auto-layout explicites */}
              {([
                {
                  label: "↓ Colonne centrée",
                  hint: "flex · col · align:center · gap:48px · p:80px 32px",
                  tag: "section", html: "<p>Contenu de la section</p>",
                  style: { display: "flex", flexDirection: "column", alignItems: "center",
                    justifyContent: "flex-start", gap: "48px",
                    padding: "80px 32px", width: "100%", boxSizing: "border-box" } as CSSProperties,
                },
                {
                  label: "→ Ligne (flex row)",
                  hint: "flex · row · align:center · gap:32px · p:48px 32px",
                  tag: "section", html: "<div>Bloc 1</div><div>Bloc 2</div>",
                  style: { display: "flex", flexDirection: "row", alignItems: "center",
                    justifyContent: "flex-start", gap: "32px",
                    padding: "48px 32px", width: "100%", boxSizing: "border-box" } as CSSProperties,
                },
                {
                  label: "▦ Grille 2 colonnes",
                  hint: "grid · 1fr 1fr · gap:32px · p:48px 32px",
                  tag: "section", html: "<div>Bloc A</div><div>Bloc B</div>",
                  style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "32px",
                    padding: "48px 32px", width: "100%", boxSizing: "border-box" } as CSSProperties,
                },
                {
                  label: "▦ Grille 3 colonnes",
                  hint: "grid · 1fr 1fr 1fr · gap:24px · p:48px 32px",
                  tag: "section", html: "<div>Carte 1</div><div>Carte 2</div><div>Carte 3</div>",
                  style: { display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "24px",
                    padding: "48px 32px", width: "100%", boxSizing: "border-box" } as CSSProperties,
                },
                {
                  label: "⇆ Image + Texte",
                  hint: "grid · 1fr 2fr · gap:48px · p:64px 32px",
                  tag: "section", html: "<div>Image</div><div>Texte</div>",
                  style: { display: "grid", gridTemplateColumns: "1fr 2fr", gap: "48px",
                    padding: "64px 32px", width: "100%", boxSizing: "border-box" } as CSSProperties,
                },
              ] as { label: string; hint: string; tag: string; html: string; style: CSSProperties }[]).map(opt => (
                <button
                  key={opt.label}
                  onClick={() => {
                    const targetId = selectedId ?? undefined;
                    if (!targetId) { setInsertMenu(false); return; }
                    const id = `ins-${opt.tag}-${Date.now()}`;
                    addDomInsertion({ id, tag: opt.tag, html: opt.html, before: targetId });
                    setTweak(id, { label: opt.label, style: opt.style });
                    setSelectedId(id);
                    setInsertMenu(false);
                  }}
                  style={{
                    background: "none", border: "none", borderRadius: 7,
                    padding: "7px 10px", textAlign: "left", cursor: "pointer",
                    display: "flex", flexDirection: "column", gap: 2, width: "100%",
                  }}
                  onMouseEnter={e => (e.currentTarget.style.background = "rgba(0,0,0,0.05)")}
                  onMouseLeave={e => (e.currentTarget.style.background = "none")}
                >
                  <span style={{ fontSize: 12, color: ink, fontFamily: "'Inter',sans-serif", fontWeight: 500 }}>{opt.label}</span>
                  <span style={{ fontSize: 9, color: muted, fontFamily: "'Inter',sans-serif" }}>{opt.hint}</span>
                </button>
              ))}

              {/* Éléments inline */}
              <div style={{ height: 1, background: "rgba(0,0,0,0.07)", margin: "4px 0" }} />
              <div style={{ padding: "4px 10px 2px", fontSize: 9, fontWeight: 700, letterSpacing: "0.1em",
                textTransform: "uppercase", color: muted, fontFamily: "'Inter',sans-serif" }}>Éléments</div>

              {([
                { label: "H2 — Titre section",  tag: "h2",  html: "Nouveau titre",      style: { fontFamily: "'Clash Display', sans-serif", fontWeight: "700", fontSize: "32px", letterSpacing: "-0.02em", color: "#171717", lineHeight: "1.1" } as CSSProperties },
                { label: "H3 — Sous-titre",      tag: "h3",  html: "Sous-titre",         style: { fontFamily: "'Clash Display', sans-serif", fontWeight: "600", fontSize: "22px", color: "#171717" } as CSSProperties },
                { label: "P — Paragraphe",       tag: "p",   html: "Nouveau paragraphe", style: { fontFamily: "'Inter', sans-serif", fontSize: "16px", lineHeight: "1.6", color: "#171717" } as CSSProperties },
                { label: "— Séparateur hr",      tag: "hr",  html: "",                   style: { border: "none", borderTop: "1px solid rgba(0,0,0,0.1)", margin: "16px 0", width: "100%" } as CSSProperties },
                { label: "▭ Bloc conteneur",     tag: "div", html: "Contenu",            style: { padding: "24px", background: "#f5f5f5", borderRadius: "12px" } as CSSProperties },
              ] as { label: string; tag: string; html: string; style: CSSProperties }[]).map(opt => (
                <button
                  key={opt.label}
                  onClick={() => {
                    const targetId = selectedId ?? undefined;
                    if (!targetId) { setInsertMenu(false); return; }
                    const id = `ins-${opt.tag}-${Date.now()}`;
                    addDomInsertion({ id, tag: opt.tag, html: opt.html, before: targetId });
                    setTweak(id, { label: opt.label, style: opt.style });
                    setSelectedId(id);
                    setInsertMenu(false);
                  }}
                  style={{
                    background: "none", border: "none", borderRadius: 7,
                    padding: "6px 10px", textAlign: "left", cursor: "pointer",
                    fontSize: 12, color: ink, fontFamily: "'Inter',sans-serif", width: "100%",
                  }}
                  onMouseEnter={e => (e.currentTarget.style.background = "rgba(0,0,0,0.05)")}
                  onMouseLeave={e => (e.currentTarget.style.background = "none")}
                >
                  {opt.label}
                </button>
              ))}

              {!selectedId && (
                <p style={{ fontSize: 10, color: rouge, padding: "6px 10px", margin: 0, fontFamily: "'Inter',sans-serif" }}>
                  ⚠ Sélectionne d'abord un élément de la page
                </p>
              )}
            </div>
          )}
        </div>

        {/* Zoom controls */}
        <div style={{ display: "flex", alignItems: "center", gap: 1, background: "rgba(0,0,0,0.05)", border: panelBd, borderRadius: 7, padding: "2px 2px" }}>
          <button onClick={() => setZoom(z => Math.max(0.1, parseFloat((z - 0.25).toFixed(2))))}
            style={{ background: "none", border: "none", cursor: "pointer", color: ink, fontSize: 14, lineHeight: 1, padding: "1px 7px", fontFamily: "'Inter',sans-serif" }}>−</button>
          <button onClick={() => setZoom(1)}
            title="100%"
            style={{ background: "none", border: "none", cursor: "pointer", color: ink, fontSize: 11, fontWeight: 600, minWidth: 38, textAlign: "center", fontFamily: "'Inter',sans-serif", padding: "2px 2px" }}>
            {Math.round(zoom * 100)}%
          </button>
          <button onClick={() => setZoom(z => Math.min(2, parseFloat((z + 0.25).toFixed(2))))}
            style={{ background: "none", border: "none", cursor: "pointer", color: ink, fontSize: 14, lineHeight: 1, padding: "1px 7px", fontFamily: "'Inter',sans-serif" }}>+</button>
          <span style={{ width: 1, background: "rgba(0,0,0,0.1)", margin: "2px 1px", alignSelf: "stretch" }} />
          <button
            title="Ajuster à l'écran"
            onClick={() => {
              const pageRoot  = document.querySelector("[data-page-root]")   as HTMLElement | null;
              const scrollCon = document.querySelector("[data-page-scroll]") as HTMLElement | null;
              if (!pageRoot || !scrollCon) return;
              const contentH = pageRoot.scrollHeight;
              const vh       = scrollCon.clientHeight;
              if (contentH > 0) {
                setZoom(Math.max(0.1, Math.min(1, vh / contentH)));
                scrollCon.scrollTop = 0;
              }
            }}
            style={{ background: "none", border: "none", cursor: "pointer", color: muted, fontSize: 11, padding: "1px 6px", fontFamily: "'Inter',sans-serif", lineHeight: 1 }}
          >⤢</button>
        </div>

        <span style={{ fontSize: 11, color: selectedId ? ink : muted, fontWeight: 500,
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
            background: dirty ? rouge : "rgba(0,0,0,0.05)",
            border: `1px solid ${dirty ? rouge : "rgba(0,0,0,0.1)"}`,
            borderRadius: 6, color: dirty ? "#fff" : muted, fontSize: 12, padding: "4px 12px",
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
          <div style={{ flex: 1, overflowY: "auto" }}>

            {/* ── Design System ───────────────────── */}
            <SectionHeader>Design System</SectionHeader>
            <div style={{ padding: "8px 12px", display: "flex", flexDirection: "column", gap: 6 }}>
              {[
                { label: "Accent",    varName: "--color-accent",  fallback: "#C43D20" },
                { label: "Texte",     varName: "--color-label",   fallback: "#000000" },
                { label: "Fond",      varName: "--color-bg-primary", fallback: "#FFFFFF" },
              ].map(({ label, varName, fallback }) => {
                const current = cssVars[varName] ?? fallback;
                return (
                  <div key={varName} style={{ display: "flex", alignItems: "center", gap: 7 }}>
                    <input
                      type="color"
                      value={toHex(current)}
                      onChange={e => setCssVar(varName, e.target.value)}
                      style={{ width: 24, height: 24, padding: 0, border: "2px solid rgba(0,0,0,0.12)", borderRadius: 5, cursor: "pointer", flexShrink: 0 }}
                    />
                    <input
                      type="text"
                      value={cssVars[varName] ?? fallback}
                      onChange={e => setCssVar(varName, e.target.value)}
                      style={{ ...inputBase, flex: 1, fontSize: 11, padding: "3px 7px" }}
                      placeholder={fallback}
                    />
                    <span style={{ fontSize: 10, color: muted, minWidth: 36, textAlign: "right" }}>{label}</span>
                  </div>
                );
              })}
            </div>

            {/* ── Icônes ──────────────────────────── */}
            <SectionHeader>Icônes</SectionHeader>
            <div style={{ padding: "8px 10px 4px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 4 }}>
                {ICONS.map(icon => {
                  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${icon.d}"/></svg>`;
                  return (
                    <button
                      key={icon.name}
                      title={icon.name}
                      onClick={() => addAddition({
                        id: `icon-${Date.now()}`,
                        type: "text",
                        html: svg,
                        style: {
                          position: "fixed",
                          top: 120, left: showLayers ? 250 : 50,
                          color: "#171717",
                          width: 40, height: 40,
                          display: "flex", alignItems: "center", justifyContent: "center",
                          zIndex: 100,
                        },
                      })}
                      style={{
                        background: "#fff", border: "1px solid rgba(0,0,0,0.08)",
                        borderRadius: 6, padding: 5, cursor: "pointer",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        color: subtle,
                      }}
                      onMouseEnter={e => { e.currentTarget.style.borderColor = rouge; e.currentTarget.style.color = rouge; }}
                      onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(0,0,0,0.08)"; e.currentTarget.style.color = subtle; }}
                      dangerouslySetInnerHTML={{ __html: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${icon.d}"/></svg>` }}
                    />
                  );
                })}
              </div>
            </div>

            {/* ── Insérer ─────────────────────────── */}
            <SectionHeader>Insérer</SectionHeader>
            <div style={{ padding: "8px 10px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 5 }}>
              {COMPONENT_TEMPLATES.map(tpl => (
                <button
                  key={tpl.label}
                  onClick={() => addAddition({
                    id: `text-${Date.now()}`,
                    type: "text",
                    html: tpl.html,
                    style: {
                      position: "fixed",
                      top: 120, left: showLayers ? 260 : 60,
                      zIndex: 100,
                      ...tpl.style,
                    },
                  })}
                  style={{
                    display: "flex", alignItems: "center", gap: 6,
                    background: "#fff",
                    border: "1px solid rgba(0,0,0,0.1)",
                    borderRadius: 7, padding: "6px 8px",
                    cursor: "pointer", textAlign: "left",
                    fontFamily: "'Inter',sans-serif",
                    transition: "border-color .15s",
                  }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = rouge; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(0,0,0,0.1)"; }}
                >
                  <span style={{
                    width: 22, height: 22, borderRadius: 5,
                    background: "rgba(196,61,32,0.08)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 9, fontWeight: 700, color: rouge,
                    fontFamily: "'Inter',sans-serif", flexShrink: 0,
                  }}>{tpl.icon}</span>
                  <span style={{ fontSize: 10, color: subtle, fontWeight: 500, lineHeight: 1.2 }}>{tpl.label}</span>
                </button>
              ))}
            </div>

            {/* ── Pages ───────────────────────────── */}
            <SectionHeader>Pages</SectionHeader>
            <PageTree
              pages={PAGE_REGISTRY}
              tweaks={tweaks}
              selectedId={selectedId}
              pathname={pathname}
              editingIdRef={editingIdRef}
              onSelect={(id) => { setSelectedId(id); editingIdRef.current = null; }}
              onNavigate={(path) => router.push(path)}
              onToggleHide={(id) => setTweak(id, { hidden: !tweaks[id]?.hidden, style: {} })}
            />

            {/* ── Découverts (auto-clicked) ────────── */}
            {Object.entries(tweaks).some(([id]) => !REGISTRY[id]) && (
              <>
                <SectionHeader>Découverts</SectionHeader>
                {Object.entries(tweaks)
                  .filter(([id]) => !REGISTRY[id])
                  .map(([id, tw]) => (
                    <LayerItem
                      key={id} id={id} label={tw.label ?? id}
                      active={selectedId === id}
                      modified
                      hidden={tw.hidden}
                      depth={1}
                      onClick={() => { setSelectedId(id); editingIdRef.current = null; }}
                      onToggleHide={() => setTweak(id, { hidden: !tw.hidden, style: {} })}
                    />
                  ))
                }
              </>
            )}

          </div>

          {/* Ajouter image / forme */}
          <div style={{ padding: "10px 12px", borderTop: panelBd, flexShrink: 0 }}>
            <p style={{ fontSize: 9, fontWeight: 700, letterSpacing: "0.1em",
              textTransform: "uppercase", color: muted, margin: "0 0 8px" }}>Médias</p>
            <div style={{ display: "flex", gap: 6 }}>
              <AddBtn onClick={() => addAddition({
                id: `img-${Date.now()}`, type: "image", src: "",
                style: { position: "fixed", top: 120, left: showLayers ? 260 : 60, width: 200, height: 140, objectFit: "cover", borderRadius: 8, zIndex: 100 },
              })}>🖼 Image</AddBtn>
              <AddBtn onClick={() => addAddition({
                id: `shape-${Date.now()}`, type: "shape",
                style: { position: "fixed", top: 140, left: showLayers ? 270 : 70, width: 100, height: 100, background: rouge, borderRadius: 8, zIndex: 100 },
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
          onAddTitle={() => {
            const id = `ins-h2-${Date.now()}`;
            addDomInsertion({ id, tag: "h2", html: "Nouveau titre", before: selectedId });
            setTweak(id, {
              label: 'H2 "Nouveau titre"',
              style: {
                fontFamily: "'Clash Display', sans-serif",
                fontWeight: "700",
                fontSize: "32px",
                letterSpacing: "-0.02em",
                color: "#171717",
                lineHeight: "1.1",
                marginBottom: "8px",
              },
            });
            setSelectedId(id);
          }}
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
function PropertiesPanel({ id, label, tweak, isReactManaged, editingIdRef, onUpdate, onReset, onHide, onAddTitle }: {
  id: string;
  label: string;
  tweak: { text?: string; style?: CSSProperties; hidden?: boolean };
  isReactManaged: boolean;
  editingIdRef: React.MutableRefObject<string | null>;
  onUpdate(p: { text?: string; style?: CSSProperties; hidden?: boolean; label?: string }): void;
  onReset(): void;
  onHide(): void;
  onAddTitle(): void;
}) {
  const s = (tweak.style ?? {}) as Record<string, string | number | undefined>;
  const tx = parseTX(String(s.transform ?? ""));
  const ty = parseTY(String(s.transform ?? ""));

  /* ── Computed styles — read on mount + after every style change ── */
  const [comp, setComp] = useState<Record<string, string>>({});

  const rereadComp = useCallback((el?: HTMLElement | null) => {
    const target = el ?? (document.querySelector(`[data-tweak-id="${id}"]`) as HTMLElement | null);
    if (!target) { setComp({}); return; }
    const cs = window.getComputedStyle(target);
    const round = (v: string) => v.replace(/(\d+\.\d{3,})/g, m => String(Math.round(Number(m) * 100) / 100));
    setComp({
      padding:              round(cs.padding),
      paddingTop:           round(cs.paddingTop),
      paddingRight:         round(cs.paddingRight),
      paddingBottom:        round(cs.paddingBottom),
      paddingLeft:          round(cs.paddingLeft),
      margin:               round(cs.margin),
      gap:                  cs.gap !== "normal" ? cs.gap : "",
      width:                round(cs.width),
      height:               round(cs.height),
      maxWidth:             cs.maxWidth !== "none" ? round(cs.maxWidth) : "",
      minWidth:             cs.minWidth !== "0px" ? round(cs.minWidth) : "",
      borderRadius:         round(cs.borderRadius),
      opacity:              cs.opacity,
      fontSize:             round(cs.fontSize),
      fontWeight:           cs.fontWeight,
      fontFamily:           cs.fontFamily.split(",")[0].replace(/['"]/g, "").trim(),
      color:                toHex(cs.color),
      letterSpacing:        cs.letterSpacing,
      lineHeight:           round(cs.lineHeight),
      textAlign:            cs.textAlign,
      background:           toHex(cs.backgroundColor),
      border:               cs.border !== "0px none rgba(0, 0, 0, 0)" ? cs.border : "",
      borderTop:            cs.borderTop !== "0px none rgba(0, 0, 0, 0)" ? cs.borderTop : "",
      borderBottom:         cs.borderBottom !== "0px none rgba(0, 0, 0, 0)" ? cs.borderBottom : "",
      boxShadow:            cs.boxShadow !== "none" ? cs.boxShadow : "",
      display:              cs.display,
      flexDirection:        cs.flexDirection,
      alignItems:           cs.alignItems,
      justifyContent:       cs.justifyContent,
      overflow:             cs.overflow,
      gridTemplateColumns:  cs.gridTemplateColumns !== "none" ? cs.gridTemplateColumns : "",
    });
  }, [id]);

  useLayoutEffect(() => { rereadComp(); }, [id, rereadComp]);

  /* Extra open/closed state for expandable sections */
  const [fillOpen,    setFillOpen]    = useState(false);
  const [strokeOpen,  setStrokeOpen]  = useState(false);
  const [effectsOpen, setEffectsOpen] = useState(false);

  /* ── Apply style change: DOM direct + state + reread computed ── */
  function set(prop: string, value: string | number) {
    const domEl = document.querySelector(`[data-tweak-id="${id}"]`) as HTMLElement | null;
    if (domEl) {
      const cssProp = prop.replace(/([A-Z])/g, m => "-" + m.toLowerCase());
      if (value) domEl.style.setProperty(cssProp, String(value), "important");
      else        domEl.style.removeProperty(cssProp);
      rereadComp(domEl);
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
    if (domEl) rereadComp(domEl);
    onUpdate({ style: styleUpdate as CSSProperties });
  }

  const initHtml  = tweak.text ?? (isReactManaged ? "" : getCurrentHtml(id));
  const isFlexGrid = String(s.display || comp.display || "").match(/^(flex|grid|inline-flex|inline-grid)$/);
  const isAL      = !!isFlexGrid;
  const curDir    = String(s.flexDirection  || comp.flexDirection  || "column");
  const curAI     = String(s.alignItems     || comp.alignItems     || "flex-start");
  const curJC     = String(s.justifyContent || comp.justifyContent || "flex-start");
  const opaPct    = Math.round(Number(s.opacity ?? comp.opacity ?? 1) * 100);
  const radius    = parsePxNum(String(s.borderRadius ?? comp.borderRadius ?? "")) ?? 0;
  const pt = parsePxNum(String(s.paddingTop    ?? comp.paddingTop    ?? "")) ?? 0;
  const pr = parsePxNum(String(s.paddingRight  ?? comp.paddingRight  ?? "")) ?? 0;
  const pb = parsePxNum(String(s.paddingBottom ?? comp.paddingBottom ?? "")) ?? 0;
  const pl = parsePxNum(String(s.paddingLeft   ?? comp.paddingLeft   ?? "")) ?? 0;

  /* Alignment grid: map CSS values to row/col index */
  const aiRows: Record<string, number> = { "flex-start": 0, "start": 0, "center": 1, "flex-end": 2, "end": 2, "stretch": 1 };
  const jcCols: Record<string, number> = { "flex-start": 0, "start": 0, "center": 1, "flex-end": 2, "end": 2, "space-between": 1, "space-around": 1 };
  const activeRow = aiRows[curAI]  ?? 0;
  const activeCol = jcCols[curJC]  ?? 0;

  /* Shared input style (Figma-like) */
  const fi: CSSProperties = {
    background: "rgba(0,0,0,0.05)", border: "1px solid rgba(0,0,0,0.08)",
    borderRadius: 6, padding: "5px 8px", fontSize: 12, color: ink,
    fontFamily: "'Inter',sans-serif", width: "100%", outline: "none",
    boxSizing: "border-box",
  };
  const niStyle: CSSProperties = { ...fi, textAlign: "center", padding: "5px 4px" };
  const FILL_SWATCHES = [
    { hex: "#ffffff", label: "Blanc" }, { hex: "#f5f5f5", label: "Gris clair" },
    { hex: "#efefef", label: "Gris" }, { hex: "#171717", label: "Noir" },
    { hex: "#C43D20", label: "Accent" }, { hex: "transparent", label: "Transparent" },
  ];

  return (
    <div
      data-tweak-editor="1"
      style={{
        position: "fixed", right: 0, top: 44, bottom: 0, width: 264, zIndex: 9997,
        background: "#fff", borderLeft: "1px solid rgba(0,0,0,0.09)",
        fontFamily: "'Inter',sans-serif", display: "flex", flexDirection: "column", overflow: "hidden",
      }}
    >
      {/* ── HEADER ───────────────────────────────────────────────── */}
      <div style={{ padding: "9px 12px", borderBottom: "1px solid rgba(0,0,0,0.09)",
        display: "flex", alignItems: "center", gap: 6 }}>
        <span style={{ flex: 1, fontSize: 12, fontWeight: 600, color: ink,
          overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
          {label}
        </span>
        <button onClick={() => onAddTitle()}
          title="Insérer un titre H2 avant cet élément" style={iconBtnStyle}>T+</button>
        <button onClick={onHide} title={tweak.hidden ? "Afficher" : "Masquer"}
          style={{ ...iconBtnStyle, color: tweak.hidden ? rouge : muted }}>
          {tweak.hidden ? "🙈" : "👁"}
        </button>
        <button onClick={onReset} title="Réinitialiser" style={iconBtnStyle}>↺</button>
      </div>

      <div style={{ flex: 1, overflowY: "auto", paddingBottom: 32 }}>

        {/* ══ POSITION ══════════════════════════════════════════════ */}
        <FigSec title="Position">
          {/* X Y */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, marginBottom: 8 }}>
            {[{ label: "X", val: tx, onChange: (v: number) => set("transform", buildTransform(v, ty)) },
              { label: "Y", val: ty, onChange: (v: number) => set("transform", buildTransform(tx, v)) }
            ].map(f => (
              <div key={f.label}>
                <div style={{ fontSize: 10, color: muted, marginBottom: 3 }}>{f.label}</div>
                <input type="number" style={niStyle} value={f.val}
                  onChange={e => f.onChange(Number(e.target.value))} />
              </div>
            ))}
          </div>
          {/* Largeur / Hauteur */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, marginBottom: 8 }}>
            {[{ label: "L", prop: "width", cur: comp.width }, { label: "H", prop: "height", cur: comp.height }].map(f => (
              <div key={f.prop}>
                <div style={{ fontSize: 10, color: muted, marginBottom: 3 }}>{f.label}</div>
                <div style={{ display: "flex", gap: 3 }}>
                  <input type="text" style={{ ...fi, flex: 1, textAlign: "center", padding: "5px 4px" }}
                    value={String(s[f.prop] ?? "")} placeholder={parsePxNum(f.cur) != null ? String(parsePxNum(f.cur)) : "auto"}
                    onChange={e => set(f.prop, e.target.value)} />
                  <select style={{ ...fi, width: "auto", padding: "5px 2px", fontSize: 10 }}
                    value={String(s[f.prop] ?? "")}
                    onChange={e => set(f.prop, e.target.value)}>
                    <option value="">—</option>
                    <option value="100%">Fill</option>
                    <option value="fit-content">Hug</option>
                  </select>
                </div>
              </div>
            ))}
          </div>
          {/* Max-W */}
          <div>
            <div style={{ fontSize: 10, color: muted, marginBottom: 3 }}>Max-W</div>
            <input type="text" style={fi} value={String(s.maxWidth ?? "")} placeholder={comp.maxWidth || "none"}
              onChange={e => set("maxWidth", e.target.value)} />
          </div>
        </FigSec>

        {/* ══ AUTO LAYOUT ═══════════════════════════════════════════ */}
        <FigSec title="Auto layout" action={
          <button
            onClick={() => {
              if (isAL) setMulti({ display: "", flexDirection: "", gap: "", alignItems: "", justifyContent: "", flexWrap: "" });
              else       setMulti({ display: "flex", flexDirection: "column", gap: "16px", alignItems: "stretch", justifyContent: "flex-start" });
            }}
            style={{ background: isAL ? "rgba(13,153,255,0.1)" : "rgba(0,0,0,0.05)",
              border: `1px solid ${isAL ? "#0d99ff" : "rgba(0,0,0,0.1)"}`,
              color: isAL ? "#0d99ff" : muted, fontSize: 10, fontWeight: 700,
              borderRadius: 5, padding: "2px 9px", cursor: "pointer", fontFamily: "'Inter',sans-serif" }}
          >{isAL ? "✓" : "+"}</button>
        }>
          {/* Flow direction icons */}
          <div style={{ display: "flex", gap: 4, marginBottom: 8 }}>
            {([
              { dir: "column",         icon: <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="2" y="2" width="12" height="5" rx="1.5" fill="currentColor" opacity=".7"/><rect x="2" y="9" width="12" height="5" rx="1.5" fill="currentColor" opacity=".7"/></svg> },
              { dir: "row",            icon: <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="2" y="2" width="5" height="12" rx="1.5" fill="currentColor" opacity=".7"/><rect x="9" y="2" width="5" height="12" rx="1.5" fill="currentColor" opacity=".7"/></svg> },
              { dir: "column-reverse", icon: <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="2" y="9" width="12" height="5" rx="1.5" fill="currentColor" opacity=".7"/><rect x="2" y="2" width="12" height="5" rx="1.5" fill="currentColor" opacity=".3"/><path d="M8 11.5L6 9.5h4L8 11.5z" fill="currentColor"/></svg> },
              { dir: "row-reverse",    icon: <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="9" y="2" width="5" height="12" rx="1.5" fill="currentColor" opacity=".7"/><rect x="2" y="2" width="5" height="12" rx="1.5" fill="currentColor" opacity=".3"/><path d="M11.5 8L9.5 6v4L11.5 8z" fill="currentColor"/></svg> },
            ] as { dir: string; icon: React.ReactNode }[]).map(f => (
              <button key={f.dir} onClick={() => setMulti({ display: "flex", flexDirection: f.dir })}
                title={f.dir}
                style={{ width: 28, height: 28, display: "flex", alignItems: "center", justifyContent: "center",
                  background: curDir === f.dir ? "rgba(13,153,255,0.12)" : "rgba(0,0,0,0.04)",
                  border: `1px solid ${curDir === f.dir ? "#0d99ff" : "rgba(0,0,0,0.1)"}`,
                  borderRadius: 6, cursor: "pointer", color: curDir === f.dir ? "#0d99ff" : ink, padding: 0 }}>
                {f.icon}
              </button>
            ))}
            {/* Grid preset */}
            <button onClick={() => setMulti({ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" })}
              title="Grid 2 colonnes"
              style={{ width: 28, height: 28, display: "flex", alignItems: "center", justifyContent: "center",
                background: String(s.display || comp.display || "").startsWith("grid") ? "rgba(13,153,255,0.12)" : "rgba(0,0,0,0.04)",
                border: `1px solid ${String(s.display || comp.display || "").startsWith("grid") ? "#0d99ff" : "rgba(0,0,0,0.1)"}`,
                borderRadius: 6, cursor: "pointer", color: String(s.display || comp.display || "").startsWith("grid") ? "#0d99ff" : ink, padding: 0 }}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <rect x="2" y="2" width="5" height="5" rx="1" fill="currentColor" opacity=".7"/>
                <rect x="9" y="2" width="5" height="5" rx="1" fill="currentColor" opacity=".7"/>
                <rect x="2" y="9" width="5" height="5" rx="1" fill="currentColor" opacity=".7"/>
                <rect x="9" y="9" width="5" height="5" rx="1" fill="currentColor" opacity=".7"/>
              </svg>
            </button>
          </div>

          {/* Alignment grid + Gap (only for flex) */}
          {isAL && !String(s.display || comp.display || "").startsWith("grid") && (
            <div style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: 10, marginBottom: 8 }}>
              {/* 9-point alignment grid */}
              <div>
                <div style={{ fontSize: 10, color: muted, marginBottom: 4 }}>Alignment</div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 18px)", gridTemplateRows: "repeat(3, 18px)", gap: 3 }}>
                  {[0, 1, 2].flatMap(row => [0, 1, 2].map(col => {
                    const aiVals  = ["flex-start", "center", "flex-end"];
                    const jcVals  = ["flex-start", "center", "flex-end"];
                    const active  = row === activeRow && col === activeCol;
                    return (
                      <button key={`${row}-${col}`}
                        onClick={() => setMulti({ alignItems: aiVals[row], justifyContent: jcVals[col] })}
                        style={{ width: 18, height: 18, borderRadius: 4, padding: 0, border: "none",
                          background: "rgba(0,0,0,0.05)", cursor: "pointer",
                          display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <div style={{ width: 8, height: 8, borderRadius: "50%",
                          background: active ? "#0d99ff" : "rgba(0,0,0,0.25)" }} />
                      </button>
                    );
                  }))}
                </div>
              </div>
              {/* Gap */}
              <div>
                <div style={{ fontSize: 10, color: muted, marginBottom: 4 }}>Gap</div>
                <input type="number" min={0} max={200} style={niStyle}
                  value={parsePxNum(String(s.gap ?? comp.gap ?? "")) ?? 0}
                  onChange={e => set("gap", e.target.value + "px")} />
              </div>
            </div>
          )}

          {/* Grid columns */}
          {String(s.display || comp.display || "").startsWith("grid") && (
            <div style={{ marginBottom: 8 }}>
              <div style={{ fontSize: 10, color: muted, marginBottom: 4 }}>Colonnes</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
                <input type="text" style={fi}
                  value={String(s.gridTemplateColumns ?? "")}
                  placeholder={comp.gridTemplateColumns || "1fr 1fr"}
                  onChange={e => set("gridTemplateColumns", e.target.value)} />
                <div>
                  <div style={{ fontSize: 9, color: muted, marginBottom: 2 }}>Gap</div>
                  <input type="number" min={0} max={200} style={niStyle}
                    value={parsePxNum(String(s.gap ?? comp.gap ?? "")) ?? 0}
                    onChange={e => set("gap", e.target.value + "px")} />
                </div>
              </div>
            </div>
          )}

          {/* Padding 4 fields */}
          <div style={{ marginBottom: 8 }}>
            <div style={{ fontSize: 10, color: muted, marginBottom: 4 }}>Padding</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 4 }}>
              {[
                { label: "↑", val: pt, onChange: (v: number) => set("paddingTop", v + "px") },
                { label: "→", val: pr, onChange: (v: number) => set("paddingRight", v + "px") },
                { label: "↓", val: pb, onChange: (v: number) => set("paddingBottom", v + "px") },
                { label: "←", val: pl, onChange: (v: number) => set("paddingLeft", v + "px") },
              ].map(f => (
                <div key={f.label} style={{ display: "flex", alignItems: "center", gap: 4,
                  background: "rgba(0,0,0,0.04)", borderRadius: 6, padding: "4px 8px" }}>
                  <span style={{ fontSize: 10, color: muted, minWidth: 10 }}>{f.label}</span>
                  <input type="number" min={0} max={200}
                    value={f.val}
                    onChange={e => f.onChange(Number(e.target.value))}
                    style={{ background: "none", border: "none", outline: "none", fontSize: 12,
                      color: ink, fontFamily: "'Inter',sans-serif", width: "100%", textAlign: "center" }} />
                </div>
              ))}
            </div>
          </div>

          {/* Clip content */}
          <label style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 11,
            color: muted, cursor: "pointer", userSelect: "none" }}>
            <input type="checkbox" checked={(s.overflow ?? comp.overflow) === "hidden"}
              onChange={e => set("overflow", e.target.checked ? "hidden" : "")}
              style={{ accentColor: "#0d99ff", width: 13, height: 13 }} />
            Clip content
          </label>
        </FigSec>

        {/* ══ APPEARANCE ════════════════════════════════════════════ */}
        <FigSec title="Appearance" action={
          (comp.border || comp.borderBottom || comp.borderTop) ? (
            <button
              onClick={() => setMulti({ border: "none", borderTop: "none", borderBottom: "none", borderLeft: "none", borderRight: "none" })}
              title="Supprimer le séparateur (mise à none de toutes les bordures)"
              style={{ background: "rgba(196,61,32,0.08)", border: `1px solid ${rouge}`, borderRadius: 5,
                color: rouge, fontSize: 9, fontWeight: 700, padding: "2px 7px", cursor: "pointer",
                fontFamily: "'Inter',sans-serif", letterSpacing: "0.04em", whiteSpace: "nowrap" }}>
              ✕ sep.
            </button>
          ) : undefined
        }>
          {/* Opacity + Corner radius */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, marginBottom: 10 }}>
            <div>
              <div style={{ fontSize: 10, color: muted, marginBottom: 4 }}>Opacity</div>
              <div style={{ display: "flex", alignItems: "center", gap: 3 }}>
                <input type="number" min={0} max={100} style={{ ...niStyle, flex: 1 }}
                  value={opaPct}
                  onChange={e => set("opacity", String(Number(e.target.value) / 100))} />
                <span style={{ fontSize: 11, color: muted }}>%</span>
              </div>
            </div>
            <div>
              <div style={{ fontSize: 10, color: muted, marginBottom: 4 }}>Corner radius</div>
              <input type="number" min={0} max={200} style={niStyle}
                value={radius}
                onChange={e => set("borderRadius", e.target.value + "px")} />
            </div>
          </div>

          {/* Fill */}
          <ExpandRow label="Fill" open={fillOpen}
            onToggle={() => setFillOpen(o => !o)}
            onAdd={() => { setFillOpen(true); if (!s.background) set("background", "#ffffff"); }}>
            {fillOpen && (
              <div style={{ marginTop: 6 }}>
                <div style={{ display: "flex", gap: 3, marginBottom: 6 }}>
                  {FILL_SWATCHES.map(c => (
                    <button key={c.hex} title={c.label} onClick={() => set("background", c.hex)}
                      style={{ width: 22, height: 22, borderRadius: 4, flexShrink: 0, cursor: "pointer",
                        background: c.hex === "transparent" ? "repeating-conic-gradient(#ccc 0% 25%,#fff 0% 50%) 0 0/8px 8px" : c.hex,
                        border: `2px solid ${(s.background || comp.background) === c.hex ? rouge : "rgba(0,0,0,0.12)"}` }} />
                  ))}
                </div>
                <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                  <input type="color"
                    value={toHex(String(s.background || comp.background || "#ffffff"))}
                    onChange={e => set("background", e.target.value)}
                    style={{ width: 28, height: 28, padding: 0, border: "none", borderRadius: 4, cursor: "pointer", flexShrink: 0 }} />
                  <input type="text" style={{ ...fi, flex: 1 }}
                    value={String(s.background ?? "")} placeholder={comp.background || "transparent"}
                    onChange={e => set("background", e.target.value)} />
                </div>
              </div>
            )}
          </ExpandRow>

          {/* Stroke */}
          <ExpandRow label="Stroke" open={strokeOpen}
            onToggle={() => setStrokeOpen(o => !o)}
            onAdd={() => { setStrokeOpen(true); if (!s.border) set("border", "1px solid #e2e8f0"); }}>
            {strokeOpen && (
              <div style={{ marginTop: 6, display: "flex", flexDirection: "column", gap: 6 }}>
                <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                  <input type="color"
                    value={toHex(String(String(s.border ?? "").match(/#[0-9a-f]{3,6}/i)?.[0] || "#e2e8f0"))}
                    onChange={e => { const cur = String(s.border ?? "1px solid #e2e8f0"); set("border", cur.replace(/#[0-9a-f]{3,6}/i, e.target.value) || `1px solid ${e.target.value}`); }}
                    style={{ width: 28, height: 28, padding: 0, border: "none", borderRadius: 4, cursor: "pointer", flexShrink: 0 }} />
                  <input type="text" style={{ ...fi, flex: 1 }}
                    value={String(s.border ?? "")} placeholder={comp.border || "1px solid #e2e8f0"}
                    onChange={e => set("border", e.target.value)} />
                </div>
                <button onClick={() => setMulti({ border: "none", borderTop: "none", borderBottom: "none", borderLeft: "none", borderRight: "none" })}
                  style={{ background: "rgba(196,61,32,0.08)", border: `1px solid ${rouge}`, borderRadius: 5,
                    color: rouge, fontSize: 10, fontWeight: 600, padding: "4px 8px", cursor: "pointer",
                    fontFamily: "'Inter',sans-serif", width: "100%" }}>
                  ✕ Supprimer séparateur
                </button>
              </div>
            )}
          </ExpandRow>

          {/* Effects */}
          <ExpandRow label="Effects" open={effectsOpen}
            onToggle={() => setEffectsOpen(o => !o)}
            onAdd={() => { setEffectsOpen(true); if (!s.boxShadow) set("boxShadow", "0 4px 14px rgba(0,0,0,0.1)"); }}>
            {effectsOpen && (
              <div style={{ marginTop: 6 }}>
                <input type="text" style={fi}
                  value={String(s.boxShadow ?? "")} placeholder={comp.boxShadow || "0 4px 14px rgba(0,0,0,0.1)"}
                  onChange={e => set("boxShadow", e.target.value)} />
              </div>
            )}
          </ExpandRow>
        </FigSec>

        {/* ══ CONTENU ═══════════════════════════════════════════════ */}
        <FigSec title="Contenu">
          <RichTextEditor
            id={id}
            initialHtml={initHtml}
            editingIdRef={editingIdRef}
            onChange={html => onUpdate({ text: html })}
          />
        </FigSec>

        {/* ══ TYPOGRAPHIE ═══════════════════════════════════════════ */}
        <FigSec title="Typographie">
          {/* Font family */}
          <div style={{ display: "flex", flexDirection: "column", gap: 3, marginBottom: 8 }}>
            {DS_FONTS.map(f => (
              <button key={f.value} onClick={() => set("fontFamily", f.value)}
                style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between",
                  background: s.fontFamily === f.value ? "rgba(196,61,32,0.08)" : "rgba(0,0,0,0.03)",
                  border: `1px solid ${s.fontFamily === f.value ? rouge : "rgba(0,0,0,0.08)"}`,
                  borderRadius: 6, padding: "5px 10px", cursor: "pointer", textAlign: "left", width: "100%" }}>
                <span style={{ fontFamily: f.value, fontWeight: f.weight as "400"|"700", fontSize: 13, color: ink }}>{f.label}</span>
                <span style={{ fontSize: 9, color: muted, fontFamily: "'Inter',sans-serif" }}>{f.hint}</span>
              </button>
            ))}
          </div>
          {/* Size + Weight */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, marginBottom: 8 }}>
            <div>
              <div style={{ fontSize: 10, color: muted, marginBottom: 4 }}>Taille</div>
              <FontSizeControl value={String(s.fontSize ?? "")} onChange={v => set("fontSize", v)} fallback={comp.fontSize} />
            </div>
            <div>
              <div style={{ fontSize: 10, color: muted, marginBottom: 4 }}>Graisse</div>
              <select style={{ ...fi, cursor: "pointer" }} value={String(s.fontWeight ?? "")}
                onChange={e => set("fontWeight", e.target.value)}>
                <option value="">— {comp.fontWeight || "400"}</option>
                {[400, 500, 600, 700, 800, 900].map(w => <option key={w} value={w}>{w}</option>)}
              </select>
            </div>
          </div>
          {/* Color */}
          <div style={{ marginBottom: 8 }}>
            <div style={{ fontSize: 10, color: muted, marginBottom: 4 }}>Couleur</div>
            <div style={{ display: "flex", gap: 4, marginBottom: 5 }}>
              {DS_COLORS.map(c => (
                <button key={c.hex} title={`${c.label} ${c.hex}`} onClick={() => set("color", c.hex)}
                  style={{ width: 22, height: 22, borderRadius: 4, cursor: "pointer", flexShrink: 0,
                    background: c.hex === "#FFFFFF" ? "#fff" : c.hex,
                    border: `2px solid ${s.color === c.hex ? rouge : "rgba(0,0,0,0.12)"}` }} />
              ))}
            </div>
            <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
              <input type="color"
                value={toHex(String(s.color || comp.color || "#000000"))}
                onChange={e => set("color", e.target.value)}
                style={{ width: 28, height: 28, padding: 0, border: "none", borderRadius: 4, cursor: "pointer", flexShrink: 0 }} />
              <input type="text" style={{ ...fi, flex: 1 }}
                value={String(s.color ?? "")} placeholder={comp.color || "#171717"}
                onChange={e => set("color", e.target.value)} />
            </div>
          </div>
          {/* Text align */}
          <div style={{ display: "flex", gap: 4, marginBottom: 8 }}>
            {(["left", "center", "right"] as const).map(a => (
              <button key={a} onClick={() => set("textAlign", a)}
                style={{ flex: 1, background: (s.textAlign || comp.textAlign) === a ? "rgba(196,61,32,0.1)" : "rgba(0,0,0,0.04)",
                  border: `1px solid ${(s.textAlign || comp.textAlign) === a ? rouge : "rgba(0,0,0,0.1)"}`,
                  borderRadius: 5, color: ink, fontSize: 14, cursor: "pointer", padding: "3px 0" }}>
                {a === "left" ? "⇤" : a === "center" ? "⇔" : "⇥"}
              </button>
            ))}
          </div>
          {/* Tracking + Line-height */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
            <div>
              <div style={{ fontSize: 10, color: muted, marginBottom: 4 }}>Tracking</div>
              <input type="text" style={fi} value={String(s.letterSpacing ?? "")}
                placeholder={comp.letterSpacing || "0em"} onChange={e => set("letterSpacing", e.target.value)} />
            </div>
            <div>
              <div style={{ fontSize: 10, color: muted, marginBottom: 4 }}>Interligne</div>
              <input type="text" style={fi} value={String(s.lineHeight ?? "")}
                placeholder={comp.lineHeight || "1.6"} onChange={e => set("lineHeight", e.target.value)} />
            </div>
          </div>
        </FigSec>

        {/* ══ DÉCALAGE / TRANSFORM ═══════════════════════════════════ */}
        <FigSec title="Décalage">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
            {[{ label: "X", val: tx, onChange: (v: number) => set("transform", buildTransform(v, ty)) },
              { label: "Y", val: ty, onChange: (v: number) => set("transform", buildTransform(tx, v)) }
            ].map(f => (
              <div key={f.label}>
                <div style={{ fontSize: 10, color: muted, marginBottom: 4 }}>{f.label}</div>
                <input type="range" min={-300} max={300} value={f.val}
                  onChange={e => f.onChange(Number(e.target.value))}
                  style={{ width: "100%", accentColor: rouge }} />
                <div style={{ fontSize: 10, color: muted, textAlign: "right" }}>{f.val}px</div>
              </div>
            ))}
          </div>
        </FigSec>

        {/* ══ ESPACEMENT ════════════════════════════════════════════ */}
        <FigSec title="Espacement avancé">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
            {[
              { label: "Marge", prop: "margin",   cur: comp.margin },
              { label: "Max-H", prop: "maxHeight", cur: comp.height },
            ].map(f => (
              <div key={f.prop}>
                <div style={{ fontSize: 10, color: muted, marginBottom: 4 }}>{f.label}</div>
                <input type="text" style={fi} value={String(s[f.prop] ?? "")}
                  placeholder={f.cur || "auto"} onChange={e => set(f.prop, e.target.value)} />
              </div>
            ))}
          </div>
        </FigSec>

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
              background: "#fff",
              border: "1px solid rgba(0,0,0,0.12)",
              borderRadius: 4, color: ink,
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
          background: "#fff",
          border: "1px solid rgba(0,0,0,0.12)",
          borderRadius: 6,
          padding: "8px 10px",
          color: ink,
          fontSize: 12,
          lineHeight: 1.6,
          outline: "none",
          whiteSpace: "pre-wrap",
          wordBreak: "break-word",
          cursor: "text",
        }}
      />
      <p style={{ color: muted, fontSize: 10, marginTop: 4, marginBottom: 0 }}>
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

  if (a.type === "text") {
    return (
      <div
        data-tweak-editor="1"
        style={{ ...wrapStyle }}
        onMouseDown={startDrag}
      >
        <div
          contentEditable={editMode}
          suppressContentEditableWarning
          onBlur={e => {
            if (editMode) onUpdate({ html: e.currentTarget.innerHTML });
          }}
          dangerouslySetInnerHTML={{ __html: a.html ?? "" }}
          style={{ outline: "none", cursor: editMode ? "text" : "default", userSelect: editMode ? "text" : "none" }}
          onMouseDown={e => { if (editMode) e.stopPropagation(); }}
        />
        {editMode && <DeleteBtn onRemove={onRemove} />}
      </div>
    );
  }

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
      <div data-tweak-editor="1" style={{ ...wrapStyle, overflow: "visible", position: "fixed" }} onMouseDown={startDrag}>
        <div style={{ width: "100%", height: "100%", overflow: "hidden", borderRadius: (wrapStyle.borderRadius as number | undefined) ?? 8 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={a.src} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
        </div>
        {editMode && (
          <>
            <DeleteBtn onRemove={onRemove} />
            {(["se", "sw", "ne", "nw"] as const).map(c => (
              <ResizeHandle key={c} corner={c} style={a.style} onUpdate={s => onUpdate({ style: s })} />
            ))}
          </>
        )}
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
      background: active ? "rgba(196,61,32,0.1)" : "rgba(0,0,0,0.05)",
      border: `1px solid ${active ? "rgba(196,61,32,0.4)" : "rgba(0,0,0,0.1)"}`,
      borderRadius: 6, color: active ? rouge : ink,
      fontSize: 12, padding: "4px 10px", cursor: "pointer", fontFamily: "'Inter',sans-serif",
    }}>
      {children}
    </button>
  );
}

function SectionHeader({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ padding: "10px 12px 6px", borderBottom: panelBd, background: "rgba(0,0,0,0.02)" }}>
      <span style={{ fontSize: 9, fontWeight: 700, letterSpacing: "0.12em",
        textTransform: "uppercase", color: muted }}>
        {children}
      </span>
    </div>
  );
}

/* ── Page Tree ────────────────────────────────────────────────────── */
function PageTree({ pages, tweaks, selectedId, pathname, editingIdRef, onSelect, onNavigate, onToggleHide }: {
  pages: typeof PAGE_REGISTRY;
  tweaks: Record<string, { label?: string; hidden?: boolean }>;
  selectedId: string | null;
  pathname: string;
  editingIdRef: React.MutableRefObject<string | null>;
  onSelect(id: string): void;
  onNavigate(path: string): void;
  onToggleHide(id: string): void;
}) {
  const [expanded, setExpanded] = useState<Set<string>>(new Set(["homepage"]));

  function toggle(id: string) {
    setExpanded(prev => {
      const n = new Set(prev);
      if (n.has(id)) n.delete(id); else n.add(id);
      return n;
    });
  }

  return (
    <div>
      {pages.map(page => {
        const isCurrentPage = pathname === page.path || pathname.startsWith(page.path + "/") && page.path !== "/";
        const isExp = expanded.has(page.id);
        const hasElems = page.elements.length > 0;

        return (
          <div key={page.id}>
            {/* Page row */}
            <div style={{
              display: "flex", alignItems: "center",
              padding: "5px 8px 5px 10px",
              background: isCurrentPage ? "rgba(196,61,32,0.1)" : "transparent",
              borderLeft: `2px solid ${isCurrentPage ? rouge : "transparent"}`,
            }}>
              {/* Expand/collapse arrow */}
              <button
                onClick={() => toggle(page.id)}
                style={{ background: "none", border: "none", cursor: hasElems ? "pointer" : "default",
                  color: hasElems ? muted : "transparent", fontSize: 9, padding: "0 4px 0 0", lineHeight: 1, flexShrink: 0 }}
              >
                {hasElems ? (isExp ? "▾" : "▸") : " "}
              </button>
              {/* Page label — click = navigate */}
              <button
                onClick={() => { onNavigate(page.path); if (hasElems) toggle(page.id); }}
                style={{ flex: 1, background: "none", border: "none", cursor: "pointer",
                  textAlign: "left", fontSize: 11, color: isCurrentPage ? rouge : subtle,
                  fontWeight: isCurrentPage ? 600 : 400, padding: 0,
                  overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}
              >
                <span style={{ marginRight: 5, fontSize: 9 }}>{page.icon}</span>
                {page.label}
              </button>
              {/* Navigate arrow */}
              <button
                onClick={() => onNavigate(page.path)}
                title={`Aller sur ${page.path}`}
                style={{ background: "none", border: "none", cursor: "pointer",
                  color: muted, fontSize: 10, padding: "0 2px", flexShrink: 0 }}
              >→</button>
            </div>

            {/* Elements */}
            {isExp && hasElems && page.elements.map(el => (
              <LayerItem
                key={el.id}
                id={el.id}
                label={el.label}
                active={selectedId === el.id}
                modified={!!tweaks[el.id]}
                hidden={tweaks[el.id]?.hidden}
                depth={2}
                onClick={() => onSelect(el.id)}
                onToggleHide={() => onToggleHide(el.id)}
              />
            ))}
          </div>
        );
      })}
    </div>
  );
}

function LayerItem({ id, label, active, modified, hidden, depth = 1, onClick, onToggleHide }: {
  id: string; label: string; active: boolean; modified: boolean; hidden?: boolean; depth?: number;
  onClick(): void; onToggleHide(): void;
}) {
  return (
    <div
      onClick={onClick}
      style={{
        display: "flex", alignItems: "center", gap: 4,
        padding: `5px 8px 5px ${depth === 2 ? "24px" : "12px"}`,
        background: active ? "rgba(196,61,32,0.08)" : "transparent",
        borderLeft: `2px solid ${active ? rouge : "transparent"}`,
        cursor: "pointer",
      }}
    >
      <span style={{ fontSize: 7, color: modified ? rouge : "rgba(0,0,0,0.15)", flexShrink: 0 }}>■</span>
      <span style={{
        flex: 1, fontSize: 11,
        color: hidden ? "#bbb" : active ? rouge : subtle,
        overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
      }}>
        {label}
      </span>
      <button
        onClick={e => { e.stopPropagation(); onToggleHide(); }}
        title={hidden ? "Afficher" : "Masquer"}
        style={{ background: "none", border: "none", cursor: "pointer",
          color: hidden ? "#bbb" : muted, fontSize: 11, lineHeight: 1, padding: 2, flexShrink: 0 }}
      >
        {hidden ? "○" : "●"}
      </button>
    </div>
  );
}

function AddBtn({ children, onClick }: { children: React.ReactNode; onClick(): void }) {
  return (
    <button onClick={onClick} style={{
      flex: 1, background: "#fff",
      border: "1px solid rgba(0,0,0,0.1)", borderRadius: 6,
      color: subtle, fontSize: 11, padding: "5px 6px", cursor: "pointer",
      fontFamily: "'Inter',sans-serif", textAlign: "center",
    }}>
      {children}
    </button>
  );
}

function PropSection({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div style={{ padding: "10px 12px 4px", borderTop: "1px solid rgba(0,0,0,0.06)", marginTop: 2 }}>
      <p style={{ fontSize: 9, fontWeight: 700, letterSpacing: "0.1em",
        textTransform: "uppercase", color: muted, margin: "0 0 8px" }}>{label}</p>
      <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>{children}</div>
    </div>
  );
}

function PropRow({ label, current, children }: { label: string; current?: string; children: React.ReactNode }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-start", gap: 6 }}>
      <div style={{ minWidth: 56, flexShrink: 0, paddingTop: 3 }}>
        <span style={{ fontSize: 11, color: muted, display: "block", lineHeight: 1.2 }}>{label}</span>
        {current && (
          <span style={{ fontSize: 9, color: muted, opacity: 0.65, lineHeight: 1.1, display: "block", marginTop: 1 }}>{current}</span>
        )}
      </div>
      <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 4 }}>{children}</div>
    </div>
  );
}

function FontSizeControl({ value, onChange, fallback }: { value: string; onChange(v: string): void; fallback?: string }) {
  const pxNum = parsePxNum(value);
  if (pxNum !== null || value === "") {
    const fbNum = parsePxNum(fallback ?? "") ?? 16;
    const num = pxNum ?? fbNum;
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
      placeholder={fallback || "clamp(48px, 4.5vw, 88px)"}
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
        background: "#fff",
        border: "1px solid rgba(0,0,0,0.12)",
        borderRadius: 4, color: ink,
        fontSize: 10, padding: "3px 7px", cursor: "pointer",
        fontFamily: "'Inter',sans-serif", lineHeight: 1,
        ...style,
      }}
    >
      {label}
    </button>
  );
}

/* ── Resize Handle ────────────────────────────────────────────────── */
function ResizeHandle({ corner, style: wStyle, onUpdate }: {
  corner: "se" | "sw" | "ne" | "nw";
  style: CSSProperties;
  onUpdate(s: Partial<CSSProperties>): void;
}) {
  const resizing = useRef(false);
  const origin   = useRef({ mx: 0, my: 0, top: 0, left: 0, w: 0, h: 0 });

  function startResize(e: React.MouseEvent) {
    e.stopPropagation();
    e.preventDefault();
    resizing.current = true;
    const s = wStyle as Record<string, number>;
    origin.current = {
      mx: e.clientX, my: e.clientY,
      top:  Number(s.top  ?? 120),
      left: Number(s.left ??  50),
      w:    Number(s.width  ?? 200),
      h:    Number(s.height ?? 140),
    };
    function onMove(ev: MouseEvent) {
      if (!resizing.current) return;
      const dx = ev.clientX - origin.current.mx;
      const dy = ev.clientY - origin.current.my;
      const { top, left, w, h } = origin.current;
      const MIN = 40;
      let upd: Partial<CSSProperties> = {};
      if (corner === "se") upd = { width: Math.max(MIN, w + dx), height: Math.max(MIN, h + dy) };
      if (corner === "sw") upd = { left: left + dx, width: Math.max(MIN, w - dx), height: Math.max(MIN, h + dy) };
      if (corner === "ne") upd = { top: top + dy, width: Math.max(MIN, w + dx), height: Math.max(MIN, h - dy) };
      if (corner === "nw") upd = { top: top + dy, left: left + dx, width: Math.max(MIN, w - dx), height: Math.max(MIN, h - dy) };
      onUpdate(upd);
    }
    function onUp() {
      resizing.current = false;
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup",   onUp);
    }
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup",   onUp);
  }

  const pos: CSSProperties =
    corner === "se" ? { bottom: -5, right:  -5, cursor: "se-resize" } :
    corner === "sw" ? { bottom: -5, left:   -5, cursor: "sw-resize" } :
    corner === "ne" ? { top:    -5, right:  -5, cursor: "ne-resize" } :
                      { top:    -5, left:   -5, cursor: "nw-resize" };

  return (
    <div
      data-tweak-editor="1"
      style={{
        position: "absolute",
        width: 10, height: 10,
        background: "#fff",
        border: `2px solid ${rouge}`,
        borderRadius: 2,
        zIndex: 9999,
        ...pos,
      }}
      onMouseDown={startResize}
    />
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

function FigSec({ title, children, action }: {
  title: string;
  children: React.ReactNode;
  action?: React.ReactNode;
}) {
  return (
    <div style={{ padding: "10px 12px", borderBottom: "1px solid rgba(0,0,0,0.07)" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
        <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.08em",
          textTransform: "uppercase", color: muted, fontFamily: "'Inter',sans-serif" }}>
          {title}
        </span>
        {action}
      </div>
      {children}
    </div>
  );
}

function ExpandRow({ label, open, onToggle, onAdd, children }: {
  label: string;
  open: boolean;
  onToggle(): void;
  onAdd(): void;
  children?: React.ReactNode;
}) {
  return (
    <div style={{ marginBottom: 4 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "5px 0", cursor: "pointer" }} onClick={onToggle}>
        <span style={{ fontSize: 11, color: ink, fontFamily: "'Inter',sans-serif" }}>{label}</span>
        <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
          <button
            onClick={e => { e.stopPropagation(); onAdd(); }}
            style={{ background: "none", border: "none", cursor: "pointer",
              color: muted, fontSize: 15, lineHeight: 1, padding: "0 2px" }}>+</button>
          <span style={{ fontSize: 10, color: muted, transform: open ? "rotate(90deg)" : "none",
            display: "inline-block", transition: "transform 0.15s" }}>▶</span>
        </div>
      </div>
      {children}
    </div>
  );
}
