"use client";
import {
  createContext, useContext, useState, useEffect, useCallback,
  type CSSProperties, type ReactNode,
} from "react";

export interface TweakOverride {
  text?: string;
  style?: CSSProperties;
  label?: string;
  hidden?: boolean;
}

export interface AutoLayout {
  direction: "row" | "column";
  gap: number;
  paddingH: number;
  paddingV: number;
  alignItems: "flex-start" | "center" | "flex-end" | "stretch";
  justifyContent: "flex-start" | "center" | "flex-end" | "space-between";
  wrap: boolean;
}

export interface TweakAddition {
  id: string;
  type: "image" | "shape" | "text" | "frame";
  style: CSSProperties;
  src?: string;
  html?: string;
  label?: string;
  parentId?: string;
  autoLayout?: AutoLayout;
}

/** Element inséré physiquement dans le DOM. */
export interface DomInsertion {
  id: string;        // unique, used as data-tweak-id
  tag: string;       // "h2" | "p" | "div" | "hr"
  html: string;      // initial inner HTML
  style?: string;    // initial cssText
  before?: string;   // data-tweak-id: insérer avant cet élément
  after?: string;    // data-tweak-id: insérer après cet élément
                     // si ni before ni after → append au root
}

export interface TweakStore {
  overrides: Record<string, TweakOverride>;
  additions: TweakAddition[];
  cssVars?: Record<string, string>;
  blockOrder?: Record<string, string[]>;
  domInsertions?: DomInsertion[];
}

interface TweakCtx {
  tweaks: Record<string, TweakOverride>;
  additions: TweakAddition[];
  domInsertions: DomInsertion[];
  cssVars: Record<string, string>;
  editMode: boolean;
  selectedId: string | null;
  dirty: boolean;
  pendingCount: number;
  setEditMode(v: boolean): void;
  setSelectedId(id: string | null): void;
  blockOrder: Record<string, string[]>;
  setBlockOrder(o: Record<string, string[]>): void;
  setTweak(id: string, partial: TweakOverride): void;
  resetTweak(id: string): void;
  setCssVar(name: string, value: string): void;
  addAddition(a: TweakAddition): void;
  updateAddition(id: string, partial: Partial<TweakAddition>): void;
  removeAddition(id: string): void;
  reparentAddition(id: string, newParentId: string | undefined): void;
  addDomInsertion(ins: DomInsertion): void;
  removeDomInsertion(id: string): void;
  restoreState(snap: { tweaks: Record<string, TweakOverride>; domInsertions: DomInsertion[]; cssVars: Record<string, string>; blockOrder: Record<string, string[]> }): void;
  save(): Promise<{ ok: boolean; local?: boolean; error?: string }>;
}

const Ctx = createContext<TweakCtx | null>(null);

const LS_KEY = "portfolio-tweaks-v1";

/* Cache lecture localStorage — les 5 lazy initializers appellent readLS() en un seul
   JSON.parse. Reset après le premier cycle de rendu. */
let _lsCache: Partial<TweakStore> | null = null;
function readLS(): Partial<TweakStore> {
  if (typeof window === "undefined") return {};
  if (_lsCache !== null) return _lsCache;
  try {
    const r = localStorage.getItem(LS_KEY);
    _lsCache = r ? JSON.parse(r) as Partial<TweakStore> : {};
  } catch { _lsCache = {}; }
  setTimeout(() => { _lsCache = null; }, 0);
  return _lsCache;
}

function applyStore(data: Partial<TweakStore>, setters: {
  setTweaks: (v: Record<string, TweakOverride>) => void;
  setAdditions: (v: TweakAddition[]) => void;
  setCssVars: (v: Record<string, string>) => void;
  setBlockOrderSt: (v: Record<string, string[]>) => void;
  setDomInsertions: (v: DomInsertion[]) => void;
}) {
  if (data.overrides)     setters.setTweaks(data.overrides);
  if (data.additions)     setters.setAdditions(data.additions);
  if (data.cssVars)       setters.setCssVars(data.cssVars);
  if (data.blockOrder)    setters.setBlockOrderSt(data.blockOrder);
  if (data.domInsertions) setters.setDomInsertions(data.domInsertions);
}

export function TweakProvider({ children, initialData }: { children: ReactNode; initialData?: Partial<TweakStore> }) {
  /* Priorité : localStorage (modifs non publiées) > initialData (tweaks.json SSR) > vide.
     L'initialisation est synchrone → useLayoutEffect injecte CSS avant le premier paint. */
  const [tweaks, setTweaks]               = useState<Record<string, TweakOverride>>(()=>{ const ls=readLS(); return ls.overrides!==undefined?ls.overrides??{}:initialData?.overrides??{}; });
  const [additions, setAdditions]         = useState<TweakAddition[]>(()=>{ const ls=readLS(); return ls.additions!==undefined?ls.additions??[]:initialData?.additions??[]; });
  const [domInsertions, setDomInsertions] = useState<DomInsertion[]>(()=>{ const ls=readLS(); return ls.domInsertions!==undefined?ls.domInsertions??[]:initialData?.domInsertions??[]; });
  const [cssVars, setCssVars]             = useState<Record<string, string>>(()=>{ const ls=readLS(); return ls.cssVars!==undefined?ls.cssVars??{}:initialData?.cssVars??{}; });
  const [blockOrder, setBlockOrderSt]     = useState<Record<string, string[]>>(()=>{ const ls=readLS(); return ls.blockOrder!==undefined?ls.blockOrder??{}:initialData?.blockOrder??{}; });
  const [editMode, setEditMode]           = useState(false);
  const [selectedId, setSelectedId]       = useState<string | null>(null);
  const [dirtySet, setDirtySet]           = useState<Set<string>>(new Set());

  // Auto-save to localStorage on every change so a refresh never loses work
  useEffect(() => {
    if (typeof window === "undefined") return;
    const store = { overrides: tweaks, additions, cssVars, blockOrder, domInsertions };
    try { localStorage.setItem(LS_KEY, JSON.stringify(store)); } catch {}
  }, [tweaks, additions, cssVars, blockOrder, domInsertions]);

  useEffect(() => {
    // Skip si localStorage a des données (état déjà correct)
    if (typeof window !== "undefined" && localStorage.getItem(LS_KEY)) return;
    // Skip si le serveur a fourni des données via initialData
    if (initialData && Object.keys(initialData.overrides ?? {}).length > 0) return;

    // Dernier recours : fetch tweaks.json (premier chargement sans localStorage ni SSR data)
    const setters = { setTweaks, setAdditions, setCssVars, setBlockOrderSt, setDomInsertions };
    fetch("/api/tweaks")
      .then(r => r.json())
      .then((data: Partial<TweakStore>) => applyStore(data, setters))
      .catch(() => {});
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const setTweak = useCallback((id: string, partial: TweakOverride) => {
    setTweaks(prev => {
      const next = {
        ...prev,
        [id]: {
          ...(prev[id] ?? {}),
          ...(partial.text    !== undefined ? { text:   partial.text    } : {}),
          ...(partial.label   !== undefined ? { label:  partial.label   } : {}),
          ...(partial.hidden  !== undefined ? { hidden: partial.hidden  } : {}),
          style: { ...(prev[id]?.style ?? {}), ...(partial.style ?? {}) },
        },
      };
      // Write synchronously so a browser refresh never loses the latest change
      if (typeof window !== "undefined") {
        try {
          const ls: Partial<TweakStore> = JSON.parse(localStorage.getItem(LS_KEY) ?? "{}");
          localStorage.setItem(LS_KEY, JSON.stringify({ ...ls, overrides: next }));
        } catch {}
      }
      return next;
    });
    setDirtySet(prev => new Set(prev).add(id));
  }, []);

  const resetTweak = useCallback((id: string) => {
    setTweaks(prev => { const n = { ...prev }; delete n[id]; return n; });
    setDirtySet(prev => { const n = new Set(prev); n.delete(id); return n; });
  }, []);

  const addAddition = useCallback((a: TweakAddition) => {
    setAdditions(prev => [...prev, a]);
    setDirtySet(prev => new Set(prev).add(a.id));
  }, []);

  const updateAddition = useCallback((id: string, partial: Partial<TweakAddition>) => {
    setAdditions(prev => prev.map(a =>
      a.id === id ? { ...a, ...partial, style: { ...a.style, ...(partial.style ?? {}) } } : a
    ));
    setDirtySet(prev => new Set(prev).add(id));
  }, []);

  const removeAddition = useCallback((id: string) => {
    setAdditions(prev => prev.filter(a => a.id !== id));
    setDirtySet(prev => { const n = new Set(prev); n.delete(id); return n; });
  }, []);

  const reparentAddition = useCallback((id: string, newParentId: string | undefined) => {
    setAdditions(prev => prev.map(a =>
      a.id === id ? { ...a, parentId: newParentId } : a
    ));
    setDirtySet(prev => new Set(prev).add(id));
  }, []);

  const addDomInsertion = useCallback((ins: DomInsertion) => {
    setDomInsertions(prev => [...prev, ins]);
    setDirtySet(prev => new Set(prev).add("domInsertions"));
  }, []);

  const removeDomInsertion = useCallback((id: string) => {
    setDomInsertions(prev => prev.filter(i => i.id !== id));
    setDirtySet(prev => new Set(prev).add("domInsertions"));
  }, []);

  const setCssVar = useCallback((name: string, value: string) => {
    setCssVars(prev => ({ ...prev, [name]: value }));
    setDirtySet(prev => new Set(prev).add(`cssvar:${name}`));
  }, []);

  const setBlockOrder = useCallback((o: Record<string, string[]>) => {
    setBlockOrderSt(o);
    setDirtySet(prev => new Set(prev).add("blockOrder"));
  }, []);

  const restoreState = useCallback((snap: { tweaks: Record<string, TweakOverride>; domInsertions: DomInsertion[]; cssVars: Record<string, string>; blockOrder: Record<string, string[]> }) => {
    setTweaks(snap.tweaks);
    setDomInsertions(snap.domInsertions);
    setCssVars(snap.cssVars);
    setBlockOrderSt(snap.blockOrder);
    setDirtySet(prev => new Set(prev).add("undo"));
  }, []);

  const save = useCallback(async () => {
    const store: TweakStore = { overrides: tweaks, additions, cssVars, blockOrder, domInsertions };

    // Toujours sauvegarder en localStorage (synchrone, fonctionne partout)
    try { localStorage.setItem(LS_KEY, JSON.stringify(store)); } catch {}
    setDirtySet(new Set());

    // Essayer GitHub API (commit dans le repo → redéploiement Vercel)
    try {
      const res    = await fetch("/api/tweaks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(store),
      });
      const result = await res.json();
      if (result.ok) return { ok: true, local: false };
      return { ok: true, local: true, error: result.error };
    } catch (e) {
      return { ok: true, local: true, error: String(e) };
    }
  }, [tweaks, additions, cssVars, blockOrder, domInsertions]);

  return (
    <Ctx.Provider value={{
      tweaks, additions, domInsertions, cssVars, blockOrder, editMode, selectedId,
      dirty: dirtySet.size > 0,
      pendingCount: dirtySet.size,
      setEditMode, setSelectedId,
      setTweak, resetTweak, setCssVar, setBlockOrder,
      addAddition, updateAddition, removeAddition, reparentAddition,
      addDomInsertion, removeDomInsertion,
      restoreState,
      save,
    }}>
      {children}
    </Ctx.Provider>
  );
}

export function useTweakCtx(): TweakCtx {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useTweakCtx needs TweakProvider");
  return ctx;
}

export function useTweakTarget(id: string) {
  const ctx = useContext(Ctx);
  if (!ctx) return { text: undefined, style: {} as CSSProperties };
  const tw = ctx.tweaks[id] ?? {};
  return {
    text:  tw.text,
    style: (tw.style ?? {}) as CSSProperties,
  };
}
