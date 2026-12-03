"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { setNavDir } from "@/components/ui/navDir";
import { useLang } from "@/components/ui/LanguageContext";

/* ─── i18n ─── */
interface PageStrings {
  openFor: string;
  h1: string; h2: string; h3: string; h4: string; h5: string;
  subtext: string; stats: string; nowPassing: string;
  hoverProject: string; hoverContact: string; hoverMore: string;
  mobileTitle: string;
  availableLabel: string; quote: string; quoteAuthor: string;
}
const T: Record<"fr" | "en", PageStrings> = {
  fr: {
    openFor: "OPEN FOR PROJECTS",
    h1: "Salut, je suis", h2: "Anna, une", h3: "avec", h4: "un esprit", h5: "curieux.",
    subtext: "Je conçois des interfaces de bout en bout — du wireframe au prototype testé. Chaque tuile sur le ruban est un projet livré.",
    stats: "50 applis construites · 30 marques · 10 projets",
    nowPassing: "NOW PASSING",
    hoverProject: "Cliquer pour ouvrir le projet ↗",
    hoverContact: "Cliquer pour m'envoyer un e-mail ↗",
    hoverMore: "Cliquer pour en savoir plus",
    mobileTitle: "Salut, je suis Anna.",
    availableLabel: "Disponible",
    quote: "Le design est l'ambassadeur silencieux d'une marque.",
    quoteAuthor: "— Anna",
  },
  en: {
    openFor: "OPEN FOR PROJECTS",
    h1: "Hey, I'm", h2: "Anna, a", h3: "with", h4: "a curious", h5: "mind.",
    subtext: "I design interfaces end to end — from wireframe to tested prototype. Each tile on the ribbon is a delivered project.",
    stats: "50 apps built · 30 brands · 10 projects",
    nowPassing: "NOW PASSING",
    hoverProject: "Click to open project ↗",
    hoverContact: "Click to send me an email ↗",
    hoverMore: "Click to learn more",
    mobileTitle: "Hey, I'm Anna.",
    availableLabel: "Available",
    quote: "Design is the silent ambassador of a brand.",
    quoteAuthor: "— Anna",
  },
};

const TILE_TYPES: Record<number, { fr: string; en: string }> = {
  1:  { fr: "Refonte e-commerce · UX conversion",        en: "E-commerce redesign · UX conversion"  },
  2:  { fr: "Logiciel conformité LCB-FT",                en: "LCB-FT compliance software"           },
  3:  { fr: "Refonte back-office PSP",                   en: "PSP back-office redesign"             },
  4:  { fr: "Calendrier connecté · Vibe Coding",           en: "Connected calendar · Vibe Coding"      },
  5:  { fr: "Audit accessibilité RGAA · WCAG AA",        en: "RGAA accessibility audit · WCAG AA"   },
  6:  { fr: "Site web · Lycée Don Bosco Marseille",      en: "Website · Lycée Don Bosco Marseille"  },
  7:  { fr: "Refonte boutique · Pennyjuce",               en: "Shop redesign · Pennyjuce"            },
  8:  { fr: "Design system & boîte à outils",            en: "Design system & toolkit"              },
  9:  { fr: "App mobile santé & suivi médical",          en: "Health & medical tracking mobile app" },
  10: { fr: "SaaS gestion de planning & équipes",        en: "Team scheduling SaaS"                 },
};

const TILE_DESCS: Record<number, { fr: string; en: string }> = {
  1:  { fr: "Site e-commerce mode & outdoor redessiné", en: "Fashion & outdoor e-commerce redesign" },
  2:  { fr: "Remplacement logiciel NOTO — conformité",  en: "NOTO software replacement — compliance"},
  3:  { fr: "Dashboard SUS 51 → 84 · PSP multi-marchés",en: "Dashboard SUS 51 → 84 · multi-merchant PSP" },
  4:  { fr: "Calendrier connecté avec groupes et fil de discussion — Vibe Coding", en: "Connected calendar with groups and chat thread — Vibe Coding" },
  5:  { fr: "Audit RGAA 4.1 · Score 94/100 · WCAG AA", en: "RGAA 4.1 audit · Score 94/100 · WCAG AA" },
  6:  { fr: "Nouvelle arborescence et redesign pour séparer les usages et attirer de nouveaux élèves", en: "New sitemap and redesign to separate use cases and attract new students" },
  7:  { fr: "Refonte de la boutique pour simplifier l'offre et augmenter les ventes", en: "Shop redesign to simplify the offer and increase sales" },
  8:  { fr: "Kit composants + documentation design",    en: "Component kit + design documentation"  },
  9:  { fr: "Suivi santé, téléconsultation & ordonnances", en: "Health tracking, telemedicine & prescriptions" },
  10: { fr: "Gestion d'équipes, congés et plannings",   en: "Team, leave & schedule management"     },
  11: { fr: "Vibe coder avec un esprit curieux",       en: "Vibe coder with a curious mind"     },
  12: { fr: "Applications développées",               en: "Apps built"                         },
  13: { fr: "Figma · React · Claude · 3D",             en: "Figma · React · Claude · 3D"        },
  14: { fr: "Tu veux être la suivante ?",             en: "Want to be next?"                   },
  15: { fr: "Think · Draw · Build · Ship",             en: "Think · Draw · Build · Ship"        },
  16: { fr: "Based in Toulouse, 2026",                en: "Based in Toulouse, 2026"            },
  17: { fr: "Open for new projects",                  en: "Open for new projects"              },
  18: { fr: "Le design est l'ambassadeur silencieux", en: "Design is the silent ambassador"    },
};

/* ─── constants ─── */
const EMAIL = "vignaudanna87520@gmail.com";
const TW = 300, TH = 148, GAP = 8;
const STEP = TH + GAP; // 156

type PosterKind = "sticker" | "bignum" | "ticket" | "skills" | "brand";
type TileKind = "project" | "about" | "num" | "skill" | "contact" | "editorial";

interface Tile {
  id: number;
  kind: TileKind;
  label: string;
  title: string;
  desc: string;
  href: string | null;
  design?: string;
  coverImage?: string;
  coverBg?: string;
  poster?: PosterKind;
  bg?: string;
  fg?: string;
  word?: string;
  num?: string;
}

const TILE_TAGS: Record<number, string[]> = {
  1:  ["Figma", "UX Research", "E-commerce", "Prototype"],
  2:  ["Product Design", "Figma", "Compliance", "SaaS"],
  3:  ["UX Design", "User Testing", "PSP", "Dashboard"],
  4:  ["Vibe Coding", "AI", "Calendrier", "Groupes"],
  5:  ["WCAG AA", "RGAA 4.1", "Audit", "Accessibilité"],
  6:  ["Figma", "UX Research", "Arborescence", "Institutionnel"],
  7:  ["E-commerce", "UX/UI", "Figma", "Conversion"],
  8:  ["Design System", "React", "Tokens", "Docs"],
  9:  ["Mobile", "iOS", "Santé", "UX"],
  10: ["SaaS", "Web App", "B2B", "Planning"],
};

const TILES: Tile[] = [
  { id:1,  kind:"project", label:"PROJECT 01", title:"E-commerce",  desc:"Site e-commerce mode & outdoor redessiné", href:null, coverImage:"/thumbnails/ecommerce.png",  coverBg:"#7C8983" },
  { id:2,  kind:"project", label:"PROJECT 02", title:"LCB-FT",      desc:"Remplacement logiciel NOTO — conformité",  href:null, design:"lcbft"   },
  { id:3,  kind:"project", label:"PROJECT 03", title:"PayNow",      desc:"Dashboard SUS 51 → 84",                    href:null, design:"paynow"  },
  { id:4,  kind:"project", label:"PROJECT 04", title:"Calendrier",  desc:"Calendrier connecté · groupes + discussion · Vibe Coding", href:null, coverImage:"/thumbnails/calendrier.png", coverBg:"#1E1E1E" },
  { id:5,  kind:"project", label:"PROJECT 05", title:"RGAA",        desc:"Audit RGAA 4.1 · Score 94/100",            href:null, design:"rgaa"    },
  { id:6,  kind:"project", label:"PROJECT 06", title:"Don Bosco",   desc:"Refonte et nouvelle arborescence — Lycée Don Bosco Marseille", href:null, coverImage:"/thumbnails/donbosco.svg",   coverBg:"#DFBEF4" },
  { id:7,  kind:"project", label:"PROJECT 07", title:"Pennyjuce",   desc:"Refonte boutique orientée conversion",     href:null, coverImage:"/thumbnails/pennyjuce.svg",  coverBg:"#ffffff" },
  { id:8,  kind:"project", label:"PROJECT 08", title:"Tool-case",   desc:"Kit composants + documentation design",    href:null, design:"toolcase" },
  { id:9,  kind:"project", label:"PROJECT 09", title:"Medical app", desc:"Suivi santé & téléconsultation",           href:null, design:"medical"  },
  { id:10, kind:"project", label:"PROJECT 10", title:"Planning",    desc:"Gestion d'équipes, congés et plannings",   href:null, design:"planning" },
];

const N = TILES.length;
const R = Math.round((N * STEP) / (2 * Math.PI));
const APER = 360 / N;

/* ──────────────────────────────────────────────
   TILE COMPONENTS  (300 × 148 px landscape)
────────────────────────────────────────────── */

/* ── shared label overlay ── */
function TileLabel({ label, title, light = true }: { label: string; title: string; light?: boolean }) {
  const fg = light ? "rgba(255,255,255,0.5)" : "rgba(0,0,0,0.38)";
  const fgT = light ? "#fff" : "#1A1A1A";
  return (
    <div style={{ position:"absolute", bottom:0, left:0, right:0, padding:"7px 11px",
      background:"linear-gradient(to top,rgba(0,0,0,0.6) 0%,transparent 100%)" }}>
      <span style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontWeight:700, fontSize:7,
        letterSpacing:"0.14em", textTransform:"uppercase", color: fg, display:"block", marginBottom:1 }}>{label}</span>
      <span style={{ fontFamily:"'Clash Display','Cabinet Grotesk',sans-serif", fontWeight:700,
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
        <div style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:7, color:"rgba(255,255,255,0.4)",
          letterSpacing:"0.1em", textTransform:"uppercase", marginBottom:2 }}>Revenus du mois</div>
        <div style={{ fontFamily:"'Clash Display',sans-serif", fontWeight:700, fontSize:26,
          color:"#fff", letterSpacing:"-0.04em", lineHeight:1 }}>€ 48 240</div>
      </div>
      {/* stat chips */}
      <div style={{ display:"flex", gap:5, marginBottom:8 }}>
        {[{l:"Txns",v:"1 284",c:"#2d5bff"},{l:"Clients",v:"312",c:"#8b5cf6"},{l:"Taux",v:"98.2%",c:"#3fd13f"}].map(s=>(
          <div key={s.l} style={{ flex:1, background:"rgba(255,255,255,0.05)", borderRadius:4,
            padding:"4px 5px", border:`1px solid ${s.c}22` }}>
            <div style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:6,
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
            <span style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:8,
              color:"rgba(255,255,255,0.75)", fontWeight:500 }}>{r.name}</span>
          </div>
          <div style={{ textAlign:"right" }}>
            <div style={{ fontFamily:"'Clash Display',sans-serif", fontWeight:700,
              fontSize:9, color:r.c, letterSpacing:"-0.01em" }}>{r.amt}</div>
            <div style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:6,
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
      <div style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:7,
        color:"rgba(255,255,255,0.35)", marginBottom:9 }}>Liens personnalisés pour encaisser</div>
      {[
        { slug:"shop.paynow.io/anna", active:true },
        { slug:"pay.anna-studio.fr",  active:false },
      ].map((a,i)=>(
        <div key={i} style={{ background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.08)",
          borderRadius:5, padding:"6px 8px", marginBottom:5,
          display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <span style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:7.5,
            color:"rgba(255,255,255,0.75)" }}>{a.slug}</span>
          <span style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontWeight:700, fontSize:6,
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
        fontFamily:"'Cabinet Grotesk',sans-serif", fontWeight:700, fontSize:8,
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
          color:"#1A1A1A", letterSpacing:"-0.02em" }}>Onboard</span>
      </div>
      <div style={{ fontFamily:"'Clash Display',sans-serif", fontWeight:700, fontSize:16,
        color:"#1A1A1A", letterSpacing:"-0.03em", lineHeight:1.1, marginBottom:8 }}>
        Crée ton<br/>compte
      </div>
      {/* inputs mock */}
      {["Email", "Mot de passe"].map(ph=>(
        <div key={ph} style={{ background:"#f5f5f7", border:"1px solid #e5e5ea", borderRadius:6,
          padding:"5px 8px", marginBottom:4,
          fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:7.5, color:"#8e8e93" }}>{ph}</div>
      ))}
      <div style={{ background:"#007aff", borderRadius:6, padding:"6px 0", textAlign:"center",
        fontFamily:"'Cabinet Grotesk',sans-serif", fontWeight:700, fontSize:8, color:"#fff",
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
      <div style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontWeight:700, fontSize:7,
        letterSpacing:"0.14em", textTransform:"uppercase", color:"#5c5f66", marginBottom:10 }}>
        User Flow
      </div>
      <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
        {nodes.map((n,i)=>(
          <div key={n} style={{ display:"flex", alignItems:"center" }}>
            <div style={{ background:"#fff", border:"1.5px solid #007aff", borderRadius:6,
              padding:"5px 7px", textAlign:"center",
              fontFamily:"'Cabinet Grotesk',sans-serif", fontWeight:700, fontSize:7,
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
        <div style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:7, color:"#5c5f66",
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
        <span style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:7,
          color:"#3fd13f", fontWeight:700, letterSpacing:"0.06em" }}>ÉTAPE 3 / 4</span>
      </div>
      <div style={{ fontFamily:"'Clash Display',sans-serif", fontWeight:700, fontSize:14,
        color:"#1A1A1A", letterSpacing:"-0.03em", marginBottom:8 }}>Ton profil</div>
      {/* avatar row */}
      <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:8 }}>
        <div style={{ width:30, height:30, borderRadius:"50%",
          background:"linear-gradient(135deg,#007aff,#5856d6)",
          display:"flex", alignItems:"center", justifyContent:"center",
          fontFamily:"'Cabinet Grotesk',sans-serif", fontWeight:700, fontSize:10, color:"#fff" }}>A</div>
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
            fontFamily:"'Cabinet Grotesk',sans-serif", fontWeight:700, fontSize:7,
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
      <div style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:7, color:"rgba(255,255,255,0.4)",
        letterSpacing:"0.1em", textTransform:"uppercase", marginBottom:5 }}>Leçon 3 / 10</div>
      <div style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontWeight:700, fontSize:10,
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
            fontFamily:"'Cabinet Grotesk',sans-serif", fontWeight:700, fontSize:6, color:"#fff" }}>
            {o.l}
          </div>
          <span style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:8,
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
      <div style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:7,
        color:"rgba(255,255,255,0.35)", marginBottom:9, letterSpacing:"0.06em" }}>CETTE SEMAINE</div>
      {top.map((p,i)=>(
        <div key={i} style={{ display:"flex", alignItems:"center", justifyContent:"space-between",
          padding:"5px 7px", borderRadius:6, background:p.bg, marginBottom:4 }}>
          <div style={{ display:"flex", alignItems:"center", gap:6 }}>
            <span style={{ fontSize:12 }}>{p.rank}</span>
            <div>
              <div style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontWeight:700,
                fontSize:9, color:"#fff" }}>{p.name}</div>
              <div style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:6,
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
          <div style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:7,
            color:"rgba(255,255,255,0.4)", textTransform:"uppercase", letterSpacing:"0.1em", marginBottom:2 }}>Cours actif</div>
          <div style={{ fontFamily:"'Clash Display',sans-serif", fontWeight:700, fontSize:14,
            color:"#fff", letterSpacing:"-0.03em", lineHeight:1.1 }}>Géographie<br/>Mondiale</div>
        </div>
        <div style={{ background:"rgba(245,230,66,0.12)", border:"1px solid #f5e64255",
          borderRadius:6, padding:"4px 7px", textAlign:"center" }}>
          <div style={{ fontFamily:"'Clash Display',sans-serif", fontWeight:700,
            fontSize:14, color:"#f5e642", letterSpacing:"-0.03em" }}>2 450</div>
          <div style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:6,
            color:"rgba(255,255,255,0.4)", letterSpacing:"0.08em" }}>XP</div>
        </div>
      </div>
      {/* progress */}
      <div style={{ background:"rgba(255,255,255,0.08)", borderRadius:100, height:5, overflow:"hidden", marginBottom:4 }}>
        <div style={{ width:"68%", height:"100%", borderRadius:100,
          background:"linear-gradient(90deg,#8b5cf6,#ec4899)" }} />
      </div>
      <div style={{ display:"flex", justifyContent:"space-between", marginBottom:9 }}>
        <span style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:7,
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
            <div style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:6,
              color:"rgba(255,255,255,0.3)", textTransform:"uppercase", letterSpacing:"0.06em" }}>Jours</div>
          </div>
        </div>
        <div style={{ flex:2, background:"#8b5cf6", borderRadius:5,
          display:"flex", alignItems:"center", justifyContent:"center",
          fontFamily:"'Cabinet Grotesk',sans-serif", fontWeight:700,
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
          <div style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:7,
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
          <span key={b} style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontWeight:700, fontSize:7,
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
    { n:"03", l:"BUILD", c:"#FF2A00" },
    { n:"04", l:"SHIP",  c:"#3fd13f" },
  ];
  return (
    <div style={{ background:"#1A1A1A", width:"100%", height:"100%", padding:"12px 14px",
      boxSizing:"border-box", position:"relative" }}>
      <div style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontWeight:700, fontSize:7,
        letterSpacing:"0.16em", textTransform:"uppercase", color:"rgba(255,255,255,0.3)",
        marginBottom:12 }}>Process</div>
      <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
        {steps.map(s=>(
          <div key={s.n} style={{ display:"flex", alignItems:"center", gap:9 }}>
            <span style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontWeight:700, fontSize:7,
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
      <div style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontWeight:700, fontSize:7,
        letterSpacing:"0.16em", textTransform:"uppercase", color:"rgba(0,0,0,0.35)",
        marginBottom:8 }}>Based in</div>
      <div style={{ fontFamily:"'Clash Display',sans-serif", fontWeight:700, fontSize:28,
        color:"#1A1A1A", letterSpacing:"-0.05em", lineHeight:0.95, marginBottom:4 }}>
        Toulouse
      </div>
      <div style={{ fontFamily:"var(--font-nova-accent)", fontStyle:"italic", fontSize:14,
        color:"rgba(0,0,0,0.45)", marginBottom:10 }}>France</div>
      <div style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:7.5,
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
        <span style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontWeight:700, fontSize:7,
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
      <div style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:14,
        color:"rgba(0,0,0,0.12)", lineHeight:1, marginBottom:5 }}>"</div>
      <div style={{ fontFamily:"var(--font-nova-accent)", fontStyle:"italic",
        fontSize:11.5, color:"#1A1A1A", lineHeight:1.45, marginBottom:8 }}>
        {t.quote}
      </div>
      <div style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontWeight:700, fontSize:7,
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
        fontFamily: "'Cabinet Grotesk',sans-serif", fontWeight: 700,
        fontSize: 9, letterSpacing: "0.12em", textTransform: "uppercase", color: "#1A1A1A" }}>
        {tile.label}
      </div>
      <div style={{ position: "absolute", bottom: 10, right: 12,
        fontFamily: "'Cabinet Grotesk',sans-serif", fontWeight: 700,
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
        fontFamily: "'Clash Display','Cabinet Grotesk',sans-serif",
        fontWeight: 700, fontSize: 38, textTransform: "uppercase",
        letterSpacing: "-0.05em", lineHeight: 1,
        color: "transparent",
        WebkitTextStroke: "1.5px #fff" }}>
        {word}
      </div>
      <div style={{ position: "absolute", top: 7, right: 10,
        fontFamily: "'Cabinet Grotesk',sans-serif", fontWeight: 700,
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
      <div style={{ fontFamily: "'Clash Display','Cabinet Grotesk',sans-serif", fontWeight: 700,
        fontSize: 70, color: tile.fg, letterSpacing: "-0.06em", lineHeight: 1 }}>
        {tile.num ?? tile.title}
      </div>
      <div style={{ fontFamily: "'Cabinet Grotesk',sans-serif", fontWeight: 700,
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
      <div style={{ position: "absolute", inset: 6, border: "1.5px dashed #1A1A1A", borderRadius: 6 }} />
      <div style={{ position: "absolute", inset: 0, padding: "14px 18px",
        display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        <div style={{ fontFamily: "'Clash Display','Cabinet Grotesk',sans-serif", fontWeight: 700,
          fontSize: 17, textTransform: "uppercase", letterSpacing: "-0.02em", color: "#1A1A1A" }}>
          {tile.title}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <span style={{ fontFamily: "'Cabinet Grotesk',sans-serif", fontWeight: 700,
            fontSize: 9, letterSpacing: "0.1em", textTransform: "uppercase", color: "#5c5f66" }}>
            No {String(tile.id).padStart(3, "0")}
          </span>
          <span style={{ fontFamily: "'Clash Display',sans-serif", fontWeight: 700, fontSize: 18, color: "#1A1A1A" }}>↗</span>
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
      <span style={{ fontFamily: "'Cabinet Grotesk',sans-serif", fontWeight: 700,
        fontSize: 9, letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(255,255,255,0.35)" }}>
        {tile.label}
      </span>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
        {tags.map((tag, i) => (
          <span key={tag} style={{
            fontFamily: "'Cabinet Grotesk',sans-serif", fontWeight: 700, fontSize: 9,
            padding: "3px 8px", borderRadius: 100,
            background: i % 3 === 1 ? "#f5e642" : "rgba(255,255,255,0.1)",
            color: i % 3 === 1 ? "#1A1A1A" : "rgba(255,255,255,0.85)",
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
          <div style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:7, letterSpacing:"0.08em",
            textTransform:"uppercase", color:"rgba(0,0,0,0.6)", lineHeight:1.4 }}>Back-office<br/>PSP</div>
        </div>
        <div>
          <div style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:6.5, color:"rgba(0,0,0,0.6)", marginBottom:3 }}>
            SUS{" "}
            <span style={{ fontWeight:700, color:"rgba(0,0,0,0.5)" }}>51</span>
            {" → "}
            <span style={{ fontWeight:700, color:"#1a0a00" }}>84</span>
          </div>
          <div style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:6, letterSpacing:"0.1em",
            color:"rgba(0,0,0,0.55)", textTransform:"uppercase" }}>UX Design</div>
        </div>
      </div>
      <div style={{ flex:1, background:"rgba(0,0,0,0.18)", borderRadius:"8px 0 0 8px",
        padding:"9px 10px", display:"flex", flexDirection:"column", gap:5, overflow:"hidden" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
          <div>
            <div style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:6, letterSpacing:"0.1em",
              textTransform:"uppercase", color:"rgba(255,255,255,0.6)" }}>Revenus</div>
            <div style={{ fontFamily:"'Clash Display',sans-serif", fontWeight:700, fontSize:17,
              color:"#fff", letterSpacing:"-0.04em", lineHeight:1.1 }}>€ 48 240</div>
          </div>
          <div style={{ background:"rgba(74,222,128,0.25)", borderRadius:3, padding:"2px 5px" }}>
            <span style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontWeight:700, fontSize:6.5, color:"#4ade80" }}>+12%</span>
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
            <div style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:5.5, color:"rgba(255,255,255,0.6)",
              letterSpacing:"0.1em", textTransform:"uppercase" }}>SUS Score</div>
            <div style={{ fontFamily:"'Clash Display',sans-serif", fontWeight:700, fontSize:11, color:"#fff",
              letterSpacing:"-0.02em" }}>84 / 100</div>
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:2, alignItems:"flex-end" }}>
            <div style={{ background:"rgba(255,255,255,0.15)", borderRadius:100, width:36, height:2.5, overflow:"hidden" }}>
              <div style={{ width:"84%", height:"100%", background:"#fff", borderRadius:100 }} />
            </div>
            <div style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:5.5, color:"rgba(255,255,255,0.55)" }}>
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
            letterSpacing:"-0.02em", color:"#9B1B30", lineHeight:1, marginBottom:2 }}>Prism</div>
          <div style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:7,
            color:"rgba(255,255,255,0.5)", marginBottom:5 }}>by LCB-FT</div>
          <div style={{ width:24, height:1.5, background:"rgba(162,89,255,0.5)", marginBottom:6 }} />
          <div style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:7, letterSpacing:"0.07em",
            textTransform:"uppercase", color:"rgba(255,255,255,0.6)", lineHeight:1.4 }}>Compliance<br/>Software</div>
        </div>
        <div style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:6, letterSpacing:"0.1em",
          color:"rgba(255,255,255,0.5)", textTransform:"uppercase" }}>Product Design</div>
      </div>
      <div style={{ flex:1, background:"rgba(0,0,0,0.3)", borderRadius:"8px 0 0 8px",
        padding:"9px 10px", display:"flex", flexDirection:"column", gap:4 }}>
        <div style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:6, letterSpacing:"0.1em",
          textTransform:"uppercase", color:"rgba(255,255,255,0.55)" }}>Contrôles actifs</div>
        {rows.map(r => (
          <div key={r.label} style={{ display:"flex", justifyContent:"space-between", alignItems:"center",
            padding:"3px 6px", background:"rgba(255,255,255,0.05)", borderRadius:3,
            border:"1px solid rgba(255,255,255,0.08)" }}>
            <span style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:6.5,
              color:"rgba(255,255,255,0.65)" }}>{r.label}</span>
            <span style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontWeight:700, fontSize:6.5,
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
          <div style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:7, letterSpacing:"0.06em",
            color:"rgba(255,255,255,0.65)", lineHeight:1.5 }}>Audit<br/>WCAG 2.1</div>
        </div>
        <div>
          <div style={{ display:"flex", gap:3, marginBottom:4 }}>
            <span style={{ background:"#4ade80", borderRadius:3, padding:"2px 5px",
              fontFamily:"'Cabinet Grotesk',sans-serif", fontWeight:700, fontSize:7.5, color:"#000" }}>AA</span>
            <span style={{ background:"rgba(255,255,255,0.12)", borderRadius:3, padding:"2px 5px",
              fontFamily:"'Cabinet Grotesk',sans-serif", fontWeight:700, fontSize:7.5, color:"rgba(255,255,255,0.5)" }}>AAA</span>
          </div>
          <div style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:6, letterSpacing:"0.1em",
            color:"rgba(255,255,255,0.5)", textTransform:"uppercase" }}>Audit UX</div>
        </div>
      </div>
      <div style={{ flex:1, background:"rgba(0,0,0,0.35)", borderRadius:"8px 0 0 8px",
        padding:"9px 10px", display:"flex", flexDirection:"column", gap:5 }}>
        <div>
          <div style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:6, letterSpacing:"0.1em",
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
            <span style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:6,
              color:"rgba(255,255,255,0.55)", letterSpacing:"0.05em" }}>{c.code}</span>
            <span style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:6.5,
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
  const tokens = ["#5b00e8","#9B1B30","#ffffff","#f07d00","#4ade80"];
  return (
    <div style={{ background:"#5b00e8", width:"100%", height:"100%", padding:"11px 0 11px 12px",
      boxSizing:"border-box", display:"flex", gap:0, overflow:"hidden" }}>
      <div style={{ flex:"0 0 46%", display:"flex", flexDirection:"column", justifyContent:"space-between", paddingRight:8 }}>
        <div>
          <div style={{ fontFamily:"'Clash Display',sans-serif", fontWeight:700, fontSize:15,
            letterSpacing:"-0.03em", color:"#fff", lineHeight:1, marginBottom:4 }}>Tool-<br/>case</div>
          <div style={{ width:24, height:1.5, background:"rgba(255,255,255,0.4)", marginBottom:6 }} />
          <div style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:7, letterSpacing:"0.07em",
            textTransform:"uppercase", color:"rgba(255,255,255,0.7)", lineHeight:1.4 }}>Design<br/>System</div>
        </div>
        <div>
          <div style={{ display:"flex", gap:3, marginBottom:3, flexWrap:"wrap" }}>
            {["Figma","React","Tokens"].map(t => (
              <span key={t} style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontWeight:700, fontSize:5.5,
                padding:"1.5px 4px", borderRadius:3, background:"rgba(255,255,255,0.2)",
                color:"rgba(255,255,255,0.85)", letterSpacing:"0.05em" }}>{t}</span>
            ))}
          </div>
          <div style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:6, letterSpacing:"0.1em",
            color:"rgba(255,255,255,0.55)", textTransform:"uppercase" }}>Kit · Docs</div>
        </div>
      </div>
      <div style={{ flex:1, background:"rgba(0,0,0,0.22)", borderRadius:"8px 0 0 8px",
        padding:"9px 10px", display:"flex", flexDirection:"column", gap:5 }}>
        <div style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:6, letterSpacing:"0.1em",
          textTransform:"uppercase", color:"rgba(255,255,255,0.55)" }}>Composants</div>
        {/* Button preview */}
        <div style={{ display:"flex", gap:4 }}>
          <div style={{ background:"#fff", borderRadius:12, padding:"3.5px 8px",
            fontFamily:"'Cabinet Grotesk',sans-serif", fontWeight:700, fontSize:7, color:"#5b00e8" }}>Primary</div>
          <div style={{ background:"transparent", borderRadius:12, padding:"3px 7px",
            border:"1px solid rgba(255,255,255,0.45)",
            fontFamily:"'Cabinet Grotesk',sans-serif", fontWeight:700, fontSize:7, color:"rgba(255,255,255,0.8)" }}>Ghost</div>
        </div>
        {/* Input preview */}
        <div style={{ background:"rgba(255,255,255,0.1)", borderRadius:5, padding:"4px 7px",
          border:"1px solid rgba(255,255,255,0.2)", display:"flex", alignItems:"center", gap:4 }}>
          <div style={{ width:16, height:3, background:"rgba(255,255,255,0.2)", borderRadius:2 }} />
          <span style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:6.5, color:"rgba(255,255,255,0.5)" }}>Placeholder…</span>
        </div>
        {/* Color tokens */}
        <div style={{ display:"flex", gap:3, alignItems:"center" }}>
          {tokens.map(c => (
            <div key={c} style={{ width:10, height:10, borderRadius:3, background:c, flexShrink:0,
              outline: c==="#ffffff" ? "1px solid rgba(255,255,255,0.3)" : "none",
              outlineOffset:0 }} />
          ))}
          <span style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:5.5,
            color:"rgba(255,255,255,0.55)", marginLeft:1 }}>+18</span>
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
          <div style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:7, letterSpacing:"0.07em",
            textTransform:"uppercase", color:"rgba(255,255,255,0.65)", lineHeight:1.4 }}>Santé &<br/>Suivi mobile</div>
        </div>
        <div style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:6, letterSpacing:"0.1em",
          color:"rgba(255,255,255,0.5)", textTransform:"uppercase" }}>Mobile App</div>
      </div>
      <div style={{ flex:1, background:"rgba(0,0,0,0.25)", borderRadius:"8px 0 0 8px",
        padding:"9px 10px", display:"flex", flexDirection:"column", gap:5 }}>
        {/* Heart rate + mini ECG */}
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <div>
            <div style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:6,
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
            <div style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:5.5,
              color:"rgba(255,255,255,0.55)", letterSpacing:"0.08em", textTransform:"uppercase" }}>Pas</div>
            <div style={{ fontFamily:"'Clash Display',sans-serif", fontWeight:700, fontSize:9, color:"#63b3ed" }}>8 240</div>
          </div>
          <div style={{ flex:1, background:"rgba(255,255,255,0.07)", borderRadius:4, padding:"3px 5px",
            border:"1px solid rgba(255,255,255,0.08)" }}>
            <div style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:5.5,
              color:"rgba(255,255,255,0.55)", letterSpacing:"0.08em", textTransform:"uppercase" }}>Sommeil</div>
            <div style={{ fontFamily:"'Clash Display',sans-serif", fontWeight:700, fontSize:9, color:"#a78bfa" }}>7h12</div>
          </div>
        </div>
        {/* Appointment */}
        <div style={{ background:"rgba(255,255,255,0.07)", borderRadius:4, padding:"3.5px 6px",
          display:"flex", alignItems:"center", gap:5 }}>
          <div style={{ width:3, height:20, background:"#63b3ed", borderRadius:2, flexShrink:0 }} />
          <div>
            <div style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:5.5,
              color:"rgba(255,255,255,0.55)", letterSpacing:"0.08em", textTransform:"uppercase" }}>Prochain RDV</div>
            <div style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontWeight:700, fontSize:7.5,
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
    { col:0, label:"Revue DS",    c:"#9B1B30", top:4,  h:13 },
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
            letterSpacing:"-0.03em", color:"#1a1a1a", lineHeight:1, marginBottom:4 }}>Planning</div>
          <div style={{ width:24, height:1.5, background:"rgba(0,0,0,0.3)", marginBottom:6 }} />
          <div style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:7, letterSpacing:"0.07em",
            textTransform:"uppercase", color:"rgba(0,0,0,0.6)", lineHeight:1.4 }}>Gestion<br/>équipes</div>
        </div>
        <div>
          <div style={{ display:"flex", gap:5, marginBottom:4 }}>
            {[{ c:"#9B1B30",n:3 },{ c:"#f07d00",n:5 },{ c:"#4ade80",n:2 }].map(a=>(
              <div key={a.c} style={{ display:"flex", alignItems:"center", gap:2 }}>
                <div style={{ width:4, height:4, borderRadius:1, background:a.c }} />
                <span style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:6, color:"rgba(0,0,0,0.55)" }}>{a.n}</span>
              </div>
            ))}
          </div>
          <div style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:6, letterSpacing:"0.1em",
            color:"rgba(0,0,0,0.5)", textTransform:"uppercase" }}>SaaS · Web</div>
        </div>
      </div>
      <div style={{ flex:1, background:"rgba(0,0,0,0.05)", borderRadius:"8px 0 0 8px",
        padding:"7px 8px", display:"flex", flexDirection:"column", gap:4 }}>
        <div style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:6, letterSpacing:"0.1em",
          textTransform:"uppercase", color:"rgba(0,0,0,0.55)" }}>Semaine 48</div>
        <div style={{ display:"flex", gap:2, flex:1 }}>
          {days.map((day, i) => (
            <div key={i} style={{ flex:1, display:"flex", flexDirection:"column", gap:1.5 }}>
              <div style={{ textAlign:"center" }}>
                <div style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontWeight:700, fontSize:5.5,
                  color:"rgba(0,0,0,0.55)", letterSpacing:"0.05em" }}>{day.d}</div>
                <div style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:5.5,
                  color:"rgba(0,0,0,0.4)" }}>{day.n}</div>
              </div>
              <div style={{ flex:1, background:"rgba(0,0,0,0.04)", borderRadius:3, position:"relative",
                border:"1px solid rgba(0,0,0,0.05)", minHeight:50 }}>
                {events.filter(e=>e.col===i).map((e,j) => (
                  <div key={j} style={{ position:"absolute", top:e.top, left:1, right:1,
                    background:e.c, borderRadius:2, height:e.h,
                    display:"flex", alignItems:"center", paddingLeft:2, overflow:"hidden" }}>
                    <span style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontWeight:700, fontSize:5,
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

/* ──────────────────────────────────────────────
   MODAL CONTENT — structured case study data
────────────────────────────────────────────── */
type ProjectIssue = { tag: string; title: string; desc: string; accent?: boolean };
type ProjectPhase = { id: string; label: string; deliverables: string };
type ProjectMetric = { value: string; label: string; color?: string };

type GalleryItemImage  = { type: "image";  src?: string; alt?: string; width?: string; caption?: string };
type GalleryItemPostit = { type: "postit"; text: string; bg?: string; textColor?: string; size?: "sm" | "md" | "lg"; arrow?: "none" | "right" | "left" | "down" | "up"; rotation?: number };
type GalleryItem       = GalleryItemImage | GalleryItemPostit;

interface ModalSection {
  imageSrc?: string;
  imageAlt?: string;
  leftText?: string;
  rightText?: string;
}

type ModalBlock =
  | { type: "meta"; status: string; role: string; scope: string; duration: string; tools: string[] }
  | { type: "section-header"; number: string; title: string }
  | { type: "text"; body: string }
  | { type: "metrics"; items: Array<{ value: string; label: string; color?: string }> }
  | { type: "image"; imageSrc?: string; imageAlt: string; caption?: string }
  | { type: "highlight"; text: string }
  | { type: "image-text"; imageSrc?: string; imageAlt: string; leftText?: string; rightText?: string }
  | { type: "microcopy"; label: string; text: string; note?: string };

interface ProjectContent {
  badge: string;
  contextTitle: string;
  contextBody: string;
  issues: ProjectIssue[];
  phases: ProjectPhase[];
  metrics: ProjectMetric[];
  retro?: string;
  gallery?: GalleryItem[];
  sections?: ModalSection[];
  blocks?: ModalBlock[];
  liveUrl?: string;
  repoUrl?: string;
}

const MODAL_CONTENT: Record<number, { fr: ProjectContent; en: ProjectContent }> = {
  1: {
    fr: {
      badge: "UX/UI Designer · 4 mois",
      contextTitle: "Un site mode & outdoor vieilli",
      contextBody: "Boutique e-commerce avec un taux d'abandon panier de 72 % et une navigation produit fragmentée. Les pages mobiles n'étaient pas optimisées, réduisant drastiquement les conversions sur smartphone.",
      issues: [
        { tag: "Problème 1", title: "Taux d'abandon panier 72 %", desc: "Un parcours d'achat trop long, trop de frictions entre la fiche produit et la confirmation de commande." },
        { tag: "Problème 2", title: "Navigation produits fragmentée", desc: "Filtres incohérents, catégories mal nommées, impossibilité de comparer deux articles rapidement." },
        { tag: "Problème 3", title: "Expérience mobile inutilisable", desc: "60 % du trafic sur mobile, mais le site n'était pas adapté : boutons trop petits, images lentes, checkout non optimisé." },
        { tag: "Objectif", title: "Moderniser sans perdre les habitués", desc: "Retravailler le parcours d'achat pour réduire les frictions tout en conservant les repères des utilisateurs existants.", accent: true },
      ],
      phases: [
        { id: "01", label: "Recherche", deliverables: "Sessions utilisateurs · Heatmaps · Funnel analytics · Benchmark ASOS / Zalando" },
        { id: "02", label: "Audit UX", deliverables: "Cartographie des frictions · Inventaire composants · Analyse parcours mobile" },
        { id: "03", label: "Idéation", deliverables: "Wireframes checkout · Navigation restructurée · Système de filtres unifié" },
        { id: "04", label: "Design", deliverables: "Design system e-commerce · 32 écrans desktop & mobile · Micro-interactions" },
        { id: "05", label: "Test & livraison", deliverables: "Tests utilisateurs 5 sessions · Itérations · Handoff développeurs" },
      ],
      metrics: [
        { value: "-38 %", label: "Taux d'abandon panier", color: "#9B1B30" },
        { value: "-45 %", label: "Temps moyen checkout", color: "#9B1B30" },
        { value: "86/100", label: "Score SUS final", color: "#9B1B30" },
      ],
      retro: "J'aurais instrumenté les micro-interactions dès la phase de prototype plutôt que d'attendre les tests finaux. Les animations de transition entre étapes du checkout ont eu un impact inattendu sur le taux d'abandon — à tester plus tôt.",
      gallery: [
        { type: "image",  src: "", alt: "Wireframes · Navigation & filtres produits", width: "55%" },
        { type: "postit", text: "72 % d'abandon panier → objectif < 40 %", bg: "#fef9c3", size: "md", arrow: "left", rotation: -2 },
        { type: "image",  src: "", alt: "Checkout mobile · 3 étapes optimisées", width: "100%" },
        { type: "postit", text: "Test A/B · 5 sessions utilisateurs · 3 itérations", bg: "#dbeafe", size: "sm", rotation: 1 },
        { type: "postit", text: "SUS 61 → 86 ✓", bg: "#dcfce7", size: "sm", rotation: -1 },
      ],
      sections: [
        {
          leftText: "Taux d'abandon panier 72 %. Navigation produit fragmentée, checkout trop long.",
          rightText: "60 % du trafic sur mobile — boutons sous-dimensionnés, images lentes.",
        },
        {
          leftText: "Wireframes checkout · Navigation restructurée · Filtres unifiés.",
          rightText: "Design system · 32 écrans desktop & mobile · Micro-interactions.",
        },
        {
          leftText: "Score SUS 86/100 · Taux d'abandon -38 % · Temps checkout -45 %.",
        },
      ],
      blocks: [
        { type: "meta", status: "Projet fictif", role: "Product Designer (lead) · Recherche · Prototypage", scope: "Mobile Web · Desktop Checkout", duration: "14 semaines", tools: ["Figma", "Maze", "Hotjar", "React"] },
        { type: "metrics", items: [
          { value: "+17 pts", label: "Taux de complétion checkout", color: "#9B1B30" },
          { value: "−41 %", label: "Temps moyen de checkout", color: "#9B1B30" },
          { value: "−63 %", label: "Erreurs de saisie carte", color: "#9B1B30" },
        ]},
        { type: "section-header", number: "01", title: "Challenge" },
        { type: "text", body: "La marque D2C (vêtements outdoor, panier moyen 85 €) générait 73 % de son trafic sur mobile — mais seulement 24 % des achats y étaient finalisés (38 % sur desktop). L'écart de 14 points signalait un problème structurel dans l'expérience mobile, pas dans l'offre produit." },
        { type: "highlight", text: "Hypothèse : les abandons surviennent entre l'ajout au panier et la confirmation de paiement. L'utilisateur veut acheter — l'interface l'en empêche." },
        { type: "image", imageAlt: "Funnel d'abandon — visualisation des étapes critiques" },
        { type: "text", body: "4 frictions identifiées via Hotjar et rejeux de session : formulaire d'adresse long et non autocompété, frais de livraison invisibles avant la dernière étape, champ carte sans retour d'erreur contextuel, panier non persisté entre sessions." },
        { type: "section-header", number: "02", title: "Recherche" },
        { type: "text", body: "Benchmark de 8 tunnels e-commerce (Sézane, Veja, Typology, Back Market, Vestiaire Collective, Jacquemus, Lemaire, Luisaviaroma). Les marques à forte conversion partagent 3 patterns communs : résumé panier collant, progressive disclosure des formulaires, réassurance contextuelle au bon moment." },
        { type: "image-text", imageAlt: "Grille comparative des 8 tunnels — patterns clés", leftText: "Back Market & Typology : résumé sticky + 1 champ visible à la fois.", rightText: "Sézane : réassurance uniquement en footer — cognitivement invisible au moment critique." },
        { type: "highlight", text: "Finding clé : le label du CTA prime sur sa position. « Continuer » génère +6 % de clics vs « Suivant » — même bouton, même emplacement." },
        { type: "section-header", number: "03", title: "Décisions" },
        { type: "text", body: "Arbitrage 1 — Tiroir panier vs. page dédiée : sur mobile, le tiroir couvre 80 % de l'écran et l'utilisateur perd le contexte produit. Retenu : tiroir latéral sur desktop ≥ 768 px, page checkout compacte sur mobile avec barre de progression." },
        { type: "image-text", imageAlt: "Comparaison tiroir mobile vs. page checkout compacte", leftText: "Option tiroir : couvre 80 % de l'écran, perd le contexte produit.", rightText: "Option page : barre de progression + récapitulatif sticky = contrôle perçu." },
        { type: "text", body: "Arbitrage 2 — Formulaire d'adresse : 3 blocs thématiques (Identité · Adresse · Contact) avec autocomplétion via l'API Adresse data.gouv.fr. Chaque bloc se plie après validation. Résultat Maze : temps de saisie −38 % sur 12 participants." },
        { type: "microcopy", label: "Champ carte — état erreur", text: "Ce numéro ne correspond à aucune carte acceptée. Vérifiez les 16 chiffres ou essayez une autre carte.", note: "Bienveillant + actionnable. Remplace le message générique « Erreur de paiement »." },
        { type: "text", body: "Arbitrage 3 — Réassurance contextuelle : les badges SSL/Visa/Mastercard en footer sont cognitivement invisibles. Solution retenue : bloc « Paiement sécurisé 3D Secure · Vos données ne sont jamais stockées » qui s'affiche en slide-down uniquement quand le focus active le champ numéro de carte." },
        { type: "microcopy", label: "CTA — confirmation de commande", text: "Confirmer et payer 89,90 €", note: "Le montant exact dans le bouton élimine l'hésitation de dernière seconde." },
        { type: "image", imageAlt: "Maquette checkout mobile — saisie carte avec réassurance contextuelle" },
        { type: "section-header", number: "04", title: "Résultats" },
        { type: "text", body: "Prototype testé sur Maze — 12 participants, acheteurs e-commerce mobiles réguliers (iOS Safari 9 participants, Android Chrome 3)." },
        { type: "metrics", items: [
          { value: "24 % → 41 %", label: "Taux de complétion checkout", color: "#9B1B30" },
          { value: "4 min 12 → 2 min 28", label: "Temps moyen de checkout", color: "#9B1B30" },
          { value: "−63 %", label: "Erreurs de saisie carte", color: "#9B1B30" },
          { value: "1 / 12", label: "Confusion navigation (vs 7/12 avant)", color: "#FF2A00" },
        ]},
        { type: "highlight", text: "« Je savais exactement où j'en étais. D'habitude je ré-ouvre tout pour vérifier le récapitulatif. » — P7, 29 ans, testeur" },
        { type: "image", imageAlt: "Dashboard Maze — taux de complétion et heatmaps de clic" },
        { type: "section-header", number: "05", title: "Rétro" },
        { type: "text", body: "Ce que j'aurais fait différemment : embarquer un responsable acquisition dès la phase de recherche pour aligner les KPIs checkout avec les campagnes GA4. Les abandons pré-panier (publicité → fiche produit) représentaient probablement autant de levier — hors périmètre ici." },
        { type: "text", body: "Prochaines étapes si en production : A/B test Apple Pay / Google Pay en premier plan · Test de charge sur l'API autocomplétion d'adresse · Audit accessibilité champs carte (ARIA labels, ordre de focus clavier)." },
      ] as ModalBlock[],
    },
    en: {
      badge: "UX/UI Designer · 4 months",
      contextTitle: "An outdated fashion & outdoor store",
      contextBody: "An e-commerce site with a 72% cart abandonment rate and fragmented product navigation. Mobile pages were not optimized, drastically reducing smartphone conversions.",
      issues: [
        { tag: "Issue 1", title: "72% cart abandonment rate", desc: "A checkout flow that was too long with too much friction between the product page and order confirmation." },
        { tag: "Issue 2", title: "Fragmented product navigation", desc: "Inconsistent filters, poorly named categories, no way to quickly compare two items." },
        { tag: "Issue 3", title: "Unusable mobile experience", desc: "60% of traffic on mobile, but the site wasn't adapted: small buttons, slow images, unoptimized checkout." },
        { tag: "Goal", title: "Modernize without losing loyal users", desc: "Rework the purchase flow to reduce friction while keeping familiar reference points for existing users.", accent: true },
      ],
      phases: [
        { id: "01", label: "Research", deliverables: "User sessions · Heatmaps · Funnel analytics · ASOS / Zalando benchmark" },
        { id: "02", label: "UX Audit", deliverables: "Friction mapping · Component inventory · Mobile flow analysis" },
        { id: "03", label: "Ideation", deliverables: "Checkout wireframes · Restructured navigation · Unified filter system" },
        { id: "04", label: "Design", deliverables: "E-commerce design system · 32 desktop & mobile screens · Micro-interactions" },
        { id: "05", label: "Test & delivery", deliverables: "5 user test sessions · Iterations · Developer handoff" },
      ],
      metrics: [
        { value: "-38%", label: "Cart abandonment rate", color: "#9B1B30" },
        { value: "-45%", label: "Average checkout time", color: "#9B1B30" },
        { value: "86/100", label: "Final SUS score", color: "#9B1B30" },
      ],
      retro: "I would have instrumented micro-interactions during the prototype phase rather than waiting for final tests. Transition animations between checkout steps had an unexpected impact on abandonment — worth testing earlier.",
      gallery: [
        { type: "image",  src: "", alt: "Wireframes · Navigation & product filters", width: "55%" },
        { type: "postit", text: "72% cart abandonment → goal: drop below 40%", bg: "#fef9c3", size: "md", arrow: "left", rotation: -2 },
        { type: "image",  src: "", alt: "Mobile checkout · 3 optimized steps", width: "100%" },
        { type: "postit", text: "A/B test · 5 user sessions · 3 iterations", bg: "#dbeafe", size: "sm", rotation: 1 },
        { type: "postit", text: "SUS 61 → 86 ✓", bg: "#dcfce7", size: "sm", rotation: -1 },
      ],
      sections: [
        {
          leftText: "72% cart abandonment rate. Fragmented navigation, checkout too long.",
          rightText: "60% mobile traffic — small buttons, slow images, unoptimized checkout.",
        },
        {
          leftText: "Checkout wireframes · Restructured navigation · Unified filter system.",
          rightText: "Design system · 32 desktop & mobile screens · Micro-interactions.",
        },
        {
          leftText: "SUS 86/100 · Abandonment -38% · Checkout time -45%.",
        },
      ],
      blocks: [
        { type: "meta", status: "Fictional project", role: "Product Designer (lead) · Research · Prototyping", scope: "Mobile Web · Desktop Checkout", duration: "14 weeks", tools: ["Figma", "Maze", "Hotjar", "React"] },
        { type: "metrics", items: [
          { value: "+17 pts", label: "Checkout completion rate", color: "#9B1B30" },
          { value: "−41%", label: "Average checkout time", color: "#9B1B30" },
          { value: "−63%", label: "Card input errors", color: "#9B1B30" },
        ]},
        { type: "section-header", number: "01", title: "Challenge" },
        { type: "text", body: "The D2C brand (outdoor apparel, average order €85) generated 73% of its traffic on mobile — but only 24% of purchases were completed there (38% on desktop). The 14-point gap signaled a structural problem in the mobile experience, not the product offer." },
        { type: "highlight", text: "Hypothesis: drop-offs happen between add-to-cart and payment confirmation. The user wants to buy — the interface is stopping them." },
        { type: "image", imageAlt: "Abandonment funnel — visualization of critical drop-off steps" },
        { type: "text", body: "4 friction points identified via Hotjar session recordings: a long address form with no autocomplete, delivery costs hidden until the last step, card field with no contextual error feedback, and cart not persisted between sessions." },
        { type: "section-header", number: "02", title: "Research" },
        { type: "text", body: "Benchmarked 8 e-commerce checkout flows (Sézane, Veja, Typology, Back Market, Vestiaire Collective, Jacquemus, Lemaire, Luisaviaroma). High-conversion brands share 3 common patterns: sticky cart summary, progressive form disclosure, contextual reassurance at the exact moment of doubt." },
        { type: "image-text", imageAlt: "Comparative grid of 8 checkout flows — key patterns", leftText: "Back Market & Typology: sticky cart summary + one field visible at a time.", rightText: "Sézane: reassurance in footer only — cognitively invisible at the critical moment." },
        { type: "highlight", text: "Key finding: CTA label beats position. 'Continue' gets +6% more clicks than 'Next' — same button, same placement." },
        { type: "section-header", number: "03", title: "Decisions" },
        { type: "text", body: "Decision 1 — Cart drawer vs. dedicated page: on mobile, the drawer covers 80% of the screen and users lose product context. Retained: side drawer on desktop ≥ 768px, compact checkout page on mobile with progress bar." },
        { type: "image-text", imageAlt: "Mobile drawer vs. compact checkout page comparison", leftText: "Drawer option: covers 80% of screen, loses product context.", rightText: "Page option: progress bar + sticky summary = perceived control." },
        { type: "text", body: "Decision 2 — Address form: 3 thematic blocks (Identity · Address · Contact) with autocomplete via the government address API. Each block collapses after validation. Maze result: input time −38% across 12 participants." },
        { type: "microcopy", label: "Card field — error state", text: "This number doesn't match any accepted card. Check the 16 digits or try a different card.", note: "Friendly + actionable. Replaces the generic 'Payment error' message." },
        { type: "text", body: "Decision 3 — Contextual reassurance: SSL/Visa/Mastercard badges in footers are cognitively invisible. Retained solution: a 'Secure 3D payment · Your data is never stored' block that slides in only when focus activates the card number field." },
        { type: "microcopy", label: "CTA — order confirmation", text: "Confirm and pay €89.90", note: "The exact amount in the button eliminates last-second hesitation." },
        { type: "image", imageAlt: "Mobile checkout mockup — card input with contextual reassurance" },
        { type: "section-header", number: "04", title: "Results" },
        { type: "text", body: "Prototype tested on Maze — 12 participants, regular mobile e-commerce shoppers (iOS Safari 9 participants, Android Chrome 3)." },
        { type: "metrics", items: [
          { value: "24% → 41%", label: "Checkout completion rate", color: "#9B1B30" },
          { value: "4:12 → 2:28", label: "Average checkout time", color: "#9B1B30" },
          { value: "−63%", label: "Card input errors", color: "#9B1B30" },
          { value: "1/12", label: "Navigation confusion (vs 7/12 before)", color: "#FF2A00" },
        ]},
        { type: "highlight", text: "\"I knew exactly where I was. Usually I re-open everything to check the summary.\" — P7, 29, test participant" },
        { type: "image", imageAlt: "Maze dashboard — completion rates and click heatmaps" },
        { type: "section-header", number: "05", title: "Retro" },
        { type: "text", body: "What I'd do differently: bring in an acquisition manager from the research phase to align checkout KPIs with GA4 campaigns. Pre-cart drop-offs (ad → product page) likely represented just as much leverage — out of scope here." },
        { type: "text", body: "Next steps if in production: A/B test Apple Pay / Google Pay in primary position · Load test on address autocomplete API latency · Accessibility audit of card fields (ARIA labels, keyboard focus order)." },
      ] as ModalBlock[],
    },
  },
  2: {
    fr: {
      badge: "Prototype Figma · Développé par Claude",
      contextTitle: "Rigueur réglementaire, clarté opérationnelle",
      contextBody: "Les équipes compliance traitaient les alertes LCB-FT via des tableurs Excel, sans priorisation, sans audit trail automatique, sans vue unifiée des risques. L'enjeu : concevoir un outil qui accélère le traitement tout en garantissant une conformité irréprochable face aux exigences ACPR et TRACFIN.",
      issues: [
        { tag: "Problème 1", title: "Processus manuels chronophages", desc: "Les alertes étaient traitées dans des tableurs Excel sans priorisation par risque. Une alerte critique pouvait rester plusieurs heures sans traitement." },
        { tag: "Problème 2", title: "Aucun audit trail automatique", desc: "Chaque décision était documentée manuellement dans des fichiers Word séparés. Non conforme aux exigences ACPR d'archivage 5 ans." },
        { tag: "Problème 3", title: "Données de risque fragmentées", desc: "Les signaux de risque provenaient de 4 sources (core banking, SWIFT, transactions, listes PEP). Aucune vue consolidée pour les analystes." },
        { tag: "Objectif", title: "Centraliser, prioriser, tracer", desc: "Concevoir un outil unique qui priorise les alertes par criticité, trace chaque décision et consolide toutes les sources de risque.", accent: true },
      ],
      phases: [
        { id: "01", label: "Recherche", deliverables: "Interviews analystes compliance · Benchmark NICE Actimize / Featurespace · Mapping réglementaire ACPR" },
        { id: "02", label: "Architecture", deliverables: "Flux de traitement alertes · Modèle de données · Hiérarchie information" },
        { id: "03", label: "Design system", deliverables: "Tokens couleur risque · Composants tableau de bord · States alertes (critique / élevé / modéré)" },
        { id: "04", label: "Prototype", deliverables: "Dashboard alertes · Vue dossier · Audit trail · 6 vues principales" },
      ],
      metrics: [
        { value: "-62 %", label: "Temps traitement alerte", color: "#9B1B30" },
        { value: "100 %", label: "Alertes tracées auto", color: "#9B1B30" },
        { value: "ACPR", label: "Conformité archivage 5 ans", color: "#9B1B30" },
      ],
      retro: "Le plus grand défi : designer pour des utilisateurs qui ne peuvent pas se permettre une erreur. Chaque état d'interface (alerte critique, dossier en attente, clôture confirmée) devait être sans ambiguïté. J'ai finalement ajouté un niveau de confirmation supplémentaire sur les clôtures définitives — testé et validé.",
      sections: [
        {
          leftText: "Alertes traitées sur Excel sans priorisation. Non conforme aux exigences ACPR.",
          rightText: "4 sources de risque fragmentées. Aucune vue consolidée pour les analystes.",
        },
        {
          leftText: "Dashboard alertes · Vue dossier · Audit trail complet.",
          rightText: "Tokens couleur risque · 6 vues principales · Conformité archivage 5 ans.",
        },
        {
          leftText: "Temps de traitement -62 % · Alertes tracées 100 % · Score conformité ACPR.",
        },
      ],
    },
    en: {
      badge: "Figma Prototype · Built with Claude",
      contextTitle: "Regulatory rigor, operational clarity",
      contextBody: "Compliance teams were handling AML alerts via Excel spreadsheets, with no risk prioritization, no automatic audit trail, and no unified risk view. The challenge: design a tool that speeds up processing while guaranteeing compliance with ACPR and TRACFIN requirements.",
      issues: [
        { tag: "Issue 1", title: "Time-consuming manual processes", desc: "Alerts were processed in Excel spreadsheets without risk-based prioritization. A critical alert could go untreated for hours." },
        { tag: "Issue 2", title: "No automatic audit trail", desc: "Every decision was manually documented in separate Word files. Non-compliant with ACPR's 5-year archival requirements." },
        { tag: "Issue 3", title: "Fragmented risk data", desc: "Risk signals came from 4 sources (core banking, SWIFT, transactions, PEP lists). No consolidated view for analysts." },
        { tag: "Goal", title: "Centralize, prioritize, trace", desc: "Design a single tool that prioritizes alerts by criticality, traces every decision, and consolidates all risk sources.", accent: true },
      ],
      phases: [
        { id: "01", label: "Research", deliverables: "Compliance analyst interviews · NICE Actimize / Featurespace benchmark · ACPR regulatory mapping" },
        { id: "02", label: "Architecture", deliverables: "Alert processing flow · Data model · Information hierarchy" },
        { id: "03", label: "Design system", deliverables: "Risk color tokens · Dashboard components · Alert states (critical / high / moderate)" },
        { id: "04", label: "Prototype", deliverables: "Alert dashboard · Case view · Audit trail · 6 main views" },
      ],
      metrics: [
        { value: "-62%", label: "Alert processing time", color: "#9B1B30" },
        { value: "100%", label: "Auto-traced alerts", color: "#9B1B30" },
        { value: "ACPR", label: "5-year archival compliance", color: "#9B1B30" },
      ],
      retro: "The biggest challenge: designing for users who cannot afford a mistake. Every interface state (critical alert, pending case, confirmed closure) had to be unambiguous. I ultimately added an extra confirmation step on final closures — tested and validated.",
      sections: [
        {
          leftText: "Alerts processed in Excel with no prioritization. Non-compliant with ACPR requirements.",
          rightText: "4 fragmented risk sources. No consolidated view for analysts.",
        },
        {
          leftText: "Alert dashboard · Case view · Full audit trail.",
          rightText: "Risk color tokens · 6 main views · 5-year archiving compliance.",
        },
        {
          leftText: "Processing time -62% · 100% alerts traced · ACPR compliance score.",
        },
      ],
    },
  },
  3: {
    fr: {
      badge: "Lead Product Designer · B2B · 6 mois",
      contextTitle: "Un back-office qui perdait des deals à cause de son expérience",
      contextBody: "PayNow est un outil B2B qui permet aux commerçants de suivre leurs transactions, gérer leurs liens de paiement et piloter leurs rapports. Quand j'ai pris le projet en main, l'interface datait des années 2010 : vocabulaire bancaire opaque, zéro self-service, aucune compatibilité mobile. L'équipe commerciale remontait le même retour partout — les prospects testaient la démo, comparaient avec Stripe ou Adyen, et allaient ailleurs. Pas à cause des fonctionnalités. À cause de l'expérience.",
      issues: [
        { tag: "", title: "Visuellement daté, sans cohérence", desc: "Chaque équipe avait ses propres conventions. Même les boutons primaires n'étaient pas cohérents d'un écran à l'autre. Impossible de rivaliser visuellement avec Stripe ou Adyen." },
        { tag: "", title: "Un vocabulaire conçu pour la banque, pas pour le commerçant", desc: "« Merchant entity name », « settlement batch » — les commerçants ne comprenaient pas leur propre outil. La majorité des tickets support venait de problèmes de terminologie, pas de bugs." },
        { tag: "", title: "Moderniser sans perdre les power users", desc: "Les commerçants expérimentés avaient construit leurs habitudes sur l'outil. L'enjeu était d'ouvrir l'interface aux nouveaux profils sans désorienter ceux qui l'utilisaient depuis des années.", accent: true },
      ],
      phases: [
        { id: "01", label: "Découverte", deliverables: "Entretiens avec 8 commerçants et l'équipe support, analyse des tickets les plus fréquents, baseline SUS mesurée à 51 sur 100." },
        { id: "02", label: "Définition", deliverables: "Personas par profil d'usage, cartographie des parcours critiques et identification des 12 points de friction prioritaires." },
        { id: "03", label: "Prototype Vibe Coding", deliverables: "Prototype React construit avec Cursor, avec filtres transactions, états vides et tests en conditions réelles auprès de 5 commerçants." },
        { id: "04", label: "Design system", deliverables: "Design system B2B from scratch avec tokens, composants dashboard et états d'erreur." },
        { id: "05", label: "Livraison", deliverables: "Dashboard, transactions, liens de paiement, rapports, marque blanche et conformité WCAG AA." },
      ],
      metrics: [
        { value: "+33 pts", label: "SUS 51 → 84", color: "#9B1B30" },
        { value: "-XX %", label: "Tickets évitables", color: "#9B1B30" },
        { value: "6 mois", label: "Déployé en marque blanche", color: "#9B1B30" },
      ],
      retro: "J'aurais embarqué des power users dès la phase de recherche, pas uniquement pour les tests. Les sessions finales ont révélé des raccourcis clavier attendus que je n'avais pas mappés. Un entretien amont aurait corrigé ça en vingt minutes.",
      sections: [
        {
          leftText: "Interface datée. Vocabulaire bancaire opaque : 'merchant entity name', 'settlement batch'.",
          rightText: "SUS baseline mesuré à 51/100 auprès de 8 commerçants.",
        },
        {
          leftText: "Prototype React · Cursor · Testé sur 5 commerçants réels.",
          rightText: "Design system B2B from scratch · Dashboard, transactions, rapports.",
        },
        {
          leftText: "SUS 51 → 84 · +33 points · Déployé en marque blanche en 6 mois.",
        },
      ],
    },
    en: {
      badge: "Lead Product Designer · B2B · 6 months",
      contextTitle: "A back-office losing deals because of its experience",
      contextBody: "PayNow is a B2B tool that lets merchants track transactions, manage payment links, and pull reports. When I took over the project, the interface dated from the 2010s: opaque banking vocabulary, no self-service, no mobile support. The sales team kept hearing the same feedback — prospects would test the demo, compare it with Stripe or Adyen, and go elsewhere. Not because of features. Because of the experience.",
      issues: [
        { tag: "", title: "Visually dated, no consistency", desc: "Every team had its own conventions. Even primary buttons weren't consistent across screens. No way to compete visually with Stripe or Adyen." },
        { tag: "", title: "Vocabulary built for the bank, not for merchants", desc: "'Merchant entity name', 'settlement batch' — merchants didn't understand their own tool. Most support tickets came from terminology confusion, not bugs." },
        { tag: "", title: "Modernize without losing power users", desc: "Experienced merchants had built their habits around the existing tool. The challenge was opening up the interface to new profiles without disorienting those who had been using it for years.", accent: true },
      ],
      phases: [
        { id: "01", label: "Discovery", deliverables: "Interviews with 8 merchants and the support team, analysis of the most common tickets, SUS baseline measured at 51 out of 100." },
        { id: "02", label: "Definition", deliverables: "Personas by usage profile, mapping of critical flows, and identification of 12 priority friction points." },
        { id: "03", label: "Vibe Coding prototype", deliverables: "React prototype built with Cursor, with transaction filters, empty states, and real-condition tests with 5 merchants." },
        { id: "04", label: "Design system", deliverables: "B2B design system built from scratch with tokens, dashboard components, and error states." },
        { id: "05", label: "Delivery", deliverables: "Dashboard, transactions, payment links, reports, white label, and WCAG AA compliance." },
      ],
      metrics: [
        { value: "+33 pts", label: "SUS 51 → 84", color: "#9B1B30" },
        { value: "-XX%", label: "Avoidable tickets", color: "#9B1B30" },
        { value: "6 months", label: "Deployed white label", color: "#9B1B30" },
      ],
      retro: "I would have involved power users from the research phase, not only during testing. Final sessions revealed expected keyboard shortcuts I hadn't mapped. One upfront interview would have fixed that in twenty minutes.",
      sections: [
        {
          leftText: "Outdated interface. Opaque banking jargon: 'merchant entity name', 'settlement batch'.",
          rightText: "SUS baseline measured at 51/100 with 8 merchants.",
        },
        {
          leftText: "React prototype · Cursor · Tested with 5 real merchants.",
          rightText: "B2B design system from scratch · Dashboard, transactions, reports.",
        },
        {
          leftText: "SUS 51 → 84 · +33 points · Deployed as white-label in 6 months.",
        },
      ],
    },
  },
  4: {
    fr: {
      badge: "Vibe Coding · Application web",
      contextTitle: "Planifier et échanger au même endroit",
      contextBody: "Quand on organise quelque chose en groupe, on jongle souvent entre un calendrier pour les dates, une messagerie pour se coordonner et parfois un doc partagé pour noter les décisions. Cette application réunit les deux essentiels dans une interface unique : on crée un groupe, on planifie des événements et on discute directement sans quitter l'app. Elle a été entièrement développée en Vibe Coding, ce qui a permis d'itérer très vite sur les fonctionnalités et de tester l'interface en conditions réelles dès les premiers jours.",
      issues: [
        { tag: "Besoin 1", title: "Coordonner sans changer d'outil", desc: "Passer du calendrier au chat pour confirmer une date, puis revenir ajouter l'événement — des frictions inutiles que beaucoup de groupes vivent au quotidien." },
        { tag: "Besoin 2", title: "Garder le contexte du groupe", desc: "Les discussions liées à un événement se perdent dans des fils de conversation généraux. L'échange et la planification doivent coexister au même endroit." },
        { tag: "Fonctionnalité clé", title: "Groupes avec planification et discussion intégrées", desc: "Chaque groupe dispose de sa propre vue calendrier et de son propre fil de discussion, avec une navigation fluide entre les deux.", accent: true },
      ],
      phases: [
        { id: "01", label: "Conception", deliverables: "Flux de navigation, architecture des groupes et interactions entre la planification et la discussion." },
        { id: "02", label: "Développement Vibe Coding", deliverables: "Développement IA-assisté avec des itérations rapides et des tests en conditions réelles." },
        { id: "03", label: "Fonctionnalités", deliverables: "Création de groupes, ajout d'événements, fil de discussion par groupe et notifications." },
        { id: "04", label: "Affinage UI", deliverables: "Interface sombre, lisibilité du calendrier et cohérence typographique." },
      ],
      metrics: [
        { value: "1 app", label: "Calendrier + discussion réunis", color: "#9B1B30" },
        { value: "Vibe Coding", label: "Développement IA-assisté", color: "#9B1B30" },
        { value: "Groupes", label: "Coordination simplifiée", color: "#9B1B30" },
      ],
      retro: "Vibe Coding change vraiment la façon de travailler sur un projet solo : les boucles d'itération sont beaucoup plus courtes, et on peut tester des idées d'interaction avant même d'avoir fini de les penser. Le vrai effort n'est pas technique — c'est de rester précis dans ce qu'on demande à l'IA pour ne pas dériver du problème initial.",
      sections: [
        {
          leftText: "Jongler entre calendrier et messagerie pour confirmer une date — frictions inutiles.",
          rightText: "Chaque groupe dispose de sa vue calendrier et de son fil de discussion intégré.",
        },
        {
          leftText: "Développé en Vibe Coding · Itérations rapides · Tests en conditions réelles dès J+1.",
        },
      ],
    },
    en: {
      badge: "Vibe Coding · Web application",
      contextTitle: "Plan and talk in the same place",
      contextBody: "When organizing something as a group, you usually end up juggling a calendar for dates, a messaging app to coordinate, and sometimes a shared doc for decisions. This app brings the two essentials together in a single interface: create a group, plan events, and talk directly without leaving the app. It was built entirely with Vibe Coding, which made it possible to iterate very quickly on features and test the interface in real conditions from day one.",
      issues: [
        { tag: "Need 1", title: "Coordinate without switching tools", desc: "Going from the calendar to chat to confirm a date, then back to add the event — unnecessary friction most groups face every day." },
        { tag: "Need 2", title: "Keep the group's context", desc: "Discussions tied to an event get lost in general chat threads. The conversation and the planning should live in the same place." },
        { tag: "Key feature", title: "Groups with built-in planning and discussion", desc: "Each group has its own calendar view and its own discussion thread, with fluid navigation between the two.", accent: true },
      ],
      phases: [
        { id: "01", label: "Design", deliverables: "Navigation flow, group architecture and interaction model for planning and discussion." },
        { id: "02", label: "Vibe Coding build", deliverables: "AI-assisted development with fast iteration cycles and real-condition testing." },
        { id: "03", label: "Features", deliverables: "Group creation, event adding, group discussion thread and notifications." },
        { id: "04", label: "UI polish", deliverables: "Dark interface, calendar readability and typographic consistency." },
      ],
      metrics: [
        { value: "1 app", label: "Calendar + chat in one", color: "#9B1B30" },
        { value: "Vibe Coding", label: "AI-assisted development", color: "#9B1B30" },
        { value: "Groups", label: "Simplified coordination", color: "#9B1B30" },
      ],
      retro: "Vibe Coding genuinely changes how you work on a solo project: iteration loops are much shorter, and you can test interaction ideas before you've even finished thinking them through. The real effort isn't technical — it's staying precise in what you ask the AI, so you don't drift from the original problem.",
      sections: [
        {
          leftText: "Juggling calendar and messaging to confirm a date — unnecessary friction.",
          rightText: "Each group has its own calendar view and integrated discussion thread.",
        },
        {
          leftText: "Built with Vibe Coding · Fast iterations · Real-world testing from day 1.",
        },
      ],
    },
  },
  5: {
    fr: {
      badge: "UX Researcher · Audit accessibilité · 2 mois",
      contextTitle: "Application RH avec de nombreuses non-conformités",
      contextBody: "Une application web de gestion RH utilisée par 300 personnes présentait de nombreuses non-conformités WCAG AA. L'audit a couvert 127 critères RGAA 4.1 sur l'ensemble des 14 vues principales, avec tests sur NVDA, VoiceOver et navigation clavier.",
      issues: [
        { tag: "Constat 1", title: "Composants non accessibles au clavier", desc: "Modales, dropdowns et tableaux de données impossibles à naviguer sans souris. Focus non visible sur 60 % des éléments interactifs." },
        { tag: "Constat 2", title: "Contrastes insuffisants", desc: "Ratio de contraste < 3:1 sur 23 % des textes. Boutons CTAs primaires illisibles en plein soleil ou pour les utilisateurs malvoyants." },
        { tag: "Constat 3", title: "Structure sémantique absente", desc: "Aucune hiérarchie de titres cohérente. Les lecteurs d'écran annonçaient les pages sans structure intelligible." },
        { tag: "Objectif", title: "Atteindre la conformité RGAA 4.1 niveau AA", desc: "Prioriser les 42 critères bloquants et produire un plan de remédiation détaillé avec exemples de code.", accent: true },
      ],
      phases: [
        { id: "01", label: "Inventaire", deliverables: "14 vues cartographiées · 127 critères RGAA 4.1 · Grille d'évaluation personnalisée" },
        { id: "02", label: "Tests techniques", deliverables: "NVDA + Firefox · VoiceOver + Safari · Navigation clavier intégrale · Zoom 200 %" },
        { id: "03", label: "Rapport", deliverables: "Score 94/100 · 42 critères bloquants · 31 améliorations recommandées · Exemples code" },
        { id: "04", label: "Suivi", deliverables: "Plan de remédiation priorisé · Accompagnement équipe dev · Re-audit partiel à 30 jours" },
      ],
      metrics: [
        { value: "94/100", label: "Score RGAA 4.1 final", color: "#9B1B30" },
        { value: "127", label: "Critères testés", color: "#9B1B30" },
        { value: "WCAG AA", label: "Conformité niveau atteint", color: "#9B1B30" },
      ],
      retro: "L'audit a révélé que 80 % des non-conformités venaient de 20 % des composants — les tableaux de données et les modales. Intervenir dès le design system aurait évité de remonter ces problèmes en production.",
      sections: [
        {
          leftText: "127 critères testés sur 14 vues. NVDA, VoiceOver, navigation clavier.",
          rightText: "Focus non visible sur 60 % des éléments. Ratio contraste < 3:1 sur 23 % des textes.",
        },
        {
          leftText: "Score 94/100 · 42 critères bloquants · Plan de remédiation priorisé.",
        },
      ],
    },
    en: {
      badge: "UX Researcher · Accessibility Audit · 2 months",
      contextTitle: "HR app with numerous non-conformities",
      contextBody: "A web-based HR management app used by 300 people had numerous WCAG AA non-conformities. The audit covered 127 RGAA 4.1 criteria across 14 main views, with tests on NVDA, VoiceOver and keyboard navigation.",
      issues: [
        { tag: "Finding 1", title: "Components not keyboard accessible", desc: "Modals, dropdowns and data tables impossible to navigate without a mouse. Focus not visible on 60% of interactive elements." },
        { tag: "Finding 2", title: "Insufficient color contrast", desc: "Contrast ratio < 3:1 on 23% of text. Primary CTA buttons unreadable in bright sunlight or for visually impaired users." },
        { tag: "Finding 3", title: "Absent semantic structure", desc: "No consistent heading hierarchy. Screen readers announced pages with no intelligible structure." },
        { tag: "Goal", title: "Achieve RGAA 4.1 Level AA compliance", desc: "Prioritize 42 blocking criteria and produce a detailed remediation plan with code examples.", accent: true },
      ],
      phases: [
        { id: "01", label: "Inventory", deliverables: "14 views mapped · 127 RGAA 4.1 criteria · Custom evaluation grid" },
        { id: "02", label: "Technical tests", deliverables: "NVDA + Firefox · VoiceOver + Safari · Full keyboard navigation · 200% zoom" },
        { id: "03", label: "Report", deliverables: "Score 94/100 · 42 blocking criteria · 31 recommendations · Code examples" },
        { id: "04", label: "Follow-up", deliverables: "Prioritized remediation plan · Dev team support · Partial re-audit at 30 days" },
      ],
      metrics: [
        { value: "94/100", label: "Final RGAA 4.1 score", color: "#9B1B30" },
        { value: "127", label: "Criteria tested", color: "#9B1B30" },
        { value: "WCAG AA", label: "Compliance level achieved", color: "#9B1B30" },
      ],
      retro: "The audit revealed that 80% of non-conformities came from 20% of components — data tables and modals. Addressing them in the design system would have prevented these issues from reaching production.",
      sections: [
        {
          leftText: "127 criteria tested across 14 views. NVDA, VoiceOver, keyboard navigation.",
          rightText: "Focus not visible on 60% of elements. Contrast ratio < 3:1 on 23% of text.",
        },
        {
          leftText: "Score 94/100 · 42 blocking criteria · Prioritized remediation plan.",
        },
      ],
    },
  },
  6: {
    fr: {
      badge: "Web Designer · UX Research",
      contextTitle: "Un seul site pour tout le monde, et personne ne s'y retrouvait",
      contextBody: "Le site du Lycée Don Bosco de Marseille tentait de servir simultanément des publics très différents : parents, élèves, professeurs et services ENT. Tout était mélangé sur la même interface, ce qui rendait le parcours illisible pour chacun. La refonte a commencé par remettre à plat l'arborescence pour séparer clairement les logiques d'usage, puis a travaillé sur un redesign capable d'attirer de futurs élèves et de rassurer les familles.",
      issues: [
        { tag: "Problème 1", title: "Publics mélangés sur une même interface", desc: "ENT, parents, élèves, professeurs — tout coexistait sans séparation claire. Chaque visiteur devait naviguer dans une structure pensée pour quelqu'un d'autre." },
        { tag: "Problème 2", title: "Lisibilité quotidienne dégradée", desc: "Les informations pratiques (calendrier scolaire, inscriptions, actualités) se perdaient dans une navigation trop profonde et mal organisée." },
        { tag: "Objectif", title: "Clarifier et attirer", desc: "Repenser l'arborescence pour séparer les publics et créer un espace d'accueil qui donne envie à de futurs élèves et à leurs familles de rejoindre l'établissement.", accent: true },
      ],
      phases: [
        { id: "01", label: "Recherche UX", deliverables: "Entretiens utilisateurs, analyse de l'arborescence existante et identification des publics et de leurs parcours." },
        { id: "02", label: "Nouvelle architecture", deliverables: "Restructuration de l'arborescence, séparation des logiques d'usage et card sorting avec l'équipe." },
        { id: "03", label: "Redesign", deliverables: "Direction visuelle, maquettes desktop et mobile et composants adaptés à chaque public." },
        { id: "04", label: "Livraison", deliverables: "Prototype final, handoff et documentation." },
      ],
      metrics: [
        { value: "1 site", label: "→ 3 parcours distincts", color: "#9B1B30" },
        { value: "ENT + web", label: "Outils séparés et clairs", color: "#9B1B30" },
        { value: "Attractivité", label: "Design orienté recrutement élèves", color: "#9B1B30" },
      ],
      retro: "Le vrai défi n'était pas graphique — c'était l'architecture de l'information. Tant que l'arborescence mélangeait les publics, aucune amélioration visuelle n'aurait aidé. C'est en séparant d'abord les logiques d'usage qu'on a pu travailler sur un design qui parle vraiment à chaque visiteur.",
      sections: [
        {
          leftText: "Parents, élèves, professeurs, ENT — tout mélangé sur une même interface sans séparation.",
          rightText: "Calendrier scolaire et inscriptions noyés dans une navigation trop profonde.",
        },
        {
          leftText: "Card sorting · Nouvelle arborescence · 3 parcours séparés pour chaque public.",
        },
      ],
    },
    en: {
      badge: "Web Designer · UX Research",
      contextTitle: "One site for everyone — and nobody could find their way",
      contextBody: "Lycée Don Bosco in Marseille was trying to serve very different audiences on the same website: parents, students, teachers, and the ENT portal. Everything was mixed together on one interface, making navigation unclear for everyone. The redesign started by rebuilding the sitemap to cleanly separate the different use cases, then focused on a visual redesign capable of attracting future students and reassuring families.",
      issues: [
        { tag: "Issue 1", title: "Mixed audiences on one interface", desc: "ENT, parents, students, teachers — everything coexisted with no clear separation. Every visitor had to navigate a structure built for someone else." },
        { tag: "Issue 2", title: "Degraded everyday readability", desc: "Practical information (school calendar, enrollment, news) got buried in navigation that was too deep and poorly organized." },
        { tag: "Goal", title: "Clarify and attract", desc: "Rethink the sitemap to separate audiences and create a welcoming experience that makes future students and families want to join the school.", accent: true },
      ],
      phases: [
        { id: "01", label: "UX research", deliverables: "User interviews, existing sitemap analysis and audience and flow identification." },
        { id: "02", label: "New architecture", deliverables: "Sitemap restructure, use-case separation and card sorting with the team." },
        { id: "03", label: "Redesign", deliverables: "Visual direction, desktop and mobile mockups and audience-specific components." },
        { id: "04", label: "Delivery", deliverables: "Final prototype, handoff and documentation." },
      ],
      metrics: [
        { value: "1 site", label: "→ 3 distinct flows", color: "#9B1B30" },
        { value: "ENT + web", label: "Tools cleanly separated", color: "#9B1B30" },
        { value: "Attractivité", label: "Design focused on enrollment", color: "#9B1B30" },
      ],
      retro: "The real challenge wasn't visual — it was the information architecture. As long as the sitemap was mixing audiences, no visual improvement would have helped. By separating the use cases first, we could build a design that actually speaks to each type of visitor.",
      sections: [
        {
          leftText: "Parents, students, teachers, LMS — all mixed in one interface with no separation.",
          rightText: "School calendar and registration buried in overly deep navigation.",
        },
        {
          leftText: "Card sorting · New sitemap · 3 separate user journeys per audience.",
        },
      ],
    },
  },
  7: {
    fr: {
      badge: "UX/UI Designer · Refonte boutique",
      contextTitle: "Un site qui avait tout pour vendre, mais qui ne vendait pas assez",
      contextBody: "Pennyjuce avait une boutique en ligne, mais le parcours d'achat manquait de clarté : l'offre était difficile à lire rapidement, les étapes de commande peu fluides et le design ne valorisait pas suffisamment les produits. L'objectif de la refonte était direct — augmenter les ventes en travaillant d'abord sur ce qui freinait les visiteurs à passer à l'achat.",
      issues: [
        { tag: "Problème 1", title: "Offre peu lisible", desc: "Les visiteurs ne comprenaient pas rapidement ce qu'ils pouvaient acheter, en quelle quantité ni à quel prix. La hiérarchie de l'information ne guidait pas vers l'achat." },
        { tag: "Problème 2", title: "Tunnel de commande peu fluide", desc: "Le parcours entre la découverte des produits et la finalisation de la commande comportait trop d'étapes et de points de friction." },
        { tag: "Objectif", title: "Fluidifier pour convertir", desc: "Simplifier l'offre, clarifier les étapes et aligner le design sur un objectif unique : que l'achat soit aussi simple et rapide que possible.", accent: true },
      ],
      phases: [
        { id: "01", label: "Audit UX", deliverables: "Analyse du parcours d'achat existant, identification des points de friction et benchmark." },
        { id: "02", label: "Refonte parcours", deliverables: "Restructuration de l'offre, simplification du tunnel et wireframes clés." },
        { id: "03", label: "Design", deliverables: "Maquettes desktop et mobile, mise en valeur des produits et hiérarchie visuelle claire." },
        { id: "04", label: "Livraison", deliverables: "Prototype final, spécifications et handoff." },
      ],
      metrics: [
        { value: "Clarté", label: "Offre lisible en quelques secondes", color: "#9B1B30" },
        { value: "Fluidité", label: "Tunnel d'achat simplifié", color: "#9B1B30" },
        { value: "Conversion", label: "Objectif central du redesign", color: "#9B1B30" },
      ],
      retro: "Sur un projet e-commerce, chaque décision de design se mesure à une question simple : est-ce que ça aide quelqu'un à acheter plus facilement ? Ce cadre aide à éviter les ornements inutiles et à rester concentré sur ce qui compte vraiment.",
      sections: [
        {
          leftText: "L'offre était difficile à lire rapidement. Hiérarchie de l'information peu claire.",
          rightText: "Trop d'étapes entre la découverte produit et la finalisation de commande.",
        },
        {
          leftText: "Restructuration de l'offre · Tunnel simplifié · Maquettes desktop et mobile.",
        },
      ],
    },
    en: {
      badge: "UX/UI Designer · Shop redesign",
      contextTitle: "A site that had everything to sell — but wasn't selling enough",
      contextBody: "Pennyjuce had an online shop, but the purchase flow lacked clarity: the offer was hard to read at a glance, the checkout steps weren't smooth, and the design didn't showcase the products well enough. The goal of the redesign was straightforward — increase sales by focusing first on what was stopping visitors from buying.",
      issues: [
        { tag: "Issue 1", title: "Unclear offer", desc: "Visitors couldn't quickly understand what they could buy, in what quantities, or at what price. The information hierarchy didn't lead toward purchase." },
        { tag: "Issue 2", title: "Rough checkout flow", desc: "The path from product discovery to completing an order had too many steps and friction points." },
        { tag: "Goal", title: "Streamline to convert", desc: "Simplify the offer, clarify each step, and align the design around one goal: make the purchase as simple and fast as possible.", accent: true },
      ],
      phases: [
        { id: "01", label: "UX audit", deliverables: "Existing purchase flow analysis, friction point identification and benchmark." },
        { id: "02", label: "Flow redesign", deliverables: "Offer restructure, checkout simplification and key wireframes." },
        { id: "03", label: "Design", deliverables: "Desktop and mobile mockups, product showcase and clear visual hierarchy." },
        { id: "04", label: "Delivery", deliverables: "Final prototype, specifications and handoff." },
      ],
      metrics: [
        { value: "Clarity", label: "Offer readable in seconds", color: "#9B1B30" },
        { value: "Smooth", label: "Simplified checkout flow", color: "#9B1B30" },
        { value: "Conversion", label: "Core redesign objective", color: "#9B1B30" },
      ],
      retro: "On an e-commerce project, every design decision comes down to one question: does this help someone buy more easily? That frame keeps you away from unnecessary ornaments and focused on what actually matters.",
      sections: [
        {
          leftText: "The offer was hard to scan quickly. Information hierarchy didn't guide users to purchase.",
          rightText: "Too many steps between product discovery and order completion.",
        },
        {
          leftText: "Offer restructuring · Simplified funnel · Desktop and mobile mockups.",
        },
      ],
    },
  },
  8: {
    fr: {
      badge: "Design Lead · En continu",
      contextTitle: "Une équipe sans système commun",
      contextBody: "Une équipe produit de 6 designers travaillant sur 3 produits différents sans design system partagé. Résultat : composants dupliqués, tokens non synchronisés, documentation inexistante. Tool-case est le kit de composants et la documentation design que j'ai mis en place.",
      issues: [
        { tag: "Problème 1", title: "Composants dupliqués partout", desc: "Chaque designer avait sa propre version du bouton primaire. 6 designers = 6 variantes non cohérentes entre elles." },
        { tag: "Problème 2", title: "Tokens non synchronisés", desc: "Les couleurs et espacements étaient définis localement dans chaque fichier. Une mise à jour de couleur prenait 3 jours au lieu de 3 minutes." },
        { tag: "Problème 3", title: "Documentation absente", desc: "Aucun onboarding pour les nouveaux designers. Chaque sprint commençait par 2h de mise à niveau sur les conventions de l'équipe." },
        { tag: "Objectif", title: "Un système unique, maintenu, documenté", desc: "Kit Figma partagé avec tokens variables, bibliothèque de composants et Storybook pour le handoff dev.", accent: true },
      ],
      phases: [
        { id: "01", label: "Inventaire", deliverables: "Audit 3 produits · Catalogue composants · Identification doublons · Priorisation" },
        { id: "02", label: "Tokenisation", deliverables: "320 tokens · 8 catégories · Variables Figma · Dark mode ready" },
        { id: "03", label: "Build Figma", deliverables: "80+ composants · Variants & properties · Auto-layout · States complets" },
        { id: "04", label: "Documentation", deliverables: "Storybook · Guides d'usage · Changelog · Processus de contribution" },
      ],
      metrics: [
        { value: "80+", label: "Composants Figma", color: "#9B1B30" },
        { value: "320", label: "Design tokens", color: "#9B1B30" },
        { value: "-75 %", label: "Temps d'onboarding designer", color: "#9B1B30" },
      ],
      retro: "Le plus difficile n'était pas le build technique, mais faire adopter le système. J'ai créé un « Figma office hours » hebdomadaire pour répondre aux questions — ça a été le meilleur investissement du projet.",
      sections: [
        {
          leftText: "6 designers · 3 produits · 0 système commun. Mise à jour couleur : 3 jours au lieu de 3 minutes.",
          rightText: "Aucun onboarding · 2h de mise à niveau à chaque sprint.",
        },
        {
          leftText: "80+ composants · 320 tokens · Variables Figma · Dark mode · Storybook.",
        },
      ],
    },
    en: {
      badge: "Design Lead · Ongoing",
      contextTitle: "A team with no shared system",
      contextBody: "A product team of 6 designers working on 3 different products with no shared design system. Result: duplicated components, out-of-sync tokens, no documentation. Tool-case is the component kit and design documentation I put in place.",
      issues: [
        { tag: "Issue 1", title: "Duplicated components everywhere", desc: "Every designer had their own version of the primary button. 6 designers = 6 non-consistent variants." },
        { tag: "Issue 2", title: "Out-of-sync tokens", desc: "Colors and spacing were defined locally in each file. A color update took 3 days instead of 3 minutes." },
        { tag: "Issue 3", title: "No documentation", desc: "No onboarding for new designers. Every sprint started with 2h of catch-up on team conventions." },
        { tag: "Goal", title: "One unified, maintained, documented system", desc: "Shared Figma kit with variable tokens, component library and Storybook for dev handoff.", accent: true },
      ],
      phases: [
        { id: "01", label: "Inventory", deliverables: "3-product audit · Component catalog · Duplicate identification · Prioritization" },
        { id: "02", label: "Tokenization", deliverables: "320 tokens · 8 categories · Figma variables · Dark mode ready" },
        { id: "03", label: "Figma build", deliverables: "80+ components · Variants & properties · Auto-layout · Complete states" },
        { id: "04", label: "Documentation", deliverables: "Storybook · Usage guides · Changelog · Contribution process" },
      ],
      metrics: [
        { value: "80+", label: "Figma components", color: "#9B1B30" },
        { value: "320", label: "Design tokens", color: "#9B1B30" },
        { value: "-75%", label: "Designer onboarding time", color: "#9B1B30" },
      ],
      retro: "The hardest part wasn't the technical build, but getting the system adopted. I created weekly 'Figma office hours' to answer questions — that was the best investment of the project.",
      sections: [
        {
          leftText: "6 designers · 3 products · 0 shared system. Color update: 3 days instead of 3 minutes.",
          rightText: "No onboarding · 2h of catch-up per sprint.",
        },
        {
          leftText: "80+ components · 320 tokens · Figma variables · Dark mode · Storybook.",
        },
      ],
    },
  },
  9: {
    fr: {
      badge: "Product Designer · iOS · 5 mois",
      contextTitle: "4 applications, zéro hub centralisé",
      contextBody: "Les patients atteints de maladies chroniques jonglaient entre 4 applications différentes : carnet de santé, téléconsultation, ordonnances et prise de rendez-vous. L'objectif était de concevoir un hub santé unifié couvrant l'intégralité du parcours patient.",
      issues: [
        { tag: "Problème 1", title: "Données de santé fragmentées", desc: "Résultats d'analyses dans une app, historique ordonnances dans une autre, rendez-vous dans une troisième. Aucune vue d'ensemble pour le patient ou le médecin." },
        { tag: "Problème 2", title: "Téléconsultation isolée", desc: "La consultation vidéo existait mais sans accès à l'historique ni aux ordonnances lors de l'appel. Les médecins demandaient les mêmes informations à chaque fois." },
        { tag: "Problème 3", title: "Ordonnances impossibles à retrouver", desc: "Les ordonnances étaient envoyées par email, perdues dans les boîtes mail ou imprimées puis perdues. Renouvellements manuels systématiques." },
        { tag: "Objectif", title: "Un hub santé unifié", desc: "Une app iOS unique qui centralise dossier médical, téléconsultation, ordonnances et prise de RDV.", accent: true },
      ],
      phases: [
        { id: "01", label: "Recherche patients", deliverables: "Interviews 12 patients chroniques · 4 médecins généralistes · Cartographie expérience actuelle" },
        { id: "02", label: "Architecture", deliverables: "4 zones principales : Santé · Consultation · Ordonnances · RDV · Tab bar iOS" },
        { id: "03", label: "Design iOS HIG", deliverables: "Composants natifs iOS · SF Pro · Touch targets 44pt · States complets · Dark mode" },
        { id: "04", label: "Prototype & tests", deliverables: "Prototype Figma 48 écrans · Tests 8 patients · 3 itérations · Handoff dev" },
      ],
      metrics: [
        { value: "4→1", label: "Apps remplacées", color: "#9B1B30" },
        { value: "92 %", label: "Taux complétion onboarding", color: "#9B1B30" },
        { value: "NPS 71", label: "Score satisfaction", color: "#9B1B30" },
      ],
      retro: "La décision la plus difficile : limiter l'app aux patients chroniques uniquement pour le MVP, même si d'autres profils étaient intéressés. La spécialisation a rendu le produit 10× plus cohérent — et plus facile à tester.",
      sections: [
        {
          leftText: "4 applications distinctes pour un seul parcours patient. Ordonnances perdues par email.",
          rightText: "Consultation vidéo sans accès à l'historique. Renouvellements manuels systématiques.",
        },
        {
          leftText: "48 écrans Figma · 8 patients chroniques testés · 3 itérations · NPS 71.",
        },
      ],
    },
    en: {
      badge: "Product Designer · iOS · 5 months",
      contextTitle: "4 apps, zero centralized hub",
      contextBody: "Chronically ill patients juggled 4 different apps: health record, telemedicine, prescriptions and appointment booking. The goal was to design a unified health hub covering the entire patient journey.",
      issues: [
        { tag: "Issue 1", title: "Fragmented health data", desc: "Test results in one app, prescription history in another, appointments in a third. No overview for the patient or doctor." },
        { tag: "Issue 2", title: "Isolated telemedicine", desc: "Video consultation existed but without access to history or prescriptions during the call. Doctors asked the same questions every time." },
        { tag: "Issue 3", title: "Prescriptions impossible to find", desc: "Prescriptions were sent by email, lost in inboxes or printed then lost. Manual renewals every time." },
        { tag: "Goal", title: "A unified health hub", desc: "A single iOS app centralizing medical record, telemedicine, prescriptions and appointment booking.", accent: true },
      ],
      phases: [
        { id: "01", label: "Patient research", deliverables: "12 chronic patient interviews · 4 GPs · Current experience mapping" },
        { id: "02", label: "Architecture", deliverables: "4 main zones: Health · Consultation · Prescriptions · Appointments · iOS tab bar" },
        { id: "03", label: "iOS HIG design", deliverables: "Native iOS components · SF Pro · 44pt touch targets · Complete states · Dark mode" },
        { id: "04", label: "Prototype & tests", deliverables: "48-screen Figma prototype · 8 patient tests · 3 iterations · Dev handoff" },
      ],
      metrics: [
        { value: "4→1", label: "Apps replaced", color: "#9B1B30" },
        { value: "92%", label: "Onboarding completion rate", color: "#9B1B30" },
        { value: "NPS 71", label: "Satisfaction score", color: "#9B1B30" },
      ],
      retro: "The hardest decision: limiting the app to chronic patients only for the MVP, even though other profiles were interested. The specialization made the product 10× more coherent — and easier to test.",
      sections: [
        {
          leftText: "4 separate apps for a single patient journey. Prescriptions lost over email.",
          rightText: "Video consultation with no access to medical history. Manual renewals every time.",
        },
        {
          leftText: "48 Figma screens · 8 chronic patients tested · 3 iterations · NPS 71.",
        },
      ],
    },
  },
  10: {
    fr: {
      badge: "Product Designer · SaaS B2B · 4 mois",
      contextTitle: "Des PME encore sur Excel pour gérer les plannings",
      contextBody: "Des PME de 50 à 200 employés géraient les plannings sur Excel : erreurs de doublons, conflits de congés non détectés, charge administrative importante. L'objectif était de concevoir un SaaS intuitif qui remplace Excel sans courbe d'apprentissage.",
      issues: [
        { tag: "Problème 1", title: "Excel inadapté à la complexité", desc: "Les fichiers Excel de planning se retrouvaient corrompus, dupliqués, en version multiple. Les conflits n'étaient détectés qu'après coup." },
        { tag: "Problème 2", title: "Validation congés en cascade", desc: "Les demandes de congés transitaient par email → manager → RH → paye. 5 jours minimum avant confirmation. Source de frustration pour tous." },
        { tag: "Problème 3", title: "Zéro visibilité temps réel", desc: "Impossible de savoir qui était disponible à un instant T. Les affectations de projets se faisaient à l'aveugle." },
        { tag: "Objectif", title: "Le SaaS que Excel n'a jamais été", desc: "Planning temps réel, validation congés automatisée, vue équipe et gestion des absences en un seul outil.", accent: true },
      ],
      phases: [
        { id: "01", label: "Recherche", deliverables: "Interviews 10 managers RH · Benchmark Deputy / Factorial / Lucca · Mapping flux validation" },
        { id: "02", label: "Architecture", deliverables: "Flux onboarding · Modèle data équipe-poste-planning · Permissions par rôle" },
        { id: "03", label: "Design system B2B", deliverables: "Composants data-dense · Calendrier hebdo/mensuel · Formulaires RH · États vides" },
        { id: "04", label: "Prototype & tests", deliverables: "Prototype 42 écrans · Tests 6 managers · Itérations · Handoff développeurs" },
      ],
      metrics: [
        { value: "-70 %", label: "Temps de planification", color: "#9B1B30" },
        { value: "0", label: "Conflit détecté trop tard", color: "#9B1B30" },
        { value: "15 min", label: "Onboarding complet", color: "#9B1B30" },
      ],
      retro: "Le tableau de planning dense était un défi d'information design : comment afficher 20 employés sur 7 jours avec toutes leurs contraintes sans surcharger ? La réponse : progressive disclosure — vue compacte par défaut, détail au survol.",
      sections: [
        {
          leftText: "Fichiers Excel corrompus, conflits non détectés, 5 jours minimum pour valider un congé.",
          rightText: "Impossible de savoir qui était disponible à un instant T. Affectations à l'aveugle.",
        },
        {
          leftText: "Temps de planification -70 % · 0 conflit détecté tard · Onboarding 15 min.",
        },
      ],
    },
    en: {
      badge: "Product Designer · B2B SaaS · 4 months",
      contextTitle: "SMBs still using Excel for scheduling",
      contextBody: "SMBs with 50 to 200 employees were managing schedules on Excel: duplicate errors, undetected leave conflicts, heavy admin load. The goal was to design an intuitive SaaS that replaces Excel without a learning curve.",
      issues: [
        { tag: "Issue 1", title: "Excel unfit for complexity", desc: "Scheduling Excel files ended up corrupted, duplicated, in multiple versions. Conflicts were only detected after the fact." },
        { tag: "Issue 2", title: "Cascading leave approval", desc: "Leave requests went by email → manager → HR → payroll. 5 days minimum before confirmation. Source of frustration for everyone." },
        { tag: "Issue 3", title: "Zero real-time visibility", desc: "Impossible to know who was available at any given time. Project assignments were made blind." },
        { tag: "Goal", title: "The SaaS Excel never was", desc: "Real-time scheduling, automated leave approval, team view and absence management in one tool.", accent: true },
      ],
      phases: [
        { id: "01", label: "Research", deliverables: "10 HR manager interviews · Deputy / Factorial / Lucca benchmark · Approval flow mapping" },
        { id: "02", label: "Architecture", deliverables: "Onboarding flow · Team-position-schedule data model · Role-based permissions" },
        { id: "03", label: "B2B design system", deliverables: "Data-dense components · Weekly/monthly calendar · HR forms · Empty states" },
        { id: "04", label: "Prototype & tests", deliverables: "42-screen prototype · 6 manager tests · Iterations · Developer handoff" },
      ],
      metrics: [
        { value: "-70%", label: "Planning time", color: "#9B1B30" },
        { value: "0", label: "Late-detected conflict", color: "#9B1B30" },
        { value: "15 min", label: "Full onboarding", color: "#9B1B30" },
      ],
      retro: "The dense scheduling table was an information design challenge: how to show 20 employees over 7 days with all their constraints without overloading? The answer: progressive disclosure — compact view by default, detail on hover.",
      sections: [
        {
          leftText: "Corrupted Excel files, undetected conflicts, 5+ days minimum to approve leave.",
          rightText: "No way to see who was available at any given time. Blind assignments.",
        },
        {
          leftText: "Planning time -70% · 0 late-detected conflicts · Onboarding in 15 min.",
        },
      ],
    },
  },
};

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
  const desc = TILE_DESCS[tile.id]?.[tLang] ?? tile.desc;
  const tileType = TILE_TYPES[tile.id]?.[tLang];
  const W = 300;
  const left = x + 20 + W > window.innerWidth ? x - W - 12 : x + 16;
  const top  = Math.min(y + 10, window.innerHeight - 230);
  return (
    <div style={{ position: "fixed", left, top, width: W, zIndex: 1000,
      background: "#fff", borderRadius: 20, padding: 16,
      boxShadow: "0 24px 48px rgba(0,0,0,0.18),0 4px 12px rgba(0,0,0,0.08)",
      pointerEvents: "none",
      animation: "hoverCardIn 0.22s cubic-bezier(0.34,1.56,0.64,1) forwards" }}>
      <div style={{ width: "100%", height: 110, borderRadius: 10, overflow: "hidden", marginBottom: 11,
        border: "1px solid rgba(0,0,0,0.06)" }}>
        <TilePoster tile={tile} />
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
        <span style={{ fontFamily: "'Cabinet Grotesk',sans-serif", fontWeight: 700,
          fontSize: 9, letterSpacing: "0.14em", textTransform: "uppercase", color: "#5c5f66" }}>
          {tile.label}
        </span>
        {tileType && (
          <span style={{ fontFamily: "'Cabinet Grotesk',sans-serif", fontWeight: 700,
            fontSize: 9, padding: "2px 7px", borderRadius: 100,
            background: "#F5F7FA", color: "#5c5f66", letterSpacing: "0.02em" }}>
            {tileType}
          </span>
        )}
      </div>
      <p style={{ fontFamily: "'Clash Display','Cabinet Grotesk',sans-serif", fontWeight: 700,
        fontSize: 20, color: "#1A1A1A", margin: "0 0 4px", letterSpacing: "-0.02em" }}>
        {tile.title}
      </p>
      <p style={{ fontFamily: "'Cabinet Grotesk',sans-serif",
        fontSize: 13, color: "#5c5f66", margin: "0 0 12px", lineHeight: 1.4 }}>
        {desc}
      </p>
      <span style={{ display: "inline-block", fontFamily: "'Cabinet Grotesk',sans-serif", fontWeight: 700,
        fontSize: 12, padding: "5px 12px", borderRadius: 100, background: "#f5e642", color: "#1A1A1A" }}>
        {tile.kind === "contact" ? t.hoverContact
          : tile.kind === "project" ? t.hoverProject
          : t.hoverMore}
      </span>
    </div>
  );
}

/* ──────────────────────────────────────────────
   TWEAK MODE  —  enregistre le geste utilisateur
   Activation : Shift + T
   • Roue bloquée pendant le tweak
   • Cliquer n'importe quelle tuile pour la sélectionner
   • Pinch trackpad (Ctrl+scroll) → zoom fantôme
   • Scroll horizontal → rotation fantôme
   • Drag → position → capture spring
────────────────────────────────────────────── */
interface TrajPoint    { nx: number; ny: number; nt: number }
interface SpringCapture {
  stiffness: number; damping: number; initialRotate: number;
  trajectory?: TrajPoint[]; trajectoryDuration?: number;
}

function TweakMode({
  tile,
  tileRect,
  onSave,
  onCancel,
}: {
  tile: Tile;
  tileRect: DOMRect;
  onSave: (c: SpringCapture) => void;
  onCancel: () => void;
}) {
  const GW = tileRect.width;
  const GH = tileRect.height;

  const [phase,       setPhase]       = useState<"ready" | "drag" | "done">("ready");
  const [pos,         setPos]         = useState({ x: tileRect.left + GW / 2, y: tileRect.top + GH / 2 });
  const [ghostScale,  setGhostScale]  = useState(1);
  const [ghostRotate, setGhostRotate] = useState(0);
  const [nearCorner,  setNearCorner]  = useState(false);

  const ptsRef           = useRef<Array<{ x: number; y: number; t: number }>>([]);
  const t0Ref            = useRef(0);
  const captureRef       = useRef<SpringCapture | null>(null);
  const ghostRef         = useRef<HTMLDivElement>(null);
  const prevTouchRef     = useRef<{ dist: number; angle: number } | null>(null);
  const rotateModeRef    = useRef(false);
  const rotStartAngleRef = useRef(0);
  const rotStartValueRef = useRef(0);

  /* Accès stable aux valeurs courantes depuis les handlers pointer */
  const posRef        = useRef(pos);
  const rotateRef     = useRef(ghostRotate);
  const scaleRef      = useRef(ghostScale);
  useEffect(() => { posRef.current = pos; }, [pos]);
  useEffect(() => { rotateRef.current = ghostRotate; }, [ghostRotate]);
  useEffect(() => { scaleRef.current = ghostScale; }, [ghostScale]);

  /* Reset quand la tuile change */
  useEffect(() => {
    setPhase("ready");
    setPos({ x: tileRect.left + GW / 2, y: tileRect.top + GH / 2 });
    setGhostScale(1);
    setGhostRotate(0);
    setNearCorner(false);
    rotateModeRef.current = false;
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tile.id]);

  /* Wheel — pinch (Ctrl+scroll) = zoom, scroll horizontal = rotation */
  useEffect(() => {
    const el = ghostRef.current;
    if (!el) return;
    const handler = (e: WheelEvent) => {
      e.preventDefault();
      if (e.ctrlKey) {
        setGhostScale(s => Math.max(0.3, Math.min(6, s * Math.pow(0.993, e.deltaY))));
      } else if (Math.abs(e.deltaX) > Math.abs(e.deltaY) * 0.5) {
        setGhostRotate(r => r + e.deltaX * 0.35);
      }
    };
    el.addEventListener("wheel", handler, { passive: false });
    return () => el.removeEventListener("wheel", handler);
  }, []);

  /* ── Helpers géométriques ───────────────────────────────── */

  /* Conversion coordonnées client → espace local du fantôme (avant transform) */
  function toLocal(cx: number, cy: number) {
    const rad  = rotateRef.current * Math.PI / 180;
    const cosA = Math.cos(-rad); const sinA = Math.sin(-rad);
    const dx   = (cx - posRef.current.x) / scaleRef.current;
    const dy   = (cy - posRef.current.y) / scaleRef.current;
    return { lx: dx * cosA - dy * sinA, ly: dx * sinA + dy * cosA };
  }

  /* Zone coin : dans les 26px internes de chaque coin */
  function isInCornerZone(cx: number, cy: number) {
    const { lx, ly } = toLocal(cx, cy);
    const m = 26;
    return Math.abs(lx) > GW / 2 - m && Math.abs(ly) > GH / 2 - m;
  }

  /* Positions écran des 4 coins (pour les poignées visuelles) */
  function getCorners() {
    const hw = GW / 2; const hh = GH / 2;
    const r  = ghostRotate * Math.PI / 180;
    const c  = Math.cos(r); const s = Math.sin(r); const sc = ghostScale;
    return ([ [-hw,-hh], [hw,-hh], [hw,hh], [-hw,hh] ] as [number,number][]).map(([lx,ly]) => ({
      x: pos.x + (lx * c - ly * s) * sc,
      y: pos.y + (lx * s + ly * c) * sc,
    }));
  }

  /* ── Curseur rotation (SVG data-URI) ───────────────────── */
  const ROTATE_CURSOR = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='22' height='22' viewBox='0 0 22 22'%3E%3Cpath d='M11 2 A9 9 0 1 1 3.5 17' stroke='%231a1a1a' stroke-width='2.5' fill='none' stroke-linecap='round'/%3E%3Cpath d='M3.5 17 L0 12 L7 12 Z' fill='%231a1a1a'/%3E%3C/svg%3E") 11 11, crosshair`;

  /* ── Handlers pointer ───────────────────────────────────── */
  function onDown(e: React.PointerEvent) {
    if (isInCornerZone(e.clientX, e.clientY)) {
      /* mode rotation */
      rotateModeRef.current = true;
      rotStartAngleRef.current = Math.atan2(e.clientY - posRef.current.y, e.clientX - posRef.current.x) * 180 / Math.PI;
      rotStartValueRef.current = rotateRef.current;
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
      e.stopPropagation();
      return;
    }
    /* mode drag */
    ptsRef.current = [{ x: e.clientX, y: e.clientY, t: 0 }];
    t0Ref.current  = e.timeStamp;
    setPhase("drag");
    setNearCorner(false);
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  }

  function onMove(e: React.PointerEvent) {
    if (rotateModeRef.current) {
      const a = Math.atan2(e.clientY - posRef.current.y, e.clientX - posRef.current.x) * 180 / Math.PI;
      let delta = a - rotStartAngleRef.current;
      /* anti-wrap 180° */
      if (delta >  180) delta -= 360;
      if (delta < -180) delta += 360;
      setGhostRotate(rotStartValueRef.current + delta);
      return;
    }
    /* mise à jour curseur quand idle */
    if (phase !== "drag") {
      setNearCorner(isInCornerZone(e.clientX, e.clientY));
      return;
    }
    const t = e.timeStamp - t0Ref.current;
    ptsRef.current.push({ x: e.clientX, y: e.clientY, t });
    setPos({ x: e.clientX, y: e.clientY });
  }

  function onUp(e: React.PointerEvent) {
    if (rotateModeRef.current) {
      rotateModeRef.current = false;
      setNearCorner(isInCornerZone(e.clientX, e.clientY));
      return;
    }
    if (phase !== "drag") return;
    const pts = ptsRef.current;
    if (pts.length < 2) { setPhase("ready"); return; }

    /* Vélocité de lâcher → paramètres spring */
    const durationMs = pts[pts.length - 1].t;
    const tail = pts.filter(p => p.t > durationMs - 80);
    let vel = 0;
    if (tail.length > 1) {
      const dx = tail[tail.length - 1].x - tail[0].x;
      const dy = tail[tail.length - 1].y - tail[0].y;
      const dt = tail[tail.length - 1].t - tail[0].t || 1;
      vel = Math.sqrt(dx * dx + dy * dy) / dt;
    }
    const stiffness     = Math.round(Math.min(500, Math.max(200, 220 + vel * 800)));
    const damping       = Math.round(Math.min(42,  Math.max(22,  28  + vel * 25)));
    const initialRotate = Math.round(ghostRotate * 10) / 10;

    /* Trajectoire — 22 keyframes normalisés (0→1 sur X, Y et temps) */
    const start = pts[0]; const end = pts[pts.length - 1];
    const dX = end.x - start.x; const dY = end.y - start.y; const dT = end.t || 1;
    const N = Math.min(22, pts.length);
    const sampled: Array<{ x: number; y: number; t: number }> = [pts[0]];
    if (pts.length > N) {
      const step = (pts.length - 1) / (N - 1);
      for (let i = 1; i < N - 1; i++) sampled.push(pts[Math.round(i * step)]);
    } else {
      for (let i = 1; i < pts.length - 1; i++) sampled.push(pts[i]);
    }
    sampled.push(pts[pts.length - 1]);
    const trajectory: TrajPoint[] = sampled.map(p => ({
      nx: Math.abs(dX) > 4 ? (p.x - start.x) / dX : p.t / dT,
      ny: Math.abs(dY) > 4 ? (p.y - start.y) / dY : p.t / dT,
      nt: p.t / dT,
    }));

    captureRef.current = { stiffness, damping, initialRotate, trajectory, trajectoryDuration: dT };
    setPhase("done");
  }

  /* Touch 2 doigts — pinch + rotation (mobile/iPad) */
  function onTouchStart(e: React.TouchEvent) {
    if (e.touches.length === 2) {
      const t1 = e.touches[0]; const t2 = e.touches[1];
      prevTouchRef.current = {
        dist:  Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY),
        angle: Math.atan2(t2.clientY - t1.clientY, t2.clientX - t1.clientX) * 180 / Math.PI,
      };
    }
  }

  function onTouchMove(e: React.TouchEvent) {
    if (e.touches.length === 2 && prevTouchRef.current) {
      e.preventDefault();
      const t1 = e.touches[0]; const t2 = e.touches[1];
      const dist  = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
      const angle = Math.atan2(t2.clientY - t1.clientY, t2.clientX - t1.clientX) * 180 / Math.PI;
      setGhostScale(s => Math.max(0.3, Math.min(6, s * dist / prevTouchRef.current!.dist)));
      setGhostRotate(r => r + angle - prevTouchRef.current!.angle);
      prevTouchRef.current = { dist, angle };
    }
  }

  /* ── Layout cible ───────────────────────────────────────── */
  const FONT = "var(--font-nova-title)";
  const W          = Math.min(window.innerWidth - 32, 1060);
  const targetLeft = Math.max(16, (window.innerWidth - W) / 2);
  const targetTop  = 68;
  const targetW    = Math.min(W, window.innerWidth - 32);
  const targetH    = window.innerHeight - 80;

  const corners = getCorners();
  const activeCursor = phase === "drag" ? "grabbing" : nearCorner ? ROTATE_CURSOR : "grab";

  return (
    <>
      {/* fond */}
      <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 8800, pointerEvents: "none" }} />

      {/* zone cible */}
      <div style={{ position: "fixed", left: targetLeft, top: targetTop, width: targetW, height: targetH, border: "2px dashed rgba(155,27,48,0.5)", borderRadius: 20, zIndex: 8801, pointerEvents: "none", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontFamily: FONT, fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", color: "rgba(155,27,48,0.5)" }}>DÉPOSEZ ICI</span>
      </div>

      {/* fantôme — drag + zoom + rotation souris/trackpad/touch */}
      <div
        ref={ghostRef}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        style={{
          position: "fixed",
          left: pos.x - GW / 2,
          top:  pos.y - GH / 2,
          width: GW, height: GH,
          borderRadius: 6, overflow: "hidden",
          transform: `rotate(${ghostRotate}deg) scale(${ghostScale})`,
          transformOrigin: "center",
          boxShadow: phase === "drag" ? "0 32px 64px rgba(0,0,0,0.55)" : "0 8px 24px rgba(0,0,0,0.3)",
          cursor: activeCursor,
          zIndex: 9000, touchAction: "none", userSelect: "none",
          outline: phase === "ready" ? "2px solid #9B1B30" : "none",
          outlineOffset: 3,
        }}
      >
        <TilePoster tile={tile} />
      </div>

      {/* poignées de rotation aux 4 coins */}
      {phase !== "drag" && corners.map((c, i) => (
        <div key={i} style={{
          position: "fixed",
          left: c.x - 6, top: c.y - 6,
          width: 12, height: 12,
          borderRadius: "50%",
          background: nearCorner ? "#9B1B30" : "rgba(255,255,255,0.9)",
          border: nearCorner ? "2px solid #fff" : "2px solid #9B1B30",
          zIndex: 9050, pointerEvents: "none",
          boxShadow: "0 1px 4px rgba(0,0,0,0.35)",
          transition: "background 0.12s, border-color 0.12s",
        }} />
      ))}

      {/* légende transform en temps réel */}
      {(Math.abs(ghostRotate) > 0.5 || Math.abs(ghostScale - 1) > 0.02) && (
        <div style={{ position: "fixed", bottom: 100, left: "50%", transform: "translateX(-50%)", background: "rgba(26,26,26,0.85)", color: "rgba(255,255,255,0.65)", padding: "5px 14px", borderRadius: 12, zIndex: 9100, pointerEvents: "none", fontFamily: FONT, fontSize: 10, letterSpacing: "0.06em" }}>
          {`SCALE ×${ghostScale.toFixed(2)}  ROT ${ghostRotate.toFixed(1)}°`}
        </div>
      )}

      {/* bandeau instructions */}
      <div style={{ position: "fixed", top: 20, left: "50%", transform: "translateX(-50%)", background: "#1A1A1A", color: "#fff", padding: "10px 22px", borderRadius: 24, zIndex: 9100, pointerEvents: "none", whiteSpace: "nowrap", fontFamily: FONT, fontSize: 11, fontWeight: 700, letterSpacing: "0.06em" }}>
        {phase === "ready" && "DRAG = déplacer · COINS = tourner · Ctrl+scroll = zoom"}
        {phase === "drag"  && "RELÂCHEZ SUR LA ZONE — PINCH / SCROLL ↔ POUR ZOOM / ROTATION"}
        {phase === "done"  && `CAPTURÉ — STF ${captureRef.current?.stiffness} · DMP ${captureRef.current?.damping} · ROT ${captureRef.current?.initialRotate}°`}
      </div>

      {/* boutons */}
      <div style={{ position: "fixed", bottom: 28, left: "50%", transform: "translateX(-50%)", display: "flex", gap: 10, zIndex: 9100 }}>
        {phase !== "drag" && (
          <button onClick={() => { setPhase("ready"); setPos({ x: tileRect.left + GW / 2, y: tileRect.top + GH / 2 }); setGhostScale(1); setGhostRotate(0); setNearCorner(false); }}
            style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.25)", color: "#fff", padding: "9px 18px", borderRadius: 20, cursor: "pointer", fontFamily: FONT, fontSize: 11, fontWeight: 700 }}>
            Réessayer
          </button>
        )}
        {phase !== "drag" && (
          <button onClick={onCancel}
            style={{ background: "transparent", border: "1px solid rgba(255,255,255,0.15)", color: "rgba(255,255,255,0.6)", padding: "9px 18px", borderRadius: 20, cursor: "pointer", fontFamily: FONT, fontSize: 11 }}>
            Annuler (Shift+T)
          </button>
        )}
        {phase === "done" && captureRef.current && (
          <button onClick={() => onSave(captureRef.current!)}
            style={{ background: "#9B1B30", border: "none", color: "#fff", padding: "9px 20px", borderRadius: 20, cursor: "pointer", fontFamily: FONT, fontSize: 11, fontWeight: 700 }}>
            ✓ Utiliser ce mouvement
          </button>
        )}
      </div>
    </>
  );
}

/* ──────────────────────────────────────────────
   PROJECT MODAL  —  tile → modal shared-element
────────────────────────────────────────────── */
function ProjectModal({ tile: initialTile, fromRect, onClose, tiles, springParams }: {
  tile: Tile;
  fromRect: DOMRect;
  onClose: () => void;
  tiles: Tile[];
  springParams: SpringCapture;
}) {
  const { lang } = useLang();
  const tLang = lang === "en" ? "en" : "fr";
  const [currentTile, setCurrentTile] = useState<Tile>(initialTile);
  const content = MODAL_CONTENT[currentTile.id]?.[tLang];
  const metaBlock     = content?.blocks?.find((b): b is Extract<ModalBlock, { type: "meta" }>    => b.type === "meta");
  const metricsBlock  = content?.blocks?.find((b): b is Extract<ModalBlock, { type: "metrics" }> => b.type === "metrics");

  const W         = Math.min(window.innerWidth - 32, 1060);
  const FONT_SANS = "var(--font-nova-title)";
  const FONT_TITLE = "var(--font-nova-title)";

  /* Positions cibles de la modale (px absolus) */
  const modalLeft   = Math.max(16, (window.innerWidth - W) / 2);
  const modalTop    = 68;
  const modalWidth  = Math.min(W, window.innerWidth - 32);
  const modalHeight = window.innerHeight - 80;

  const tileIdx  = tiles.findIndex(t => t.id === currentTile.id);
  const hasPrev  = tileIdx > 0;
  const hasNext  = tileIdx < tiles.length - 1;

  const scrollRef = useRef<HTMLDivElement>(null);
  const [scrollPct, setScrollPct] = useState(0);

  function handleScroll() {
    const el = scrollRef.current;
    if (!el) return;
    const max = el.scrollHeight - el.clientHeight;
    setScrollPct(max > 0 ? el.scrollTop / max : 0);
  }

  function goPrev() {
    if (!hasPrev) return;
    setCurrentTile(tiles[tileIdx - 1]);
    scrollRef.current?.scrollTo({ top: 0 });
    setScrollPct(0);
  }
  function goNext() {
    if (!hasNext) return;
    setCurrentTile(tiles[tileIdx + 1]);
    scrollRef.current?.scrollTo({ top: 0 });
    setScrollPct(0);
  }

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.key === "Escape")     onClose();
      if (e.key === "ArrowLeft")  goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onClose, tileIdx]);

  function renderBlock(block: ModalBlock, i: number) {
    const serif = "var(--font-nova-accent)";
    switch (block.type) {

      case "meta":
        return null; // rendu dans la sidebar

      case "section-header":
        return (
          <h3 key={i} style={{ fontFamily: FONT_TITLE, fontWeight: 700, fontSize: 16, color: "#1A1A1A", letterSpacing: "-0.02em", margin: i === 0 ? "0 0 16px" : "40px 0 16px", lineHeight: 1.2 }}>
            <span style={{ color: "#9B1B30", marginRight: 6 }}>{block.number}.</span>{block.title}
          </h3>
        );

      case "text":
        return (
          <p key={i} style={{ fontFamily: FONT_SANS, fontSize: 14, color: "#3c3f46", lineHeight: 1.82, margin: "0 0 16px" }}>
            {block.body}
          </p>
        );

      case "metrics":
        if (block === metricsBlock) return null; // premier bloc metrics → sidebar uniquement
        return (
          <div key={i} style={{ display: "grid", gridTemplateColumns: `repeat(${Math.min(block.items.length, 3)}, 1fr)`, gap: 10, margin: "24px 0 32px" }}>
            {block.items.map((m, j) => (
              <div key={j} style={{ background: "#F5F7FA", borderRadius: 12, padding: "20px 16px", textAlign: "center", border: "1px solid #e8e9ed" }}>
                <div style={{ fontFamily: FONT_TITLE, fontWeight: 800, fontSize: 32, color: m.color ?? "#9B1B30", lineHeight: 1, marginBottom: 6, letterSpacing: "-0.03em" }}>{m.value}</div>
                <div style={{ fontFamily: FONT_SANS, fontSize: 11, color: "#5c5f66", lineHeight: 1.4 }}>{m.label}</div>
              </div>
            ))}
          </div>
        );

      case "image":
        return (
          <div key={i} style={{ margin: "20px 0 28px" }}>
            <div style={{
              width: "100%", minHeight: 220,
              background: block.imageSrc ? "transparent" : "#F5F7FA",
              borderRadius: 12, overflow: "hidden",
              display: "flex", alignItems: "center", justifyContent: "center",
              border: block.imageSrc ? "none" : "2px dashed #dde0e6",
            }}>
              {block.imageSrc ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={block.imageSrc} alt={block.imageAlt} style={{ width: "100%", height: "auto", display: "block" }} />
              ) : (
                <div style={{ textAlign: "center", padding: "32px 24px" }}>
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#c8ccd4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ margin: "0 auto 10px", display: "block" }}>
                    <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>
                  </svg>
                  <span style={{ fontFamily: serif, fontStyle: "italic", fontSize: 15, color: "#adb1bb" }}>{block.imageAlt}</span>
                </div>
              )}
            </div>
            {block.caption && <p style={{ fontFamily: FONT_SANS, fontSize: 11, color: "#9ca3af", margin: "7px 0 0", letterSpacing: "0.01em" }}>{block.caption}</p>}
          </div>
        );

      case "highlight":
        return (
          <div key={i} style={{ margin: "24px 0 28px", padding: "20px 24px 22px", background: "#faf8f5", borderRadius: 12 }}>
            <span style={{ fontFamily: "var(--font-nova-accent)", fontStyle: "italic", fontSize: 52, lineHeight: 0.6, color: "#9B1B30", display: "block", marginBottom: 10 }}>"</span>
            <p style={{ fontFamily: serif, fontStyle: "italic", fontSize: 21, lineHeight: 1.55, color: "#1A1A1A", margin: 0 }}>{block.text}</p>
          </div>
        );

      case "image-text":
        return (
          <div key={i} style={{ display: "grid", gridTemplateColumns: "1fr 2fr 1fr", gap: 16, alignItems: "flex-start", margin: "20px 0 28px" }}>
            <div>
              {block.leftText && <p style={{ fontFamily: serif, fontStyle: "italic", fontSize: 15, lineHeight: 1.65, color: "#5c5f66", margin: 0 }}>{block.leftText}</p>}
            </div>
            <div>
              <div style={{
                width: "100%", minHeight: 180,
                background: block.imageSrc ? "transparent" : "#F5F7FA",
                borderRadius: 10, overflow: "hidden",
                display: "flex", alignItems: "center", justifyContent: "center",
                border: block.imageSrc ? "none" : "2px dashed #dde0e6",
              }}>
                {block.imageSrc ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={block.imageSrc} alt={block.imageAlt} style={{ width: "100%", height: "auto", display: "block" }} />
                ) : (
                  <span style={{ fontFamily: serif, fontStyle: "italic", fontSize: 15, color: "#adb1bb", padding: "0 12px", textAlign: "center" }}>{block.imageAlt}</span>
                )}
              </div>
            </div>
            <div>
              {block.rightText && <p style={{ fontFamily: serif, fontStyle: "italic", fontSize: 15, lineHeight: 1.65, color: "#5c5f66", margin: 0 }}>{block.rightText}</p>}
            </div>
          </div>
        );

      case "microcopy":
        return (
          <div key={i} style={{ margin: "16px 0 24px" }}>
            <div style={{ background: "#1A1A1A", borderRadius: 10, padding: "18px 20px" }}>
              <p style={{ fontFamily: serif, fontStyle: "italic", fontSize: 19, color: "#F5F7FA", lineHeight: 1.55, margin: 0 }}>{block.text}</p>
            </div>
            <p style={{ fontFamily: FONT_SANS, fontSize: 11, color: "#9ca3af", margin: "6px 0 0", lineHeight: 1.4 }}>
              {block.label}{block.note ? ` — ${block.note}` : ""}
            </p>
          </div>
        );

      default:
        return null;
    }
  }

  function renderContent() {
    const blocks   = content?.blocks;
    const sections = content?.sections ?? [];
    const sidebarMetrics = metricsBlock?.items ?? content?.metrics ?? [];

    const sidebar = (
      <aside style={{ width: 240, flexShrink: 0, position: "sticky", top: 16, alignSelf: "flex-start", borderLeft: "1px solid #f0f0f2", paddingLeft: 24, display: "flex", flexDirection: "column", gap: 0 }}>

        {sidebarMetrics.length > 0 && (
          <div style={{ marginBottom: 24 }}>
            {sidebarMetrics.slice(0, 3).map((m, si) => (
              <div key={si} style={{ paddingBottom: si < 2 ? 14 : 0, marginBottom: si < 2 ? 14 : 0, borderBottom: si < 2 ? "1px solid #f0f0f2" : "none" }}>
                <div style={{ fontFamily: FONT_TITLE, fontWeight: 800, fontSize: 26, color: "#1A1A1A", letterSpacing: "-0.04em", lineHeight: 1 }}>{m.value}</div>
                <div style={{ fontFamily: FONT_SANS, fontSize: 11, color: "#9ca3af", marginTop: 4, lineHeight: 1.3 }}>{m.label}</div>
              </div>
            ))}
          </div>
        )}

        {metaBlock ? (
          <div style={{ paddingTop: 20, borderTop: "1px solid #f0f0f2", marginBottom: 20 }}>
            <p style={{ fontFamily: FONT_SANS, fontSize: 11.5, color: "#3c3f46", lineHeight: 1.7, margin: "0 0 4px" }}>{metaBlock.role}</p>
            <p style={{ fontFamily: FONT_SANS, fontSize: 11, color: "#9ca3af", margin: "0 0 2px" }}>{metaBlock.duration} · {metaBlock.scope}</p>
            <p style={{ fontFamily: FONT_SANS, fontSize: 11, color: "#9ca3af", margin: 0 }}>{metaBlock.tools.join(" · ")}</p>
          </div>
        ) : content?.badge ? (
          <div style={{ paddingTop: 20, borderTop: "1px solid #f0f0f2", marginBottom: 20 }}>
            <p style={{ fontFamily: FONT_SANS, fontSize: 11.5, color: "#3c3f46", lineHeight: 1.7, margin: 0 }}>{content.badge}</p>
          </div>
        ) : null}

        {content?.phases && content.phases.length > 0 && (
          <ol style={{ margin: "0 0 20px", paddingLeft: 15, display: "flex", flexDirection: "column", gap: 4, borderTop: "1px solid #f0f0f2", paddingTop: 20 }}>
            {content.phases.map((p, pi) => (
              <li key={pi} style={{ fontFamily: FONT_SANS, fontSize: 11, color: "#5c5f66", lineHeight: 1.65 }}>{p.label}</li>
            ))}
          </ol>
        )}

        {(content?.liveUrl || content?.repoUrl) && (
          <div style={{ display: "flex", flexDirection: "column", gap: 8, paddingTop: 20, borderTop: "1px solid #f0f0f2" }}>
            {content.liveUrl && (
              <a href={content.liveUrl} target="_blank" rel="noopener noreferrer"
                style={{ display: "block", textAlign: "center", padding: "10px 14px", background: "#1A1A1A", borderRadius: 8, color: "#fff", fontFamily: FONT_SANS, fontWeight: 700, fontSize: 12, textDecoration: "none" }}>
                {lang === "en" ? "View project →" : "Voir le projet →"}
              </a>
            )}
            {content.repoUrl && (
              <a href={content.repoUrl} target="_blank" rel="noopener noreferrer"
                style={{ display: "block", textAlign: "center", padding: "10px 14px", border: "1px solid #e8e9ed", borderRadius: 8, color: "#1A1A1A", fontFamily: FONT_SANS, fontWeight: 700, fontSize: 12, textDecoration: "none" }}>
                GitHub →
              </a>
            )}
          </div>
        )}
      </aside>
    );

    return (
      <div>
        {/* ── Hero ─────────────────────────────────── */}
        <div style={{ position: "relative", height: 240, overflow: "hidden", flexShrink: 0 }}>
          <div style={{ position: "absolute", inset: 0, background: currentTile.coverBg ?? "#1A1A1A", display: "flex", alignItems: "center", justifyContent: "center" }}>
            {currentTile.coverImage ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={currentTile.coverImage} alt={currentTile.title} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
            ) : (
              <div style={{ transform: "scale(1.3)", transformOrigin: "center", width: TW, height: TH, flexShrink: 0 }}>
                <TilePoster tile={currentTile} />
              </div>
            )}
          </div>
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, transparent 25%, rgba(0,0,0,0.72) 100%)" }} />
          <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "0 28px 22px" }}>
            <h1 style={{ fontFamily: FONT_TITLE, fontWeight: 700, fontSize: "clamp(20px, 3vw, 30px)", color: "#fff", letterSpacing: "-0.03em", margin: "0 0 5px", lineHeight: 1.1 }}>
              {currentTile.title}
            </h1>
            {content?.badge && (
              <p style={{ fontFamily: FONT_SANS, fontSize: 12, color: "rgba(255,255,255,0.65)", margin: 0, letterSpacing: "0.01em" }}>
                {content.badge} · {new Date().getFullYear()}
              </p>
            )}
          </div>
        </div>

        {/* ── 2 colonnes : narrative + sidebar ─────── */}
        <div style={{ display: "flex", gap: 32, padding: "24px 28px 72px", alignItems: "flex-start" }}>

          {/* Colonne principale */}
          <div style={{ flex: 1, minWidth: 0 }}>
            {blocks ? (
              blocks.map((block, i) => renderBlock(block, i))
            ) : (
              <>
                {/* 01 — Contexte */}
                {content?.contextTitle && (
                  <h3 style={{ fontFamily: FONT_TITLE, fontWeight: 700, fontSize: 16, color: "#1A1A1A", letterSpacing: "-0.02em", margin: "0 0 16px", lineHeight: 1.2 }}>
                    <span style={{ color: "#9B1B30", marginRight: 6 }}>01.</span>{content.contextTitle}
                  </h3>
                )}
                {content?.contextBody && (
                  <p style={{ fontFamily: FONT_SANS, fontSize: 14, color: "#3c3f46", lineHeight: 1.75, margin: "0 0 36px" }}>{content.contextBody}</p>
                )}

                {/* 02 — Défis */}
                {content?.issues && content.issues.length > 0 && (
                  <>
                    <h3 style={{ fontFamily: FONT_TITLE, fontWeight: 700, fontSize: 16, color: "#1A1A1A", letterSpacing: "-0.02em", margin: "0 0 16px", lineHeight: 1.2 }}>
                      <span style={{ color: "#9B1B30", marginRight: 6 }}>02.</span>
                      {lang === "en" ? "Challenges" : "Défis"}
                    </h3>
                    <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 36 }}>
                      {content.issues.map((issue, ii) => (
                        <div key={ii} style={{ padding: "16px 20px", background: issue.accent ? "#1A1A1A" : "#F5F7FA", borderRadius: 10, border: issue.accent ? "none" : "1px solid #e8e9ed" }}>
                          {issue.tag && <p style={{ fontFamily: FONT_SANS, fontWeight: 700, fontSize: 10, color: issue.accent ? "#9B1B30" : "#9ca3af", letterSpacing: "0.06em", margin: "0 0 5px" }}>{issue.tag}</p>}
                          <p style={{ fontFamily: FONT_TITLE, fontWeight: 700, fontSize: 14, color: issue.accent ? "#fff" : "#1A1A1A", margin: "0 0 5px", lineHeight: 1.3 }}>{issue.title}</p>
                          <p style={{ fontFamily: FONT_SANS, fontSize: 13, color: issue.accent ? "rgba(255,255,255,0.72)" : "#5c5f66", margin: 0, lineHeight: 1.6 }}>{issue.desc}</p>
                        </div>
                      ))}
                    </div>
                  </>
                )}

                {/* 03 — Processus */}
                {content?.phases && content.phases.length > 0 && (
                  <>
                    <h3 style={{ fontFamily: FONT_TITLE, fontWeight: 700, fontSize: 16, color: "#1A1A1A", letterSpacing: "-0.02em", margin: "0 0 16px", lineHeight: 1.2 }}>
                      <span style={{ color: "#9B1B30", marginRight: 6 }}>03.</span>
                      {lang === "en" ? "Process" : "Processus"}
                    </h3>
                    <div style={{ display: "flex", flexDirection: "column", marginBottom: 36 }}>
                      {content.phases.map((phase, pi) => (
                        <div key={pi} style={{ display: "flex", gap: 16, padding: "13px 0", borderBottom: "1px solid #f0f0f2" }}>
                          <span style={{ fontFamily: FONT_TITLE, fontWeight: 800, fontSize: 11, color: "#9B1B30", letterSpacing: "0.04em", flexShrink: 0, marginTop: 2, minWidth: 20 }}>{phase.id}</span>
                          <div>
                            <p style={{ fontFamily: FONT_TITLE, fontWeight: 700, fontSize: 13, color: "#1A1A1A", margin: "0 0 3px" }}>{phase.label}</p>
                            <p style={{ fontFamily: FONT_SANS, fontSize: 12, color: "#5c5f66", margin: 0, lineHeight: 1.6 }}>{phase.deliverables}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                )}

                {/* 04 — Rétrospective */}
                {content?.retro && (
                  <>
                    <h3 style={{ fontFamily: FONT_TITLE, fontWeight: 700, fontSize: 16, color: "#1A1A1A", letterSpacing: "-0.02em", margin: "0 0 16px", lineHeight: 1.2 }}>
                      <span style={{ color: "#9B1B30", marginRight: 6 }}>04.</span>
                      {lang === "en" ? "Retrospective" : "Rétrospective"}
                    </h3>
                    <div style={{ margin: "0 0 28px", padding: "20px 24px 22px", background: "#faf8f5", borderRadius: 12 }}>
                      <span style={{ fontFamily: "var(--font-nova-accent)", fontStyle: "italic", fontSize: 48, lineHeight: 0.6, color: "#9B1B30", display: "block", marginBottom: 10 }}>"</span>
                      <p style={{ fontFamily: "var(--font-nova-accent)", fontStyle: "italic", fontSize: 18, lineHeight: 1.55, color: "#1A1A1A", margin: 0 }}>{content.retro}</p>
                    </div>
                  </>
                )}
              </>
            )}
          </div>

          {/* Sidebar sticky droite */}
          {sidebar}
        </div>
      </div>
    );
  }

  /* ── Animation modale : keyframes si trajectoire capturée, sinon spring ── */
  const traj      = springParams.trajectory;
  const hasTraj   = !!(traj && traj.length >= 3);
  const animDurS  = hasTraj
    ? Math.max(0.3, Math.min(0.8, (springParams.trajectoryDuration ?? 500) / 1000))
    : 0;
  /* Toutes les propriétés suivent le même timing nt → morph cohérent */
  const trajTimes  = hasTraj ? traj!.map(p => p.nt) : undefined;
  const leftKeys   = hasTraj ? traj!.map(p => fromRect.left   + p.nx * (modalLeft   - fromRect.left))  : modalLeft;
  const topKeys    = hasTraj ? traj!.map(p => fromRect.top    + p.ny * (modalTop    - fromRect.top))   : modalTop;
  const widthKeys  = hasTraj ? traj!.map(p => fromRect.width  + p.nt * (modalWidth  - fromRect.width)) : modalWidth;
  const heightKeys = hasTraj ? traj!.map(p => fromRect.height + p.nt * (modalHeight - fromRect.height)): modalHeight;
  const radKeys    = hasTraj ? traj!.map(p => 6 + p.nt * 14)                                           : 20;
  const rotKeys    = hasTraj ? traj!.map(p => springParams.initialRotate * (1 - p.nt))                 : 0;
  const modalTransition = hasTraj
    ? ({ duration: animDurS, times: trajTimes, ease: "linear" as const })
    : ({ type: "spring", stiffness: springParams.stiffness, damping: springParams.damping } as const);

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 3000 }}>
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.3, ease: "easeIn" } }}
        transition={{ duration: 0.18, ease: "easeOut" }}
        style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", backdropFilter: "blur(6px)", WebkitBackdropFilter: "blur(6px)" }}
        onClick={onClose}
      />

      {/* Modal card — morphe depuis la position exacte de la tuile */}
      <motion.div
        initial={{ left: fromRect.left, top: fromRect.top, width: fromRect.width, height: fromRect.height, borderRadius: 6, rotate: springParams.initialRotate }}
        animate={{ left: leftKeys, top: topKeys, width: widthKeys, height: heightKeys, borderRadius: radKeys, rotate: rotKeys }}
        exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.18, ease: "easeIn" } }}
        transition={modalTransition}
        style={{ position: "fixed", zIndex: 3100, background: "#fff", display: "flex", flexDirection: "column", overflow: "hidden", boxShadow: "0 48px 100px rgba(0,0,0,0.3), 0 12px 32px rgba(0,0,0,0.1)" }}
        onClick={e => e.stopPropagation()}
      >
          {/* ── modal-header ──────────────────────────── */}
          <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 20px", height: 50, flexShrink: 0, background: "#fff", borderBottom: "1px solid #f0f0f2", zIndex: 2 }}>

            {/* header-left : badge + titre */}
            <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 0, overflow: "hidden" }}>
              {content?.badge && (
                <span style={{ fontFamily: FONT_SANS, fontWeight: 600, fontSize: 10, letterSpacing: "0.04em", color: "#5c5f66", background: "#f0f0f2", borderRadius: 20, padding: "3px 10px", whiteSpace: "nowrap", flexShrink: 0 }}>
                  {content.badge}
                </span>
              )}
              <span style={{ fontFamily: FONT_TITLE, fontWeight: 700, fontSize: 14, color: "#1A1A1A", letterSpacing: "-0.02em", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                {currentTile.title}
              </span>
            </div>

            {/* header-actions : ← Prev · Next → · × ESC */}
            <div style={{ display: "flex", alignItems: "center", gap: 6, flexShrink: 0 }}>
              <button onClick={goPrev} disabled={!hasPrev} title={lang === "en" ? "Previous" : "Précédent"}
                style={{ display: "flex", alignItems: "center", gap: 5, fontFamily: FONT_SANS, fontWeight: 700, fontSize: 11, color: hasPrev ? "#1A1A1A" : "#c8ccd4", background: "none", border: "1px solid " + (hasPrev ? "#e8e9ed" : "transparent"), borderRadius: 20, padding: "5px 12px", cursor: hasPrev ? "pointer" : "default" }}>
                <svg width="11" height="11" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><polyline points="9,2 4,7 9,12"/></svg>
                Prev
              </button>
              <button onClick={goNext} disabled={!hasNext} title={lang === "en" ? "Next" : "Suivant"}
                style={{ display: "flex", alignItems: "center", gap: 5, fontFamily: FONT_SANS, fontWeight: 700, fontSize: 11, color: hasNext ? "#1A1A1A" : "#c8ccd4", background: "none", border: "1px solid " + (hasNext ? "#e8e9ed" : "transparent"), borderRadius: 20, padding: "5px 12px", cursor: hasNext ? "pointer" : "default" }}>
                Next
                <svg width="11" height="11" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><polyline points="5,2 10,7 5,12"/></svg>
              </button>
              <div style={{ width: 1, height: 18, background: "#e8e9ed" }} />
              <button onClick={onClose} title="ESC"
                style={{ display: "flex", alignItems: "center", gap: 7, fontFamily: FONT_SANS, fontWeight: 700, fontSize: 11, color: "#1A1A1A", background: "#F5F7FA", border: "1px solid #e8e9ed", borderRadius: 20, padding: "5px 14px", cursor: "pointer" }}>
                <svg width="9" height="9" viewBox="0 0 9 9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="1" y1="1" x2="8" y2="8"/><line x1="8" y1="1" x2="1" y2="8"/></svg>
                ESC
              </button>
            </div>

            {/* scroll-progress-bar — bas du header */}
            <div style={{ position: "absolute", bottom: 0, left: 0, height: 2, background: "#9B1B30", width: `${scrollPct * 100}%`, transition: "width 0.1s linear", zIndex: 3 }} />
          </div>

          {/* ── modal-body (scrollable) ───────────────── */}
          <div ref={scrollRef} className="modal-scroll" onScroll={handleScroll}
            style={{ flex: 1, minHeight: 0, overflowY: "auto", overflowX: "hidden", overscrollBehavior: "contain" }}>
            {renderContent()}
          </div>
      </motion.div>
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

  /* modal */
  const frozenRef       = useRef(false);
  const [activeModal, setActiveModal] = useState<{ tile: Tile; fromRect: DOMRect } | null>(null);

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
  const [slideOut,      setSlideOut]      = useState(false);
  const [hiddenTileId,  setHiddenTileId]  = useState<number | null>(null);
  const [tweakOpen,     setTweakOpen]     = useState(false);
  const [tweakTile,     setTweakTile]     = useState<Tile | null>(null);
  const [tweakRect,     setTweakRect]     = useState<DOMRect | null>(null);
  const [springParams,  setSpringParams]  = useState<SpringCapture>({ stiffness: 350, damping: 30, initialRotate: 0 });
  const pendingRouteRef = useRef<string | null>(null);

  /* slide-out → navigate */
  useEffect(() => {
    if (!slideOut || !pendingRouteRef.current) return;
    const timer = setTimeout(() => router.push(pendingRouteRef.current!), 440);
    return () => clearTimeout(timer);
  }, [slideOut, router]);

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
      /* stop completely while modal is open — restarted by onExitComplete */
      if (frozenRef.current) return;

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

  /* wheel — spin the ring */
  useEffect(() => {
    const h = (e: WheelEvent) => {
      if (frozenRef.current) return;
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
    if (frozenRef.current) return;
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
      if (activeModal) return;
      if (e.shiftKey && e.key === "T") {
        const ft     = TILES[frontIdx] ?? TILES[0];
        const idx    = TILES.findIndex(t => t.id === ft.id);
        const slotEl = slotRefs.current[idx];
        if (slotEl) setTweakRect(slotEl.getBoundingClientRect());
        setTweakOpen(v => !v);
        return;
      }
      if (e.key === "ArrowUp")   { angleRef.current -= APER; e.preventDefault(); }
      if (e.key === "ArrowDown") { angleRef.current += APER; e.preventDefault(); }
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [activeModal, frontIdx]);

  /* Freeze / unfreeze roue selon tweakOpen */
  useEffect(() => {
    if (tweakOpen) {
      frozenRef.current = true;
      speedRef.current  = 0;
    } else if (!activeModal) {
      frozenRef.current   = false;
      speedRef.current    = 7;
      lastTimeRef.current = 0;
      if (tickRef.current) rafRef.current = requestAnimationFrame(tickRef.current);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tweakOpen]);

  function openModal(tile: Tile) {
    const idx    = TILES.findIndex(t => t.id === tile.id);
    const slotEl = slotRefs.current[idx];
    if (!slotEl) return;
    const rect = slotEl.getBoundingClientRect();
    frozenRef.current     = true;
    speedRef.current      = 0;
    isHoverRef.current    = false;
    hoveredIdRef.current  = null;
    document.body.style.overflow = "hidden";
    setHoveredTile(null);
    setHiddenTileId(tile.id);
    setActiveModal({ tile, fromRect: rect });
  }

  function handleModalClose() {
    setActiveModal(null);
  }

  function handleTileClick(tile: Tile) {
    if (dragDistRef.current > 5) return;
    if (tweakOpen) {
      /* En tweak mode : sélectionner la tuile comme fantôme */
      const idx = TILES.findIndex(t => t.id === tile.id);
      const el  = slotRefs.current[idx];
      if (el) { setTweakRect(el.getBoundingClientRect()); setTweakTile(tile); }
      return;
    }
    openModal(tile);
  }

  const frontTile = TILES[frontIdx] ?? TILES[0];
  const mobile    = isMobile;
  const tiltXform = mobile
    ? `scale(${scale}) rotateZ(-6deg) rotateY(20deg)`
    : `scale(${scale}) rotateZ(-10deg) rotateY(32deg)`;

  return (
    <div
      style={{
        position: "fixed", inset: 0, overflow: "hidden",
        background: "radial-gradient(ellipse at 50% 46%,#fbfbfc 25%,#F5F7FA 65%,#e6e8ec 100%)",
        userSelect: "none",
        touchAction: activeModal ? "auto" : "none",
        opacity: slideOut ? 0 : 1,
        transition: slideOut ? "opacity 0.15s ease-in" : "none",
        willChange: "transform, opacity",
      }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
    >
      {/* ── FROSTED GLASS OVAL — behind the wheel ── */}
      <div style={{
        position: "absolute",
        left: "50%", top: mobile ? "53%" : "50%",
        transform: "translate(-50%, -50%)",
        width: TW + 32,
        height: TH * 3.2,
        borderRadius: "50%",
        backdropFilter: "blur(20px) brightness(1.03) saturate(1.1)",
        WebkitBackdropFilter: "blur(20px) brightness(1.03) saturate(1.1)",
        background: "rgba(255,255,255,0.22)",
        border: "1px solid rgba(255,255,255,0.55)",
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
                  outline: hoveredTile?.id === tile.id ? "3px solid #1A1A1A" : "none",
                  outlineOffset: 2,
                  willChange: "filter",
                  opacity: hiddenTileId === tile.id ? 0 : 1,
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
            <span style={{ fontFamily: "'Cabinet Grotesk',sans-serif", fontWeight: 700,
              fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase", color: "#5c5f66" }}>
              {t.openFor}
            </span>
          </div>
          <h1 style={{ fontFamily: "'Clash Display','Cabinet Grotesk',sans-serif",
            fontWeight: 600, lineHeight: 0.98, letterSpacing: "-0.04em",
            fontSize: "clamp(34px,3.5vw,58px)", color: "#1A1A1A", margin: "0 0 14px" }}>
            {t.h1}<br />
            {t.h2}{" "}
            <span style={{ fontFamily: "var(--font-nova-accent)", fontStyle: "italic",
              color: "#FF2A00", fontWeight: 400, fontSize: "0.95em" }}>
              vibe coder
            </span>
            {" "}{t.h3}<br />
            {t.h4}<br />
            {t.h5}
          </h1>
          <p style={{ fontFamily: "'Cabinet Grotesk',sans-serif", fontSize: 13,
            color: "#5c5f66", lineHeight: 1.6, margin: "0 0 14px", maxWidth: 360 }}>
            {t.subtext}
          </p>
          <p style={{ fontFamily: "'Cabinet Grotesk',sans-serif", fontWeight: 700,
            fontSize: 11, letterSpacing: "0.08em", color: "#5c5f66" }}>
            {t.stats}
          </p>
        </div>
      )}

      {/* ── BOTTOM RIGHT — NOW PASSING ── */}
      {!mobile && (
        <div style={{ position: "absolute", bottom: 42, right: 32, width: 220,
          textAlign: "right", zIndex: 20, animation: "frameUp 0.7s 1.1s both" }}>
          <p style={{ fontFamily: "'Cabinet Grotesk',sans-serif", fontWeight: 700,
            fontSize: 9, letterSpacing: "0.18em", textTransform: "uppercase", color: "#5c5f66",
            margin: "0 0 4px" }}>
            {t.nowPassing}
          </p>
          <div style={{ display: "flex", alignItems: "baseline", justifyContent: "flex-end",
            gap: 2, marginBottom: 8 }}>
            <span style={{ fontFamily: "'Clash Display',sans-serif", fontWeight: 700,
              fontSize: "clamp(64px,7vw,112px)", color: "#1A1A1A", lineHeight: 1,
              letterSpacing: "-0.06em" }}>
              {String(frontIdx + 1).padStart(2, "0")}
            </span>
            <span style={{ fontFamily: "'Cabinet Grotesk',sans-serif", fontWeight: 700,
              fontSize: 16, color: "#5c5f66" }}>/{N}</span>
          </div>
          <button
            onClick={() => openModal(frontTile)}
            style={{ background: "none", border: "none", cursor: "pointer",
              textAlign: "right", padding: 0, display: "block", width: "100%" }}>
            <span style={{ fontFamily: "'Clash Display','Cabinet Grotesk',sans-serif", fontWeight: 700,
              fontSize: 16, color: "#1A1A1A", letterSpacing: "-0.02em" }}>
              {frontTile.title} ↗
            </span>
            <br />
            <span style={{ fontFamily: "'Cabinet Grotesk',sans-serif", fontSize: 12, color: "#5c5f66" }}>
              {td(frontTile.id) || frontTile.desc}
            </span>
          </button>
        </div>
      )}

      {/* ── MOBILE top title ── */}
      {mobile && (
        <div style={{ position: "absolute", top: 60, left: 20, right: 20, zIndex: 20 }}>
          <h1 style={{ fontFamily: "'Clash Display',sans-serif", fontWeight: 600,
            fontSize: "clamp(28px,8.4vw,36px)", letterSpacing: "-0.04em", lineHeight: 1,
            color: "#1A1A1A", margin: "0 0 4px" }}>
            {t.mobileTitle}
          </h1>
          <p style={{ fontFamily: "var(--font-nova-accent)", fontStyle: "italic",
            fontSize: 15, color: "#FF2A00", margin: 0 }}>vibe coder</p>
        </div>
      )}

      {/* ── MOBILE counter bottom ── */}
      {mobile && (
        <div style={{ position: "absolute", bottom: 40, left: 0, right: 0,
          textAlign: "center", zIndex: 20 }}>
          <div style={{ display: "flex", alignItems: "baseline", justifyContent: "center", gap: 2 }}>
            <span style={{ fontFamily: "'Clash Display',sans-serif", fontWeight: 700,
              fontSize: 48, color: "#1A1A1A", letterSpacing: "-0.06em" }}>
              {String(frontIdx + 1).padStart(2, "0")}
            </span>
            <span style={{ fontFamily: "'Cabinet Grotesk',sans-serif", fontWeight: 700,
              fontSize: 14, color: "#5c5f66" }}>/{N}</span>
          </div>
          <p style={{ fontFamily: "'Clash Display',sans-serif", fontWeight: 700,
            fontSize: 14, color: "#1A1A1A", margin: "2px 0 0", letterSpacing: "-0.01em" }}>
            {frontTile.title}
          </p>
        </div>
      )}

      {/* ── FOOTER ── */}
      <footer style={{
        position: "absolute", bottom: 0, left: 0, right: 0, height: 32,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "0 28px", zIndex: 20,
        fontFamily: "'Cabinet Grotesk',sans-serif", fontWeight: 700,
        fontSize: 9, letterSpacing: "0.12em", textTransform: "uppercase", color: "#5c5f66",
        animation: "frameUp 0.6s 1.2s both",
      }}>
        <span>© 2026 ANNA</span>
        <span>CURATED BY ANNA</span>
      </footer>

      {/* ── HOVER CARD ── */}
      {hoveredTile && !mobile && !activeModal && (
        <HoverCard tile={hoveredTile} x={mousePos.x} y={mousePos.y} />
      )}

      {/* ── TWEAK MODE — Shift+T ── */}
      {tweakOpen && tweakRect && (
        <TweakMode
          tile={tweakTile ?? frontTile}
          tileRect={tweakRect}
          onSave={(capture) => { setSpringParams(capture); setTweakOpen(false); setTweakTile(null); }}
          onCancel={() => { setTweakOpen(false); setTweakTile(null); }}
        />
      )}

      {/* ── PROJECT MODAL (morphic) ── */}
      <AnimatePresence onExitComplete={() => {
        setHiddenTileId(null);
        frozenRef.current   = false;
        speedRef.current    = 7;
        lastTimeRef.current = 0;
        if (tickRef.current) rafRef.current = requestAnimationFrame(tickRef.current);
      }}>
        {activeModal && (
          <ProjectModal
            key={activeModal.tile.id}
            tile={activeModal.tile}
            fromRect={activeModal.fromRect}
            onClose={handleModalClose}
            tiles={TILES}
            springParams={springParams}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
