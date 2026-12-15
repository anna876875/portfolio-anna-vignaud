"use client";
import {
  useState, useEffect, useLayoutEffect, useRef, useCallback,
  type CSSProperties,
} from "react";
import { usePathname } from "next/navigation";
import { useTweakCtx, type DomInsertion, type TweakOverride } from "@/lib/tweak-context";

/* ── Tokens ────────────────────────────────────────────────────────── */
const panelBg = "rgba(248,248,248,0.98)";
const panelBd = "1px solid rgba(0,0,0,0.09)";
const rouge   = "#C43D20";
const muted   = "rgba(0,0,0,0.38)";
const ink     = "#171717";
const PANEL_W = 240;
const PROPS_W = 260;

const inp: CSSProperties = {
  background:"rgba(0,0,0,0.05)", border:"1px solid rgba(0,0,0,0.11)",
  borderRadius:5, color:ink, fontSize:12, padding:"4px 8px",
  fontFamily:"'Inter',sans-serif", width:"100%", outline:"none", boxSizing:"border-box",
};
const DS_COLORS = ["#000000","#FFFFFF","#C93C1A","#EEFF00","#171717","#F5F5F5","#0d99ff","#8B5CF6"];
const DS_FONTS  = [
  { value:"'Prata', Georgia, serif",     label:"Prata"          },
  { value:"'Fira Sans', Arial, sans-serif", label:"Fira Sans"   },
  { value:"'Clash Display', sans-serif", label:"Clash Display"  },
  { value:"'Inter', sans-serif",         label:"Inter"          },
];

/* ── Insert definitions ────────────────────────────────────────────── */
const INSERT_DEFS = [
  { label:"Titre H1",   tag:"h1",  text:"Titre principal",    icon:"H1" },
  { label:"Titre H2",   tag:"h2",  text:"Titre de section",   icon:"H2" },
  { label:"Titre H3",   tag:"h3",  text:"Sous-titre",         icon:"H3" },
  { label:"Paragraphe", tag:"p",   text:"Votre texte ici.",   icon:"¶"  },
  { label:"Séparateur", tag:"hr",  text:"",                   icon:"—"  },
  { label:"Conteneur",  tag:"div", text:"",                   icon:"⬡"  },
];

/* ── Types ─────────────────────────────────────────────────────────── */
interface PageNode { id:string; tag:string; label:string; children:PageNode[]; }
interface CtxMenu  { x:number; y:number; nodeId:string|null; }
interface DropSt   { targetId:string; pos:"before"|"after"; }
interface LH {
  select:       (id:string)=>void;
  toggleExpand: (id:string)=>void;
  toggleHide:   (id:string, cur:boolean)=>void;
  del:          (id:string)=>void;
  ctxMenu:      (id:string,x:number,y:number)=>void;
  dragStart:    (id:string)=>void;
  dragOver:     (id:string, clientY:number, rect:DOMRect)=>void;
  drop:         (targetId:string)=>void;
  dragEnd:      ()=>void;
}

/* ── Tree-scan helpers ─────────────────────────────────────────────── */
const SKIP_TAGS  = new Set(["script","style","noscript","template","svg","canvas","path","g"]);
const FRAME_TAGS = new Set(["section","article","main","header","footer","nav","aside","ul","ol","figure","form","div"]);
// Éléments qui peuvent recevoir contenteditable — utilisé dans startInlineEdit ET handleOverlayDbl
const INLINE_EDITABLE = new Set(["p","h1","h2","h3","h4","h5","h6","span","a","li","button","blockquote","strong","em","label","figcaption","td","th","caption","dt","dd"]);

function getRoot(): HTMLElement {
  // During Framer Motion transitions multiple [data-page-scroll] can coexist.
  // Always target the LAST one (the entering page).
  const all = document.querySelectorAll("[data-page-scroll]");
  if(all.length) return all[all.length-1] as HTMLElement;
  return (document.querySelector("[data-page-root]") ?? document.body) as HTMLElement;
}
function isEditorEl(el:Element):boolean {
  return el.hasAttribute("data-tweak-editor") || !!el.closest("[data-tweak-editor]");
}
function genStableId(el:HTMLElement):string {
  const tag  = el.tagName.toLowerCase();
  const cls  = Array.from(el.classList).slice(0,2).join("-");
  const text = (el.textContent??"").trim().slice(0,20).replace(/[^a-z0-9]+/gi,"-").replace(/^-|-$/g,"").toLowerCase();
  return `auto-${tag}${cls?"-"+cls:""}${text?"-"+text:""}`.slice(0,60);
}
function inferLabel(el:HTMLElement):string {
  const tag = el.tagName.toLowerCase();
  const isSep = tag==="hr"||(tag==="div"&&!!(el.style.borderTop||el.style.borderBottom)&&(el.textContent??"").trim().length<10);
  if(isSep) return "── séparateur";
  const ov = el.getAttribute("data-tweak-label"); if(ov) return ov;
  const txt = (el.textContent??"").trim().slice(0,32); if(txt) return txt;
  const cls = Array.from(el.classList).slice(0,1).join("");
  return cls ? `${tag}.${cls}` : tag;
}
function ensureNodeId(el:HTMLElement, used:Set<string>):string {
  const ex = el.getAttribute("data-tweak-id");
  if(ex){used.add(ex);return ex;}
  let base=genStableId(el), cand=base, n=2;
  while(used.has(cand)) cand=`${base}-${n++}`;
  used.add(cand); el.setAttribute("data-tweak-id",cand); return cand;
}
function buildTree(el:HTMLElement, depth:number, used:Set<string>):PageNode|null {
  if(isEditorEl(el)) return null;
  const tag=el.tagName.toLowerCase();
  if(SKIP_TAGS.has(tag)||depth>5) return null;
  const id=ensureNodeId(el,used);
  let children:PageNode[]=[];
  if(FRAME_TAGS.has(tag)){
    for(const child of Array.from(el.children as HTMLCollectionOf<HTMLElement>)){
      const n=buildTree(child,depth+1,used); if(n) children.push(n);
    }
    if(children.length===0&&depth>0){
      const txt=(el.textContent??"").trim();
      const hasSty=el.style.background||el.style.border||el.style.padding||el.style.borderTop;
      if(!txt&&!hasSty&&!el.getAttribute("data-tweak-id")) return null;
    }
  }
  return {id,tag,label:inferLabel(el),children};
}
function parsePxNum(v:string|number|null|undefined):number|null {
  if(v==null) return null;
  const m=String(v).trim().match(/^(\d+(?:\.\d+)?)(?:px)?$/);
  return m?Number(m[1]):null;
}
function toHex(rgb:string):string {
  const m=rgb.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
  if(!m) return rgb.startsWith("#")?rgb:"#000000";
  const h=(n:string)=>parseInt(n).toString(16).padStart(2,"0");
  return "#"+h(m[1])+h(m[2])+h(m[3]);
}

/* ════════════════════════════════════════════════════════════════════
   MAIN COMPONENT
   ════════════════════════════════════════════════════════════════════ */
export function TweakEditor() {
  const {
    tweaks, cssVars, blockOrder, domInsertions,
    editMode, setEditMode, selectedId, setSelectedId,
    setTweak, setBlockOrder, dirty, pendingCount, save,
    addDomInsertion, removeDomInsertion, restoreState,
  } = useTweakCtx();

  const pathname   = usePathname();
  const overlayRef = useRef<HTMLDivElement>(null);

  const [nodes,         setNodes]         = useState<PageNode[]>([]);
  const [expanded,      setExpanded]      = useState<Set<string>>(new Set());
  const [leftTab,       setLeftTab]       = useState<"layers"|"insert">("layers");
  const [ctxMenu,       setCtxMenu]       = useState<CtxMenu|null>(null);
  const [dropSt,        setDropSt]        = useState<DropSt|null>(null);
  const [draggingId,    setDraggingId]    = useState<string|null>(null);
  const [previewMode,   setPreviewMode]   = useState(false);
  const [saving,        setSaving]        = useState(false);
  const [toast,         setToast]         = useState<{msg:string;ok:boolean}|null>(null);
  const [lastSaved,     setLastSaved]     = useState<{time:string;count:number;github:boolean}|null>(null);
  const [showShortcuts, setShowShortcuts] = useState(false);

  type HistEntry = {
    dom:        string;
    tweaks:     Record<string, TweakOverride>;
    domIns:     DomInsertion[];
    cssVars:    Record<string, string>;
    blockOrder: Record<string, string[]>;
  };
  const histRef        = useRef<HistEntry[]>([]);
  const histIdxRef     = useRef(-1);
  // Refs kept in sync with state so pushHistory can read them without deps
  const tweaksRef      = useRef(tweaks);
  const domInsRef      = useRef(domInsertions);
  const cssVarsRef     = useRef(cssVars);
  const blockOrderRef  = useRef(blockOrder);
  useEffect(()=>{ tweaksRef.current = tweaks; },     [tweaks]);
  useEffect(()=>{ domInsRef.current = domInsertions; },[domInsertions]);
  useEffect(()=>{ cssVarsRef.current = cssVars; },    [cssVars]);
  useEffect(()=>{ blockOrderRef.current = blockOrder; },[blockOrder]);

  const copiedStyleRef= useRef<Record<string,string>>({});
  const kbRef         = useRef<(e:KeyboardEvent)=>void>(null!);
  const [canUndo, setCanUndo] = useState(false);
  const [canRedo, setCanRedo] = useState(false);
  const [isInlineEditing, setIsInlineEditing] = useState(false);
  const [zoom, setZoom] = useState(100); // %

  /* ── Scan ────────────────────────────────────────────────────────── */
  const rescan = useCallback(()=>{
    const root=getRoot(), used=new Set<string>(), ns:PageNode[]=[];
    for(const child of Array.from(root.children as HTMLCollectionOf<HTMLElement>)){
      if(isEditorEl(child)) continue;
      const n=buildTree(child,0,used); if(n) ns.push(n);
    }
    setNodes(ns);
    setExpanded(prev=>{const next=new Set(prev);ns.forEach(n=>next.add(n.id));return next;});
  },[]);

  /* ── History ─────────────────────────────────────────────────────── */
  // Snapshot complet : DOM + état React (tweaks, domInsertions, cssVars, blockOrder)
  // Évite le désync DOM/state qui causait les doublons et bugs après Cmd+Z
  const pushHistory = useCallback(()=>{
    const entry: HistEntry = {
      dom:        getRoot().innerHTML,
      tweaks:     tweaksRef.current,
      domIns:     domInsRef.current,
      cssVars:    cssVarsRef.current,
      blockOrder: blockOrderRef.current,
    };
    const hist=histRef.current.slice(0,histIdxRef.current+1);
    hist.push(entry); if(hist.length>40) hist.shift();
    histRef.current=hist; histIdxRef.current=hist.length-1;
    setCanUndo(hist.length>1); setCanRedo(false);
  },[]);

  const undo=useCallback(()=>{
    if(histIdxRef.current<=0) return;
    histIdxRef.current--;
    const entry=histRef.current[histIdxRef.current];
    getRoot().innerHTML=entry.dom;
    restoreState({ tweaks: entry.tweaks, domInsertions: entry.domIns, cssVars: entry.cssVars, blockOrder: entry.blockOrder });
    setCanUndo(histIdxRef.current>0); setCanRedo(true);
    setTimeout(rescan,50);
  },[rescan, restoreState]);

  const redo=useCallback(()=>{
    if(histIdxRef.current>=histRef.current.length-1) return;
    histIdxRef.current++;
    const entry=histRef.current[histIdxRef.current];
    getRoot().innerHTML=entry.dom;
    restoreState({ tweaks: entry.tweaks, domInsertions: entry.domIns, cssVars: entry.cssVars, blockOrder: entry.blockOrder });
    setCanUndo(true); setCanRedo(histIdxRef.current<histRef.current.length-1);
    setTimeout(rescan,50);
  },[rescan, restoreState]);

  /* ── Insert ──────────────────────────────────────────────────────── */
  // mode "after"  → insérer APRÈS anchorId (Insert panel)
  // mode "before" → insérer AVANT anchorId (menu contextuel "Ajouter avant")
  const insertElement=useCallback((tag:string,text:string,anchorId?:string|null,mode:"after"|"before"="after")=>{
    pushHistory();
    const el=document.createElement(tag);
    const id=`ins-${tag}-${Date.now()}`;
    el.setAttribute("data-tweak-id",id);
    if(text) el.textContent=text;
    let initStyle="";
    if(tag==="hr"){initStyle="border:none;border-top:1px solid rgba(0,0,0,0.12);margin:0;";el.style.cssText=initStyle;}
    if(tag==="div"){
      initStyle="display:flex;flex-direction:column;gap:16px;padding:24px 0;min-height:40px;";
      el.style.cssText=initStyle;
      el.setAttribute("data-tweak-label","Conteneur");
    }
    const anchorEl=anchorId?document.querySelector(`[data-tweak-id="${anchorId}"]`) as HTMLElement|null:null;
    if(anchorEl?.parentElement){
      if(mode==="after") anchorEl.parentElement.insertBefore(el,anchorEl.nextSibling);
      else               anchorEl.parentElement.insertBefore(el,anchorEl);
    } else {
      getRoot().appendChild(el);
    }
    // Persist so the element survives page re-renders
    const ins={id,tag,html:text,style:initStyle||undefined,
      ...(anchorId?(mode==="after"?{after:anchorId}:{before:anchorId}):{}),
    };
    addDomInsertion(ins);
    setSelectedId(id); setTimeout(rescan,50);
  },[pushHistory,setSelectedId,rescan,addDomInsertion]);

  /* ── Delete ──────────────────────────────────────────────────────── */
  const deleteNode=useCallback((id:string)=>{
    pushHistory();
    document.querySelector(`[data-tweak-id="${id}"]`)?.remove();
    if(selectedId===id) setSelectedId(null);
    // Élément inséré par l'éditeur → retirer de domInsertions (ne sera pas recréé)
    // Élément source React → marquer hidden:true pour que display:none persiste au reload
    if(domInsertions.some(ins=>ins.id===id)){
      removeDomInsertion(id);
    } else {
      setTweak(id,{hidden:true,style:{}});
    }
    setTimeout(rescan,50);
  },[pushHistory,selectedId,setSelectedId,rescan,removeDomInsertion,domInsertions,setTweak]);

  /* ── Move ↑/↓ ───────────────────────────────────────────────────── */
  const moveElement=useCallback((id:string,dir:-1|1)=>{
    const srcEl=document.querySelector(`[data-tweak-id="${id}"]`) as HTMLElement|null;
    if(!srcEl?.parentElement) return;
    const parent=srcEl.parentElement;
    const sibs=Array.from(parent.children) as HTMLElement[];
    const si=sibs.indexOf(srcEl), ti=si+dir;
    if(ti<0||ti>=sibs.length) return;
    const tgtEl=sibs[ti]; if(isEditorEl(tgtEl)) return;
    pushHistory();
    if(dir===-1) parent.insertBefore(srcEl,tgtEl); else parent.insertBefore(tgtEl,srcEl);
    let pid=parent.getAttribute("data-tweak-id");
    if(!pid){pid=genStableId(parent);parent.setAttribute("data-tweak-id",pid);}
    const childIds=Array.from(parent.querySelectorAll(":scope > [data-tweak-id]")).map(c=>c.getAttribute("data-tweak-id")!);
    setBlockOrder({...blockOrder,[pid]:childIds}); rescan();
  },[pushHistory,blockOrder,setBlockOrder,rescan]);

  /* ── Duplicate ───────────────────────────────────────────────────── */
  const duplicate=useCallback((id:string)=>{
    const src=document.querySelector(`[data-tweak-id="${id}"]`) as HTMLElement|null;
    if(!src?.parentElement) return;
    pushHistory();
    const clone=src.cloneNode(true) as HTMLElement;
    const nid=`dup-${Date.now()}`;
    clone.setAttribute("data-tweak-id",nid);
    clone.querySelectorAll("[data-tweak-id]").forEach((c,i)=>c.setAttribute("data-tweak-id",`${nid}-c${i}`));
    src.parentElement.insertBefore(clone,src.nextSibling);
    setSelectedId(nid); setTimeout(rescan,50);
  },[pushHistory,setSelectedId,rescan]);

  /* ── Wrap in Auto Layout ─────────────────────────────────────────── */
  const wrapAL=useCallback((id:string)=>{
    const src=document.querySelector(`[data-tweak-id="${id}"]`) as HTMLElement|null;
    if(!src?.parentElement) return;
    pushHistory();
    const wrap=document.createElement("div");
    const wid=`frame-${Date.now()}`;
    wrap.setAttribute("data-tweak-id",wid);
    wrap.setAttribute("data-tweak-label","Auto Layout");
    wrap.style.cssText="display:flex;flex-direction:column;gap:16px;padding:24px 0;";
    src.parentElement.insertBefore(wrap,src); wrap.appendChild(src);
    setSelectedId(wid); setTimeout(rescan,50);
  },[pushHistory,setSelectedId,rescan]);

  /* ── Select next/prev in tree ───────────────────────────────────── */
  const selectNext=useCallback((dir:1|-1)=>{
    const flat:string[]=[];
    function flatten(ns:PageNode[]){for(const n of ns){flat.push(n.id);flatten(n.children);}}
    flatten(nodes);
    if(!flat.length) return;
    const idx=selectedId?flat.indexOf(selectedId):-1;
    const next=idx===-1?flat[0]:flat[(idx+dir+flat.length)%flat.length];
    setSelectedId(next);
    document.querySelector(`[data-tweak-id="${next}"]`)?.scrollIntoView({block:"nearest",behavior:"smooth"});
  },[nodes,selectedId,setSelectedId]);

  /* ── Move to first/last sibling ─────────────────────────────────── */
  const moveToEdge=useCallback((id:string,edge:"first"|"last")=>{
    const src=document.querySelector(`[data-tweak-id="${id}"]`) as HTMLElement|null;
    if(!src?.parentElement) return;
    pushHistory();
    if(edge==="first") src.parentElement.prepend(src); else src.parentElement.append(src);
    setTimeout(rescan,50);
  },[pushHistory,rescan]);

  /* ── Inline text edit ────────────────────────────────────────────── */
  const startInlineEdit=useCallback((id:string)=>{
    const el=document.querySelector(`[data-tweak-id="${id}"]`) as HTMLElement|null;
    if(!el||!INLINE_EDITABLE.has(el.tagName.toLowerCase())) return;
    pushHistory();
    el.setAttribute("contenteditable","true"); el.focus();
    const range=document.createRange(); range.selectNodeContents(el);
    window.getSelection()?.removeAllRanges(); window.getSelection()?.addRange(range);
    setIsInlineEditing(true);
    const finish=()=>{
      el.removeAttribute("contenteditable");
      setTweak(id,{text:el.innerHTML});
      setIsInlineEditing(false);
      setTimeout(rescan,80);
    };
    el.addEventListener("blur",finish,{once:true});
    el.addEventListener("keydown",(e:KeyboardEvent)=>{if(e.key==="Escape") el.blur();},{once:true});
  },[pushHistory,setTweak,rescan]);

  /* ── Context menu dispatch ───────────────────────────────────────── */
  const ctxAction=useCallback((action:string,nodeId:string|null)=>{
    setCtxMenu(null);
    switch(action){
      case "add-h1":    insertElement("h1","Titre principal",nodeId,"before"); break;
      case "add-h2":    insertElement("h2","Titre de section",nodeId,"before"); break;
      case "add-h3":    insertElement("h3","Sous-titre",nodeId,"before"); break;
      case "add-p":     insertElement("p","Votre texte ici.",nodeId,"before"); break;
      case "add-hr":    insertElement("hr","",nodeId,"before"); break;
      case "add-div":   insertElement("div","",nodeId,"before"); break;
      case "wrap-al":   nodeId&&wrapAL(nodeId); break;
      case "move-up":   nodeId&&moveElement(nodeId,-1); break;
      case "move-down": nodeId&&moveElement(nodeId,1); break;
      case "duplicate": nodeId&&duplicate(nodeId); break;
      case "hide":      nodeId&&setTweak(nodeId,{hidden:!tweaks[nodeId]?.hidden,style:{}}); break;
      case "edit-text": nodeId&&startInlineEdit(nodeId); break;
      case "delete":    nodeId&&deleteNode(nodeId); break;
    }
  },[insertElement,wrapAL,moveElement,duplicate,setTweak,tweaks,startInlineEdit,deleteNode]);

  /* ── Drag & Drop (layer panel) ───────────────────────────────────── */
  const handleLayerDrop=useCallback((targetId:string)=>{
    if(!draggingId||!dropSt||targetId===draggingId) return;
    const srcEl=document.querySelector(`[data-tweak-id="${draggingId}"]`) as HTMLElement|null;
    const tgtEl=document.querySelector(`[data-tweak-id="${targetId}"]`) as HTMLElement|null;
    if(!srcEl||!tgtEl||tgtEl.contains(srcEl)) return;
    pushHistory();
    if(dropSt.pos==="before") tgtEl.parentElement?.insertBefore(srcEl,tgtEl);
    else tgtEl.parentElement?.insertBefore(srcEl,tgtEl.nextSibling);
    setDraggingId(null); setDropSt(null); setTimeout(rescan,50);
  },[draggingId,dropSt,pushHistory,rescan]);

  /* ── Mode vue : appliquer les tweaks AVANT le premier paint (pas de flash) ── */
  useLayoutEffect(()=>{
    if(editMode) return;

    // rescan() pose data-tweak-id sur tous les éléments source
    // → les règles CSS [data-tweak-id="X"]{...} matchent immédiatement
    rescan();

    // Tweaks style : réappliquer directement au DOM à la fermeture de l'éditeur
    for(const[id,tw] of Object.entries(tweaksRef.current)){
      const el=document.querySelector(`[data-tweak-id="${id}"]`) as HTMLElement|null;
      if(!el) continue;
      if(tw.hidden){ el.style.setProperty("display","none","important"); continue; }
      for(const[k,v] of Object.entries(tw.style??{})){
        if(!v&&v!==0) continue;
        const cp=k.replace(/([A-Z])/g,m=>"-"+m.toLowerCase());
        el.style.setProperty(cp,String(v),"important");
      }
    }

    // Tweaks texte : useLayoutEffect([tweaks]) a tourné avant que les IDs soient là
    for(const[id,tw] of Object.entries(tweaksRef.current)){
      if(!tw.text) continue;
      const el=document.querySelector(`[data-tweak-id="${id}"]`) as HTMLElement|null;
      if(el&&!el.hasAttribute("data-no-text-tweak")&&el.innerHTML!==tw.text) el.innerHTML=tw.text;
    }

    // DOM insertions — ancres auto-* ont maintenant leurs IDs
    for(const ins of domInsRef.current){
      if(document.querySelector(`[data-tweak-id="${ins.id}"]`)) continue;
      const el=document.createElement(ins.tag);
      el.setAttribute("data-tweak-id",ins.id);
      const twIns=tweaksRef.current[ins.id];
      if(twIns?.text) el.innerHTML=twIns.text;
      else if(ins.html) el.innerHTML=ins.html;
      if(ins.style) el.style.cssText=ins.style;
      if(ins.before){
        const ref=document.querySelector(`[data-tweak-id="${ins.before}"]`);
        if(ref?.parentElement) ref.parentElement.insertBefore(el,ref);
      } else if(ins.after){
        const ref=document.querySelector(`[data-tweak-id="${ins.after}"]`);
        if(ref?.parentElement) ref.parentElement.insertBefore(el,ref.nextSibling);
      } else { getRoot().appendChild(el); }
    }

    // Block order
    for(const[parentId,childIds] of Object.entries(blockOrderRef.current)){
      const parent=document.querySelector(`[data-tweak-id="${parentId}"]`);
      if(!parent) continue;
      for(const childId of childIds){
        const child=parent.querySelector(`:scope > [data-tweak-id="${childId}"]`);
        if(child) parent.appendChild(child);
      }
    }
  },[editMode,pathname,rescan]);

  /* ── Mode édition : rescan + history après animation d'entrée (600ms) ── */
  useEffect(()=>{
    if(!editMode) return;
    const t=setTimeout(()=>{rescan();pushHistory();},600);
    return()=>clearTimeout(t);
  },[editMode,pathname,rescan,pushHistory]);

  useEffect(()=>{
    const EL="tweak-editor-css";
    if(!editMode||previewMode){ document.getElementById(EL)?.remove(); return; }
    const css=`
      [data-tweak-id]{outline:1.5px dashed rgba(196,61,32,0.25)!important;outline-offset:2px;}
      [data-tweak-id]:hover{outline:2px solid ${rouge}!important;cursor:pointer!important;}
      [data-tweak-selected="true"]{outline:2px solid ${rouge}!important;box-shadow:0 0 0 4px rgba(196,61,32,0.1)!important;}
      [data-page-scroll]{top:44px!important;left:0!important;right:0!important;bottom:0!important;position:fixed!important;overflow-y:auto!important;background:#d8d8d8!important;}
      [data-page-scroll]>*{zoom:${zoom/100}!important;transition:zoom .15s ease!important;}
      [data-page-root]{top:44px!important;left:${PANEL_W}px!important;right:0!important;bottom:0!important;position:fixed!important;overflow:hidden!important;transform:scale(${zoom/100})!important;transform-origin:center center!important;transition:transform .15s ease!important;}
      html,body{background:#d8d8d8!important;overflow:hidden!important;}
    `;
    let s=document.getElementById(EL) as HTMLStyleElement|null;
    if(!s){s=document.createElement("style");s.id=EL;document.head.appendChild(s);}
    s.textContent=css;
  },[editMode,previewMode,selectedId,zoom]);

  useEffect(()=>()=>{document.getElementById("tweak-editor-css")?.remove();},[]);

  useLayoutEffect(()=>{
    const EL="tweak-css-vars";
    let el=document.getElementById(EL) as HTMLStyleElement|null;
    if(!el){el=document.createElement("style");el.id=EL;document.head.appendChild(el);}
    const rules=Object.entries(cssVars).map(([k,v])=>`${k}: ${v};`).join("\n");
    el.textContent=rules?`:root{${rules}}`:"";
  },[cssVars]);

  useLayoutEffect(()=>{
    const EL="tweak-styles";
    let el=document.getElementById(EL) as HTMLStyleElement|null;
    if(!el){el=document.createElement("style");el.id=EL;document.head.appendChild(el);}
    const rules=Object.entries(tweaks).map(([id,tw])=>{
      const props:string[]=[];
      if(tw.hidden) props.push("display:none!important");
      for(const[k,v] of Object.entries(tw.style??{})){
        if(!v&&v!==0) continue;
        const key=k.replace(/([A-Z])/g,m=>"-"+m.toLowerCase());
        const raw=String(v);
        const val=(typeof v==="number"||/^\d+(?:\.\d+)?$/.test(raw))?`${raw}px`:raw;
        props.push(`${key}:${val}!important`);
      }
      return props.length?`[data-tweak-id="${id}"]{${props.join(";")}}`:"";
    }).filter(Boolean).join("\n");
    el.textContent=rules;
  },[tweaks,editMode]);

  useLayoutEffect(()=>{
    for(const[id,tw] of Object.entries(tweaks)){
      if(!tw.text) continue;
      const el=document.querySelector(`[data-tweak-id="${id}"]`) as HTMLElement|null;
      if(el&&!el.hasAttribute("data-no-text-tweak")&&el.innerHTML!==tw.text) el.innerHTML=tw.text;
    }
  },[tweaks]);

  useEffect(()=>{
    if(Object.keys(blockOrder).length===0) return;
    for(const[parentId,childIds] of Object.entries(blockOrder)){
      const parent=document.querySelector(`[data-tweak-id="${parentId}"]`);
      if(!parent) continue;
      for(const childId of childIds){
        const child=parent.querySelector(`:scope > [data-tweak-id="${childId}"]`);
        if(child) parent.appendChild(child);
      }
    }
  },[blockOrder,pathname]);

  useEffect(()=>{
    if(domInsertions.length===0) return;
    for(const ins of domInsertions){
      if(document.querySelector(`[data-tweak-id="${ins.id}"]`)) continue;
      const el=document.createElement(ins.tag);
      el.setAttribute("data-tweak-id",ins.id);
      const twIns2=tweaksRef.current[ins.id];
      if(twIns2?.text) el.innerHTML=twIns2.text;
      else if(ins.html) el.innerHTML=ins.html;
      if(ins.style) el.style.cssText=ins.style; // restore initial styles (hr border, div flex…)
      if(ins.before){
        const ref=document.querySelector(`[data-tweak-id="${ins.before}"]`);
        if(!ref?.parentElement) continue;
        ref.parentElement.insertBefore(el,ref);
      } else if(ins.after){
        const ref=document.querySelector(`[data-tweak-id="${ins.after}"]`);
        if(!ref?.parentElement) continue;
        ref.parentElement.insertBefore(el,ref.nextSibling);
      } else {
        getRoot().appendChild(el);
      }
    }
  },[domInsertions,pathname]);

  useEffect(()=>{
    document.querySelectorAll("[data-tweak-selected]").forEach(e=>e.removeAttribute("data-tweak-selected"));
    if(selectedId) document.querySelector(`[data-tweak-id="${selectedId}"]`)?.setAttribute("data-tweak-selected","true");
  },[selectedId]);

  /* ── Save ────────────────────────────────────────────────────────── */
  const handleSave=useCallback(async()=>{
    setSaving(true);
    const r=await save(); setSaving(false);
    if(r.ok){
      const d=new Date();
      const hm=`${d.getHours().toString().padStart(2,"0")}:${d.getMinutes().toString().padStart(2,"0")}`;
      setLastSaved({time:hm, count:Object.keys(tweaksRef.current).length, github:!r.local});
    }
    const msg=r.ok
      ? (r.local ? "✓ Sauvegardé (config GitHub manquante)" : "✓ Publié sur GitHub")
      : `Erreur : ${r.error}`;
    setToast({msg,ok:!!r.ok});
    setTimeout(()=>setToast(null),4500);
  },[save]);

  /* ── Keyboard handler (ref pattern — fresh closure, registers once) ── */
  kbRef.current=(e:KeyboardEvent)=>{
    if(!editMode) return;
    const ae=document.activeElement;
    const inInput=ae&&(ae.tagName==="INPUT"||ae.tagName==="TEXTAREA"||(ae as HTMLElement).isContentEditable);

    // Always active
    if(e.key==="Escape"){setSelectedId(null);setCtxMenu(null);return;}
    if((e.metaKey||e.ctrlKey)&&!e.shiftKey&&e.key==="z"){e.preventDefault();undo();return;}
    if((e.metaKey||e.ctrlKey)&&(e.key==="y"||(e.shiftKey&&e.key==="z"))){e.preventDefault();redo();return;}
    if((e.metaKey||e.ctrlKey)&&e.key==="s"){e.preventDefault();handleSave();return;}
    if(e.key==="?"&&!inInput){setShowShortcuts(p=>!p);return;}

    if(inInput) return;

    // ── Navigation ──
    if(e.key==="Tab"){e.preventDefault();selectNext(e.shiftKey?-1:1);return;}

    // ── Delete (Delete ou Backspace) ──
    if((e.key==="Delete"||e.key==="Backspace")&&selectedId){e.preventDefault();deleteNode(selectedId);return;}

    // ── Édition inline ──
    if(e.key==="Enter"&&selectedId){e.preventDefault();startInlineEdit(selectedId);return;}

    // ── Dupliquer ──
    if((e.metaKey||e.ctrlKey)&&e.key==="d"&&selectedId){e.preventDefault();duplicate(selectedId);return;}

    // ── Auto Layout (⌘G ou ⇧A) ──
    if((e.metaKey||e.ctrlKey)&&e.key==="g"&&selectedId){e.preventDefault();wrapAL(selectedId);return;}
    if(e.shiftKey&&!e.metaKey&&!e.ctrlKey&&e.key.toLowerCase()==="a"&&selectedId){e.preventDefault();wrapAL(selectedId);return;}

    // ── Afficher/Masquer ⌘⇧H ──
    if((e.metaKey||e.ctrlKey)&&e.shiftKey&&e.key.toLowerCase()==="h"&&selectedId){
      e.preventDefault();setTweak(selectedId,{hidden:!tweaks[selectedId]?.hidden,style:{}});return;
    }

    // ── Ordre calques ──
    if((e.metaKey||e.ctrlKey)&&!e.shiftKey&&e.key==="]"&&selectedId){e.preventDefault();moveElement(selectedId,1);return;}
    if((e.metaKey||e.ctrlKey)&&!e.shiftKey&&e.key==="["&&selectedId){e.preventDefault();moveElement(selectedId,-1);return;}
    if((e.metaKey||e.ctrlKey)&&e.shiftKey&&e.key==="}"&&selectedId){e.preventDefault();moveToEdge(selectedId,"last");return;}
    if((e.metaKey||e.ctrlKey)&&e.shiftKey&&e.key==="{"&&selectedId){e.preventDefault();moveToEdge(selectedId,"first");return;}
    if(!e.metaKey&&!e.ctrlKey&&e.key==="]"&&selectedId){e.preventDefault();moveElement(selectedId,1);return;}
    if(!e.metaKey&&!e.ctrlKey&&e.key==="["&&selectedId){e.preventDefault();moveElement(selectedId,-1);return;}

    // ── Typographie ──
    if((e.metaKey||e.ctrlKey)&&e.key==="b"&&selectedId){
      e.preventDefault();
      const el=document.querySelector(`[data-tweak-id="${selectedId}"]`) as HTMLElement|null;
      if(el){const bold=parseInt(window.getComputedStyle(el).fontWeight)>=600;setTweak(selectedId,{style:{fontWeight:bold?400:700}});}
      return;
    }
    if((e.metaKey||e.ctrlKey)&&e.key==="i"&&selectedId){
      e.preventDefault();
      const el=document.querySelector(`[data-tweak-id="${selectedId}"]`) as HTMLElement|null;
      if(el){const ital=window.getComputedStyle(el).fontStyle==="italic";setTweak(selectedId,{style:{fontStyle:ital?"normal":"italic"}});}
      return;
    }

    // ── Copier/coller style ⌥⌘C / ⌥⌘V ──
    if((e.metaKey||e.ctrlKey)&&e.altKey&&e.key==="c"&&selectedId){
      e.preventDefault();
      const el=document.querySelector(`[data-tweak-id="${selectedId}"]`) as HTMLElement|null;
      if(el){
        const cs=window.getComputedStyle(el);
        copiedStyleRef.current={fontSize:cs.fontSize,fontFamily:cs.fontFamily,fontWeight:cs.fontWeight,
          color:cs.color,background:cs.backgroundColor,padding:cs.padding,
          borderRadius:cs.borderRadius,lineHeight:cs.lineHeight,letterSpacing:cs.letterSpacing};
        setToast({msg:"Style copié",ok:true}); setTimeout(()=>setToast(null),1500);
      }
      return;
    }
    if((e.metaKey||e.ctrlKey)&&e.altKey&&e.key==="v"&&selectedId&&Object.keys(copiedStyleRef.current).length>0){
      e.preventDefault();
      setTweak(selectedId,{style:copiedStyleRef.current as CSSProperties});
      return;
    }

    // ── Nudge (flèches) ──
    if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e.key)&&selectedId){
      e.preventDefault();
      const delta=e.shiftKey?10:1;
      const el=document.querySelector(`[data-tweak-id="${selectedId}"]`) as HTMLElement|null;
      if(el){
        const cs=window.getComputedStyle(el);
        if(e.key==="ArrowUp"||e.key==="ArrowDown"){
          const cur=parseFloat(cs.marginTop)||0;
          const nv=cur+(e.key==="ArrowUp"?-delta:delta);
          el.style.setProperty("margin-top",`${nv}px`,"important");
          setTweak(selectedId,{style:{marginTop:`${nv}px`}});
        } else {
          const cur=parseFloat(cs.marginLeft)||0;
          const nv=cur+(e.key==="ArrowLeft"?-delta:delta);
          el.style.setProperty("margin-left",`${nv}px`,"important");
          setTweak(selectedId,{style:{marginLeft:`${nv}px`}});
        }
      }
      return;
    }

    // ── Panneau Insérer ──
    if((e.metaKey||e.ctrlKey)&&e.key==="/"){e.preventDefault();setLeftTab("insert");return;}

    // ── Aperçu ⇧Espace ──
    if(e.shiftKey&&e.key===" "){e.preventDefault();setPreviewMode(true);return;}
  };

  useEffect(()=>{
    if(!editMode) return;
    const h=(e:KeyboardEvent)=>kbRef.current(e);
    window.addEventListener("keydown",h);
    return()=>window.removeEventListener("keydown",h);
  },[editMode]);

  /* ── Canvas overlay ──────────────────────────────────────────────── */
  const handleOverlayClick=useCallback((e:React.MouseEvent)=>{
    if(ctxMenu){setCtxMenu(null);return;}
    const ov=overlayRef.current; if(!ov) return;
    ov.style.pointerEvents="none";
    const hit=document.elementFromPoint(e.clientX,e.clientY) as HTMLElement|null;
    ov.style.pointerEvents="auto";
    if(!hit||hit.closest("[data-tweak-editor]")) return;
    const tagged=hit.closest("[data-tweak-id]") as HTMLElement|null;
    if(tagged?.dataset?.tweakId){setSelectedId(tagged.dataset.tweakId);return;}
    const TT=new Set(["P","H1","H2","H3","H4","H5","H6","SPAN","A","LI","LABEL","FIGCAPTION","BLOCKQUOTE","HR","BUTTON","STRONG","EM"]);
    const cand=TT.has(hit.tagName)?hit
      :(hit.closest("[style*='background'],[style*='border-radius'],[style*='padding']") as HTMLElement|null)
      ??(hit.closest("div,section,article,main,header,footer") as HTMLElement|null)
      ??hit;
    if(!cand||cand===document.body){setSelectedId(null);return;}
    if(cand.closest("[data-tweak-editor]")) return;
    const id=genStableId(cand);
    cand.setAttribute("data-tweak-id",id);
    setTweak(id,{label:inferLabel(cand),style:{}}); setSelectedId(id);
    setTimeout(rescan,50);
  },[ctxMenu,setSelectedId,setTweak,rescan]);

  const handleOverlayDbl=useCallback((e:React.MouseEvent)=>{
    const ov=overlayRef.current; if(!ov) return;
    ov.style.pointerEvents="none";
    const hit=document.elementFromPoint(e.clientX,e.clientY) as HTMLElement|null;
    ov.style.pointerEvents="auto";
    if(!hit||hit.closest("[data-tweak-editor]")) return;

    // Trouver l'élément texte le plus proche du point de clic (remonte le DOM)
    let target: HTMLElement|null=null;
    let cur: HTMLElement|null=hit;
    while(cur&&cur!==document.body){
      if(INLINE_EDITABLE.has(cur.tagName.toLowerCase())){target=cur;break;}
      cur=cur.parentElement;
    }
    if(!target) return;

    // Tag it if not already tagged
    if(!target.getAttribute("data-tweak-id")){
      const id=genStableId(target);
      target.setAttribute("data-tweak-id",id);
      setTweak(id,{label:inferLabel(target),style:{}});
      setTimeout(rescan,50);
    }
    startInlineEdit(target.getAttribute("data-tweak-id")!);
  },[startInlineEdit,setTweak,rescan]);

  const handleOverlayCtx=useCallback((e:React.MouseEvent)=>{
    e.preventDefault();
    const ov=overlayRef.current; if(!ov) return;
    ov.style.pointerEvents="none";
    const hit=document.elementFromPoint(e.clientX,e.clientY) as HTMLElement|null;
    ov.style.pointerEvents="auto";
    const tagged=hit?.closest("[data-tweak-id]") as HTMLElement|null;
    setCtxMenu({x:e.clientX,y:e.clientY,nodeId:tagged?.getAttribute("data-tweak-id")??null});
  },[]);

  /* ── Layer handlers ──────────────────────────────────────────────── */
  const lh: LH = {
    select:(id)=>{ setSelectedId(id); document.querySelector(`[data-tweak-id="${id}"]`)?.scrollIntoView({block:"nearest",behavior:"smooth"}); },
    toggleExpand:(id)=>setExpanded(p=>{const n=new Set(p);n.has(id)?n.delete(id):n.add(id);return n;}),
    toggleHide:(id,cur)=>setTweak(id,{hidden:!cur,style:{}}),
    del:deleteNode,
    ctxMenu:(id,x,y)=>setCtxMenu({x,y,nodeId:id}),
    dragStart:(id)=>setDraggingId(id),
    dragOver:(id,clientY,rect)=>{
      if(id===draggingId) return;
      setDropSt({targetId:id,pos:clientY<rect.top+rect.height/2?"before":"after"});
    },
    drop:handleLayerDrop,
    dragEnd:()=>{setDraggingId(null);setDropSt(null);},
  };

  /* ── Closed ──────────────────────────────────────────────────────── */
  if(!editMode){
    return(
      <button data-tweak-editor="1" onClick={()=>setEditMode(true)} title="Ouvrir l'éditeur"
        style={{position:"fixed",bottom:18,right:18,zIndex:9999,width:38,height:38,borderRadius:"50%",background:ink,border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 4px 14px rgba(0,0,0,0.35)"}}
        onMouseEnter={e=>{e.currentTarget.style.background=rouge;}}
        onMouseLeave={e=>{e.currentTarget.style.background=ink;}}
      ><PenIcon/></button>
    );
  }

  /* ── Preview ─────────────────────────────────────────────────────── */
  if(previewMode){
    return(
      <button data-tweak-editor="1" onClick={()=>setPreviewMode(false)}
        style={{position:"fixed",bottom:18,right:18,zIndex:9999,background:rouge,border:"none",borderRadius:8,color:"#fff",cursor:"pointer",fontSize:11,fontFamily:"'Inter',sans-serif",padding:"7px 14px",boxShadow:"0 4px 14px rgba(0,0,0,0.35)"}}>
        ✕ Quitter l'aperçu
      </button>
    );
  }

  /* ── Editor ──────────────────────────────────────────────────────── */
  return(
    <>
      {/* Canvas overlay */}
      <div ref={overlayRef} data-tweak-editor="1"
        onClick={handleOverlayClick} onDoubleClick={handleOverlayDbl} onContextMenu={handleOverlayCtx}
        style={{position:"fixed",inset:0,zIndex:9000,cursor:"crosshair",pointerEvents:isInlineEditing?"none":"auto"}}
        onWheel={e=>{const sc=document.querySelector("[data-page-scroll]") as HTMLElement|null;if(sc)sc.scrollTop+=e.deltaY;}}
      />

      {/* Context menu */}
      {ctxMenu&&(
        <ContextMenu x={ctxMenu.x} y={ctxMenu.y} nodeId={ctxMenu.nodeId}
          isHidden={!!(ctxMenu.nodeId&&tweaks[ctxMenu.nodeId]?.hidden)}
          onAction={ctxAction} onClose={()=>setCtxMenu(null)}/>
      )}

      {/* TOP BAR */}
      <div data-tweak-editor="1" style={{position:"fixed",top:0,left:0,right:0,zIndex:9999,height:44,background:panelBg,backdropFilter:"blur(16px)",borderBottom:panelBd,display:"flex",alignItems:"center",gap:4,padding:"0 10px",fontFamily:"'Inter',sans-serif"}}>
        <TopBtn onClick={()=>{setEditMode(false);setSelectedId(null);}}>✕</TopBtn>
        <Divider/>
        <TopBtn onClick={undo} title="Annuler (⌘Z)" style={{opacity:canUndo?1:0.3}}>↩</TopBtn>
        <TopBtn onClick={redo} title="Rétablir (⌘⇧Z)" style={{opacity:canRedo?1:0.3}}>↪</TopBtn>
        <Divider/>
        <TopBtn onClick={()=>setZoom(z=>Math.max(60,z-10))} title="Zoom arrière">−</TopBtn>
        <span style={{fontSize:11,color:muted,minWidth:36,textAlign:"center",fontVariantNumeric:"tabular-nums"}}>{zoom}%</span>
        <TopBtn onClick={()=>setZoom(z=>Math.min(100,z+10))} title="Zoom avant">+</TopBtn>
        <Divider/>
        <span style={{flex:1,fontSize:11,color:muted,textAlign:"center",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>
          {selectedId?(tweaks[selectedId]?.label??selectedId):"Cliquer · Double-clic éditer · Clic droit menu"}
        </span>
        {dirty&&<span style={{fontSize:10,color:rouge,fontWeight:600}}>{pendingCount} non publiées</span>}
        {!dirty&&lastSaved&&(
          <span style={{fontSize:10,color:lastSaved.github?"#3c9e3c":"#888",fontWeight:500,whiteSpace:"nowrap"}} title={lastSaved.github?"Publié sur GitHub":"Sauvegardé localement seulement"}>
            {lastSaved.github?"✓ GitHub":"✓ local"} · {lastSaved.count} overrides · {lastSaved.time}
          </span>
        )}
        <TopBtn onClick={()=>setShowShortcuts(p=>!p)} title="Raccourcis clavier (?)" style={{fontWeight:700,fontSize:13}}>?</TopBtn>
        <TopBtn onClick={()=>setPreviewMode(true)}>👁 Aperçu</TopBtn>
        <TopBtn onClick={handleSave} style={{background:saving?undefined:rouge,color:saving?undefined:"#fff",borderColor:rouge}}>
          {saving?"…":"🚀 Publier"}
        </TopBtn>
      </div>

      {/* LEFT SIDEBAR */}
      <div data-tweak-editor="1" style={{position:"fixed",top:44,left:0,bottom:0,width:PANEL_W,zIndex:9999,background:panelBg,backdropFilter:"blur(16px)",borderRight:panelBd,display:"flex",flexDirection:"column",fontFamily:"'Inter',sans-serif"}}>
        {/* Tabs */}
        <div style={{display:"flex",borderBottom:panelBd,flexShrink:0}}>
          {(["layers","insert"] as const).map(tab=>(
            <button key={tab} onClick={()=>setLeftTab(tab)} style={{flex:1,padding:"9px 0",background:"none",border:"none",borderBottom:leftTab===tab?`2px solid ${rouge}`:"2px solid transparent",cursor:"pointer",fontSize:11,fontWeight:leftTab===tab?600:400,color:leftTab===tab?ink:muted,fontFamily:"'Inter',sans-serif"}}>
              {tab==="layers"?"Calques":"Insérer"}
            </button>
          ))}
        </div>

        {leftTab==="layers"?(
          /* ── Calques ── */
          <div style={{flex:1,overflowY:"auto"}}>
            <div style={{padding:"4px 8px",display:"flex",justifyContent:"flex-end"}}>
              <button onClick={rescan} style={{background:"none",border:"none",cursor:"pointer",color:muted,fontSize:10,fontFamily:"'Inter',sans-serif"}} title="Rafraîchir">↻</button>
            </div>
            {nodes.length===0&&<p style={{fontSize:11,color:muted,padding:"12px",margin:0}}>Chargement…</p>}
            {nodes.map(node=>(
              <LayerItem key={node.id} node={node} depth={0} selectedId={selectedId}
                expanded={expanded} draggingId={draggingId} dropSt={dropSt} tweaks={tweaks} lh={lh}/>
            ))}
          </div>
        ):(
          /* ── Insérer ── */
          <div style={{flex:1,overflowY:"auto",padding:"12px 10px"}}>
            <p style={{fontSize:10,color:muted,margin:"0 0 10px",letterSpacing:"0.08em",textTransform:"uppercase",fontWeight:700}}>
              {selectedId?"Insérer avant la sélection":"Insérer en fin de page"}
            </p>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6}}>
              {INSERT_DEFS.map(def=>(
                <InsertBtn key={def.tag+def.label} def={def} onInsert={()=>insertElement(def.tag,def.text,selectedId)}/>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* RIGHT PANEL */}
      {selectedId&&(
        <PropertiesPanel key={selectedId} id={selectedId}
          tweak={tweaks[selectedId]??{}}
          onUpdate={partial=>setTweak(selectedId,partial)}
          onClose={()=>setSelectedId(null)}/>
      )}

      {/* Toast */}
      {toast&&(
        <div data-tweak-editor="1" style={{position:"fixed",bottom:18,right:18,zIndex:10001,background:toast.ok?"#171717":rouge,color:"#fff",padding:"8px 16px",borderRadius:8,fontSize:12,fontFamily:"'Inter',sans-serif",boxShadow:"0 4px 20px rgba(0,0,0,0.3)"}}>
          {toast.msg}
        </div>
      )}

      {/* Shortcuts modal */}
      {showShortcuts&&<ShortcutsModal onClose={()=>setShowShortcuts(false)}/>}
    </>
  );
}

/* ════════════════════════════════════════════════════════════════════
   LAYER ITEM — recursive
   ════════════════════════════════════════════════════════════════════ */
const TAG_ICONS: Record<string,string> = {
  h1:"H1",h2:"H2",h3:"H3",h4:"H4",h5:"H5",h6:"H6",
  p:"¶",hr:"—",span:"ab",section:"§",article:"☰",main:"⊡",
  header:"⊤",footer:"⊥",nav:"≡",div:"⬡",ul:"≔",ol:"≔",
  li:"·",button:"⬭",blockquote:"❝",figure:"⬚",
};

function LayerItem({node,depth,selectedId,expanded,draggingId,dropSt,tweaks,lh}:{
  node:PageNode; depth:number; selectedId:string|null;
  expanded:Set<string>; draggingId:string|null; dropSt:DropSt|null;
  tweaks:Record<string,{hidden?:boolean}>; lh:LH;
}) {
  const [hovered,setHovered]=useState(false);
  const itemRef=useRef<HTMLDivElement>(null);
  const isSel  = selectedId===node.id;
  const isExp  = expanded.has(node.id);
  const hasKids= node.children.length>0;
  const isHide = !!tweaks[node.id]?.hidden;
  useEffect(()=>{if(isSel&&itemRef.current)itemRef.current.scrollIntoView({block:"nearest",behavior:"smooth"});},[isSel]);
  const isDrag = draggingId===node.id;
  const isBefore=dropSt?.targetId===node.id&&dropSt.pos==="before";
  const isAfter =dropSt?.targetId===node.id&&dropSt.pos==="after";
  const icon=TAG_ICONS[node.tag]??"·";
  const isFrame=FRAME_TAGS.has(node.tag);
  const indentPx=8+depth*14;

  return(
    <div>
      {isBefore&&<div style={{height:2,background:rouge,margin:`0 ${indentPx}px`,borderRadius:1}}/>}
      <div ref={itemRef}
        draggable
        onDragStart={()=>lh.dragStart(node.id)}
        onDragEnd={lh.dragEnd}
        onDragOver={e=>{e.preventDefault();lh.dragOver(node.id,e.clientY,(e.currentTarget as HTMLElement).getBoundingClientRect());}}
        onDrop={e=>{e.preventDefault();lh.drop(node.id);}}
        onMouseEnter={()=>setHovered(true)} onMouseLeave={()=>setHovered(false)}
        onContextMenu={e=>{e.preventDefault();lh.ctxMenu(node.id,e.clientX,e.clientY);}}
        style={{display:"flex",alignItems:"center",paddingLeft:indentPx,paddingRight:4,paddingTop:2,paddingBottom:2,minHeight:26,gap:3,background:isSel?"rgba(196,61,32,0.08)":hovered?"rgba(0,0,0,0.03)":"transparent",borderLeft:isSel?`2px solid ${rouge}`:"2px solid transparent",opacity:isHide?0.4:isDrag?0.4:1,cursor:"pointer"}}
      >
        <span onClick={e=>{e.stopPropagation();hasKids&&lh.toggleExpand(node.id);}}
          style={{fontSize:8,color:muted,width:10,flexShrink:0,lineHeight:1,visibility:hasKids?"visible":"hidden",cursor:hasKids?"pointer":"default",userSelect:"none"}}>
          {isExp?"▾":"▸"}
        </span>
        <span style={{fontSize:8,fontWeight:700,width:14,flexShrink:0,textAlign:"center",color:isFrame?"#0d99ff":muted,fontFamily:"'Inter',sans-serif"}}>
          {icon}
        </span>
        <span onClick={()=>lh.select(node.id)}
          style={{flex:1,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",fontSize:11,fontWeight:isSel?600:400,color:isSel?rouge:ink,fontFamily:"'Inter',sans-serif",userSelect:"none"}}
          title={node.label}>
          {node.label}
        </span>
        {(hovered||isSel)&&(
          <div style={{display:"flex",gap:1,flexShrink:0}}>
            <SmBtn onClick={()=>lh.toggleHide(node.id,isHide)} title={isHide?"Afficher":"Masquer"} style={{color:isHide?rouge:muted,fontSize:10}}>
              {isHide?"○":"●"}
            </SmBtn>
            <SmBtn onClick={()=>lh.del(node.id)} title="Supprimer" style={{color:rouge,fontSize:10}}>✕</SmBtn>
          </div>
        )}
      </div>
      {isAfter&&<div style={{height:2,background:rouge,margin:`0 ${indentPx}px`,borderRadius:1}}/>}
      {isExp&&hasKids&&node.children.map(child=>(
        <LayerItem key={child.id} node={child} depth={depth+1} selectedId={selectedId}
          expanded={expanded} draggingId={draggingId} dropSt={dropSt} tweaks={tweaks} lh={lh}/>
      ))}
    </div>
  );
}

/* ════════════════════════════════════════════════════════════════════
   CONTEXT MENU
   ════════════════════════════════════════════════════════════════════ */
function ContextMenu({x,y,nodeId,isHidden,onAction,onClose}:{
  x:number;y:number;nodeId:string|null;isHidden:boolean;
  onAction:(a:string,id:string|null)=>void; onClose:()=>void;
}) {
  const ref=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const h=(e:MouseEvent)=>{if(ref.current&&!ref.current.contains(e.target as Node)) onClose();};
    setTimeout(()=>document.addEventListener("mousedown",h),10);
    return()=>document.removeEventListener("mousedown",h);
  },[onClose]);
  const W=200,H=330;
  const left=x+W>window.innerWidth?x-W:x;
  const top=y+H>window.innerHeight?y-H:y;

  const mi=(label:string,action:string,danger=false,dim=false)=>(
    <button key={action} onClick={()=>!dim&&onAction(action,nodeId)}
      style={{display:"block",width:"100%",textAlign:"left",background:"none",border:"none",padding:"5px 12px",cursor:dim?"default":"pointer",fontSize:11,fontFamily:"'Inter',sans-serif",color:dim?muted:danger?rouge:ink,opacity:dim?0.45:1}}
      onMouseEnter={e=>{if(!dim)(e.currentTarget as HTMLButtonElement).style.background="rgba(0,0,0,0.05)";}}
      onMouseLeave={e=>{(e.currentTarget as HTMLButtonElement).style.background="none";}}
    >{label}</button>
  );
  const sep=()=><div style={{height:1,background:"rgba(0,0,0,0.08)",margin:"3px 0"}}/>;
  const lbl=(t:string)=><div style={{padding:"5px 12px 2px",fontSize:9,fontWeight:700,letterSpacing:"0.1em",textTransform:"uppercase",color:muted,fontFamily:"'Inter',sans-serif"}}>{t}</div>;

  return(
    <div ref={ref} data-tweak-editor="1" style={{position:"fixed",left,top,zIndex:10000,background:panelBg,border:panelBd,borderRadius:8,boxShadow:"0 8px 32px rgba(0,0,0,0.18)",width:W,padding:"4px 0"}}>
      {nodeId&&mi("✎  Modifier le texte","edit-text")}
      {sep()}
      {lbl("Ajouter avant")}
      {mi("H1  Titre principal","add-h1")}
      {mi("H2  Titre de section","add-h2")}
      {mi("H3  Sous-titre","add-h3")}
      {mi("¶  Paragraphe","add-p")}
      {mi("—  Séparateur","add-hr")}
      {mi("⬡  Conteneur","add-div")}
      {sep()}
      {lbl("Organiser")}
      {mi("⬡  Envelopper dans Auto Layout","wrap-al",false,!nodeId)}
      {mi("↑  Monter","move-up",false,!nodeId)}
      {mi("↓  Descendre","move-down",false,!nodeId)}
      {sep()}
      {mi("⧉  Dupliquer","duplicate",false,!nodeId)}
      {mi(isHidden?"●  Afficher":"○  Masquer","hide",false,!nodeId)}
      {sep()}
      {mi("✕  Supprimer","delete",true,!nodeId)}
    </div>
  );
}

/* ── Insert button ─────────────────────────────────────────────────── */
function InsertBtn({def,onInsert}:{def:{label:string;tag:string;icon:string};onInsert:()=>void}) {
  const [hov,setHov]=useState(false);
  return(
    <button onClick={onInsert}
      onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}
      style={{background:hov?"rgba(196,61,32,0.08)":"rgba(0,0,0,0.04)",border:hov?`1px solid ${rouge}`:panelBd,borderRadius:6,cursor:"pointer",padding:"10px 8px",textAlign:"left",fontFamily:"'Inter',sans-serif"}}>
      <div style={{fontSize:14,fontWeight:700,color:muted,marginBottom:2,fontFamily:"monospace"}}>{def.icon}</div>
      <div style={{fontSize:10,fontWeight:600,color:ink}}>{def.label}</div>
      <div style={{fontSize:9,color:muted}}>&lt;{def.tag}&gt;</div>
    </button>
  );
}

/* ════════════════════════════════════════════════════════════════════
   PROPERTIES PANEL — style Figma
   ════════════════════════════════════════════════════════════════════ */

function PanSec({title,skey,open,onToggle,children}:{title:string;skey:string;open:boolean;onToggle:(k:string)=>void;children:React.ReactNode}){
  return(
    <div>
      <div onClick={()=>onToggle(skey)} style={{display:"flex",alignItems:"center",justifyContent:"space-between",
        padding:"7px 12px 5px",cursor:"pointer",userSelect:"none",borderBottom:panelBd,background:"rgba(0,0,0,0.015)"}}>
        <span style={{fontSize:9,fontWeight:700,letterSpacing:"0.1em",textTransform:"uppercase",color:muted,fontFamily:"'Inter',sans-serif"}}>{title}</span>
        <span style={{fontSize:9,color:muted,lineHeight:1}}>{open?"▾":"▸"}</span>
      </div>
      {open&&<div style={{borderBottom:panelBd}}>{children}</div>}
    </div>
  );
}

function PanNum({lbl,value,onChange,placeholder,w}:{lbl:string;value:number|string;onChange:(v:string)=>void;placeholder?:string;w?:number}){
  return(
    <div style={{display:"flex",flexDirection:"column",gap:2}}>
      <span style={{fontSize:9,color:muted,textAlign:"center",fontFamily:"'Inter',sans-serif"}}>{lbl}</span>
      <input type="number" value={value===""||value==null?"":value} placeholder={placeholder??"—"}
        onChange={e=>onChange(e.target.value)}
        style={{...inp,width:w??52,textAlign:"center",padding:"4px 2px",fontSize:11,boxSizing:"border-box"}}/>
    </div>
  );
}

function PropertiesPanel({id,tweak,onUpdate,onClose}:{
  id:string; tweak:{text?:string;style?:CSSProperties;hidden?:boolean};
  onUpdate:(partial:{text?:string;style?:CSSProperties})=>void; onClose:()=>void;
}) {
  const[comp,setComp]=useState<Record<string,string>>({});
  const[colSecs,setColSecs]=useState<Set<string>>(new Set<string>());

  const readComp=useCallback(()=>{
    const el=document.querySelector(`[data-tweak-id="${id}"]`) as HTMLElement|null; if(!el) return;
    const cs=window.getComputedStyle(el);
    setComp({
      tag:          el.tagName.toLowerCase(),
      width:        String(el.offsetWidth)+"px",
      height:       String(el.offsetHeight)+"px",
      display:      cs.display,
      flexDirection:cs.flexDirection,
      gap:          cs.gap!=="normal"?cs.gap:"",
      alignItems:   cs.alignItems,
      justifyContent:cs.justifyContent,
      paddingTop:   cs.paddingTop,  paddingRight: cs.paddingRight,
      paddingBottom:cs.paddingBottom,paddingLeft: cs.paddingLeft,
      marginTop:    cs.marginTop,   marginRight:  cs.marginRight,
      marginBottom: cs.marginBottom,marginLeft:   cs.marginLeft,
      fontSize:     cs.fontSize,    fontFamily:   cs.fontFamily,
      fontWeight:   cs.fontWeight,  lineHeight:   cs.lineHeight,
      letterSpacing:cs.letterSpacing,textAlign:   cs.textAlign,
      color:        cs.color,       backgroundColor:cs.backgroundColor,
      borderRadius: cs.borderRadius,borderWidth:  cs.borderWidth,
      borderColor:  cs.borderColor||cs.borderTopColor||"",
      opacity:      cs.opacity,
    });
  },[id]);
  useLayoutEffect(()=>{readComp();},[readComp]);

  const style: CSSProperties = tweak.style ?? {};
  const sv  = (k:string)=>{const v=(style as Record<string,unknown>)[k];return v!=null?String(v):"";};
  const c   = (k:string)=>sv(k)||comp[k]||"";
  const set = (k:string,v:string)=>{
    const domEl=document.querySelector(`[data-tweak-id="${id}"]`) as HTMLElement|null;
    if(domEl){const cp=k.replace(/([A-Z])/g,m=>"-"+m.toLowerCase());if(v)domEl.style.setProperty(cp,v,"important");else domEl.style.removeProperty(cp);setTimeout(readComp,30);}
    onUpdate({style:{[k]:v||undefined} as unknown as CSSProperties});
  };
  const setMult=(props:Record<string,string>)=>{
    const domEl=document.querySelector(`[data-tweak-id="${id}"]`) as HTMLElement|null;
    for(const[k,v] of Object.entries(props)){const cp=k.replace(/([A-Z])/g,m=>"-"+m.toLowerCase());if(domEl){if(v)domEl.style.setProperty(cp,v,"important");else domEl.style.removeProperty(cp);}}
    if(domEl) setTimeout(readComp,30);
    onUpdate({style:props as unknown as CSSProperties});
  };
  const color=(k:string)=>{const v=c(k);if(!v||v==="transparent"||v.includes("0, 0, 0, 0"))return"#ffffff";return v.startsWith("rgb")?toHex(v):v||"#000000";};
  const num =(k:string)=>parsePxNum(c(k));
  const isFlex=c("display").includes("flex");
  const isText=INLINE_EDITABLE.has(comp.tag??"");
  const tog=(k:string)=>setColSecs(p=>{const n=new Set(p);n.has(k)?n.delete(k):n.add(k);return n;});
  const open=(k:string)=>!colSecs.has(k);
  const rawText=tweak.text?tweak.text.replace(/<[^>]+>/g,"").trim().slice(0,24):"";

  return(
    <div data-tweak-editor="1" style={{position:"fixed",top:44,right:0,bottom:0,width:PROPS_W,
      zIndex:9999,background:panelBg,backdropFilter:"blur(16px)",borderLeft:panelBd,display:"flex",
      flexDirection:"column",fontFamily:"'Inter',sans-serif",overflowY:"auto"}}>

      {/* Header */}
      <div style={{padding:"10px 12px 8px",borderBottom:panelBd,flexShrink:0,display:"flex",alignItems:"center",gap:6}}>
        <span style={{fontSize:9,fontWeight:700,color:muted,background:"rgba(0,0,0,0.06)",borderRadius:4,padding:"2px 7px",letterSpacing:"0.04em",textTransform:"uppercase",fontFamily:"monospace"}}>
          {`<${comp.tag||"…"}>`}
        </span>
        <span style={{flex:1,fontSize:10,color:ink,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>
          {rawText||comp.tag||id.split("-").slice(0,3).join("-")}
        </span>
        <button onClick={onClose} style={{background:"none",border:"none",cursor:"pointer",color:muted,fontSize:14,padding:0,lineHeight:1}}>✕</button>
      </div>

      {/* DIMENSIONS */}
      <PanSec title="Dimensions" skey="dims" open={open("dims")} onToggle={tog}>
        <div style={{padding:"10px 12px"}}>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:4,marginBottom:6}}>
            <PanNum lbl="W" value={num("width")??""} placeholder={comp.width} onChange={v=>set("width",v?`${v}px`:"")}/>
            <PanNum lbl="H" value={num("height")??""} placeholder={comp.height} onChange={v=>set("height",v?`${v}px`:"")}/>
            <PanNum lbl="⌐ Radius" value={num("borderRadius")??""} onChange={v=>set("borderRadius",v?`${v}px`:"0px")}/>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:4}}>
            <div style={{display:"flex",flexDirection:"column",gap:2}}>
              <span style={{fontSize:9,color:muted,textAlign:"center"}}>W (texte)</span>
              <input type="text" value={sv("width")} placeholder={comp.width||"auto"}
                onChange={e=>set("width",e.target.value)}
                style={{...inp,textAlign:"center",padding:"4px 2px",fontSize:11,boxSizing:"border-box"}}/>
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:2}}>
              <span style={{fontSize:9,color:muted,textAlign:"center"}}>H (texte)</span>
              <input type="text" value={sv("height")} placeholder={comp.height||"auto"}
                onChange={e=>set("height",e.target.value)}
                style={{...inp,textAlign:"center",padding:"4px 2px",fontSize:11,boxSizing:"border-box"}}/>
            </div>
          </div>
        </div>
      </PanSec>

      {/* AUTO LAYOUT */}
      {isFlex&&(
        <PanSec title="Auto Layout" skey="al" open={open("al")} onToggle={tog}>
          <div style={{padding:"10px 12px"}}>
            <div style={{display:"flex",gap:4,alignItems:"flex-end",marginBottom:8}}>
              <div style={{display:"flex",gap:2,flex:1}}>
                {(["row","column"] as const).map(d=>{
                  const active=c("flexDirection")===d||(d==="row"&&!c("flexDirection"));
                  return(
                    <button key={d} onClick={()=>set("flexDirection",d)}
                      style={{flex:1,background:active?rouge:"rgba(0,0,0,0.05)",border:`1px solid ${active?rouge:"rgba(0,0,0,0.1)"}`,
                        borderRadius:5,cursor:"pointer",fontSize:9,padding:"6px 0",color:active?"#fff":ink,fontFamily:"'Inter',sans-serif"}}>
                      {d==="row"?"⟷ Ligne":"↕ Col"}
                    </button>
                  );
                })}
              </div>
              <PanNum lbl="Gap" value={num("gap")??""} onChange={v=>set("gap",v?`${v}px`:"0px")}/>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6,marginBottom:8}}>
              <div>
                <label style={{fontSize:9,color:muted,display:"block",marginBottom:3,textTransform:"uppercase",letterSpacing:"0.06em",fontFamily:"'Inter',sans-serif"}}>Align</label>
                <select style={{...inp,fontSize:10,padding:"4px 4px"}} value={c("alignItems")||"flex-start"} onChange={e=>set("alignItems",e.target.value)}>
                  {[["flex-start","Début"],["center","Centré"],["flex-end","Fin"],["stretch","Étiré"],["baseline","Baseline"]].map(([v,l])=>(
                    <option key={v} value={v}>{l}</option>
                  ))}
                </select>
              </div>
              <div>
                <label style={{fontSize:9,color:muted,display:"block",marginBottom:3,textTransform:"uppercase",letterSpacing:"0.06em",fontFamily:"'Inter',sans-serif"}}>Justify</label>
                <select style={{...inp,fontSize:10,padding:"4px 4px"}} value={c("justifyContent")||"flex-start"} onChange={e=>set("justifyContent",e.target.value)}>
                  {[["flex-start","Début"],["center","Centre"],["flex-end","Fin"],["space-between","Space btwn"],["space-around","Around"]].map(([v,l])=>(
                    <option key={v} value={v}>{l}</option>
                  ))}
                </select>
              </div>
            </div>
            <span style={{fontSize:9,color:muted,fontWeight:600,textTransform:"uppercase",letterSpacing:"0.06em",display:"block",marginBottom:6,fontFamily:"'Inter',sans-serif"}}>Padding</span>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gridTemplateRows:"auto auto auto",gap:3,marginBottom:6}}>
              <div/><PanNum lbl="↑" value={num("paddingTop")??""} onChange={v=>set("paddingTop",v?`${v}px`:"0px")}/><div/>
              <PanNum lbl="←" value={num("paddingLeft")??""} onChange={v=>set("paddingLeft",v?`${v}px`:"0px")}/>
              <div style={{background:"rgba(0,0,0,0.04)",borderRadius:4,display:"flex",alignItems:"center",justifyContent:"center",minHeight:28}}>
                <span style={{fontSize:10,color:muted}}>⬡</span>
              </div>
              <PanNum lbl="→" value={num("paddingRight")??""} onChange={v=>set("paddingRight",v?`${v}px`:"0px")}/>
              <div/><PanNum lbl="↓" value={num("paddingBottom")??""} onChange={v=>set("paddingBottom",v?`${v}px`:"0px")}/><div/>
            </div>
            <div style={{fontSize:9,color:muted,marginBottom:3,fontFamily:"'Inter',sans-serif"}}>Presets padding</div>
            <div style={{display:"flex",flexWrap:"wrap",gap:3,marginBottom:8}}>
              {[0,4,8,12,16,24,32,48].map(v=>(
                <button key={v} onClick={()=>setMult({paddingTop:`${v}px`,paddingRight:`${v}px`,paddingBottom:`${v}px`,paddingLeft:`${v}px`})}
                  style={{background:"rgba(0,0,0,0.05)",border:"1px solid rgba(0,0,0,0.08)",borderRadius:3,cursor:"pointer",fontSize:9,padding:"2px 6px",fontFamily:"'Inter',sans-serif",color:ink}}>{v}</button>
              ))}
            </div>
            <div style={{fontSize:9,color:muted,marginBottom:3,fontFamily:"'Inter',sans-serif"}}>Presets gap</div>
            <div style={{display:"flex",flexWrap:"wrap",gap:3}}>
              {[0,4,8,12,16,24,32,48].map(v=>(
                <button key={v} onClick={()=>set("gap",`${v}px`)}
                  style={{background:"rgba(0,0,0,0.05)",border:"1px solid rgba(0,0,0,0.08)",borderRadius:3,cursor:"pointer",fontSize:9,padding:"2px 6px",fontFamily:"'Inter',sans-serif",color:ink}}>{v}</button>
              ))}
            </div>
          </div>
        </PanSec>
      )}

      {/* TYPOGRAPHIE */}
      {isText&&(
        <PanSec title="Typographie" skey="type" open={open("type")} onToggle={tog}>
          <div style={{padding:"10px 12px"}}>
            <div style={{display:"grid",gridTemplateColumns:"1fr auto",gap:4,marginBottom:6,alignItems:"flex-end"}}>
              <div>
                <label style={{fontSize:9,color:muted,display:"block",marginBottom:2,textTransform:"uppercase",letterSpacing:"0.05em",fontFamily:"'Inter',sans-serif"}}>Police</label>
                <select style={{...inp,fontSize:10,padding:"4px 4px",width:"100%"}} value={c("fontFamily")} onChange={e=>set("fontFamily",e.target.value)}>
                  <option value="">— auto —</option>
                  {DS_FONTS.map(f=><option key={f.value} value={f.value}>{f.label}</option>)}
                </select>
              </div>
              <PanNum lbl="Taille" value={num("fontSize")??""} onChange={v=>set("fontSize",v?`${v}px`:"")}/>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:4,marginBottom:6}}>
              <div>
                <label style={{fontSize:9,color:muted,display:"block",marginBottom:2,fontFamily:"'Inter',sans-serif"}}>Graisse</label>
                <select style={{...inp,fontSize:10,padding:"3px 2px"}} value={c("fontWeight")||"400"} onChange={e=>set("fontWeight",e.target.value)}>
                  {["100","200","300","400","500","600","700","800","900"].map(w=><option key={w} value={w}>{w}</option>)}
                </select>
              </div>
              <PanNum lbl="Interl." value={num("lineHeight")??""} onChange={v=>set("lineHeight",v?`${v}px`:"")}/>
              <PanNum lbl="Espac." value={num("letterSpacing")??""} onChange={v=>set("letterSpacing",v?`${v}px`:"")}/>
            </div>
            <div style={{display:"flex",gap:3,marginBottom:8}}>
              {(["left","center","right","justify"] as const).map(a=>{
                const active=(c("textAlign")||"left")===a;
                return(
                  <button key={a} onClick={()=>set("textAlign",a)}
                    style={{flex:1,background:active?rouge:"rgba(0,0,0,0.05)",border:`1px solid ${active?rouge:"rgba(0,0,0,0.1)"}`,
                      borderRadius:4,cursor:"pointer",fontSize:12,color:active?"#fff":ink,padding:"4px 0"}}>
                    {a==="left"?"⟵":a==="center"?"⟺":a==="right"?"⟶":"⟸⟹"}
                  </button>
                );
              })}
            </div>
            <div style={{display:"flex",alignItems:"center",gap:6}}>
              <input type="color" value={color("color")} onChange={e=>set("color",e.target.value)}
                style={{width:28,height:28,padding:0,border:panelBd,borderRadius:4,cursor:"pointer",flexShrink:0}}/>
              <div style={{display:"flex",flexWrap:"wrap",gap:3,flex:1}}>
                {DS_COLORS.map(hex=>(
                  <button key={hex} onClick={()=>set("color",hex)}
                    style={{width:16,height:16,borderRadius:3,background:hex,border:"1px solid rgba(0,0,0,0.15)",cursor:"pointer",padding:0}}/>
                ))}
              </div>
            </div>
          </div>
        </PanSec>
      )}

      {/* FOND */}
      <PanSec title="Fond" skey="fill" open={open("fill")} onToggle={tog}>
        <div style={{padding:"10px 12px"}}>
          <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:6}}>
            <input type="color" value={color("backgroundColor")} onChange={e=>set("background",e.target.value)}
              style={{width:28,height:28,padding:0,border:panelBd,borderRadius:4,cursor:"pointer",flexShrink:0}}/>
            <div style={{display:"flex",flexWrap:"wrap",gap:3,flex:1}}>
              {DS_COLORS.map(hex=>(
                <button key={hex} onClick={()=>set("background",hex)}
                  style={{width:16,height:16,borderRadius:3,background:hex,border:"1px solid rgba(0,0,0,0.15)",cursor:"pointer",padding:0}}/>
              ))}
            </div>
          </div>
          <button onClick={()=>setMult({background:"transparent",backgroundColor:"transparent"})}
            style={{background:"none",border:"none",cursor:"pointer",fontSize:10,color:muted,padding:"0 0 6px",fontFamily:"'Inter',sans-serif"}}>
            × Pas de fond
          </button>
          <div style={{display:"flex",alignItems:"center",gap:6}}>
            <span style={{fontSize:10,color:muted,width:46,flexShrink:0,fontFamily:"'Inter',sans-serif"}}>Opacité</span>
            <input type="range" min="0" max="1" step="0.05"
              value={Number(sv("opacity")||comp.opacity||1)}
              onChange={e=>set("opacity",e.target.value)} style={{flex:1}}/>
            <span style={{fontSize:10,color:muted,width:28,textAlign:"right",fontFamily:"'Inter',sans-serif"}}>
              {Math.round(Number(sv("opacity")||comp.opacity||1)*100)}%
            </span>
          </div>
        </div>
      </PanSec>

      {/* CONTOUR */}
      <PanSec title="Contour" skey="stroke" open={open("stroke")} onToggle={tog}>
        <div style={{padding:"10px 12px"}}>
          <div style={{display:"flex",alignItems:"center",gap:6}}>
            <input type="color" value={color("borderColor")}
              onChange={e=>setMult({borderStyle:"solid",borderColor:e.target.value})}
              style={{width:28,height:28,padding:0,border:panelBd,borderRadius:4,cursor:"pointer"}}/>
            <div style={{flex:1}}>
              <label style={{fontSize:9,color:muted,display:"block",marginBottom:2,fontFamily:"'Inter',sans-serif"}}>Épaisseur</label>
              <input type="number" value={num("borderWidth")??0}
                onChange={e=>setMult({borderStyle:"solid",borderWidth:e.target.value?`${e.target.value}px`:"0px"})}
                style={{...inp,textAlign:"center",padding:"3px 4px",fontSize:11}}/>
            </div>
            <div style={{flex:1}}>
              <label style={{fontSize:9,color:muted,display:"block",marginBottom:2,fontFamily:"'Inter',sans-serif"}}>Radius</label>
              <input type="number" value={num("borderRadius")??0}
                onChange={e=>set("borderRadius",e.target.value?`${e.target.value}px`:"0px")}
                style={{...inp,textAlign:"center",padding:"3px 4px",fontSize:11}}/>
            </div>
          </div>
        </div>
      </PanSec>

      {/* ESPACEMENT */}
      <PanSec title="Espacement" skey="spacing" open={open("spacing")} onToggle={tog}>
        <div style={{padding:"10px 12px"}}>
          {!isFlex&&(<>
            <div style={{fontSize:9,color:muted,fontWeight:600,textTransform:"uppercase",letterSpacing:"0.06em",marginBottom:6,fontFamily:"'Inter',sans-serif"}}>Padding</div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:4,marginBottom:6}}>
              {([["paddingTop","↑ Haut"],["paddingRight","→ Dr."],["paddingBottom","↓ Bas"],["paddingLeft","← G."]] as const).map(([prop,lbl])=>(
                <div key={prop}>
                  <label style={{fontSize:9,color:muted,display:"block",marginBottom:2,fontFamily:"'Inter',sans-serif"}}>{lbl}</label>
                  <input type="number" value={num(prop)??""} placeholder="0"
                    onChange={e=>set(prop,e.target.value?`${e.target.value}px`:"0px")}
                    style={{...inp,textAlign:"center",padding:"3px 4px",fontSize:11}}/>
                </div>
              ))}
            </div>
            <div style={{display:"flex",flexWrap:"wrap",gap:3,marginBottom:10}}>
              {[0,8,16,24,32,48].map(v=>(
                <button key={v} onClick={()=>setMult({paddingTop:`${v}px`,paddingRight:`${v}px`,paddingBottom:`${v}px`,paddingLeft:`${v}px`})}
                  style={{background:"rgba(0,0,0,0.05)",border:"1px solid rgba(0,0,0,0.08)",borderRadius:3,cursor:"pointer",fontSize:9,padding:"2px 6px",fontFamily:"'Inter',sans-serif",color:ink}}>{v}</button>
              ))}
            </div>
          </>)}
          <div style={{fontSize:9,color:muted,fontWeight:600,textTransform:"uppercase",letterSpacing:"0.06em",marginBottom:6,fontFamily:"'Inter',sans-serif"}}>Margin</div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:4}}>
            {([["marginTop","↑ Haut"],["marginRight","→ Dr."],["marginBottom","↓ Bas"],["marginLeft","← G."]] as const).map(([prop,lbl])=>(
              <div key={prop}>
                <label style={{fontSize:9,color:muted,display:"block",marginBottom:2,fontFamily:"'Inter',sans-serif"}}>{lbl}</label>
                <input type="number" value={num(prop)??""} placeholder="0"
                  onChange={e=>set(prop,e.target.value?`${e.target.value}px`:"")}
                  style={{...inp,textAlign:"center",padding:"3px 4px",fontSize:11}}/>
              </div>
            ))}
          </div>
        </div>
      </PanSec>
    </div>
  );
}

/* ════════════════════════════════════════════════════════════════════
   SHORTCUTS MODAL
   ════════════════════════════════════════════════════════════════════ */
function ShortcutsModal({onClose}:{onClose:()=>void}){
  const cats=[
    {title:"Général",items:[
      ["⌘Z","Annuler"],["⌘⇧Z","Rétablir"],["⌘S","Publier"],
      ["Échap","Désélectionner"],["?","Raccourcis clavier"],
    ]},
    {title:"Navigation",items:[
      ["Tab","Calque suivant"],["⇧Tab","Calque précédent"],
      ["↩ Entrée","Éditer le texte"],["Double-clic","Édition inline sur canvas"],
    ]},
    {title:"Calques",items:[
      ["⌘D","Dupliquer"],["⌫ / Suppr","Supprimer"],["⌘⇧H","Afficher / Masquer"],
      ["] ou ⌘]","Avancer (bring forward)"],["[ ou ⌘[","Reculer (send backward)"],
      ["⌘⇧]","Premier plan"],["⌘⇧[","Arrière-plan"],
    ]},
    {title:"Mise en page",items:[
      ["⇧A ou ⌘G","Envelopper en Auto Layout"],["↑↓←→","Déplacer ±1 px (margin)"],
      ["⇧ + flèche","Déplacer ±10 px"],["⌘/","Ouvrir panneau Insérer"],
      ["⇧Espace","Mode aperçu"],
    ]},
    {title:"Typographie",items:[
      ["⌘B","Gras"],["⌘I","Italique"],
    ]},
    {title:"Styles",items:[
      ["⌥⌘C","Copier le style"],["⌥⌘V","Coller le style"],
    ]},
  ];
  return(
    <div data-tweak-editor="1" onClick={onClose}
      style={{position:"fixed",inset:0,zIndex:10002,background:"rgba(0,0,0,0.55)",display:"flex",alignItems:"center",justifyContent:"center"}}>
      <div onClick={e=>e.stopPropagation()}
        style={{background:"#fff",borderRadius:14,padding:"24px 28px",width:560,maxHeight:"82vh",overflowY:"auto",fontFamily:"'Inter',sans-serif",boxShadow:"0 24px 64px rgba(0,0,0,0.25)"}}>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:20}}>
          <span style={{fontSize:15,fontWeight:700,color:ink,letterSpacing:"-0.01em"}}>Raccourcis clavier</span>
          <button onClick={onClose} style={{background:"rgba(0,0,0,0.06)",border:"none",borderRadius:"50%",width:26,height:26,cursor:"pointer",fontSize:13,color:muted,display:"flex",alignItems:"center",justifyContent:"center"}}>✕</button>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"18px 28px"}}>
          {cats.map(cat=>(
            <div key={cat.title}>
              <div style={{fontSize:9,fontWeight:700,letterSpacing:"0.1em",textTransform:"uppercase",color:rouge,marginBottom:8}}>{cat.title}</div>
              {cat.items.map(([k,label])=>(
                <div key={k} style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:5,gap:8}}>
                  <span style={{fontSize:11,color:"rgba(0,0,0,0.6)",flex:1}}>{label}</span>
                  <kbd style={{background:"rgba(0,0,0,0.07)",border:"1px solid rgba(0,0,0,0.12)",borderRadius:5,padding:"2px 7px",fontSize:10,fontFamily:"'Inter',sans-serif",color:ink,whiteSpace:"nowrap",flexShrink:0}}>{k}</kbd>
                </div>
              ))}
            </div>
          ))}
        </div>
        <div style={{marginTop:16,paddingTop:14,borderTop:"1px solid rgba(0,0,0,0.08)",fontSize:10,color:muted,textAlign:"center"}}>
          Basé sur les raccourcis Figma · Fermer avec Échap ou clic en dehors
        </div>
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════════════════════════════
   MICRO COMPONENTS
   ════════════════════════════════════════════════════════════════════ */
function PenIcon(){
  return(
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 20h9M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/>
    </svg>
  );
}
function Divider(){return <div style={{width:1,height:18,background:"rgba(0,0,0,0.12)",margin:"0 2px"}}/>;}
function TopBtn({children,onClick,title,style}:{children:React.ReactNode;onClick:()=>void;title?:string;style?:CSSProperties}){
  return(
    <button data-tweak-editor="1" onClick={onClick} title={title}
      style={{background:"rgba(0,0,0,0.06)",border:"1px solid rgba(0,0,0,0.1)",borderRadius:6,color:ink,cursor:"pointer",fontSize:11,fontWeight:500,padding:"4px 10px",fontFamily:"'Inter',sans-serif",lineHeight:1.3,...style}}>
      {children}
    </button>
  );
}
function SmBtn({children,onClick,disabled,title,style}:{children:React.ReactNode;onClick:()=>void;disabled?:boolean;title?:string;style?:CSSProperties}){
  return(
    <button onClick={disabled?undefined:onClick} title={title}
      style={{background:"none",border:"none",cursor:disabled?"not-allowed":"pointer",color:disabled?"rgba(0,0,0,0.18)":muted,fontSize:11,padding:"2px 3px",lineHeight:1,fontFamily:"'Inter',sans-serif",...style}}>
      {children}
    </button>
  );
}
function Sec({title,children}:{title:string;children:React.ReactNode}){
  return(
    <div style={{padding:"10px 12px",borderBottom:panelBd}}>
      <div style={{fontSize:10,fontWeight:700,letterSpacing:"0.08em",textTransform:"uppercase",color:muted,marginBottom:8,fontFamily:"'Inter',sans-serif"}}>{title}</div>
      {children}
    </div>
  );
}
function Row({label,children}:{label:string;children:React.ReactNode}){
  return(
    <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:6}}>
      <span style={{fontSize:10,color:muted,width:50,flexShrink:0,fontFamily:"'Inter',sans-serif"}}>{label}</span>
      <div style={{display:"flex",alignItems:"center",gap:4,flex:1}}>{children}</div>
    </div>
  );
}
