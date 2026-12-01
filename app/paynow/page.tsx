"use client";
import { useState, useRef, useMemo } from "react";
import { motion } from "framer-motion";
import { Badge, Reveal, CaseContactFooter } from "@/components/ui";
import _C from "@/data/content.json";
const C = _C.paynow;

/* ── Tokens ─────────────────────────────────────────────────────────────── */
const INK  = "var(--color-label)";
const INK2 = "var(--color-label-2)";
const BG   = "var(--color-bg-primary)";
const SURF = "var(--color-bg-secondary)";
const BORD = "var(--color-sep-opaque)";
const MONO = "var(--font-mono)";
const VIO  = "#A259FF";
const SP   = [0.22, 1, 0.36, 1] as const;
const HW   = "'Caveat', cursive";

/* ═══════════════════════════════════════════════════════════════════════════
   BOARD EDITOR TYPES & DATA
═══════════════════════════════════════════════════════════════════════════ */
type StickerDef = {
  id: string; x: number; y: number; w: number; h: number;
  color: string; rotate: number; size: number;
  label: string; labelColor: string;
  text: string; arrowTo: string | null; showArrow: boolean;
};
type FrameDef = { id: string; x: number; y: number; w: number; h: number; label: string; };

const PALETTE = [
  "#FFE566","#B8F0A3","#D8B4FE","#FBB8D4",
  "#B3E5FC","#FFDCA8","#FFD0C0","#E8E5DF","#ffffff",
];

const INIT_STICKERS: StickerDef[] = [
  { id:"tension", x:8,   y:30,  w:295, h:165, color:"#FFE566", rotate:-2.5, size:15, label:"La tension",      labelColor:"#957200", text:"PayNow perdait des marchés face à Stripe et Adyen.\n\nModerniser = risquer de casser les workflows des commerçants qui connaissaient l'ancienne interface par cœur.", arrowTo:"f1", showArrow:true },
  { id:"insight", x:22,  y:222, w:295, h:152, color:"#B8F0A3", rotate:2.2,  size:15, label:"L'insight ✓",     labelColor:"#2A6016", text:"[XX]% des tickets = actions faisables en autonomie.\n\nLa friction venait du vocabulaire, pas des features. « Merchant entity name » → personne ne comprenait.", arrowTo:"f1", showArrow:true },
  { id:"d1",      x:5,   y:440, w:295, h:200, color:"#D8B4FE", rotate:-3,   size:15, label:"01 — UX / UI",   labelColor:"#6214C4", text:"Dashboard first, pas la liste transactions.\n\n✓ KPIs above-the-fold. 3/4 commerçants ouvraient pour « vérifier que tout va bien ».\n\n✕ Liste transactions en homepage.", arrowTo:"f2", showArrow:true },
  { id:"d2",      x:18,  y:668, w:295, h:178, color:"#FFE566", rotate:2.8,  size:15, label:"02 — Vibe Coding",labelColor:"#957200", text:"Prototype React (Cursor) pour valider les filtres.\n\n✓ États vides + filtres testables en live.\n\n2j code = 2 semaines de spec économisées.", arrowTo:"f3", showArrow:true },
  { id:"d3",      x:1055,y:35,  w:295, h:178, color:"#FBB8D4", rotate:2.5,  size:15, label:"03 — Renoncement",labelColor:"#86143E", text:"Analytiques avancées coupées pour tenir le délai.\n\n[XX]% des sessions = dashboard seulement.\n\nGardé : J-30 + KPIs agrégés.", arrowTo:"f1", showArrow:true },
  { id:"sus",     x:1062,y:240, w:280, h:82,  color:"#B3E5FC", rotate:-1.8, size:16, label:"",               labelColor:"", text:"SUS Score — 51 → 84  (+33 pts)", arrowTo:"f2", showArrow:true },
  { id:"complet", x:1055,y:340, w:284, h:80,  color:"#B8F0A3", rotate:2.2,  size:16, label:"",               labelColor:"", text:"Complétion tâche  [XX]% → [XX]%", arrowTo:"f2", showArrow:true },
  { id:"temps",   x:1064,y:436, w:278, h:80,  color:"#FFDCA8", rotate:-1.2, size:16, label:"",               labelColor:"", text:"Temps / transaction  −[XX]%", arrowTo:"f2", showArrow:false },
  { id:"tickets", x:1058,y:530, w:282, h:80,  color:"#FFE566", rotate:1.8,  size:16, label:"",               labelColor:"", text:"Tickets évitables  −[XX]%", arrowTo:"f2", showArrow:false },
  { id:"retro",   x:1053,y:630, w:292, h:218, color:"#FFDCA8", rotate:-2,   size:15, label:"Rétrospective →",labelColor:"#7A3800", text:"J'aurais embarqué des power users dès la phase recherche, pas uniquement en test.\n\nLes sessions finales ont révélé des raccourcis clavier attendus que je n'avais pas mappés — un entretien amont aurait corrigé ça en 20 min.", arrowTo:"f3", showArrow:true },
];

const INIT_FRAMES: FrameDef[] = [
  { id:"f1", x:470, y:50,  w:430, h:278, label:"Interface v1 · avant refonte" },
  { id:"f2", x:470, y:408, w:430, h:278, label:"Dashboard redessiné · après" },
  { id:"f3", x:470, y:766, w:430, h:278, label:"Résultats & livrables" },
];

/* ── Dynamic arrows (computed from live positions) ──────────────────────── */
function DynamicArrows({ stickers, frames }: { stickers: StickerDef[]; frames: FrameDef[] }) {
  const s = "#8A827C"; const lw = 2.2;

  function head(x2: number, y2: number, fromX: number, fromY: number) {
    const len = 11;
    const a = Math.atan2(y2 - fromY, x2 - fromX);
    return (
      <>
        <line x1={x2} y1={y2} x2={x2 + len * Math.cos(a + 2.65)} y2={y2 + len * Math.sin(a + 2.65)} stroke={s} strokeWidth={lw} strokeLinecap="round" />
        <line x1={x2} y1={y2} x2={x2 + len * Math.cos(a - 2.65)} y2={y2 + len * Math.sin(a - 2.65)} stroke={s} strokeWidth={lw} strokeLinecap="round" />
      </>
    );
  }

  const arrows: React.ReactNode[] = [];
  stickers.forEach(st => {
    if (!st.showArrow || !st.arrowTo) return;
    const fr = frames.find(f => f.id === st.arrowTo);
    if (!fr) return;
    const sCx = st.x + st.w / 2;
    const fCx = fr.x + fr.w / 2;
    const fromX = sCx < fCx ? st.x + st.w : st.x;
    const fromY = st.y + st.h / 2;
    const toX   = sCx < fCx ? fr.x       : fr.x + fr.w;
    const toY   = fr.y + fr.h / 2;
    const dx = Math.abs(toX - fromX) * 0.45;
    const path = `M ${fromX} ${fromY} C ${fromX + (toX > fromX ? dx : -dx)} ${fromY} ${toX - (toX > fromX ? dx : -dx)} ${toY} ${toX} ${toY}`;
    arrows.push(
      <g key={st.id}>
        <path d={path} stroke={s} strokeWidth={lw} fill="none" strokeLinecap="round" />
        {head(toX, toY, toX - (toX > fromX ? dx : -dx), toY)}
      </g>
    );
  });

  return (
    <svg style={{ position:"absolute", inset:0, width:"100%", height:"100%", pointerEvents:"none", overflow:"visible" }}>
      {arrows}
    </svg>
  );
}

/* ── Board canvas ───────────────────────────────────────────────────────── */
function BoardCanvas({
  stickers, frames, editMode, selectedId,
  onSelectSticker, onUpdateSticker, onSelectFrame, onUpdateFrame, onDeselect,
}: {
  stickers: StickerDef[]; frames: FrameDef[]; editMode: boolean;
  selectedId: string | null;
  onSelectSticker: (id: string) => void;
  onUpdateSticker: (id: string, patch: Partial<StickerDef>) => void;
  onSelectFrame: (id: string) => void;
  onUpdateFrame: (id: string, patch: Partial<FrameDef>) => void;
  onDeselect: () => void;
}) {
  const boardRef = useRef<HTMLDivElement>(null);
  const dragRef  = useRef<{ id: string; type: "s"|"f"; ox: number; oy: number } | null>(null);

  const canvasH = useMemo(() => {
    const maxS = Math.max(...stickers.map(s => s.y + s.h));
    const maxF = Math.max(...frames.map(f => f.y + f.h));
    return Math.max(1090, maxS + 80, maxF + 80);
  }, [stickers, frames]);

  function startDrag(id: string, type: "s"|"f", e: React.MouseEvent) {
    if (!editMode) return;
    e.preventDefault(); e.stopPropagation();
    if (!boardRef.current) return;
    const rect = boardRef.current.getBoundingClientRect();
    const item = type === "s" ? stickers.find(s => s.id === id)! : frames.find(f => f.id === id)!;
    dragRef.current = { id, type, ox: e.clientX - rect.left - item.x, oy: e.clientY - rect.top - item.y };
    if (type === "s") onSelectSticker(id); else onSelectFrame(id);

    const onMove = (ev: MouseEvent) => {
      if (!dragRef.current || !boardRef.current) return;
      const r  = boardRef.current.getBoundingClientRect();
      const nx = Math.max(0, ev.clientX - r.left - dragRef.current.ox);
      const ny = Math.max(0, ev.clientY - r.top  - dragRef.current.oy);
      if (dragRef.current.type === "s") onUpdateSticker(id, { x: nx, y: ny });
      else                              onUpdateFrame(id,   { x: nx, y: ny });
    };
    const onUp = () => { dragRef.current = null; window.removeEventListener("mousemove", onMove); window.removeEventListener("mouseup", onUp); };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup",   onUp);
  }

  return (
    <div ref={boardRef} onClick={onDeselect}
      style={{ position:"relative", width:1400, height:canvasH,
        userSelect: editMode ? "none" : "auto",
        cursor: editMode ? "default" : "auto" }}>

      <DynamicArrows stickers={stickers} frames={frames} />

      {/* ── Frames ── */}
      {frames.map(fr => {
        const sel = selectedId === fr.id;
        return (
          <div key={fr.id}
            onClick={e => { if(editMode){ e.stopPropagation(); onSelectFrame(fr.id); }}}
            onMouseDown={e => startDrag(fr.id, "f", e)}
            style={{
              position:"absolute", left:fr.x, top:fr.y, width:fr.w, height:fr.h,
              background:"#FAFAFA",
              border: sel && editMode ? "2px solid #A259FF" : "1.5px dashed rgba(162,89,255,0.4)",
              borderRadius:10,
              display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:12,
              cursor: editMode ? "grab" : "auto",
              boxShadow: sel && editMode ? "0 0 0 3px rgba(162,89,255,0.2)" : "none",
              transition:"box-shadow 0.15s",
            }}>
            <div style={{ position:"absolute", top:-13, left:16, background:VIO, color:"white",
              fontSize:10, fontWeight:700, padding:"2px 12px", borderRadius:20, fontFamily:MONO,
              letterSpacing:"0.08em", textTransform:"uppercase", whiteSpace:"nowrap" }}>
              {fr.label}
            </div>
            <svg width="52" height="52" viewBox="0 0 52 52" fill="none">
              <rect x="1" y="1" width="50" height="50" rx="6" stroke="#D8D4CF" strokeWidth="1.5" strokeDasharray="5 3"/>
              <circle cx="17" cy="19" r="6" stroke="#D8D4CF" strokeWidth="1.5"/>
              <path d="M4 40 L14 28 L23 36 L31 26 L48 42" stroke="#D8D4CF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span style={{ fontFamily:HW, fontSize:16, color:"#B8B4AF" }}>glisser screenshot ici</span>
          </div>
        );
      })}

      {/* ── Post-its ── */}
      {stickers.map(st => {
        const sel = selectedId === st.id;
        return (
          <div key={st.id}
            onClick={e => { if(editMode){ e.stopPropagation(); onSelectSticker(st.id); }}}
            onMouseDown={e => startDrag(st.id, "s", e)}
            style={{
              position:"absolute", left:st.x, top:st.y, width:st.w, height:st.h,
              background:st.color, borderRadius:2,
              padding:"13px 14px",
              transform:`rotate(${st.rotate}deg)`,
              boxShadow: sel && editMode
                ? "0 0 0 2px #A259FF, 4px 6px 18px rgba(0,0,0,0.11)"
                : "4px 6px 18px rgba(0,0,0,0.11), 0 1px 3px rgba(0,0,0,0.07)",
              fontFamily:HW, fontSize:st.size, lineHeight:1.5,
              color:"#2a2420", boxSizing:"border-box", whiteSpace:"pre-line",
              cursor: editMode ? "grab" : "auto",
              outline:"none", transition:"box-shadow 0.15s",
            }}>
            {st.label && (
              <div style={{ fontSize:10, fontWeight:700, letterSpacing:"0.09em",
                textTransform:"uppercase", color:st.labelColor||"rgba(0,0,0,0.33)",
                marginBottom:7, fontFamily:MONO, whiteSpace:"normal" }}>
                {st.label}
              </div>
            )}
            <span>{st.text}</span>
          </div>
        );
      })}

      {/* ── Board labels (non-editable) ── */}
      {[
        { x:6,    y:8,   r:-1.2, t:"Contexte & impasse —" },
        { x:4,    y:420, r:1,    t:"3 décisions —" },
        { x:1058, y:8,   r:1.3,  t:"Impact —" },
      ].map(l => (
        <div key={l.t} style={{ position:"absolute", left:l.x, top:l.y,
          fontFamily:HW, fontSize:19, fontWeight:700, color:"rgba(0,0,0,0.22)",
          transform:`rotate(${l.r}deg)`, whiteSpace:"nowrap", userSelect:"none" }}>
          {l.t}
        </div>
      ))}
    </div>
  );
}

/* ── Properties panel (fixed bottom) ───────────────────────────────────── */
function PropertiesPanel({
  selected, stickers, frames, onUpdateSticker, onUpdateFrame, onDeleteSticker,
}: {
  selected: string | null;
  stickers: StickerDef[]; frames: FrameDef[];
  onUpdateSticker: (id: string, p: Partial<StickerDef>) => void;
  onUpdateFrame:   (id: string, p: Partial<FrameDef>) => void;
  onDeleteSticker: (id: string) => void;
}) {
  if (!selected) return null;
  const st = stickers.find(s => s.id === selected);
  const fr = frames.find(f => f.id === selected);
  if (!st && !fr) return null;

  const panelStyle: React.CSSProperties = {
    position:"fixed", bottom:0, left:"50%", transform:"translateX(-50%)",
    zIndex:9999, width:"min(960px, 100vw)",
    background:"rgba(255,255,255,0.97)", backdropFilter:"blur(16px)",
    borderTop:"1px solid rgba(0,0,0,0.1)",
    boxShadow:"0 -4px 32px rgba(0,0,0,0.12)",
    padding:"14px 24px 18px",
    display:"flex", alignItems:"flex-start", gap:20, flexWrap:"wrap",
  };

  const label = (t: string) => (
    <div style={{ fontSize:10, fontWeight:700, letterSpacing:"0.1em", textTransform:"uppercase",
      color:"rgba(0,0,0,0.4)", fontFamily:MONO, marginBottom:6 }}>{t}</div>
  );

  /* ── Frame panel ── */
  if (fr) return (
    <div style={panelStyle}>
      <div>
        {label("Frame — " + fr.id)}
        <input value={fr.label} onChange={e => onUpdateFrame(fr.id, { label: e.target.value })}
          style={{ fontFamily:MONO, fontSize:12, padding:"4px 8px", border:"1px solid rgba(0,0,0,0.15)",
            borderRadius:6, width:280, outline:"none" }} />
      </div>
      <div>
        {label("Largeur / Hauteur")}
        <div style={{ display:"flex", gap:8, alignItems:"center" }}>
          {(["w","h"] as const).map(dim => (
            <div key={dim} style={{ display:"flex", alignItems:"center", gap:4 }}>
              <span style={{ fontSize:11, color:"#888", fontFamily:MONO }}>{dim}</span>
              <Nudge value={fr[dim]} onChange={v => onUpdateFrame(fr.id, {[dim]:v})} step={20} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  /* ── Sticker panel ── */
  return (
    <div style={panelStyle}>
      {/* Color */}
      <div>
        {label("Couleur")}
        <div style={{ display:"flex", gap:5 }}>
          {PALETTE.map(c => (
            <button key={c} onClick={() => onUpdateSticker(st!.id, { color: c })}
              style={{ width:22, height:22, borderRadius:"50%", background:c,
                border: st!.color === c ? "2px solid #A259FF" : "1.5px solid rgba(0,0,0,0.12)",
                cursor:"pointer", flexShrink:0, padding:0 }} />
          ))}
        </div>
      </div>

      {/* Rotation */}
      <div>
        {label("Rotation")}
        <div style={{ display:"flex", alignItems:"center", gap:6 }}>
          <button onClick={() => onUpdateSticker(st!.id,{rotate:parseFloat((st!.rotate-0.5).toFixed(1))})} style={btnSm}>−</button>
          <span style={{ fontSize:12, fontFamily:MONO, minWidth:40, textAlign:"center" }}>{st!.rotate}°</span>
          <button onClick={() => onUpdateSticker(st!.id,{rotate:parseFloat((st!.rotate+0.5).toFixed(1))})} style={btnSm}>+</button>
        </div>
      </div>

      {/* Size */}
      <div>
        {label("Typo")}
        <div style={{ display:"flex", gap:4 }}>
          {([12,15,18] as const).map(s => (
            <button key={s} onClick={() => onUpdateSticker(st!.id,{size:s})}
              style={{ ...btnSm, background: st!.size===s ? "#A259FF" : "rgba(0,0,0,0.06)",
                color: st!.size===s ? "#fff" : "#333", fontWeight:600, padding:"3px 10px" }}>
              {s=== 12?"S":s===15?"M":"L"}
            </button>
          ))}
        </div>
      </div>

      {/* W × H */}
      <div>
        {label("Taille")}
        <div style={{ display:"flex", gap:8 }}>
          {(["w","h"] as const).map(dim => (
            <div key={dim} style={{ display:"flex", alignItems:"center", gap:4 }}>
              <span style={{ fontSize:11, color:"#888", fontFamily:MONO }}>{dim}</span>
              <Nudge value={st![dim]} onChange={v => onUpdateSticker(st!.id,{[dim]:v})} step={20} />
            </div>
          ))}
        </div>
      </div>

      {/* Arrow */}
      <div>
        {label("Flèche")}
        <div style={{ display:"flex", flexDirection:"column", gap:5 }}>
          <label style={{ display:"flex", alignItems:"center", gap:6, cursor:"pointer", fontSize:12 }}>
            <input type="checkbox" checked={st!.showArrow}
              onChange={e => onUpdateSticker(st!.id,{showArrow:e.target.checked})}
              style={{ cursor:"pointer" }} />
            Afficher
          </label>
          {st!.showArrow && (
            <select value={st!.arrowTo ?? ""}
              onChange={e => onUpdateSticker(st!.id,{arrowTo:e.target.value||null})}
              style={{ fontSize:11, fontFamily:MONO, padding:"2px 6px", border:"1px solid rgba(0,0,0,0.15)",
                borderRadius:5, outline:"none", cursor:"pointer" }}>
              <option value="">— aucune —</option>
              {frames.map(f => <option key={f.id} value={f.id}>{f.label}</option>)}
            </select>
          )}
        </div>
      </div>

      {/* Label */}
      <div>
        {label("Label")}
        <input value={st!.label} onChange={e => onUpdateSticker(st!.id,{label:e.target.value})}
          placeholder="label…"
          style={{ fontSize:11, fontFamily:MONO, padding:"4px 8px", border:"1px solid rgba(0,0,0,0.15)",
            borderRadius:5, width:120, outline:"none", display:"block", marginBottom:4 }} />
        <div style={{ display:"flex", gap:4 }}>
          {["#957200","#2A6016","#6214C4","#86143E","#7A3800","#333","rgba(0,0,0,0.33)"].map(lc => (
            <button key={lc} onClick={() => onUpdateSticker(st!.id,{labelColor:lc})}
              style={{ width:16, height:16, borderRadius:"50%", background:lc,
                border: st!.labelColor===lc ? "2px solid #A259FF" : "1px solid rgba(0,0,0,0.1)",
                cursor:"pointer", padding:0, flexShrink:0 }} />
          ))}
        </div>
      </div>

      {/* Text */}
      <div style={{ flex:1, minWidth:200 }}>
        {label("Texte")}
        <textarea value={st!.text} rows={3}
          onChange={e => onUpdateSticker(st!.id,{text:e.target.value})}
          style={{ width:"100%", fontFamily:HW, fontSize:14, lineHeight:1.5,
            padding:"6px 8px", border:"1px solid rgba(0,0,0,0.15)", borderRadius:6,
            resize:"vertical", outline:"none", boxSizing:"border-box", background:"#fafafa" }} />
      </div>

      {/* Delete */}
      <div style={{ display:"flex", alignItems:"flex-end", paddingBottom:2 }}>
        <button onClick={() => onDeleteSticker(st!.id)}
          style={{ ...btnSm, background:"#fee2e2", color:"#b91c1c", padding:"4px 10px", fontWeight:600 }}>
          🗑 Suppr.
        </button>
      </div>
    </div>
  );
}

/* ── Nudge control ──────────────────────────────────────────────────────── */
function Nudge({ value, onChange, step=10 }: { value:number; onChange:(v:number)=>void; step?:number }) {
  return (
    <div style={{ display:"flex", alignItems:"center", gap:3 }}>
      <button onClick={() => onChange(Math.max(0, value - step))} style={btnSm}>−</button>
      <span style={{ fontSize:12, fontFamily:MONO, minWidth:34, textAlign:"center" }}>{value}</span>
      <button onClick={() => onChange(value + step)} style={btnSm}>+</button>
    </div>
  );
}

const btnSm: React.CSSProperties = {
  background:"rgba(0,0,0,0.06)", border:"none", borderRadius:6,
  padding:"3px 8px", cursor:"pointer", fontSize:13, lineHeight:1,
};

/* ── Export modal ───────────────────────────────────────────────────────── */
function ExportModal({ stickers, frames, onClose }: { stickers:StickerDef[]; frames:FrameDef[]; onClose:()=>void }) {
  const json = JSON.stringify({ stickers, frames }, null, 2);
  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.5)", zIndex:10000,
      display:"flex", alignItems:"center", justifyContent:"center" }}
      onClick={onClose}>
      <div style={{ background:"white", borderRadius:16, padding:24, width:"min(760px,90vw)",
        maxHeight:"80vh", overflow:"auto", boxShadow:"0 24px 64px rgba(0,0,0,0.25)" }}
        onClick={e => e.stopPropagation()}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
          <span style={{ fontFamily:MONO, fontWeight:700, fontSize:13 }}>Config du board — coller dans le chat</span>
          <button onClick={onClose} style={{ ...btnSm, fontSize:16 }}>✕</button>
        </div>
        <textarea readOnly value={json} rows={20}
          style={{ width:"100%", fontFamily:MONO, fontSize:11, lineHeight:1.6,
            border:"1px solid rgba(0,0,0,0.12)", borderRadius:8, padding:12,
            resize:"vertical", outline:"none", boxSizing:"border-box", background:"#f8f8f8" }}
          onFocus={e => e.target.select()} />
        <button onClick={() => navigator.clipboard?.writeText(json)}
          style={{ marginTop:10, ...btnSm, padding:"8px 16px", fontWeight:700, background:"#A259FF", color:"#fff" }}>
          Copier le JSON
        </button>
      </div>
    </div>
  );
}

/* ── FigJam board with full editor state ────────────────────────────────── */
function FigJamBoard() {
  const [stickers,    setStickers]    = useState<StickerDef[]>(INIT_STICKERS);
  const [frames,      setFrames]      = useState<FrameDef[]>(INIT_FRAMES);
  const [editMode,    setEditMode]    = useState(false);
  const [selectedId,  setSelectedId]  = useState<string | null>(null);
  const [showExport,  setShowExport]  = useState(false);

  const updateSticker = (id: string, patch: Partial<StickerDef>) =>
    setStickers(prev => prev.map(s => s.id === id ? { ...s, ...patch } : s));
  const updateFrame   = (id: string, patch: Partial<FrameDef>) =>
    setFrames(prev => prev.map(f => f.id === id ? { ...f, ...patch } : f));
  const deleteSticker = (id: string) => { setStickers(prev => prev.filter(s => s.id !== id)); setSelectedId(null); };

  return (
    <div style={{ position:"relative" }}>
      {/* Edit toggle */}
      <div style={{ display:"flex", justifyContent:"flex-end", marginBottom:12, paddingRight:4, gap:8 }}>
        {editMode && (
          <button onClick={() => setShowExport(true)}
            style={{ ...btnSm, fontSize:12, padding:"6px 14px", fontFamily:MONO, background:"rgba(162,89,255,0.1)", color:VIO, fontWeight:700 }}>
            📋 Exporter config
          </button>
        )}
        <button onClick={() => { setEditMode(e => !e); setSelectedId(null); }}
          style={{ ...btnSm, fontSize:12, padding:"6px 14px", fontFamily:MONO,
            background: editMode ? VIO : "rgba(0,0,0,0.07)",
            color: editMode ? "#fff" : "#333", fontWeight:700, border: editMode ? "none" : "1px solid rgba(0,0,0,0.1)" }}>
          {editMode ? "✓ Terminer l'édition" : "✏️ Modifier le board"}
        </button>
      </div>

      <BoardCanvas
        stickers={stickers} frames={frames}
        editMode={editMode} selectedId={selectedId}
        onSelectSticker={id => setSelectedId(id)}
        onUpdateSticker={updateSticker}
        onSelectFrame={id => setSelectedId(id)}
        onUpdateFrame={updateFrame}
        onDeselect={() => setSelectedId(null)}
      />

      {editMode && (
        <PropertiesPanel
          selected={selectedId} stickers={stickers} frames={frames}
          onUpdateSticker={updateSticker} onUpdateFrame={updateFrame}
          onDeleteSticker={deleteSticker}
        />
      )}

      {showExport && (
        <ExportModal stickers={stickers} frames={frames} onClose={() => setShowExport(false)} />
      )}
    </div>
  );
}

/* ── MacOS window frame ─────────────────────────────────────────────────── */
function MacOSFrame({ children, url = "app.paynow.fr" }: { children: React.ReactNode; url?: string }) {
  return (
    <div style={{ borderRadius:"var(--r-lg)", overflow:"hidden",
      boxShadow:"0 28px 64px rgba(0,0,0,0.16), 0 6px 20px rgba(0,0,0,0.09), 0 1px 4px rgba(0,0,0,0.06)",
      border:"1px solid rgba(0,0,0,0.08)" }}>
      <div style={{ height:36, background:"#EBEBEB", borderBottom:"1px solid rgba(0,0,0,0.09)",
        display:"flex", alignItems:"center", padding:"0 14px", userSelect:"none" }}>
        <div style={{ display:"flex", gap:6, flexShrink:0 }}>
          {[{f:"#FF5F57",s:"#E0443E"},{f:"#FFBD2E",s:"#DEA123"},{f:"#28C840",s:"#1DAD2B"}].map(({f,s},i) => (
            <div key={i} style={{ width:12, height:12, borderRadius:"50%", background:f, boxShadow:`0 0 0 0.5px ${s}` }}/>
          ))}
        </div>
        <div style={{ flex:1, display:"flex", justifyContent:"center" }}>
          <div style={{ width:240, height:22, background:"rgba(255,255,255,0.88)", border:"1px solid rgba(0,0,0,0.10)",
            borderRadius:6, display:"flex", alignItems:"center", justifyContent:"center", gap:5 }}>
            <svg width="9" height="10" viewBox="0 0 16 16" fill="none" style={{ opacity:0.35, flexShrink:0 }}>
              <path d="M8 1a4 4 0 0 0-4 4v1H3a1 1 0 0 0-1 1v7a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1h-1V5a4 4 0 0 0-4-4zm3 5V5a3 3 0 1 0-6 0v1h6z" fill="currentColor"/>
            </svg>
            <span style={{ color:"rgba(0,0,0,0.38)", fontFamily:MONO, fontSize:11, letterSpacing:0 }}>{url}</span>
          </div>
        </div>
        <div style={{ width:60, flexShrink:0 }}/>
      </div>
      <div style={{ lineHeight:0 }}>{children}</div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   PAGE
═══════════════════════════════════════════════════════════════════════════ */
export default function PayNowCaseStudy() {
  return (
    <div style={{ background:BG, color:INK, colorScheme:"light" }}>
      <style suppressHydrationWarning>{`
        @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@400;600;700&display=swap');
      `}</style>
      <div style={{ paddingTop:56 }}>

        {/* ── HERO ─────────────────────────────────────────────────── */}
        <section style={{ padding:"var(--sp-20) var(--sp-8) 72px", borderBottom:`1px solid ${BORD}`,
          position:"relative", isolation:"isolate", overflow:"hidden", background:BG }}>
          <div style={{ maxWidth:1160, margin:"0 auto" }}>
            <div className="cs-hero-grid" style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:64, alignItems:"flex-start" }}>
              <div>
                {C.hero.showBadge && (
                  <motion.div initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }}
                    transition={{ delay:0.08, duration:0.5 }} style={{ marginBottom:"var(--sp-4)" }}>
                    <Badge color="purple" size="sm">{C.hero.badge}</Badge>
                  </motion.div>
                )}
                <h1 style={{ fontSize:"clamp(40px,5.5vw,72px)", fontWeight:200,
                  letterSpacing:"-0.02em", color:INK, lineHeight:1.0, margin:"0 0 24px" }}>
                  {[C.hero.titleLine1, C.hero.titleLine2].filter(Boolean).map((w, i) => (
                    <motion.span key={i} initial={{ opacity:0, y:24, filter:"blur(5px)" }}
                      animate={{ opacity:1, y:0, filter:"blur(0px)" }}
                      transition={{ delay:0.16+i*0.12, duration:0.72, ease:SP }}
                      style={{ display:"block" }}>{w}</motion.span>
                  ))}
                </h1>
                <motion.p initial={{ opacity:0, y:12 }} animate={{ opacity:1, y:0 }}
                  transition={{ delay:0.52, duration:0.6, ease:SP }}
                  style={{ fontSize:16, color:INK2, lineHeight:1.75, maxWidth:480, marginBottom:36 }}>
                  {C.hero.subtitle}
                </motion.p>
                <motion.div initial={{ opacity:0, y:12 }} animate={{ opacity:1, y:0 }}
                  transition={{ delay:0.72, duration:0.6, ease:SP }}
                  style={{ display:"flex", flexWrap:"wrap", gap:"var(--sp-2)" }}>
                  {C.hero.tags.map((t: string) => (
                    <span key={t} className="badge-neutral hig-caption2"
                      style={{ display:"inline-flex", alignItems:"center",
                        padding:"4px 12px", borderRadius:"var(--r-full)", fontWeight:500 }}>{t}</span>
                  ))}
                </motion.div>
              </div>
              <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }}
                transition={{ delay:0.5, duration:0.7, ease:SP }}>
                <motion.div whileHover={{ y:-6 }} transition={{ duration:0.35, ease:SP }}
                  className="cs-perspective-wrap"
                  style={{ transform:"perspective(1200px) rotateY(-4deg) rotateX(2deg)" }}>
                  <MacOSFrame url="app.paynow.fr/dashboard">
                    <div style={{ overflow:"hidden", height:350,
                      background:"linear-gradient(160deg,#0d0d14 0%,#1a1030 60%,#130d1f 100%)",
                      display:"flex", flexDirection:"column", padding:"20px 24px", gap:14, boxSizing:"border-box" }}>
                      <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                        <div style={{ width:32, height:32, borderRadius:8, background:VIO, opacity:0.9 }}/>
                        <div style={{ display:"flex", flexDirection:"column", gap:4 }}>
                          <div style={{ width:80, height:7, background:"rgba(255,255,255,0.15)", borderRadius:4 }}/>
                          <div style={{ width:50, height:5, background:"rgba(255,255,255,0.08)", borderRadius:3 }}/>
                        </div>
                      </div>
                      <div style={{ display:"flex", gap:10 }}>
                        {[VIO,"#2d5bff","#00c48c","#ff6b35"].map((c,i) => (
                          <div key={i} style={{ flex:1, background:"rgba(255,255,255,0.05)", borderRadius:10,
                            padding:"10px 14px", border:"1px solid rgba(255,255,255,0.08)" }}>
                            <div style={{ width:"60%", height:5, background:"rgba(255,255,255,0.12)", borderRadius:3, marginBottom:8 }}/>
                            <div style={{ width:"40%", height:16, background:c, opacity:0.7, borderRadius:4 }}/>
                          </div>
                        ))}
                      </div>
                      <div style={{ flex:1, background:"rgba(255,255,255,0.03)", borderRadius:10,
                        border:"1px solid rgba(255,255,255,0.08)", padding:"12px 14px", overflow:"hidden" }}>
                        <div style={{ width:60, height:5, background:"rgba(255,255,255,0.1)", borderRadius:3, marginBottom:10 }}/>
                        <svg width="100%" height={80} viewBox="0 0 400 80" preserveAspectRatio="none">
                          <defs>
                            <linearGradient id="pn-grd" x1="0%" y1="0%" x2="0%" y2="100%">
                              <stop offset="0%" stopColor={VIO} stopOpacity={0.4}/>
                              <stop offset="100%" stopColor={VIO} stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <path d="M0,60 C60,45 100,30 160,20 C220,10 260,35 320,15 C360,5 390,25 400,20" fill="none" stroke={VIO} strokeWidth={2} strokeOpacity={0.8}/>
                          <path d="M0,60 C60,45 100,30 160,20 C220,10 260,35 320,15 C360,5 390,25 400,20 L400,80 L0,80 Z" fill="url(#pn-grd)"/>
                        </svg>
                      </div>
                    </div>
                  </MacOSFrame>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── INFO STRIP ───────────────────────────────────────────── */}
        <section style={{ borderBottom:`1px solid ${BORD}`, background:SURF }}>
          <div className="cs-info-strip" style={{ maxWidth:1160, margin:"0 auto",
            padding:`0 var(--sp-8)`, display:"grid", gridTemplateColumns:"repeat(4,1fr)" }}>
            {[
              { label:"Rôle",   value:"Lead Product Designer" },
              { label:"Outils", value:"Figma · Cursor · React" },
              { label:"Durée",  value:"6 mois" },
              { label:"Metric", value:"SUS +33 pts (51 → 84)" },
            ].map((p,i) => (
              <div key={p.label} style={{ padding:"22px var(--sp-6)", borderRight:i<3?`1px solid ${BORD}`:"none" }}>
                <p className="hig-caption2" style={{ fontWeight:700, color:VIO, letterSpacing:"0.14em",
                  textTransform:"uppercase", fontFamily:MONO, margin:"0 0 6px" }}>{p.label}</p>
                <p className="hig-title3" style={{ fontWeight:300, color:INK, margin:0 }}>{p.value}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── FIGJAM BOARD ─────────────────────────────────────────── */}
        <section style={{ borderBottom:`1px solid ${BORD}`, background:"#ffffff",
          overflowX:"auto", padding:"48px 0 72px" }}>
          <div style={{ display:"flex", justifyContent:"center" }}>
            <div style={{ flexShrink:0, padding:"0 24px" }}>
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
