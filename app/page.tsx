"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { setNavDir } from "@/components/ui/navDir";
import { useLang } from "@/components/ui/LanguageContext";
import { useTweakTarget } from "@/lib/tweak-context";
import {
  PROJECT_TILES as TILES,
  MODAL_CONTENT,
  type Tile, type TileKind, type PosterKind,
  TW, TH, TILE_TYPES, TILE_DESCS,
} from "@/lib/projects-data";

const PROJECT_TYPE_BADGE: Record<number, { fr: string; en: string }> = {
  1:  { fr: "Refonte",        en: "Redesign"       },
  2:  { fr: "Product Design", en: "Product Design"  },
  3:  { fr: "Refonte",        en: "Redesign"        },
  4:  { fr: "UX/UI",          en: "UX/UI"           },
  5:  { fr: "User Research",  en: "User Research"   },
  7:  { fr: "UX/UI",          en: "UX/UI"           },
  8:  { fr: "Design System",  en: "Design System"   },
  10: { fr: "Product Design", en: "Product Design"  },
  11: { fr: "UX/UI",          en: "UX/UI"           },
  12: { fr: "Livre blanc",    en: "White Paper"     },
};

/* ─── i18n ─── */
interface PageStrings {
  openFor: string;
  subtext: string; nowPassing: string;
  hoverProject: string; hoverContact: string; hoverMore: string;
  mobileTitle: string;
  availableLabel: string; quote: string; quoteAuthor: string;
}
const T: Record<"fr" | "en", PageStrings> = {
  fr: {
    openFor: "OPEN FOR PROJECTS",
    subtext: "UX/UI indépendante. Transformez vos interfaces complexes et vos sites obsolètes en expériences fluides, intuitives et performantes.",
    nowPassing: "NOW PASSING",
    hoverProject: "Cliquer pour ouvrir le projet ↗",
    hoverContact: "Cliquer pour m'envoyer un e-mail ↗",
    hoverMore: "Cliquer pour en savoir plus",
    mobileTitle: "Je conçois des produits digitaux.",
    availableLabel: "Disponible",
    quote: "Le design est l'ambassadeur silencieux d'une marque.",
    quoteAuthor: "— Anna",
  },
  en: {
    openFor: "OPEN FOR PROJECTS",
    subtext: "Freelance UX/UI designer. Turn your complex interfaces and outdated websites into smooth, intuitive, high-performing experiences.",
    nowPassing: "NOW PASSING",
    hoverProject: "Click to open project ↗",
    hoverContact: "Click to send me an email ↗",
    hoverMore: "Click to learn more",
    mobileTitle: "I design digital products.",
    availableLabel: "Available",
    quote: "Design is the silent ambassador of a brand.",
    quoteAuthor: "— Anna",
  },
};

/* ─── constants ─── */
const EMAIL = "vignaudanna87520@gmail.com";
const GAP  = 8;
const STEP = TH + GAP;
const N    = TILES.length;
const R    = Math.round((N * STEP) / (2 * Math.PI));
const APER = 360 / N;

/* ──────────────────────────────────────────────
   TILE COMPONENTS  (300 × 148 px landscape)
────────────────────────────────────────────── */

/* ── shared label overlay ── */
function TileLabel({ label, title, light = true }: { label: string; title: string; light?: boolean }) {
  const fg = light ? "rgba(255,255,255,0.5)" : "rgba(0,0,0,0.38)";
  const fgT = light ? "#fff" : "#171717";
  return (
    <div style={{ position:"absolute", bottom:0, left:0, right:0, padding:"7px 11px",
      background:"linear-gradient(to top,rgba(0,0,0,0.6) 0%,transparent 100%)" }}>
      <span style={{ fontFamily:"var(--font-inter),'Inter',sans-serif", fontWeight:700, fontSize:7,
        letterSpacing:"0.14em", textTransform:"uppercase", color: fg, display:"block", marginBottom:1 }}>{label}</span>
      <span style={{ fontFamily:"'Clash Display',var(--font-inter),'Inter',sans-serif", fontWeight:700,
        fontSize:13, color: fgT, letterSpacing:"-0.02em", lineHeight:1 }}>{title}</span>
    </div>
  );
}

/* ═══════════════════════════════════════
   PAYNOW  —  dark navy fintech B2B
═══════════════════════════════════════ */
function PPayNowDash() {
  return (
    <div style={{ background:"#070e1b", width:"100%", height:"100%", padding:"10px 11px",
      boxSizing:"border-box", position:"relative", overflow:"hidden" }}>
      {/* top bar */}
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:8 }}>
        <span style={{ fontFamily:"'Clash Display',sans-serif", fontWeight:700, fontSize:10,
          color:"#fff", letterSpacing:"-0.03em" }}>PayNow</span>
        <div style={{ display:"flex", gap:4 }}>
          {["#2d5bff","#3fd13f","#f5e642"].map(c =>
            <div key={c} style={{ width:5, height:5, borderRadius:"50%", background:c }} />)}
        </div>
      </div>
      {/* revenue */}
      <div style={{ marginBottom:7 }}>
        <div style={{ fontFamily:"var(--font-inter),'Inter',sans-serif", fontSize:7, color:"rgba(255,255,255,0.4)",
          letterSpacing:"0.1em", textTransform:"uppercase", marginBottom:2 }}>Revenus du mois</div>
        <div style={{ fontFamily:"'Clash Display',sans-serif", fontWeight:700, fontSize:26,
          color:"#fff", letterSpacing:"-0.04em", lineHeight:1 }}>€ 48 240</div>
      </div>
      {/* stat chips */}
      <div style={{ display:"flex", gap:5, marginBottom:8 }}>
        {[{l:"Txns",v:"1 284",c:"#2d5bff"},{l:"Clients",v:"312",c:"#8b5cf6"},{l:"Taux",v:"98.2%",c:"#3fd13f"}].map(s=>(
          <div key={s.l} style={{ flex:1, background:"rgba(255,255,255,0.05)", borderRadius:4,
            padding:"4px 5px", border:`1px solid ${s.c}22` }}>
            <div style={{ fontFamily:"var(--font-inter),'Inter',sans-serif", fontSize:6,
              color:"rgba(255,255,255,0.4)", letterSpacing:"0.08em", textTransform:"uppercase" }}>{s.l}</div>
            <div style={{ fontFamily:"'Clash Display',sans-serif", fontWeight:700, fontSize:11,
              color:s.c, letterSpacing:"-0.02em" }}>{s.v}</div>
          </div>
        ))}
      </div>
      {/* sparkline bars */}
      <div style={{ display:"flex", alignItems:"flex-end", gap:2, height:22 }}>
        {[55,80,65,90,72,85,78,95,68,88,74,100].map((h,i)=>(
          <div key={i} style={{ flex:1, height:`${h}%`, borderRadius:"2px 2px 0 0",
            background: i===11 ? "#2d5bff" : "rgba(45,91,255,0.3)" }} />
        ))}
      </div>
      <TileLabel label="PROJECT 01" title="PayNow" />
    </div>
  );
}

function PPayNowTx() {
  const rows = [
    { name:"Stripe Inc.",  amt:"+€2 400", status:"Reçu",    c:"#3fd13f" },
    { name:"Figma SAS",    amt:"-€ 149",  status:"Envoyé",  c:"rgba(255,255,255,0.35)" },
    { name:"Vercel Ltd.",  amt:"-€ 240",  status:"En cours",c:"#f5e642" },
    { name:"Linear HQ",   amt:"+€ 890",  status:"Reçu",    c:"#3fd13f" },
  ];
  return (
    <div style={{ background:"#070e1b", width:"100%", height:"100%", padding:"10px 11px",
      boxSizing:"border-box", position:"relative" }}>
      <div style={{ fontFamily:"'Clash Display',sans-serif", fontWeight:700, fontSize:11,
        color:"#fff", marginBottom:7, letterSpacing:"-0.02em" }}>Transactions</div>
      {rows.map((r,i)=>(
        <div key={i} style={{ display:"flex", justifyContent:"space-between", alignItems:"center",
          padding:"4px 0", borderBottom:"1px solid rgba(255,255,255,0.05)" }}>
          <div style={{ display:"flex", alignItems:"center", gap:5 }}>
            <div style={{ width:14, height:14, borderRadius:"50%",
              background:`conic-gradient(${r.c} 0%,rgba(255,255,255,0.08) 0%)`,
              border:`1.5px solid ${r.c}55` }} />
            <span style={{ fontFamily:"var(--font-inter),'Inter',sans-serif", fontSize:8,
              color:"rgba(255,255,255,0.75)", fontWeight:500 }}>{r.name}</span>
          </div>
          <div style={{ textAlign:"right" }}>
            <div style={{ fontFamily:"'Clash Display',sans-serif", fontWeight:700,
              fontSize:9, color:r.c, letterSpacing:"-0.01em" }}>{r.amt}</div>
            <div style={{ fontFamily:"var(--font-inter),'Inter',sans-serif", fontSize:6,
              color:"rgba(255,255,255,0.3)", textTransform:"uppercase", letterSpacing:"0.06em" }}>{r.status}</div>
          </div>
        </div>
      ))}
      <TileLabel label="PROJECT 01" title="PayNow" />
    </div>
  );
}

function PPayNowAlias() {
  return (
    <div style={{ background:"#070e1b", width:"100%", height:"100%", padding:"10px 11px",
      boxSizing:"border-box", position:"relative" }}>
      <div style={{ fontFamily:"'Clash Display',sans-serif", fontWeight:700, fontSize:11,
        color:"#fff", marginBottom:4, letterSpacing:"-0.02em" }}>Alias de paiement</div>
      <div style={{ fontFamily:"var(--font-inter),'Inter',sans-serif", fontSize:7,
        color:"rgba(255,255,255,0.35)", marginBottom:9 }}>Liens personnalisés pour encaisser</div>
      {[
        { slug:"shop.paynow.io/anna", active:true },
        { slug:"pay.anna-studio.fr",  active:false },
      ].map((a,i)=>(
        <div key={i} style={{ background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.08)",
          borderRadius:5, padding:"6px 8px", marginBottom:5,
          display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <span style={{ fontFamily:"var(--font-inter),'Inter',sans-serif", fontSize:7.5,
            color:"rgba(255,255,255,0.75)" }}>{a.slug}</span>
          <span style={{ fontFamily:"var(--font-inter),'Inter',sans-serif", fontWeight:700, fontSize:6,
            padding:"2px 6px", borderRadius:100,
            background: a.active ? "rgba(63,209,63,0.15)" : "rgba(255,255,255,0.08)",
            color: a.active ? "#3fd13f" : "rgba(255,255,255,0.3)",
            letterSpacing:"0.08em", textTransform:"uppercase" }}>
            {a.active ? "Actif" : "Inactif"}
          </span>
        </div>
      ))}
      <div style={{ display:"flex", alignItems:"center", justifyContent:"center",
        height:22, background:"#2d5bff", borderRadius:4, marginTop:4,
        fontFamily:"var(--font-inter),'Inter',sans-serif", fontWeight:700, fontSize:8,
        color:"#fff", letterSpacing:"0.06em", textTransform:"uppercase" }}>
        + Créer un alias
      </div>
      <TileLabel label="PROJECT 01" title="PayNow" />
    </div>
  );
}

/* ═══════════════════════════════════════
   ONBOARDING  —  SaaS blanc épuré
═══════════════════════════════════════ */
function PObWelcome() {
  return (
    <div style={{ background:"#ffffff", width:"100%", height:"100%", padding:"12px 14px",
      boxSizing:"border-box", position:"relative" }}>
      {/* logo */}
      <div style={{ display:"flex", alignItems:"center", gap:5, marginBottom:10 }}>
        <div style={{ width:20, height:20, borderRadius:6,
          background:"linear-gradient(135deg,#007aff,#5856d6)", flexShrink:0 }} />
        <span style={{ fontFamily:"'Clash Display',sans-serif", fontWeight:700, fontSize:10,
          color:"#171717", letterSpacing:"-0.02em" }}>Onboard</span>
      </div>
      <div style={{ fontFamily:"'Clash Display',sans-serif", fontWeight:700, fontSize:16,
        color:"#171717", letterSpacing:"-0.03em", lineHeight:1.1, marginBottom:8 }}>
        Crée ton<br/>compte
      </div>
      {/* inputs mock */}
      {["Email", "Mot de passe"].map(ph=>(
        <div key={ph} style={{ background:"#f5f5f7", border:"1px solid #e5e5ea", borderRadius:6,
          padding:"5px 8px", marginBottom:4,
          fontFamily:"var(--font-inter),'Inter',sans-serif", fontSize:7.5, color:"#8e8e93" }}>{ph}</div>
      ))}
      <div style={{ background:"#007aff", borderRadius:6, padding:"6px 0", textAlign:"center",
        fontFamily:"var(--font-inter),'Inter',sans-serif", fontWeight:700, fontSize:8, color:"#fff",
        letterSpacing:"0.04em", marginBottom:8 }}>Continuer →</div>
      {/* step dots */}
      <div style={{ display:"flex", gap:4, justifyContent:"center" }}>
        {[true,false,false,false].map((a,i)=>(
          <div key={i} style={{ width: a ? 16 : 5, height:5, borderRadius:100,
            background: a ? "#007aff" : "#e5e5ea", transition:"width 0.3s" }} />
        ))}
      </div>
      <TileLabel label="PROJECT 02" title="Onboarding" light={false} />
    </div>
  );
}

function PObFlow() {
  const nodes = ["Accueil","Inscription","Profil","Dashboard"];
  return (
    <div style={{ background:"#f0f4ff", width:"100%", height:"100%", padding:"12px 10px",
      boxSizing:"border-box", position:"relative" }}>
      <div style={{ fontFamily:"var(--font-inter),'Inter',sans-serif", fontWeight:700, fontSize:7,
        letterSpacing:"0.14em", textTransform:"uppercase", color:"#5c5f66", marginBottom:10 }}>
        User Flow
      </div>
      <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
        {nodes.map((n,i)=>(
          <div key={n} style={{ display:"flex", alignItems:"center" }}>
            <div style={{ background:"#fff", border:"1.5px solid #007aff", borderRadius:6,
              padding:"5px 7px", textAlign:"center",
              fontFamily:"var(--font-inter),'Inter',sans-serif", fontWeight:700, fontSize:7,
              color:"#007aff", whiteSpace:"nowrap" }}>{n}</div>
            {i < nodes.length-1 && (
              <div style={{ width:12, height:1, background:"#007aff", opacity:0.4,
                position:"relative", flexShrink:0 }}>
                <div style={{ position:"absolute", right:-2, top:-3, fontSize:7, color:"#007aff", opacity:0.7 }}>›</div>
              </div>
            )}
          </div>
        ))}
      </div>
      <div style={{ marginTop:12, background:"#fff", borderRadius:6, padding:"7px 8px",
        border:"1px solid #e5e5ea" }}>
        <div style={{ fontFamily:"var(--font-inter),'Inter',sans-serif", fontSize:7, color:"#5c5f66",
          marginBottom:4 }}>Taux de complétion</div>
        <div style={{ background:"#e5e5ea", borderRadius:100, height:5, overflow:"hidden" }}>
          <div style={{ width:"78%", height:"100%", background:"#007aff", borderRadius:100 }} />
        </div>
        <div style={{ fontFamily:"'Clash Display',sans-serif", fontWeight:700, fontSize:14,
          color:"#007aff", marginTop:3, letterSpacing:"-0.02em" }}>78 %</div>
      </div>
      <TileLabel label="PROJECT 02" title="Onboarding" light={false} />
    </div>
  );
}

function PObForm() {
  return (
    <div style={{ background:"#ffffff", width:"100%", height:"100%", padding:"11px 13px",
      boxSizing:"border-box", position:"relative" }}>
      {/* step indicator */}
      <div style={{ display:"flex", alignItems:"center", gap:3, marginBottom:9 }}>
        <div style={{ width:5, height:5, borderRadius:"50%", background:"#3fd13f" }} />
        <span style={{ fontFamily:"var(--font-inter),'Inter',sans-serif", fontSize:7,
          color:"#3fd13f", fontWeight:700, letterSpacing:"0.06em" }}>ÉTAPE 3 / 4</span>
      </div>
      <div style={{ fontFamily:"'Clash Display',sans-serif", fontWeight:700, fontSize:14,
        color:"#171717", letterSpacing:"-0.03em", marginBottom:8 }}>Ton profil</div>
      {/* avatar row */}
      <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:8 }}>
        <div style={{ width:30, height:30, borderRadius:"50%",
          background:"linear-gradient(135deg,#007aff,#5856d6)",
          display:"flex", alignItems:"center", justifyContent:"center",
          fontFamily:"var(--font-inter),'Inter',sans-serif", fontWeight:700, fontSize:10, color:"#fff" }}>A</div>
        <div>
          <div style={{ background:"#f5f5f7", borderRadius:5, width:100, height:14,
            marginBottom:3 }} />
          <div style={{ background:"#f5f5f7", borderRadius:5, width:70, height:10 }} />
        </div>
      </div>
      {/* role selector */}
      <div style={{ display:"flex", gap:4 }}>
        {["Designer","Dev","PM"].map((r,i)=>(
          <div key={r} style={{ flex:1, padding:"4px 0", textAlign:"center", borderRadius:5,
            background: i===0 ? "#007aff" : "#f5f5f7",
            fontFamily:"var(--font-inter),'Inter',sans-serif", fontWeight:700, fontSize:7,
            color: i===0 ? "#fff" : "#8e8e93" }}>{r}</div>
        ))}
      </div>
      <TileLabel label="PROJECT 02" title="Onboarding" light={false} />
    </div>
  );
}

/* ═══════════════════════════════════════
   RÉVISION  —  dark indigo gamifié
═══════════════════════════════════════ */
function PRvLesson() {
  return (
    <div style={{ background:"#0f0f23", width:"100%", height:"100%", padding:"10px 12px",
      boxSizing:"border-box", position:"relative" }}>
      {/* progress bar */}
      <div style={{ background:"rgba(255,255,255,0.08)", borderRadius:100, height:3, marginBottom:7, overflow:"hidden" }}>
        <div style={{ width:"60%", height:"100%", background:"#8b5cf6", borderRadius:100 }} />
      </div>
      <div style={{ fontFamily:"var(--font-inter),'Inter',sans-serif", fontSize:7, color:"rgba(255,255,255,0.4)",
        letterSpacing:"0.1em", textTransform:"uppercase", marginBottom:5 }}>Leçon 3 / 10</div>
      <div style={{ fontFamily:"var(--font-inter),'Inter',sans-serif", fontWeight:700, fontSize:10,
        color:"#fff", lineHeight:1.3, marginBottom:9 }}>
        Quelle est la capitale de l&apos;Espagne ?
      </div>
      {/* options */}
      {[{l:"A",v:"Madrid",sel:true},{l:"B",v:"Barcelone"},{l:"C",v:"Séville"},{l:"D",v:"Valence"}].map(o=>(
        <div key={o.l} style={{ display:"flex", alignItems:"center", gap:5, marginBottom:3 }}>
          <div style={{ width:14, height:14, borderRadius:"50%", flexShrink:0,
            background: o.sel ? "#8b5cf6" : "rgba(255,255,255,0.06)",
            border: `1.5px solid ${o.sel ? "#8b5cf6" : "rgba(255,255,255,0.1)"}`,
            display:"flex", alignItems:"center", justifyContent:"center",
            fontFamily:"var(--font-inter),'Inter',sans-serif", fontWeight:700, fontSize:6, color:"#fff" }}>
            {o.l}
          </div>
          <span style={{ fontFamily:"var(--font-inter),'Inter',sans-serif", fontSize:8,
            color: o.sel ? "#fff" : "rgba(255,255,255,0.5)", fontWeight: o.sel ? 700 : 400 }}>{o.v}</span>
        </div>
      ))}
      <TileLabel label="PROJECT 03" title="Révision" />
    </div>
  );
}

function PRvLeader() {
  const top = [
    { rank:"🥇", name:"Charlotte", xp:"4 820", bg:"rgba(245,230,66,0.12)", c:"#f5e642" },
    { rank:"🥈", name:"Emma",      xp:"3 950", bg:"rgba(209,209,214,0.08)", c:"rgba(255,255,255,0.7)" },
    { rank:"🥉", name:"Lucas",     xp:"3 100", bg:"rgba(205,127,50,0.1)",   c:"#cd7f32" },
  ];
  return (
    <div style={{ background:"#0f0f23", width:"100%", height:"100%", padding:"10px 12px",
      boxSizing:"border-box", position:"relative" }}>
      <div style={{ fontFamily:"'Clash Display',sans-serif", fontWeight:700, fontSize:13,
        color:"#fff", letterSpacing:"-0.03em", marginBottom:4 }}>Classement</div>
      <div style={{ fontFamily:"var(--font-inter),'Inter',sans-serif", fontSize:7,
        color:"rgba(255,255,255,0.35)", marginBottom:9, letterSpacing:"0.06em" }}>CETTE SEMAINE</div>
      {top.map((p,i)=>(
        <div key={i} style={{ display:"flex", alignItems:"center", justifyContent:"space-between",
          padding:"5px 7px", borderRadius:6, background:p.bg, marginBottom:4 }}>
          <div style={{ display:"flex", alignItems:"center", gap:6 }}>
            <span style={{ fontSize:12 }}>{p.rank}</span>
            <div>
              <div style={{ fontFamily:"var(--font-inter),'Inter',sans-serif", fontWeight:700,
                fontSize:9, color:"#fff" }}>{p.name}</div>
              <div style={{ fontFamily:"var(--font-inter),'Inter',sans-serif", fontSize:6,
                color:"rgba(255,255,255,0.4)", letterSpacing:"0.06em" }}>JOUEUR</div>
            </div>
          </div>
          <div style={{ fontFamily:"'Clash Display',sans-serif", fontWeight:700,
            fontSize:11, color:p.c, letterSpacing:"-0.02em" }}>{p.xp} <span style={{ fontSize:7, opacity:.6 }}>XP</span></div>
        </div>
      ))}
      <TileLabel label="PROJECT 03" title="Révision" />
    </div>
  );
}

function PRvCourse() {
  return (
    <div style={{ background:"#0f0f23", width:"100%", height:"100%", padding:"10px 12px",
      boxSizing:"border-box", position:"relative" }}>
      {/* xp badge */}
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:7 }}>
        <div>
          <div style={{ fontFamily:"var(--font-inter),'Inter',sans-serif", fontSize:7,
            color:"rgba(255,255,255,0.4)", textTransform:"uppercase", letterSpacing:"0.1em", marginBottom:2 }}>Cours actif</div>
          <div style={{ fontFamily:"'Clash Display',sans-serif", fontWeight:700, fontSize:14,
            color:"#fff", letterSpacing:"-0.03em", lineHeight:1.1 }}>Géographie<br/>Mondiale</div>
        </div>
        <div style={{ background:"rgba(245,230,66,0.12)", border:"1px solid #f5e64255",
          borderRadius:6, padding:"4px 7px", textAlign:"center" }}>
          <div style={{ fontFamily:"'Clash Display',sans-serif", fontWeight:700,
            fontSize:14, color:"#f5e642", letterSpacing:"-0.03em" }}>2 450</div>
          <div style={{ fontFamily:"var(--font-inter),'Inter',sans-serif", fontSize:6,
            color:"rgba(255,255,255,0.4)", letterSpacing:"0.08em" }}>XP</div>
        </div>
      </div>
      {/* progress */}
      <div style={{ background:"rgba(255,255,255,0.08)", borderRadius:100, height:5, overflow:"hidden", marginBottom:4 }}>
        <div style={{ width:"68%", height:"100%", borderRadius:100,
          background:"linear-gradient(90deg,#8b5cf6,#ec4899)" }} />
      </div>
      <div style={{ display:"flex", justifyContent:"space-between", marginBottom:9 }}>
        <span style={{ fontFamily:"var(--font-inter),'Inter',sans-serif", fontSize:7,
          color:"rgba(255,255,255,0.4)" }}>Progression</span>
        <span style={{ fontFamily:"'Clash Display',sans-serif", fontWeight:700,
          fontSize:9, color:"#8b5cf6" }}>68 %</span>
      </div>
      {/* streak + next */}
      <div style={{ display:"flex", gap:5 }}>
        <div style={{ flex:1, background:"rgba(239,68,68,0.1)", borderRadius:5, padding:"4px 6px",
          display:"flex", alignItems:"center", gap:3 }}>
          <span style={{ fontSize:10 }}>🔥</span>
          <div>
            <div style={{ fontFamily:"'Clash Display',sans-serif", fontWeight:700,
              fontSize:11, color:"#ef4444", lineHeight:1 }}>7</div>
            <div style={{ fontFamily:"var(--font-inter),'Inter',sans-serif", fontSize:6,
              color:"rgba(255,255,255,0.3)", textTransform:"uppercase", letterSpacing:"0.06em" }}>Jours</div>
          </div>
        </div>
        <div style={{ flex:2, background:"#8b5cf6", borderRadius:5,
          display:"flex", alignItems:"center", justifyContent:"center",
          fontFamily:"var(--font-inter),'Inter',sans-serif", fontWeight:700,
          fontSize:8, color:"#fff", letterSpacing:"0.04em" }}>
          Prochaine leçon →
        </div>
      </div>
      <TileLabel label="PROJECT 03" title="Révision" />
    </div>
  );
}

function PRvProfile() {
  const badges = ["🎯 Précision","⚡ Vitesse","📚 Assidu"];
  return (
    <div style={{ background:"#0f0f23", width:"100%", height:"100%", padding:"10px 12px",
      boxSizing:"border-box", position:"relative" }}>
      {/* avatar + name */}
      <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:9 }}>
        <div style={{ width:34, height:34, borderRadius:"50%", flexShrink:0,
          background:"linear-gradient(135deg,#8b5cf6,#ec4899)",
          display:"flex", alignItems:"center", justifyContent:"center",
          fontFamily:"'Clash Display',sans-serif", fontWeight:700, fontSize:14, color:"#fff" }}>A</div>
        <div>
          <div style={{ fontFamily:"'Clash Display',sans-serif", fontWeight:700, fontSize:14,
            color:"#fff", letterSpacing:"-0.03em" }}>Anna</div>
          <div style={{ fontFamily:"var(--font-inter),'Inter',sans-serif", fontSize:7,
            color:"rgba(255,255,255,0.4)", letterSpacing:"0.06em" }}>NIVEAU 12 · EXPERT</div>
        </div>
      </div>
      {/* xp bar */}
      <div style={{ background:"rgba(255,255,255,0.06)", borderRadius:100, height:5, overflow:"hidden", marginBottom:7 }}>
        <div style={{ width:"72%", height:"100%", borderRadius:100,
          background:"linear-gradient(90deg,#8b5cf6,#f5e642)" }} />
      </div>
      {/* badges */}
      <div style={{ display:"flex", flexWrap:"wrap", gap:4 }}>
        {badges.map(b=>(
          <span key={b} style={{ fontFamily:"var(--font-inter),'Inter',sans-serif", fontWeight:700, fontSize:7,
            padding:"3px 6px", borderRadius:100,
            background:"rgba(139,92,246,0.12)", border:"1px solid rgba(139,92,246,0.25)",
            color:"rgba(255,255,255,0.75)" }}>{b}</span>
        ))}
      </div>
      <TileLabel label="PROJECT 03" title="Révision" />
    </div>
  );
}

/* ═══════════════════════════════════════
   ÉDITORIAUX
═══════════════════════════════════════ */
function PProcess() {
  const steps = [
    { n:"01", l:"THINK", c:"#2d5bff" },
    { n:"02", l:"DRAW",  c:"#8b5cf6" },
    { n:"03", l:"BUILD", c:"#C43D20" },
    { n:"04", l:"SHIP",  c:"#3fd13f" },
  ];
  return (
    <div style={{ background:"#171717", width:"100%", height:"100%", padding:"12px 14px",
      boxSizing:"border-box", position:"relative" }}>
      <div style={{ fontFamily:"var(--font-inter),'Inter',sans-serif", fontWeight:700, fontSize:7,
        letterSpacing:"0.16em", textTransform:"uppercase", color:"rgba(255,255,255,0.3)",
        marginBottom:12 }}>Process</div>
      <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
        {steps.map(s=>(
          <div key={s.n} style={{ display:"flex", alignItems:"center", gap:9 }}>
            <span style={{ fontFamily:"var(--font-inter),'Inter',sans-serif", fontWeight:700, fontSize:7,
              color:"rgba(255,255,255,0.25)", width:14 }}>{s.n}</span>
            <div style={{ width:3, height:3, borderRadius:"50%", background:s.c, flexShrink:0 }} />
            <span style={{ fontFamily:"'Clash Display',sans-serif", fontWeight:700, fontSize:16,
              color:"#fff", letterSpacing:"-0.03em", lineHeight:1 }}>{s.l}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function PLocation() {
  return (
    <div style={{ background:"#f4ede0", width:"100%", height:"100%", padding:"12px 14px",
      boxSizing:"border-box", position:"relative", overflow:"hidden" }}>
      {/* big decorative circle */}
      <div style={{ position:"absolute", right:-30, top:-30, width:120, height:120,
        borderRadius:"50%", border:"1px solid rgba(0,0,0,0.08)" }} />
      <div style={{ position:"absolute", right:-10, top:-10, width:80, height:80,
        borderRadius:"50%", border:"1px solid rgba(0,0,0,0.06)" }} />
      <div style={{ fontFamily:"var(--font-inter),'Inter',sans-serif", fontWeight:700, fontSize:7,
        letterSpacing:"0.16em", textTransform:"uppercase", color:"rgba(0,0,0,0.35)",
        marginBottom:8 }}>Based in</div>
      <div style={{ fontFamily:"'Clash Display',sans-serif", fontWeight:700, fontSize:28,
        color:"#171717", letterSpacing:"-0.05em", lineHeight:0.95, marginBottom:4 }}>
        Toulouse
      </div>
      <div style={{ fontFamily:"var(--font-nova-accent)", fontStyle:"italic", fontSize:14,
        color:"rgba(0,0,0,0.45)", marginBottom:10 }}>France</div>
      <div style={{ fontFamily:"var(--font-inter),'Inter',sans-serif", fontSize:7.5,
        color:"rgba(0,0,0,0.4)", letterSpacing:"0.04em" }}>43°36'N · 1°26'E · 2026</div>
    </div>
  );
}

function PAvailable() {
  const { lang } = useLang();
  const tLang = lang === "en" ? "en" : "fr";
  const t = T[tLang];
  return (
    <div style={{ background:"#031a03", width:"100%", height:"100%", padding:"12px 14px",
      boxSizing:"border-box", position:"relative", overflow:"hidden" }}>
      <div style={{ position:"absolute", top:"30%", left:"40%", width:80, height:80,
        background:"rgba(63,209,63,0.15)", borderRadius:"50%", filter:"blur(24px)" }} />
      <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:12 }}>
        <div style={{ width:8, height:8, borderRadius:"50%", background:"#3fd13f",
          boxShadow:"0 0 0 4px rgba(63,209,63,0.2)" }} />
        <span style={{ fontFamily:"var(--font-inter),'Inter',sans-serif", fontWeight:700, fontSize:7,
          letterSpacing:"0.16em", textTransform:"uppercase", color:"rgba(63,209,63,0.7)" }}>
          {t.availableLabel}
        </span>
      </div>
      <div style={{ fontFamily:"'Clash Display',sans-serif", fontWeight:700, fontSize:26,
        color:"#fff", letterSpacing:"-0.05em", lineHeight:0.95 }}>
        Open for<br/>work
      </div>
    </div>
  );
}

function PQuote() {
  const { lang } = useLang();
  const tLang = lang === "en" ? "en" : "fr";
  const t = T[tLang];
  return (
    <div style={{ background:"#fafafa", width:"100%", height:"100%", padding:"13px 15px",
      boxSizing:"border-box", position:"relative" }}>
      <div style={{ fontFamily:"var(--font-inter),'Inter',sans-serif", fontSize:14,
        color:"rgba(0,0,0,0.12)", lineHeight:1, marginBottom:5 }}>"</div>
      <div style={{ fontFamily:"var(--font-nova-accent)", fontStyle:"italic",
        fontSize:11.5, color:"#171717", lineHeight:1.45, marginBottom:8 }}>
        {t.quote}
      </div>
      <div style={{ fontFamily:"var(--font-inter),'Inter',sans-serif", fontWeight:700, fontSize:7,
        letterSpacing:"0.1em", textTransform:"uppercase", color:"#5c5f66" }}>
        {t.quoteAuthor}
      </div>
      <div style={{ position:"absolute", right:14, top:14, width:1, height:60,
        background:"linear-gradient(to bottom,rgba(0,0,0,0),rgba(0,0,0,0.12),rgba(0,0,0,0))" }} />
    </div>
  );
}

function PSticker({ tile }: { tile: Tile }) {
  return (
    <div style={{ background: tile.bg, width: "100%", height: "100%", position: "relative",
      overflow: "hidden", boxSizing: "border-box" }}>
      <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.55 }}
        viewBox="0 0 280 124" fill="none">
        <circle cx="34" cy="45" r="17" stroke="#888" strokeWidth="1.5" />
        <path d="M27 45h14M36 39l5 6-5 6" stroke="#888" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="84" cy="92" r="6" fill="#f5e642" />
        <circle cx="84" cy="80" r="4.5" fill="#f5e642" opacity="0.5" />
        <circle cx="84" cy="104" r="4.5" fill="#f5e642" opacity="0.5" />
        <circle cx="72" cy="92" r="4.5" fill="#f5e642" opacity="0.5" />
        <circle cx="96" cy="92" r="4.5" fill="#f5e642" opacity="0.5" />
        <circle cx="84" cy="92" r="3" fill="#888" opacity="0.4" />
        <circle cx="230" cy="52" r="19" stroke="#888" strokeWidth="1.5" />
        <line x1="230" y1="38" x2="230" y2="52" stroke="#888" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="230" y1="52" x2="241" y2="58" stroke="#888" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M140 25Q155 19 170 25Q185 31 200 25Q215 19 225 25L225 38Q215 32 200 38Q185 44 170 38Q155 32 140 38Z" fill="#888" opacity="0.18" />
        <circle cx="162" cy="92" r="8.5" stroke="#888" strokeWidth="1.5" />
        <line x1="170.5" y1="92" x2="183" y2="92" stroke="#888" strokeWidth="1.5" />
        <line x1="179" y1="92" x2="179" y2="99" stroke="#888" strokeWidth="1.5" />
        <line x1="183" y1="92" x2="183" y2="99" stroke="#888" strokeWidth="1.5" />
      </svg>
      <div style={{ position: "absolute", top: 10, left: 12,
        background: "rgba(255,255,255,0.92)", border: "1.5px solid rgba(255,255,255,0.98)",
        borderRadius: 100, padding: "3px 10px",
        fontFamily: "var(--font-inter),'Inter',sans-serif", fontWeight: 700,
        fontSize: 9, letterSpacing: "0.12em", textTransform: "uppercase", color: "#171717" }}>
        {tile.label}
      </div>
      <div style={{ position: "absolute", bottom: 10, right: 12,
        fontFamily: "var(--font-inter),'Inter',sans-serif", fontWeight: 700,
        fontSize: 9, letterSpacing: "0.1em", textTransform: "uppercase", color: "#666" }}>
        {tile.title}
      </div>
    </div>
  );
}


function PBrand({ tile }: { tile: Tile }) {
  const word = (tile.word ?? tile.title).slice(0, 6).toUpperCase();
  return (
    <div style={{ width: "100%", height: "100%", position: "relative", overflow: "hidden", boxSizing: "border-box" }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "52%", background: tile.bg }} />
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "48%", background: "#f4ecdc" }} />
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center",
        paddingLeft: 10,
        fontFamily: "'Clash Display',var(--font-inter),'Inter',sans-serif",
        fontWeight: 700, fontSize: 38, textTransform: "uppercase",
        letterSpacing: "-0.05em", lineHeight: 1,
        color: "transparent",
        WebkitTextStroke: "1.5px #fff" }}>
        {word}
      </div>
      <div style={{ position: "absolute", top: 7, right: 10,
        fontFamily: "var(--font-inter),'Inter',sans-serif", fontWeight: 700,
        fontSize: 8, letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(255,255,255,0.7)" }}>
        {tile.label}
      </div>
      <div style={{ position: "absolute", bottom: 7, right: 10,
        fontFamily: "var(--font-nova-accent)", fontStyle: "italic",
        fontSize: 11, color: "#5c5f66" }}>
        {tile.title}
      </div>
    </div>
  );
}


function PBigNum({ tile }: { tile: Tile }) {
  return (
    <div style={{ background: tile.bg, width: "100%", height: "100%",
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      gap: 1, boxSizing: "border-box" }}>
      <div style={{ fontFamily: "'Clash Display',var(--font-inter),'Inter',sans-serif", fontWeight: 700,
        fontSize: 70, color: tile.fg, letterSpacing: "-0.06em", lineHeight: 1 }}>
        {tile.num ?? tile.title}
      </div>
      <div style={{ fontFamily: "var(--font-inter),'Inter',sans-serif", fontWeight: 700,
        fontSize: 9, letterSpacing: "0.14em", textTransform: "uppercase",
        color: tile.fg === "#fff" ? "rgba(255,255,255,0.55)" : "rgba(0,0,0,0.4)" }}>
        {tile.label}
      </div>
    </div>
  );
}

function PTicket({ tile }: { tile: Tile }) {
  return (
    <div style={{ background: tile.bg, width: "100%", height: "100%", position: "relative",
      boxSizing: "border-box" }}>
      <div style={{ position: "absolute", inset: 6, border: "1.5px dashed #171717", borderRadius: 6 }} />
      <div style={{ position: "absolute", inset: 0, padding: "14px 18px",
        display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        <div style={{ fontFamily: "'Clash Display',var(--font-inter),'Inter',sans-serif", fontWeight: 700,
          fontSize: 17, textTransform: "uppercase", letterSpacing: "-0.02em", color: "#171717" }}>
          {tile.title}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <span style={{ fontFamily: "var(--font-inter),'Inter',sans-serif", fontWeight: 700,
            fontSize: 9, letterSpacing: "0.1em", textTransform: "uppercase", color: "#5c5f66" }}>
            No {String(tile.id).padStart(3, "0")}
          </span>
          <span style={{ fontFamily: "'Clash Display',sans-serif", fontWeight: 700, fontSize: 18, color: "#171717" }}>↗</span>
        </div>
      </div>
    </div>
  );
}

function PSkills({ tile }: { tile: Tile }) {
  const tags = ["UI / UX", "Figma", "React", "Claude", "3D", "Motion", "Framer", "Proto"];
  return (
    <div style={{ background: tile.bg, width: "100%", height: "100%",
      padding: "10px 12px", display: "flex", flexDirection: "column", justifyContent: "space-between",
      boxSizing: "border-box" }}>
      <span style={{ fontFamily: "var(--font-inter),'Inter',sans-serif", fontWeight: 700,
        fontSize: 9, letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(255,255,255,0.35)" }}>
        {tile.label}
      </span>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
        {tags.map((tag, i) => (
          <span key={tag} style={{
            fontFamily: "var(--font-inter),'Inter',sans-serif", fontWeight: 700, fontSize: 9,
            padding: "3px 8px", borderRadius: 100,
            background: i % 3 === 1 ? "#f5e642" : "rgba(255,255,255,0.1)",
            color: i % 3 === 1 ? "#171717" : "rgba(255,255,255,0.85)",
            letterSpacing: "0.04em", textTransform: "uppercase",
          }}>{tag}</span>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════
   IMAGE TILE  —  Figma PNG
═══════════════════════════════════════ */
function PImage({ tile }: { tile: Tile }) {
  return (
    <div style={{ width:"100%", height:"100%", background: tile.coverBg ?? "#F5F7FA",
      display:"flex", alignItems:"center", justifyContent:"center", overflow:"hidden" }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={tile.coverImage} alt={tile.title}
        style={{ width:"100%", height:"100%", objectFit:"contain", display:"block" }} />
    </div>
  );
}

/* ═══════════════════════════════════════
   PAYNOW  —  orange warm fintech
═══════════════════════════════════════ */
function PPaynow() {
  const bars = [38,52,61,55,80,65,100,72,85,78,95,88];
  return (
    <div style={{ background:"#f07d00", width:"100%", height:"100%", padding:"11px 0 11px 12px",
      boxSizing:"border-box", display:"flex", gap:0, overflow:"hidden" }}>
      <div style={{ flex:"0 0 46%", display:"flex", flexDirection:"column", justifyContent:"space-between", paddingRight:8 }}>
        <div>
          <div style={{ fontFamily:"'Clash Display',sans-serif", fontWeight:700, fontSize:15,
            letterSpacing:"-0.03em", color:"#1a0a00", lineHeight:1, marginBottom:4 }}>Paynow</div>
          <div style={{ width:24, height:1.5, background:"rgba(0,0,0,0.3)", marginBottom:6 }} />
          <div style={{ fontFamily:"var(--font-inter),'Inter',sans-serif", fontSize:7, letterSpacing:"0.08em",
            textTransform:"uppercase", color:"rgba(0,0,0,0.6)", lineHeight:1.4 }}>Back-office<br/>PSP</div>
        </div>
        <div>
          <div style={{ fontFamily:"var(--font-inter),'Inter',sans-serif", fontSize:6.5, color:"rgba(0,0,0,0.6)", marginBottom:3 }}>
            SUS{" "}
            <span style={{ fontWeight:700, color:"rgba(0,0,0,0.5)" }}>51</span>
            {" → "}
            <span style={{ fontWeight:700, color:"#1a0a00" }}>84</span>
          </div>
          <div style={{ fontFamily:"var(--font-inter),'Inter',sans-serif", fontSize:6, letterSpacing:"0.1em",
            color:"rgba(0,0,0,0.55)", textTransform:"uppercase" }}>UX Design</div>
        </div>
      </div>
      <div style={{ flex:1, background:"rgba(0,0,0,0.18)", borderRadius:"8px 0 0 8px",
        padding:"9px 10px", display:"flex", flexDirection:"column", gap:5, overflow:"hidden" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
          <div>
            <div style={{ fontFamily:"var(--font-inter),'Inter',sans-serif", fontSize:6, letterSpacing:"0.1em",
              textTransform:"uppercase", color:"rgba(255,255,255,0.6)" }}>Revenus</div>
            <div style={{ fontFamily:"'Clash Display',sans-serif", fontWeight:700, fontSize:17,
              color:"#fff", letterSpacing:"-0.04em", lineHeight:1.1 }}>€ 48 240</div>
          </div>
          <div style={{ background:"rgba(74,222,128,0.25)", borderRadius:3, padding:"2px 5px" }}>
            <span style={{ fontFamily:"var(--font-inter),'Inter',sans-serif", fontWeight:700, fontSize:6.5, color:"#4ade80" }}>+12%</span>
          </div>
        </div>
        <div style={{ display:"flex", gap:1.5, alignItems:"flex-end", height:22 }}>
          {bars.map((h,i)=>(
            <div key={i} style={{ flex:1, height:`${h*0.22}px`, borderRadius:"1.5px 1.5px 0 0",
              background: i===bars.length-1 ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,0.35)" }} />
          ))}
        </div>
        <div style={{ background:"rgba(255,255,255,0.1)", borderRadius:4, padding:"4px 7px",
          display:"flex", justifyContent:"space-between", alignItems:"center",
          border:"1px solid rgba(255,255,255,0.15)" }}>
          <div>
            <div style={{ fontFamily:"var(--font-inter),'Inter',sans-serif", fontSize:5.5, color:"rgba(255,255,255,0.6)",
              letterSpacing:"0.1em", textTransform:"uppercase" }}>SUS Score</div>
            <div style={{ fontFamily:"'Clash Display',sans-serif", fontWeight:700, fontSize:11, color:"#fff",
              letterSpacing:"-0.02em" }}>84 / 100</div>
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:2, alignItems:"flex-end" }}>
            <div style={{ background:"rgba(255,255,255,0.15)", borderRadius:100, width:36, height:2.5, overflow:"hidden" }}>
              <div style={{ width:"84%", height:"100%", background:"#fff", borderRadius:100 }} />
            </div>
            <div style={{ fontFamily:"var(--font-inter),'Inter',sans-serif", fontSize:5.5, color:"rgba(255,255,255,0.55)" }}>
              1 724 transactions
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════
   LCB-FT  —  charcoal conformité
═══════════════════════════════════════ */
function PLcbft() {
  const rows = [
    { label:"KYC client",      score:"Validé",   c:"#4ade80" },
    { label:"Gel d'avoirs",    score:"Vérifié",  c:"#4ade80" },
    { label:"KYB entreprise",  score:"En cours", c:"#f5e642" },
    { label:"Sanctions PPE",   score:"Alerte",   c:"#f87171" },
  ];
  return (
    <div style={{ background:"#2c2c3a", width:"100%", height:"100%", padding:"11px 0 11px 12px",
      boxSizing:"border-box", display:"flex", gap:0, overflow:"hidden" }}>
      <div style={{ flex:"0 0 46%", display:"flex", flexDirection:"column", justifyContent:"space-between", paddingRight:8 }}>
        <div>
          <div style={{ fontFamily:"'Clash Display',sans-serif", fontWeight:700, fontSize:15,
            letterSpacing:"-0.02em", color:"#C43D20", lineHeight:1, marginBottom:2 }}>Prism</div>
          <div style={{ fontFamily:"var(--font-inter),'Inter',sans-serif", fontSize:7,
            color:"rgba(255,255,255,0.5)", marginBottom:5 }}>by LCB-FT</div>
          <div style={{ width:24, height:1.5, background:"rgba(162,89,255,0.5)", marginBottom:6 }} />
          <div style={{ fontFamily:"var(--font-inter),'Inter',sans-serif", fontSize:7, letterSpacing:"0.07em",
            textTransform:"uppercase", color:"rgba(255,255,255,0.6)", lineHeight:1.4 }}>Compliance<br/>Software</div>
        </div>
        <div style={{ fontFamily:"var(--font-inter),'Inter',sans-serif", fontSize:6, letterSpacing:"0.1em",
          color:"rgba(255,255,255,0.5)", textTransform:"uppercase" }}>Product Design</div>
      </div>
      <div style={{ flex:1, background:"rgba(0,0,0,0.3)", borderRadius:"8px 0 0 8px",
        padding:"9px 10px", display:"flex", flexDirection:"column", gap:4 }}>
        <div style={{ fontFamily:"var(--font-inter),'Inter',sans-serif", fontSize:6, letterSpacing:"0.1em",
          textTransform:"uppercase", color:"rgba(255,255,255,0.55)" }}>Contrôles actifs</div>
        {rows.map(r => (
          <div key={r.label} style={{ display:"flex", justifyContent:"space-between", alignItems:"center",
            padding:"3px 6px", background:"rgba(255,255,255,0.05)", borderRadius:3,
            border:"1px solid rgba(255,255,255,0.08)" }}>
            <span style={{ fontFamily:"var(--font-inter),'Inter',sans-serif", fontSize:6.5,
              color:"rgba(255,255,255,0.65)" }}>{r.label}</span>
            <span style={{ fontFamily:"var(--font-inter),'Inter',sans-serif", fontWeight:700, fontSize:6.5,
              color:r.c }}>{r.score}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════
   RGAA  —  dark charcoal accessibilité
═══════════════════════════════════════ */
function PRgaa() {
  const criteria = [
    { code:"1.4.3", name:"Contraste",    ok:true  },
    { code:"2.4.7", name:"Focus visible",ok:true  },
    { code:"4.1.2", name:"Labels form.", ok:false },
  ];
  return (
    <div style={{ background:"#1a1a2e", width:"100%", height:"100%", padding:"11px 0 11px 12px",
      boxSizing:"border-box", display:"flex", gap:0, overflow:"hidden" }}>
      <div style={{ flex:"0 0 46%", display:"flex", flexDirection:"column", justifyContent:"space-between", paddingRight:8 }}>
        <div>
          <div style={{ fontFamily:"'Clash Display',sans-serif", fontWeight:700, fontSize:15,
            letterSpacing:"-0.02em", color:"#fff", lineHeight:1, marginBottom:4 }}>RGAA</div>
          <div style={{ width:24, height:1.5, background:"rgba(255,255,255,0.35)", marginBottom:6 }} />
          <div style={{ fontFamily:"var(--font-inter),'Inter',sans-serif", fontSize:7, letterSpacing:"0.06em",
            color:"rgba(255,255,255,0.65)", lineHeight:1.5 }}>Audit<br/>WCAG 2.1</div>
        </div>
        <div>
          <div style={{ display:"flex", gap:3, marginBottom:4 }}>
            <span style={{ background:"#4ade80", borderRadius:3, padding:"2px 5px",
              fontFamily:"var(--font-inter),'Inter',sans-serif", fontWeight:700, fontSize:7.5, color:"#000" }}>AA</span>
            <span style={{ background:"rgba(255,255,255,0.12)", borderRadius:3, padding:"2px 5px",
              fontFamily:"var(--font-inter),'Inter',sans-serif", fontWeight:700, fontSize:7.5, color:"rgba(255,255,255,0.5)" }}>AAA</span>
          </div>
          <div style={{ fontFamily:"var(--font-inter),'Inter',sans-serif", fontSize:6, letterSpacing:"0.1em",
            color:"rgba(255,255,255,0.5)", textTransform:"uppercase" }}>Audit UX</div>
        </div>
      </div>
      <div style={{ flex:1, background:"rgba(0,0,0,0.35)", borderRadius:"8px 0 0 8px",
        padding:"9px 10px", display:"flex", flexDirection:"column", gap:5 }}>
        <div>
          <div style={{ fontFamily:"var(--font-inter),'Inter',sans-serif", fontSize:6, letterSpacing:"0.1em",
            textTransform:"uppercase", color:"rgba(255,255,255,0.55)", marginBottom:4 }}>Score RGAA 4.1</div>
          <div style={{ display:"flex", alignItems:"center", gap:5 }}>
            <div style={{ background:"rgba(255,255,255,0.1)", borderRadius:100, height:3.5, flex:1, overflow:"hidden" }}>
              <div style={{ width:"94%", height:"100%", background:"#4ade80", borderRadius:100 }} />
            </div>
            <span style={{ fontFamily:"'Clash Display',sans-serif", fontWeight:700, fontSize:11,
              color:"#4ade80", letterSpacing:"-0.02em" }}>94%</span>
          </div>
        </div>
        {criteria.map(c => (
          <div key={c.code} style={{ display:"flex", alignItems:"center", gap:4,
            padding:"3px 5px", background:"rgba(255,255,255,0.05)", borderRadius:3 }}>
            <div style={{ width:5, height:5, borderRadius:"50%", flexShrink:0,
              background: c.ok ? "#4ade80" : "#f87171" }} />
            <span style={{ fontFamily:"var(--font-inter),'Inter',sans-serif", fontSize:6,
              color:"rgba(255,255,255,0.55)", letterSpacing:"0.05em" }}>{c.code}</span>
            <span style={{ fontFamily:"var(--font-inter),'Inter',sans-serif", fontSize:6.5,
              color:"rgba(255,255,255,0.7)", flex:1 }}>{c.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════
   TOOL-CASE  —  violet design system
═══════════════════════════════════════ */
function PToolcase() {
  const phases: Array<{ name: string; sub: string }> = [
    { name: "Découvrir",  sub: "diverger"  },
    { name: "Définir",    sub: "converger" },
    { name: "Développer", sub: "diverger"  },
    { name: "Livrer",     sub: "converger" },
  ];
  return (
    <div style={{ background:"#fff", width:"100%", height:"100%", padding:"11px 0 11px 12px",
      boxSizing:"border-box", display:"flex", gap:0, overflow:"hidden" }}>
      {/* Left col */}
      <div style={{ flex:"0 0 44%", display:"flex", flexDirection:"column", justifyContent:"space-between", paddingRight:8 }}>
        <div>
          <div style={{ fontFamily:"'Prata',Georgia,serif", fontWeight:400, fontSize:14,
            color:"#000", lineHeight:1.1, marginBottom:4 }}>Méthodes<br/>&amp; outils UX</div>
          <div style={{ width:20, height:1.5, background:"#000", marginBottom:5 }} />
          <div style={{ fontFamily:"'Fira Sans',Arial,sans-serif", fontSize:7, letterSpacing:"0.07em",
            textTransform:"uppercase", color:"rgba(0,0,0,0.5)", lineHeight:1.4 }}>4 phases<br/>30+ méthodes</div>
        </div>
        <div>
          <div style={{ display:"flex", gap:3, flexWrap:"wrap", marginBottom:3 }}>
            {["Figma","Miro","Maze","Notion"].map(t => (
              <span key={t} style={{ fontFamily:"'Fira Sans',Arial,sans-serif", fontWeight:700, fontSize:5.5,
                padding:"1.5px 4px", background:"rgba(0,0,0,0.07)", color:"#000", letterSpacing:"0.05em" }}>{t}</span>
            ))}
          </div>
          <div style={{ fontFamily:"'Fira Sans',Arial,sans-serif", fontSize:6, letterSpacing:"0.1em",
            color:"rgba(0,0,0,0.5)", textTransform:"uppercase" }}>UX · Recherche</div>
        </div>
      </div>
      {/* Right col: double diamond */}
      <div style={{ flex:1, background:"rgba(0,0,0,0.03)", borderRadius:"8px 0 0 8px",
        padding:"9px 8px", display:"flex", flexDirection:"column", justifyContent:"space-between" }}>
        <div style={{ fontFamily:"'Fira Sans',Arial,sans-serif", fontSize:6, letterSpacing:"0.1em",
          textTransform:"uppercase", color:"rgba(0,0,0,0.45)" }}>Double diamant</div>
        <svg viewBox="20 50 960 290" style={{ width:"100%", height:"auto", display:"block" }}>
          {/* Left diamond */}
          <polygon points="40,190 260,50 480,190 260,330" fill="none" stroke="#000" strokeWidth="5"/>
          {/* Right diamond */}
          <polygon points="520,190 740,50 960,190 740,330" fill="none" stroke="#000" strokeWidth="5"/>
          {/* Gap */}
          <line x1="480" y1="190" x2="520" y2="190" stroke="#000" strokeWidth="5"/>
          {/* Junction circles */}
          <circle cx="40"  cy="190" r="18" fill="#000"/>
          <circle cx="500" cy="190" r="18" fill="#C93C1A"/>
          <circle cx="960" cy="190" r="18" fill="#000"/>
        </svg>
        <div style={{ display:"flex", justifyContent:"space-around" }}>
          {phases.map((p, i) => (
            <div key={p.name} style={{ textAlign:"center" }}>
              <div style={{ fontFamily:"'Fira Sans',Arial,sans-serif", fontSize:5.5, color:"#000" }}>{p.name}</div>
              <div style={{ fontFamily:"'Fira Sans',Arial,sans-serif", fontSize:4.5,
                color: i % 2 === 0 ? "#C93C1A" : "rgba(0,0,0,0.45)" }}>{p.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════
   MEDICAL APP  —  navy santé
═══════════════════════════════════════ */
function PMedical() {
  const ecg = [4,6,4,4,16,2,5,4,4,6,4,4,16,2,5,4];
  return (
    <div style={{ background:"#162138", width:"100%", height:"100%", padding:"11px 0 11px 12px",
      boxSizing:"border-box", display:"flex", gap:0, overflow:"hidden" }}>
      <div style={{ flex:"0 0 46%", display:"flex", flexDirection:"column", justifyContent:"space-between", paddingRight:8 }}>
        <div>
          <div style={{ fontFamily:"'Clash Display',sans-serif", fontWeight:700, fontSize:15,
            letterSpacing:"-0.03em", color:"#fff", lineHeight:1, marginBottom:4 }}>Medical<br/>App</div>
          <div style={{ width:24, height:1.5, background:"rgba(255,255,255,0.35)", marginBottom:6 }} />
          <div style={{ fontFamily:"var(--font-inter),'Inter',sans-serif", fontSize:7, letterSpacing:"0.07em",
            textTransform:"uppercase", color:"rgba(255,255,255,0.65)", lineHeight:1.4 }}>Santé &<br/>Suivi mobile</div>
        </div>
        <div style={{ fontFamily:"var(--font-inter),'Inter',sans-serif", fontSize:6, letterSpacing:"0.1em",
          color:"rgba(255,255,255,0.5)", textTransform:"uppercase" }}>Mobile App</div>
      </div>
      <div style={{ flex:1, background:"rgba(0,0,0,0.25)", borderRadius:"8px 0 0 8px",
        padding:"9px 10px", display:"flex", flexDirection:"column", gap:5 }}>
        {/* Heart rate + mini ECG */}
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <div>
            <div style={{ fontFamily:"var(--font-inter),'Inter',sans-serif", fontSize:6,
              color:"rgba(255,255,255,0.55)", letterSpacing:"0.08em", textTransform:"uppercase" }}>Fréquence</div>
            <div style={{ fontFamily:"'Clash Display',sans-serif", fontWeight:700, fontSize:14,
              color:"#f87171", letterSpacing:"-0.03em", lineHeight:1 }}>72{" "}
              <span style={{ fontSize:7, opacity:.75 }}>bpm</span>
            </div>
          </div>
          <svg width="40" height="16" viewBox="0 0 40 16" fill="none">
            <polyline
              points={ecg.map((v,i)=>`${i*2.5},${16-v}`).join(" ")}
              stroke="#f87171" strokeWidth="1" strokeLinecap="round"
              strokeLinejoin="round" fill="none" opacity="0.85" />
          </svg>
        </div>
        {/* Stats row */}
        <div style={{ display:"flex", gap:4 }}>
          <div style={{ flex:1, background:"rgba(255,255,255,0.07)", borderRadius:4, padding:"3px 5px",
            border:"1px solid rgba(255,255,255,0.08)" }}>
            <div style={{ fontFamily:"var(--font-inter),'Inter',sans-serif", fontSize:5.5,
              color:"rgba(255,255,255,0.55)", letterSpacing:"0.08em", textTransform:"uppercase" }}>Pas</div>
            <div style={{ fontFamily:"'Clash Display',sans-serif", fontWeight:700, fontSize:9, color:"#63b3ed" }}>8 240</div>
          </div>
          <div style={{ flex:1, background:"rgba(255,255,255,0.07)", borderRadius:4, padding:"3px 5px",
            border:"1px solid rgba(255,255,255,0.08)" }}>
            <div style={{ fontFamily:"var(--font-inter),'Inter',sans-serif", fontSize:5.5,
              color:"rgba(255,255,255,0.55)", letterSpacing:"0.08em", textTransform:"uppercase" }}>Sommeil</div>
            <div style={{ fontFamily:"'Clash Display',sans-serif", fontWeight:700, fontSize:9, color:"#a78bfa" }}>7h12</div>
          </div>
        </div>
        {/* Appointment */}
        <div style={{ background:"rgba(255,255,255,0.07)", borderRadius:4, padding:"3.5px 6px",
          display:"flex", alignItems:"center", gap:5 }}>
          <div style={{ width:3, height:20, background:"#63b3ed", borderRadius:2, flexShrink:0 }} />
          <div>
            <div style={{ fontFamily:"var(--font-inter),'Inter',sans-serif", fontSize:5.5,
              color:"rgba(255,255,255,0.55)", letterSpacing:"0.08em", textTransform:"uppercase" }}>Prochain RDV</div>
            <div style={{ fontFamily:"var(--font-inter),'Inter',sans-serif", fontWeight:700, fontSize:7.5,
              color:"rgba(255,255,255,0.85)" }}>Dr. Martin — Lun 9h</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════
   PLANNING  —  beige SaaS équipes
═══════════════════════════════════════ */
function PPlanning() {
  const days = [
    { d:"L", n:"02" }, { d:"M", n:"03" }, { d:"M", n:"04" },
    { d:"J", n:"05" }, { d:"V", n:"06" },
  ];
  const events = [
    { col:0, label:"Revue DS",    c:"#C43D20", top:4,  h:13 },
    { col:1, label:"Sprint",      c:"#f07d00", top:4,  h:13 },
    { col:1, label:"1:1",         c:"#f07d00", top:20, h:10 },
    { col:3, label:"Rétro",       c:"#4ade80", top:4,  h:13 },
    { col:4, label:"Demo client", c:"#2d5bff", top:4,  h:16 },
  ];
  return (
    <div style={{ background:"#fdf6ee", width:"100%", height:"100%", padding:"11px 0 11px 12px",
      boxSizing:"border-box", display:"flex", gap:0, overflow:"hidden" }}>
      <div style={{ flex:"0 0 46%", display:"flex", flexDirection:"column", justifyContent:"space-between", paddingRight:8 }}>
        <div>
          <div style={{ fontFamily:"'Clash Display',sans-serif", fontWeight:700, fontSize:15,
            letterSpacing:"-0.03em", color:"#171717", lineHeight:1, marginBottom:4 }}>Planning</div>
          <div style={{ width:24, height:1.5, background:"rgba(0,0,0,0.3)", marginBottom:6 }} />
          <div style={{ fontFamily:"var(--font-inter),'Inter',sans-serif", fontSize:7, letterSpacing:"0.07em",
            textTransform:"uppercase", color:"rgba(0,0,0,0.6)", lineHeight:1.4 }}>Gestion<br/>équipes</div>
        </div>
        <div>
          <div style={{ display:"flex", gap:5, marginBottom:4 }}>
            {[{ c:"#C43D20",n:3 },{ c:"#f07d00",n:5 },{ c:"#4ade80",n:2 }].map(a=>(
              <div key={a.c} style={{ display:"flex", alignItems:"center", gap:2 }}>
                <div style={{ width:4, height:4, borderRadius:1, background:a.c }} />
                <span style={{ fontFamily:"var(--font-inter),'Inter',sans-serif", fontSize:6, color:"rgba(0,0,0,0.55)" }}>{a.n}</span>
              </div>
            ))}
          </div>
          <div style={{ fontFamily:"var(--font-inter),'Inter',sans-serif", fontSize:6, letterSpacing:"0.1em",
            color:"rgba(0,0,0,0.5)", textTransform:"uppercase" }}>SaaS · Web</div>
        </div>
      </div>
      <div style={{ flex:1, background:"rgba(0,0,0,0.05)", borderRadius:"8px 0 0 8px",
        padding:"7px 8px", display:"flex", flexDirection:"column", gap:4 }}>
        <div style={{ fontFamily:"var(--font-inter),'Inter',sans-serif", fontSize:6, letterSpacing:"0.1em",
          textTransform:"uppercase", color:"rgba(0,0,0,0.55)" }}>Semaine 48</div>
        <div style={{ display:"flex", gap:2, flex:1 }}>
          {days.map((day, i) => (
            <div key={i} style={{ flex:1, display:"flex", flexDirection:"column", gap:1.5 }}>
              <div style={{ textAlign:"center" }}>
                <div style={{ fontFamily:"var(--font-inter),'Inter',sans-serif", fontWeight:700, fontSize:5.5,
                  color:"rgba(0,0,0,0.55)", letterSpacing:"0.05em" }}>{day.d}</div>
                <div style={{ fontFamily:"var(--font-inter),'Inter',sans-serif", fontSize:5.5,
                  color:"rgba(0,0,0,0.4)" }}>{day.n}</div>
              </div>
              <div style={{ flex:1, background:"rgba(0,0,0,0.04)", borderRadius:3, position:"relative",
                border:"1px solid rgba(0,0,0,0.05)", minHeight:50 }}>
                {events.filter(e=>e.col===i).map((e,j) => (
                  <div key={j} style={{ position:"absolute", top:e.top, left:1, right:1,
                    background:e.c, borderRadius:2, height:e.h,
                    display:"flex", alignItems:"center", paddingLeft:2, overflow:"hidden" }}>
                    <span style={{ fontFamily:"var(--font-inter),'Inter',sans-serif", fontWeight:700, fontSize:5,
                      color:"#fff", whiteSpace:"nowrap" }}>{e.label}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}


/* ═══════════════════════════════════════
   LIVRE BLANC  —  document éditorial
═══════════════════════════════════════ */
function PLivreBlanc() {
  return (
    <div style={{ background:"#171717", width:"100%", height:"100%", padding:"12px 14px",
      boxSizing:"border-box", position:"relative", overflow:"hidden" }}>
      <div style={{ position:"absolute", top:0, left:0, right:0, height:3, background:"#C43D20" }} />
      <div style={{ display:"flex", flexDirection:"column", height:"100%", justifyContent:"space-between", paddingTop:6 }}>
        <div>
          <span style={{ fontFamily:"var(--font-inter),'Inter',sans-serif", fontWeight:700,
            fontSize:7, letterSpacing:"0.16em", textTransform:"uppercase",
            color:"rgba(255,255,255,0.4)", display:"block", marginBottom:8 }}>Livre blanc</span>
          <div style={{ fontFamily:"'Prata', Georgia, serif", fontWeight:400, fontSize:12,
            color:"#fff", lineHeight:1.35, letterSpacing:"-0.01em" }}>
            L&apos;accessibilité<br/>dans le monde<br/>du paiement
          </div>
        </div>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <div style={{ fontFamily:"var(--font-inter),'Inter',sans-serif", fontSize:7,
            color:"rgba(255,255,255,0.3)", letterSpacing:"0.06em", textTransform:"uppercase" }}>
            UX Research · 2026
          </div>
          <div style={{ width:16, height:20, border:"1.5px solid rgba(255,255,255,0.25)", borderRadius:1,
            display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:2.5 }}>
            {[0,1,2].map(i => (
              <div key={i} style={{ width:8, height:1, background:"rgba(255,255,255,0.3)" }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function TilePoster({ tile }: { tile: Tile }) {
  /* ── images Figma ── */
  if (tile.coverImage) return <PImage tile={tile} />;
  /* ── designed project thumbnails ── */
  if (tile.design) {
    switch (tile.design) {
      case "pn-dash":    return <PPayNowDash />;
      case "pn-tx":      return <PPayNowTx />;
      case "pn-alias":   return <PPayNowAlias />;
      case "ob-welcome": return <PObWelcome />;
      case "ob-flow":    return <PObFlow />;
      case "ob-form":    return <PObForm />;
      case "rv-lesson":  return <PRvLesson />;
      case "rv-leader":  return <PRvLeader />;
      case "rv-course":  return <PRvCourse />;
      case "rv-profile": return <PRvProfile />;
      case "paynow":     return <PPaynow />;
      case "lcbft":      return <PLcbft />;
      case "rgaa":       return <PRgaa />;
      case "toolcase":   return <PToolcase />;
      case "medical":    return <PMedical />;
      case "planning":   return <PPlanning />;
      case "livreblanc": return <PLivreBlanc />;
      case "process":    return <PProcess />;
      case "location":   return <PLocation />;
      case "available":  return <PAvailable />;
      case "quote":      return <PQuote />;
    }
  }
  /* ── graphic posters (éditoriaux sans design) ── */
  switch (tile.poster) {
    case "sticker": return <PSticker tile={tile} />;
    case "bignum":  return <PBigNum tile={tile} />;
    case "ticket":  return <PTicket tile={tile} />;
    case "skills":  return <PSkills tile={tile} />;
    case "brand":   return <PBrand tile={tile} />;
    default:        return <PSticker tile={tile} />;
  }
}

/* ─── HoverCard ─── */
function HoverCard({ tile, x, y }: { tile: Tile; x: number; y: number }) {
  const { lang } = useLang();
  const tLang = lang === "en" ? "en" : "fr";
  const t = T[tLang];
  const badge = PROJECT_TYPE_BADGE[tile.id]?.[tLang];
  const contextBody = MODAL_CONTENT[tile.id]?.[tLang]?.contextBody;
  const desc = contextBody
    ? (contextBody.length > 220 ? contextBody.slice(0, 220) + "…" : contextBody)
    : tile.desc;
  const W = 300;
  const left = x + 20 + W > window.innerWidth ? x - W - 12 : x + 16;
  const top  = Math.min(y + 10, window.innerHeight - 260);
  return (
    <div style={{ position: "fixed", left, top, width: W, zIndex: 1000,
      background: "#fff", borderRadius: 6, padding: 16,
      boxShadow: "0 8px 24px rgba(0,0,0,0.12),0 2px 6px rgba(0,0,0,0.06)",
      border: "1px solid rgba(0,0,0,0.12)",
      pointerEvents: "none",
      animation: "hoverCardIn 0.22s cubic-bezier(0.34,1.56,0.64,1) forwards" }}>
      <div style={{ width: "100%", height: 110, borderRadius: 4, overflow: "hidden", marginBottom: 11,
        border: "1px solid rgba(0,0,0,0.07)" }}>
        <TilePoster tile={tile} />
      </div>
      {badge && (
        <span style={{ display: "inline-block", fontFamily: "'Fira Sans', Arial, sans-serif", fontWeight: 700,
          fontSize: 9, padding: "3px 8px", borderRadius: 4,
          background: "rgba(0,0,0,0.06)", color: "#000000", letterSpacing: "0.08em",
          textTransform: "uppercase", marginBottom: 8 }}>
          {badge}
        </span>
      )}
      <p style={{ fontFamily: "'Prata', Georgia, serif", fontWeight: 400,
        fontSize: 20, color: "#000000", margin: "0 0 6px", letterSpacing: "-0.01em" }}>
        {tile.title}
      </p>
      <p style={{ fontFamily: "'Fira Sans', Arial, sans-serif",
        fontSize: 12, color: "rgba(0,0,0,0.6)", margin: "0 0 12px", lineHeight: 1.5 }}>
        {desc}
      </p>
      <span style={{ display: "inline-block", fontFamily: "'Fira Sans', Arial, sans-serif", fontWeight: 700,
        fontSize: 12, padding: "5px 12px", borderRadius: 4, background: "#000000", color: "#ffffff" }}>
        {tile.kind === "contact" ? t.hoverContact
          : tile.kind === "project" ? t.hoverProject
          : t.hoverMore}
      </span>
    </div>
  );
}

/* ──────────────────────────────────────────────
   MAIN PAGE
────────────────────────────────────────────── */
export default function RibbonPage() {
  const router = useRouter();
  const { lang, setLang } = useLang();
  const tLang = lang === "en" ? "en" : "fr";
  const t = T[tLang];
  const td = (id: number) => TILE_DESCS[id]?.[tLang] ?? "";

  /* ── Tweaks ── */
  const twOpenFor = useTweakTarget("hero-open-for");
  const twH1      = useTweakTarget("hero-h1");
  const twEm1     = useTweakTarget("hero-h1-em1");
  const twEm2     = useTweakTarget("hero-h1-em2");
  const twSub     = useTweakTarget("hero-subtext");
  /* animation via refs (no re-renders) */
  const tickRef         = useRef<((now: number) => void) | null>(null);
  const ringRef         = useRef<HTMLDivElement>(null);
  const slotRefs        = useRef<(HTMLDivElement | null)[]>([]);
  const angleRef        = useRef(0);
  const speedRef        = useRef(7);
  const rafRef          = useRef<number>(0);
  const lastTimeRef     = useRef(0);
  const isDragRef       = useRef(false);
  const dragStartYRef   = useRef(0);
  const dragStartARef   = useRef(0);
  const dragVelRef      = useRef(0);
  const lastDragYRef    = useRef(0);
  const lastDragTimeRef = useRef(0);
  const dragDistRef     = useRef(0);
  const isHoverRef      = useRef(false);
  const mousePosRef     = useRef({ x: 0, y: 0 });
  const hoveredIdRef    = useRef<number | null>(null);
  const lastFiRef       = useRef(0);
  const reducedRef      = useRef(false);
  const isMobileRef     = useRef(false);

  /* React state */
  const [scale,       setScale]       = useState(0.85);
  const [frontIdx,    setFrontIdx]    = useState(0);
  const [hoveredTile, setHoveredTile] = useState<Tile | null>(null);
  const [mousePos,    setMousePos]    = useState({ x: 0, y: 0 });
  const [isMobile,    setIsMobile]   = useState(false);
  /* mount checks */
  useEffect(() => {
    reducedRef.current   = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    isMobileRef.current  = window.innerWidth < 768;
    setIsMobile(isMobileRef.current);
  }, []);

  /* scale */
  useEffect(() => {
    function compute() {
      const mobile = window.innerWidth < 768;
      isMobileRef.current = mobile;
      setIsMobile(mobile);
      if (mobile) {
        const tH = window.innerHeight * 0.5;
        const tW = window.innerWidth * 0.9;
        setScale(Math.min(tH / (R * 2), tW / TW, 0.85));
      } else {
        const tH = window.innerHeight * 0.74;
        const maxW = window.innerWidth * (window.innerWidth < 1100 ? 0.5 : 0.4);
        setScale(Math.min(tH / (R * 2), maxW / (TW + 60), 1.1));
      }
    }
    compute();
    window.addEventListener("resize", compute);
    return () => window.removeEventListener("resize", compute);
  }, []);

  /* animation loop */
  useEffect(() => {
    const reduced = reducedRef.current;
    let intro = !reduced;
    let introSpeed = 160;
    let introAccum = 0;

    function tick(now: number) {
      const dt = lastTimeRef.current
        ? Math.min((now - lastTimeRef.current) / 1000, 0.05)
        : 0;
      lastTimeRef.current = now;

      if (!isDragRef.current) {
        if (intro) {
          introAccum += dt;
          angleRef.current += introSpeed * dt;
          if (introAccum > 1.2) {
            introSpeed = Math.max(7, introSpeed * 0.92);
            if (introSpeed <= 7.5) intro = false;
          }
        } else {
          const target = isHoverRef.current ? 0.3 : 7;
          if (Math.abs(speedRef.current) > 65) {
            speedRef.current *= 0.96;
          } else {
            speedRef.current += (target - speedRef.current) * Math.min(dt * 2.5, 1);
          }
          angleRef.current += speedRef.current * dt;
        }
      }

      if (ringRef.current) {
        ringRef.current.style.transform = `rotateX(${angleRef.current}deg)`;
      }

      /* brightness per slot */
      slotRefs.current.forEach((el, i) => {
        if (!el) return;
        const eff = ((angleRef.current - i * APER) % 360 + 360) % 360;
        const cosV = Math.cos(eff * Math.PI / 180);
        el.style.filter = `brightness(${(0.74 + (cosV + 1) / 2 * 0.26).toFixed(3)})`;
      });

      /* front index (throttled to ~12fps) */
      if (now - lastFiRef.current > 80) {
        const fi = ((Math.round(angleRef.current / APER) % N) + N) % N;
        setFrontIdx(fi);
        lastFiRef.current = now;
      }

      /* hover via elementFromPoint */
      if (!isDragRef.current && !isMobileRef.current) {
        const el = document.elementFromPoint(mousePosRef.current.x, mousePosRef.current.y);
        const tileEl = el?.closest("[data-tid]") as HTMLElement | null;
        const newId = tileEl ? parseInt(tileEl.getAttribute("data-tid") ?? "0") : null;
        if (newId !== hoveredIdRef.current) {
          hoveredIdRef.current = newId;
          isHoverRef.current = newId !== null;
          setHoveredTile(newId ? (TILES.find(t => t.id === newId) ?? null) : null);
          if (newId !== null) setMousePos({ ...mousePosRef.current });
        }
      }

      rafRef.current = requestAnimationFrame(tick);
    }

    tickRef.current = tick;
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  /* mouse tracking */
  useEffect(() => {
    const h = (e: MouseEvent) => {
      mousePosRef.current = { x: e.clientX, y: e.clientY };
      if (hoveredIdRef.current !== null) setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", h);
    return () => window.removeEventListener("mousemove", h);
  }, []);

  /* global pointer-up fallback — reset drag if released outside the element */
  useEffect(() => {
    const reset = () => {
      if (!isDragRef.current) return;
      isDragRef.current = false;
      const v = Math.sign(dragVelRef.current) * Math.min(Math.abs(dragVelRef.current), 90);
      speedRef.current = v || 7;
    };
    window.addEventListener("pointerup", reset);
    window.addEventListener("pointercancel", reset);
    return () => {
      window.removeEventListener("pointerup", reset);
      window.removeEventListener("pointercancel", reset);
    };
  }, []);

  /* wheel — spin the ring */
  useEffect(() => {
    const h = (e: WheelEvent) => {
      e.preventDefault();
      const kick = e.deltaY * 0.18;
      angleRef.current += kick;
      speedRef.current = Math.sign(e.deltaY) * Math.min(Math.abs(e.deltaY * 0.45), 90);
    };
    window.addEventListener("wheel", h, { passive: false });
    return () => window.removeEventListener("wheel", h);
  }, []);

  /* pointer drag */
  const onPointerDown = useCallback((e: React.PointerEvent) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    isDragRef.current     = true;
    dragStartYRef.current = e.clientY;
    dragStartARef.current = angleRef.current;
    dragDistRef.current   = 0;
    lastDragYRef.current  = e.clientY;
    lastDragTimeRef.current = performance.now();
    isHoverRef.current    = false;
    setHoveredTile(null);
    hoveredIdRef.current  = null;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  }, []);

  const onPointerMove = useCallback((e: React.PointerEvent) => {
    if (!isDragRef.current) return;
    const dy = e.clientY - dragStartYRef.current;
    dragDistRef.current += Math.abs(e.clientY - lastDragYRef.current);
    angleRef.current = dragStartARef.current + dy * 0.5;
    const now = performance.now();
    const dtMs = now - lastDragTimeRef.current;
    if (dtMs > 1) {
      dragVelRef.current = (e.clientY - lastDragYRef.current) / (dtMs / 1000) * 0.5;
    }
    lastDragYRef.current    = e.clientY;
    lastDragTimeRef.current = now;
  }, []);

  const onPointerUp = useCallback(() => {
    if (!isDragRef.current) return;
    isDragRef.current = false;
    const v = Math.sign(dragVelRef.current) * Math.min(Math.abs(dragVelRef.current), 90);
    speedRef.current  = v || 7;
  }, []);

  /* keyboard */
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.key === "ArrowUp")   { angleRef.current -= APER; e.preventDefault(); }
      if (e.key === "ArrowDown") { angleRef.current += APER; e.preventDefault(); }
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, []);

  function navigateToProject(tile: Tile) {
    setNavDir("right");
    router.push(`/projets/${tile.slug}`);
  }

  function handleTileClick(tile: Tile) {
    if (dragDistRef.current > 5) return;
    navigateToProject(tile);
  }

  const frontTile = TILES[frontIdx] ?? TILES[0];
  const mobile    = isMobile;
  const tiltXform = mobile
    ? `scale(${scale}) rotateZ(-6deg) rotateY(20deg)`
    : `scale(${scale}) rotateZ(-10deg) rotateY(32deg)`;

  return (
    <div
      data-page-root=""
      style={{
        position: "fixed", inset: 0, overflow: "hidden",
        background: "#ffffff",
        userSelect: "none",
        touchAction: "none",
        willChange: "transform",
      }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
    >
      {/* ── OVAL — behind the wheel ── */}
      <div style={{
        position: "absolute",
        left: "50%", top: mobile ? "53%" : "50%",
        transform: "translate(-50%, -50%)",
        width: TW + 32,
        height: TH * 3.2,
        borderRadius: "50%",
        background: "rgba(0,0,0,0.03)",
        border: "1px solid rgba(0,0,0,0.08)",
        pointerEvents: "none",
        zIndex: 9,
      }} />

      {/* ── 3D SCENE ── */}
      <div style={{
        position: "absolute",
        left: "50%", top: mobile ? "53%" : "50%",
        transform: "translate(-50%, -50%)",
        perspective: "1800px",
        perspectiveOrigin: "50% 50%",
        zIndex: 10,
      }}>
        <div style={{ transformStyle: "preserve-3d", transform: tiltXform, position: "relative" }}>
          {/* rotating ring */}
          <div ref={ringRef} style={{
            width: TW, height: TH,
            position: "relative",
            transformStyle: "preserve-3d",
            transform: "rotateX(0deg)",
          }}>
            {TILES.map((tile, i) => (
              <div
                key={tile.id}
                ref={el => { slotRefs.current[i] = el; }}
                data-tid={tile.id}
                onClick={() => handleTileClick(tile)}
                style={{
                  position: "absolute", width: TW, height: TH,
                  transform: `rotateX(${-i * APER}deg) translateZ(${R}px)`,
                  cursor: "pointer",
                  backfaceVisibility: "visible",
                  WebkitBackfaceVisibility: "visible" as React.CSSProperties["WebkitBackfaceVisibility"],
                  borderRadius: 6,
                  overflow: "hidden",
                  outline: hoveredTile?.id === tile.id ? "3px solid #171717" : "none",
                  outlineOffset: 2,
                  willChange: "filter",
                }}
              >
                <TilePoster tile={tile} />
              </div>
            ))}
          </div>

          {/* oval shadow */}
          <div style={{
            position: "absolute",
            bottom: -R * 0.9,
            left: "50%",
            transform: "translateX(-50%) rotateX(90deg)",
            width: TW * 0.9, height: 40,
            background: "radial-gradient(ellipse,rgba(0,0,0,0.13) 0%,transparent 70%)",
            pointerEvents: "none",
          }} />
        </div>
      </div>

      {/* ── BOTTOM LEFT — editorial ── */}
      {!mobile && (
        <div style={{ position: "absolute", bottom: 42, left: 32, width: 380, zIndex: 20,
          animation: "frameUp 0.7s 1s both" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 16 }}>
            <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#3fd13f",
              boxShadow: "0 0 0 3px rgba(63,209,63,0.25)" }} />
            {twOpenFor.text ? (
              <span
                data-tweak-id="hero-open-for"
                style={{ fontFamily: "'Fira Sans', Arial, sans-serif", fontWeight: 700,
                  fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase", color: "#000000",
                  ...twOpenFor.style }}
                dangerouslySetInnerHTML={{ __html: twOpenFor.text }}
              />
            ) : (
              <span
                data-tweak-id="hero-open-for"
                style={{ fontFamily: "'Fira Sans', Arial, sans-serif", fontWeight: 700,
                  fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase", color: "#000000",
                  ...twOpenFor.style }}>
                {t.openFor}
              </span>
            )}
          </div>
          <h1
            data-tweak-id="hero-h1"
            data-no-text-tweak="true"
            style={{ fontFamily: "'Prata', Georgia, serif",
              fontWeight: 400, lineHeight: 1.1, letterSpacing: "-0.02em",
              fontSize: "clamp(32px,3.2vw,52px)", color: "#000000", margin: "0 0 16px",
              ...twH1.style }}
          >
            {tLang === "fr"
              ? "Je conçois des produits digitaux qui "
              : "I design digital products that "}
            <em
              data-tweak-id="hero-h1-em1"
              style={{ fontFamily: "'Prata', Georgia, serif", fontStyle: "italic", ...twEm1.style }}
            >
              {twEm1.text ?? (tLang === "fr" ? "simplifient" : "simplify")}
            </em>
            {tLang === "fr"
              ? " le parcours utilisateur et "
              : " the user journey and "}
            <em
              data-tweak-id="hero-h1-em2"
              style={{ fontFamily: "'Prata', Georgia, serif", fontStyle: "italic", ...twEm2.style }}
            >
              {twEm2.text ?? (tLang === "fr" ? "boostent" : "boost")}
            </em>
            {tLang === "fr" ? " votre conversion." : " your conversion."}
          </h1>
          <p
            data-tweak-id="hero-subtext"
            style={{ fontFamily: "'Fira Sans', Arial, sans-serif", fontSize: 13,
              color: "#000000", lineHeight: 1.6, margin: 0, maxWidth: 360,
              ...twSub.style }}
            dangerouslySetInnerHTML={{ __html: twSub.text ?? t.subtext }}
          />
        </div>
      )}

      {/* ── BOTTOM RIGHT — NOW PASSING ── */}
      {!mobile && (
        <div style={{ position: "absolute", bottom: 42, right: 32, width: 220,
          textAlign: "right", zIndex: 20, animation: "frameUp 0.7s 1.1s both" }}>
          <p style={{ fontFamily: "'Fira Sans', Arial, sans-serif", fontWeight: 700,
            fontSize: 9, letterSpacing: "0.18em", textTransform: "uppercase", color: "#000000",
            margin: "0 0 4px" }}>
            {t.nowPassing}
          </p>
          <div style={{ display: "flex", alignItems: "baseline", justifyContent: "flex-end",
            gap: 2, marginBottom: 8 }}>
            <span style={{ fontFamily: "'Prata', Georgia, serif", fontWeight: 400,
              fontSize: "clamp(64px,7vw,88px)", color: "#000000", lineHeight: 1,
              letterSpacing: "-0.03em" }}>
              {String(frontIdx + 1).padStart(2, "0")}
            </span>
            <span style={{ fontFamily: "'Fira Sans', Arial, sans-serif", fontWeight: 700,
              fontSize: 16, color: "#000000" }}>/{N}</span>
          </div>
          <button
            onClick={() => navigateToProject(frontTile)}
            style={{ background: "none", border: "none", cursor: "pointer",
              textAlign: "right", padding: 0, display: "block", width: "100%" }}>
            <span style={{ fontFamily: "'Prata', Georgia, serif", fontWeight: 400,
              fontSize: 16, color: "#000000", letterSpacing: "-0.01em" }}>
              {frontTile.title} ↗
            </span>
            <br />
            <span style={{ fontFamily: "'Fira Sans', Arial, sans-serif", fontSize: 12, color: "#000000" }}>
              {td(frontTile.id) || frontTile.desc}
            </span>
          </button>
        </div>
      )}

      {/* ── MOBILE top title ── */}
      {mobile && (
        <div style={{ position: "absolute", top: 60, left: 20, right: 20, zIndex: 20 }}>
          <h1 style={{ fontFamily: "'Prata', Georgia, serif", fontWeight: 400,
            fontSize: "clamp(36px,8.4vw,48px)", letterSpacing: "-0.02em", lineHeight: 1,
            color: "#000000", margin: "0 0 4px" }}>
            {t.mobileTitle}
          </h1>
        </div>
      )}

      {/* ── MOBILE counter bottom ── */}
      {mobile && (
        <div style={{ position: "absolute", bottom: 40, left: 0, right: 0,
          textAlign: "center", zIndex: 20 }}>
          <div style={{ display: "flex", alignItems: "baseline", justifyContent: "center", gap: 2 }}>
            <span style={{ fontFamily: "'Prata', Georgia, serif", fontWeight: 400,
              fontSize: 48, color: "#000000", letterSpacing: "-0.03em" }}>
              {String(frontIdx + 1).padStart(2, "0")}
            </span>
            <span style={{ fontFamily: "'Fira Sans', Arial, sans-serif", fontWeight: 700,
              fontSize: 14, color: "#000000" }}>/{N}</span>
          </div>
          <p style={{ fontFamily: "'Prata', Georgia, serif", fontWeight: 400,
            fontSize: 14, color: "#000000", margin: "2px 0 0", letterSpacing: "0em" }}>
            {frontTile.title}
          </p>
        </div>
      )}

      {/* ── FOOTER ── */}
      <footer style={{
        position: "absolute", bottom: 0, left: 0, right: 0, height: 32,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "0 28px", zIndex: 20,
        fontFamily: "'Fira Sans', Arial, sans-serif", fontWeight: 700,
        fontSize: 9, letterSpacing: "0.12em", textTransform: "uppercase", color: "#000000",
        animation: "frameUp 0.6s 1.2s both",
      }}>
        <span>© 2026 ANNA</span>
      </footer>

      {/* ── HOVER CARD ── */}
      {hoveredTile && !mobile && (
        <HoverCard tile={hoveredTile} x={mousePos.x} y={mousePos.y} />
      )}
    </div>
  );
}
