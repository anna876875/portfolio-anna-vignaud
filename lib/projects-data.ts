/* ─── Shared types & data for project tiles and case-study pages ─── */

export type PosterKind = "sticker" | "bignum" | "ticket" | "skills" | "brand";
export type TileKind   = "project" | "about" | "num" | "skill" | "contact" | "editorial";

export interface Tile {
  id: number;
  slug: string;
  kind: TileKind;
  label: string;
  title: string;
  desc: string;
  href: string | null;
  design?: string;
  coverImage?: string;
  coverBg?: string;
  heroMockup?: boolean;
  poster?: PosterKind;
  bg?: string;
  fg?: string;
  word?: string;
  num?: string;
}

/* ── Tile constants (ribbon geometry) ───────────────────────────── */
export const TW = 300;
export const TH = 148;

/* ── Metadata ──────────────────────────────────────────────────── */
export const TILE_TYPES: Record<number, { fr: string; en: string }> = {
  1:  { fr: "Refonte tunnel d'achat · UX conversion",    en: "Checkout funnel redesign · UX conversion" },
  2:  { fr: "Logiciel conformité LCB-FT",                en: "LCB-FT compliance software"           },
  3:  { fr: "Refonte back-office PSP",                   en: "PSP back-office redesign"             },
  4:  { fr: "Calendrier connecté · Vibe Coding",         en: "Connected calendar · Vibe Coding"     },
  5:  { fr: "Audit accessibilité RGAA · WCAG AA",        en: "RGAA accessibility audit · WCAG AA"   },
  6:  { fr: "Architecture de l'information · Site institutionnel", en: "Information Architecture · Institutional website" },
  7:  { fr: "E-commerce dual-funnel · B2B & B2C",         en: "Dual-funnel e-commerce · B2B & B2C"   },
  8:  { fr: "Design system & boîte à outils",            en: "Design system & toolkit"              },
  9:  { fr: "App mobile santé & suivi médical",          en: "Health & medical tracking mobile app" },
  10: { fr: "SaaS gestion de planning & équipes",        en: "Team scheduling SaaS"                 },
  11: { fr: "App santé · Suivi patient · Mobile + Web",  en: "Health app · Patient tracking · Mobile + Web" },
};

export const TILE_DESCS: Record<number, { fr: string; en: string }> = {
  1:  { fr: "Tunnel d'achat de 5 étapes → 2 étapes de saisie · Concept personnel", en: "Checkout funnel from 5 steps → 2 input steps · Personal concept" },
  2:  { fr: "Remplacement logiciel NOTO — conformité",   en: "NOTO software replacement — compliance" },
  3:  { fr: "Dashboard SUS 51 → 84 · PSP multi-marchés", en: "Dashboard SUS 51 → 84 · multi-merchant PSP" },
  4:  { fr: "Calendrier connecté avec groupes et fil de discussion — Vibe Coding", en: "Connected calendar with groups and chat thread — Vibe Coding" },
  5:  { fr: "Audit RGAA 4.1 · Score 94/100 · WCAG AA",  en: "RGAA 4.1 audit · Score 94/100 · WCAG AA" },
  6:  { fr: "Découplage ENT / site vitrine · Arborescence repensée pour convertir les futurs inscrits", en: "LMS / marketing site decoupling · Sitemap rebuilt around enrollment conversion" },
  7:  { fr: "Architecture dual-funnel · Boutique jus bio B2B/B2C", en: "Dual-funnel architecture · B2B/B2C organic juice shop" },
  8:  { fr: "Kit composants + documentation design",     en: "Component kit + design documentation"  },
  9:  { fr: "Suivi santé, téléconsultation & ordonnances", en: "Health tracking, telemedicine & prescriptions" },
  10: { fr: "Gestion d'équipes, congés et plannings",    en: "Team, leave & schedule management"     },
  11: { fr: "App kiné – suivi patient, séances guidées, alertes praticien", en: "Physio app – patient tracking, guided sessions, practitioner alerts" },
};


export const PROJECT_TILES: Tile[] = [
  { id:1,  slug:"e-commerce",  kind:"project", label:"PROJECT 01", title:"Lisière",     desc:"Refonte du tunnel d'achat — panier, livraison, paiement", href:null, coverImage:"/thumbnails/ecommerce.png",  coverBg:"#7C8983" },
  { id:2,  slug:"lcb-ft",      kind:"project", label:"PROJECT 02", title:"LCB-FT",      desc:"Remplacement logiciel NOTO — conformité",  href:null, design:"lcbft", coverImage:"/projects/lcb-ft/dashboard.png", heroMockup: true },
  { id:3,  slug:"paynow",      kind:"project", label:"PROJECT 03", title:"PayNow",      desc:"Dashboard SUS 51 → 84",                    href:null, design:"paynow", coverImage:"/paynow-screens/dashboard.png", heroMockup: true },
  { id:4,  slug:"calendrier",  kind:"project", label:"PROJECT 04", title:"Calendrier",  desc:"Calendrier connecté · groupes + discussion · Vibe Coding", href:null, coverImage:"/thumbnails/calendrier.png", coverBg:"#1E1E1E" },
  { id:5,  slug:"rgaa",        kind:"project", label:"PROJECT 05", title:"RGAA",        desc:"Audit RGAA 4.1 · Score 94/100",            href:null, design:"rgaa"    },
  { id:6,  slug:"don-bosco",   kind:"project", label:"PROJECT 06", title:"Don Bosco",   desc:"Refonte et nouvelle arborescence — Lycée Don Bosco Marseille", href:null, coverImage:"/thumbnails/donbosco.svg",   coverBg:"#DFBEF4" },
  { id:7,  slug:"pennyjuice",  kind:"project", label:"PROJECT 07", title:"PennyJuice",  desc:"E-commerce dual-funnel · B2B & B2C",      href:null, coverImage:"/projects/pennyjuice/cover-famille.png", coverBg:"#FFF8F0", heroMockup: true },
  { id:8,  slug:"tool-case",   kind:"project", label:"PROJECT 08", title:"Tool-case",   desc:"Kit composants + documentation design",    href:null, design:"toolcase" },
  { id:9,  slug:"medical-app", kind:"project", label:"PROJECT 09", title:"Medical app", desc:"Suivi santé & téléconsultation",           href:null, design:"medical"  },
  { id:10, slug:"planning",    kind:"project", label:"PROJECT 10", title:"Planning",    desc:"Gestion d'équipes, congés et plannings",   href:null, design:"planning" },
  { id:11, slug:"kineo",      kind:"project", label:"PROJECT 11", title:"Kineo",       desc:"App kiné – suivi patient, séances guidées, alertes praticien", href:null, coverImage:"/projects/kineo/01-dashboard-praticien.png", coverBg:"#1A1A1A" },
];


/* ── Content types ─────────────────────────────────────────────── */
export type ProjectIssue  = { tag: string; title: string; desc: string; accent?: boolean };
export type ProjectPhase  = { id: string; label: string; deliverables: string };
export type ProjectMetric = { value: string; label: string; color?: string };

export type GalleryItemImage  = { type: "image";  src?: string; alt?: string; width?: string; caption?: string };
export type GalleryItemPostit = { type: "postit"; text: string; bg?: string; textColor?: string; size?: "sm" | "md" | "lg"; arrow?: "none" | "right" | "left" | "down" | "up"; rotation?: number };
export type GalleryItem       = GalleryItemImage | GalleryItemPostit;

export interface ModalSection {
  imageSrc?: string;
  imageAlt?: string;
  leftText?: string;
  rightText?: string;
}

export type ModalBlock =
  | { type: "meta"; status: string; role: string; scope: string; duration: string; tools: string[]; targets?: string; deliverables?: string; note?: string }
  | { type: "section-header"; number: string; title: string }
  | { type: "subheader"; title: string }
  | { type: "text"; body: string }
  | { type: "metrics"; items: Array<{ value: string; label: string; color?: string }> }
  | { type: "image"; imageSrc?: string; imageAlt: string; caption?: string }
  | { type: "highlight"; text: string }
  | { type: "image-text"; imageSrc?: string; imageAlt: string; leftText?: string; rightText?: string }
  | { type: "microcopy"; label: string; text: string; note?: string }
  | { type: "persona-cards"; left: { title: string; body: string }; right: { title: string; body: string } }
  | { type: "images-pair"; left: { src?: string; alt: string }; right: { src?: string; alt: string }; caption?: string }
  | { type: "funnel-diagram"; entry: string; entryDesc: string; leftLabel: string; leftSteps: Array<{ title: string; desc: string }>; rightLabel: string; rightSteps: Array<{ title: string; desc: string }>; commonTitle: string; commonDesc: string }
  | { type: "color-swatches"; items: Array<{ label: string; ratio: string; bg: string; fg: string }>; note?: string }
  | { type: "split"; title: string; body: string; cards?: Array<{ title: string; body: string; color?: "pink" | "green" }> }
  | { type: "showcase"; bg: string; images: Array<{ src?: string; alt: string }>; captionLabel?: string; caption?: string }
  | { type: "process-timeline"; steps: Array<{ label: string; description: string; images?: Array<{ src?: string; alt: string }> }> }
  | { type: "callout"; label: string; text: string }
  | { type: "case-hero"; challenge: string; cta1?: string; cta2?: string; desktopSrc?: string; desktopAlt: string; mobileSrc?: string; mobileAlt?: string; tag?: string }
  | { type: "case-summary"; problem: string; answer: string; result: string; targets: Array<{ label: string; desc: string }>; constraints: string[] }
  | { type: "decisions"; items: Array<{ title: string; text: string; why: string; reversed?: boolean; stackedImages?: boolean; images: Array<{ src?: string; alt: string; width?: number; height?: number }> }> }
  | { type: "case-recap"; deliverables: Array<{ tag: string; text: string }>; resultsDemonstrates: string; resultsToMeasure: string; takeaways: string[] }
  | { type: "next-case"; nextTitle: string; nextSlug: string; nextDesc: string; nextCTA: string };

export interface ProjectContent {
  badge: string;
  contextTitle: string;
  contextBody: string;
  issues: ProjectIssue[];
  phases: ProjectPhase[];
  metrics: ProjectMetric[];
  retro?: string;
  noHero?: boolean;
  noSidebar?: boolean;
  introImages?: string[];
  gallery?: GalleryItem[];
  sections?: ModalSection[];
  blocks?: ModalBlock[];
  liveUrl?: string;
  repoUrl?: string;
}

/* ── Case-study content ────────────────────────────────────────── */
export const MODAL_CONTENT: Record<number, { fr: ProjectContent; en: ProjectContent }> = {
  1: {
    fr: {
      badge: "UX/UI Designer · Concept personnel",
      contextTitle: "Un tunnel qui faisait douter au pire moment",
      contextBody: "Lisière vend des vêtements en ligne à un panier moyen élevé (pièces en laine, flanelle, lin). Les visiteurs ajoutaient au panier, mais une grande partie abandonnait entre le panier et le paiement. L'audit heuristique a fait ressortir trois familles de freins : l'effort, les mauvaises surprises et le manque de confiance au paiement.",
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
        { value: "-38 %", label: "Taux d'abandon panier", color: "#C43D20" },
        { value: "-45 %", label: "Temps moyen checkout", color: "#C43D20" },
        { value: "86/100", label: "Score SUS final", color: "#C43D20" },
      ],
      retro: "J'aurais instrumenté les micro-interactions dès la phase de prototype plutôt que d'attendre les tests finaux. Les animations de transition entre étapes du checkout ont eu un impact inattendu sur le taux d'abandon — à tester plus tôt.",
      blocks: [
        { type: "meta", status: "Projet fictif", role: "Product Designer (lead) · Recherche · Prototypage", scope: "Mobile Web · Desktop Checkout", duration: "14 semaines", tools: ["Figma", "Maze", "Hotjar", "React"] },
        { type: "metrics", items: [
          { value: "+17 pts", label: "Taux de complétion checkout", color: "#C43D20" },
          { value: "−41 %", label: "Temps moyen de checkout", color: "#C43D20" },
          { value: "−63 %", label: "Erreurs de saisie carte", color: "#C43D20" },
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
          { value: "24 % → 41 %", label: "Taux de complétion checkout", color: "#C43D20" },
          { value: "4 min 12 → 2 min 28", label: "Temps moyen de checkout", color: "#C43D20" },
          { value: "−63 %", label: "Erreurs de saisie carte", color: "#C43D20" },
          { value: "1 / 12", label: "Confusion navigation (vs 7/12 avant)", color: "#C43D20" },
        ]},
        { type: "highlight", text: "« Je savais exactement où j'en étais. D'habitude je ré-ouvre tout pour vérifier le récapitulatif. » — P7, 29 ans, testeur" },
        { type: "image", imageAlt: "Dashboard Maze — taux de complétion et heatmaps de clic" },
        { type: "section-header", number: "05", title: "Rétro" },
        { type: "text", body: "Ce que j'aurais fait différemment : embarquer un responsable acquisition dès la phase de recherche pour aligner les KPIs checkout avec les campagnes GA4. Les abandons pré-panier (publicité → fiche produit) représentaient probablement autant de levier — hors périmètre ici." },
        { type: "text", body: "Prochaines étapes si en production : A/B test Apple Pay / Google Pay en premier plan · Test de charge sur l'API autocomplétion d'adresse · Audit accessibilité champs carte (ARIA labels, ordre de focus clavier)." },
      ] as ModalBlock[],
    },
    en: {
      badge: "UX/UI Designer · Personal concept",
      contextTitle: "A funnel that made customers doubt at the worst moment",
      contextBody: "Lisière sells clothing online with a high average basket (wool, flannel, linen pieces). Visitors added to cart but a large proportion abandoned between cart and payment. The heuristic audit identified three friction families: effort, bad surprises, and lack of trust at payment.",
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
        { value: "-38%", label: "Cart abandonment rate", color: "#C43D20" },
        { value: "-45%", label: "Average checkout time", color: "#C43D20" },
        { value: "86/100", label: "Final SUS score", color: "#C43D20" },
      ],
      retro: "I would have instrumented micro-interactions during the prototype phase rather than waiting for final tests. Transition animations between checkout steps had an unexpected impact on abandonment — worth testing earlier.",
      blocks: [
        { type: "meta", status: "Fictional project", role: "Product Designer (lead) · Research · Prototyping", scope: "Mobile Web · Desktop Checkout", duration: "14 weeks", tools: ["Figma", "Maze", "Hotjar", "React"] },
        { type: "metrics", items: [
          { value: "+17 pts", label: "Checkout completion rate", color: "#C43D20" },
          { value: "−41%", label: "Average checkout time", color: "#C43D20" },
          { value: "−63%", label: "Card input errors", color: "#C43D20" },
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
          { value: "24% → 41%", label: "Checkout completion rate", color: "#C43D20" },
          { value: "4:12 → 2:28", label: "Average checkout time", color: "#C43D20" },
          { value: "−63%", label: "Card input errors", color: "#C43D20" },
          { value: "1/12", label: "Navigation confusion (vs 7/12 before)", color: "#C43D20" },
        ]},
        { type: "highlight", text: "\"I knew exactly where I was. Usually I re-open everything to check the summary.\" — P7, 29, test participant" },
        { type: "image", imageAlt: "Maze dashboard — completion rates and click heatmaps" },
        { type: "section-header", number: "05", title: "Retro" },
        { type: "text", body: "What I'd do differently: bring in an acquisition manager from the research phase to align checkout KPIs with GA4 campaigns. Pre-cart drop-offs (ad → product page) were probably just as big an issue — out of scope here." },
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
        { value: "-62 %", label: "Temps traitement alerte", color: "#C43D20" },
        { value: "100 %", label: "Alertes tracées auto", color: "#C43D20" },
        { value: "ACPR", label: "Conformité archivage 5 ans", color: "#C43D20" },
      ],
      retro: "Le plus grand défi : designer pour des utilisateurs qui ne peuvent pas se permettre une erreur. Chaque état d'interface (alerte critique, dossier en attente, clôture confirmée) devait être sans ambiguïté. J'ai finalement ajouté un niveau de confirmation supplémentaire sur les clôtures définitives — testé et validé.",
      sections: [
        { leftText: "Alertes traitées sur Excel sans priorisation. Non conforme aux exigences ACPR.", rightText: "4 sources de risque fragmentées. Aucune vue consolidée pour les analystes." },
        { leftText: "Dashboard alertes · Vue dossier · Audit trail complet.", rightText: "Tokens couleur risque · 6 vues principales · Conformité archivage 5 ans." },
        { leftText: "Temps de traitement -62 % · Alertes tracées 100 % · Score conformité ACPR." },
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
        { value: "-62%", label: "Alert processing time", color: "#C43D20" },
        { value: "100%", label: "Auto-traced alerts", color: "#C43D20" },
        { value: "ACPR", label: "5-year archival compliance", color: "#C43D20" },
      ],
      retro: "The biggest challenge: designing for users who cannot afford a mistake. Every interface state (critical alert, pending case, confirmed closure) had to be unambiguous. I ultimately added an extra confirmation step on final closures — tested and validated.",
      sections: [
        { leftText: "Alerts processed in Excel with no prioritization. Non-compliant with ACPR requirements.", rightText: "4 fragmented risk sources. No consolidated view for analysts." },
        { leftText: "Alert dashboard · Case view · Full audit trail.", rightText: "Risk color tokens · 6 main views · 5-year archiving compliance." },
        { leftText: "Processing time -62% · 100% alerts traced · ACPR compliance score." },
      ],
    },
  },
  3: {
    fr: {
      badge: "UX/UI Designer en autonomie · 5 modules",
      contextTitle: "Un back-office PSP qui forçait ses commerçants à appeler le support",
      contextBody: "PayNow est un PSP destiné aux commerçants en ligne. L'interface existante cumulait du jargon bancaire brut (« Merchant entity name », « Acquiring bank reference »), des tableaux sans filtres ni tri et une navigation peu lisible, avec un score SUS initial de 51/100 — sous le seuil d'acceptabilité usuel de 68. Résultat : une forte sollicitation du support pour des actions que les commerçants auraient pu réaliser en autonomie.",
      issues: [
        { tag: "Problème 1", title: "Jargon bancaire opaque",    desc: "« Merchant entity name », « Acquiring bank reference » — des formulations inaccessibles aux commerçants qui ne sont pas des spécialistes du paiement. La majorité des demandes au support provenait de problèmes de terminologie, pas de bugs." },
        { tag: "Problème 2", title: "Tableaux inexploitables",   desc: "Listes sans filtres ni tri : impossible de retrouver une transaction précise ou de surveiller une anomalie sans exporter les données dans un tableur." },
        { tag: "Problème 3", title: "Navigation sans logique",   desc: "Un découpage peu intuitif entre les 5 modules forçait les commerçants à chercher les fonctionnalités plutôt qu'à les utiliser. Certains écrans étaient simplement évités." },
        { tag: "Objectif",   title: "SUS 51 → 84 · Autonomie commerçant", desc: "Refondre les 5 modules principaux (Dashboard, Transactions, Alias, Abonnements, Personnalisation) sans modifier l'architecture technique sous-jacente, afin de porter le score SUS de 51 à 84/100.", accent: true },
      ],
      phases: [
        { id: "01", label: "Recherche",           deliverables: "Entretiens semi-directifs (4 participants · 45–60 min) · Observation terrain · Audit fonctionnel · Benchmark Stripe, Adyen, Mollie, PayPlug" },
        { id: "02", label: "Définition",          deliverables: "Personas · Besoins & opportunités · Hiérarchisation des 5 modules à refondre" },
        { id: "03", label: "Idéation",            deliverables: "Architecture de l'information · Wireframes · Stratégie de simplification du langage" },
        { id: "04", label: "Design",              deliverables: "5 modules livrés · Dashboard, Transactions, Alias, Abonnements, Personnalisation · Vérification contrastes RGAA AA" },
        { id: "05", label: "Tests utilisateurs",  deliverables: "Score SUS mesuré sur les 5 modules · Résultat : 84/100" },
      ],
      metrics: [
        { value: "51 → 84",   label: "Score SUS après refonte",     color: "#C43D20" },
        { value: "5",         label: "Modules refondus",             color: "#C43D20" },
        { value: "+33 pts",   label: "Progression SUS mesurée",      color: "#C43D20" },
      ],
      retro: "Un chiffre clair facilite l'alignement : faire passer le SUS de 51 à 84 a donné un repère concret et partagé pour ancrer les décisions UX auprès des parties prenantes. L'observation terrain a révélé que les utilisateurs contournaient certains écrans par manque de confiance — un comportement que les entretiens seuls n'auraient pas capturé.",
      liveUrl: "https://paynow.fr",
      sections: [
        { leftText: "Jargon bancaire brut : « Merchant entity name », « Acquiring bank reference ». Navigation sans logique.", rightText: "Score SUS initial : 51/100. Sous le seuil d'acceptabilité (68). Fort volume de demandes support évitables." },
        { leftText: "5 modules refondus : Dashboard · Transactions · Alias · Abonnements · Personnalisation.", rightText: "Recherche terrain · Benchmark Stripe/Adyen · Design · Tests utilisateurs · RGAA AA intégré." },
        { leftText: "SUS 51 → 84 · +33 pts · Langage clarifié · Aperçu en temps réel · 0 jargon bancaire visible." },
      ],
    },
    en: {
      badge: "Solo UX/UI Designer · 5 modules",
      contextTitle: "A PSP back-office that forced merchants to call support",
      contextBody: "PayNow is a PSP for online merchants. The existing interface stacked raw banking jargon ('Merchant entity name', 'Acquiring bank reference'), unfiltered and unsortable tables, and confusing navigation — initial SUS score: 51/100, below the standard acceptability threshold of 68. The result: a heavy support load for actions merchants could have handled themselves.",
      issues: [
        { tag: "Issue 1", title: "Opaque banking jargon",    desc: "'Merchant entity name', 'Acquiring bank reference' — terminology inaccessible to merchants who aren't payment specialists. Most support requests came from terminology confusion, not bugs." },
        { tag: "Issue 2", title: "Unusable tables",          desc: "Lists with no filters or sorting: impossible to find a specific transaction or spot an anomaly without exporting data to a spreadsheet." },
        { tag: "Issue 3", title: "Navigation with no logic", desc: "An unintuitive split across 5 modules forced merchants to search for features rather than use them. Some screens were simply avoided." },
        { tag: "Goal",    title: "SUS 51 → 84 · Merchant autonomy", desc: "Redesign the 5 main modules (Dashboard, Transactions, Aliases, Subscriptions, Customisation) without changing the underlying technical architecture, pushing the SUS score from 51 to 84/100.", accent: true },
      ],
      phases: [
        { id: "01", label: "Research",        deliverables: "Semi-structured interviews (4 participants · 45–60 min) · Contextual observation · Functional audit · Stripe, Adyen, Mollie, PayPlug benchmark" },
        { id: "02", label: "Definition",      deliverables: "Personas · Needs & opportunities · Prioritisation of 5 modules to redesign" },
        { id: "03", label: "Ideation",        deliverables: "Information architecture · Wireframes · Language simplification strategy" },
        { id: "04", label: "Design",          deliverables: "5 modules delivered · Dashboard, Transactions, Aliases, Subscriptions, Customisation · RGAA AA contrast verification" },
        { id: "05", label: "User testing",    deliverables: "SUS score measured across 5 modules · Result: 84/100" },
      ],
      metrics: [
        { value: "51 → 84",   label: "SUS score after redesign",     color: "#C43D20" },
        { value: "5",         label: "Modules redesigned",            color: "#C43D20" },
        { value: "+33 pts",   label: "Measured SUS improvement",      color: "#C43D20" },
      ],
      retro: "A clear number makes alignment easier: moving from 51 to 84 gave a concrete, shared reference point to anchor UX decisions with stakeholders. Contextual observation revealed that users were avoiding certain screens out of distrust — behaviour that interviews alone would never have captured.",
      liveUrl: "https://paynow.fr",
      sections: [
        { leftText: "Raw banking jargon: 'Merchant entity name', 'Acquiring bank reference'. Navigation with no logic.", rightText: "Initial SUS score: 51/100. Below the acceptability threshold (68). High volume of avoidable support requests." },
        { leftText: "5 modules redesigned: Dashboard · Transactions · Aliases · Subscriptions · Customisation.", rightText: "Field research · Stripe/Adyen benchmark · Design · User testing · RGAA AA built in." },
        { leftText: "SUS 51 → 84 · +33 pts · Clarified language · Real-time preview · 0 visible banking jargon." },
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
        { value: "1 app", label: "Calendrier + discussion réunis", color: "#C43D20" },
        { value: "Vibe Coding", label: "Développement IA-assisté", color: "#C43D20" },
        { value: "Groupes", label: "Coordination simplifiée", color: "#C43D20" },
      ],
      retro: "Vibe Coding change vraiment la façon de travailler sur un projet solo : les boucles d'itération sont beaucoup plus courtes, et on peut tester des idées d'interaction avant même d'avoir fini de les penser. Le vrai effort n'est pas technique — c'est de rester précis dans ce qu'on demande à l'IA pour ne pas dériver du problème initial.",
      sections: [
        { leftText: "Jongler entre calendrier et messagerie pour confirmer une date — frictions inutiles.", rightText: "Chaque groupe dispose de sa vue calendrier et de son fil de discussion intégré." },
        { leftText: "Développé en Vibe Coding · Itérations rapides · Tests en conditions réelles dès J+1." },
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
        { value: "1 app", label: "Calendar + chat in one", color: "#C43D20" },
        { value: "Vibe Coding", label: "AI-assisted development", color: "#C43D20" },
        { value: "Groups", label: "Simplified coordination", color: "#C43D20" },
      ],
      retro: "Vibe Coding genuinely changes how you work on a solo project: iteration loops are much shorter, and you can test interaction ideas before you've even finished thinking them through. The real effort isn't technical — it's staying precise in what you ask the AI, so you don't drift from the original problem.",
      sections: [
        { leftText: "Juggling calendar and messaging to confirm a date — unnecessary friction.", rightText: "Each group has its own calendar view and integrated discussion thread." },
        { leftText: "Built with Vibe Coding · Fast iterations · Real-world testing from day 1." },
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
        { value: "94/100", label: "Score RGAA 4.1 final", color: "#C43D20" },
        { value: "127", label: "Critères testés", color: "#C43D20" },
        { value: "WCAG AA", label: "Conformité niveau atteint", color: "#C43D20" },
      ],
      retro: "L'audit a révélé que 80 % des non-conformités venaient de 20 % des composants — les tableaux de données et les modales. Intervenir dès le design system aurait évité de remonter ces problèmes en production.",
      sections: [
        { leftText: "127 critères testés sur 14 vues. NVDA, VoiceOver, navigation clavier.", rightText: "Focus non visible sur 60 % des éléments. Ratio contraste < 3:1 sur 23 % des textes." },
        { leftText: "Score 94/100 · 42 critères bloquants · Plan de remédiation priorisé." },
      ],
    },
    en: {
      badge: "UX Researcher · Accessibility Audit · 2 months",
      contextTitle: "HR app with numerous non-conformities",
      contextBody: "A web-based HR management app used by 300 people had numerous WCAG AA non-conformities. The audit covered 127 RGAA 4.1 criteria across 14 main views, with tests on NVDA, VoiceOver and keyboard navigation.",
      issues: [
        { tag: "Finding 1", title: "Components not keyboard accessible", desc: "Modals, dropdowns and data tables impossible to navigate without a mouse. Focus not visible on 60% of interactive elements." },
        { tag: "Finding 2", title: "Insufficient color contrast", desc: "Contrast ratio < 3:1 on 23% of text. Primary CTA buttons unreadable in bright sunlight or for visually impaired users." },
        { tag: "Finding 3", title: "No semantic structure", desc: "No consistent heading hierarchy. Screen readers announced pages with no intelligible structure." },
        { tag: "Goal", title: "Achieve RGAA 4.1 Level AA compliance", desc: "Prioritize 42 blocking criteria and produce a detailed remediation plan with code examples.", accent: true },
      ],
      phases: [
        { id: "01", label: "Inventory", deliverables: "14 views mapped · 127 RGAA 4.1 criteria · Custom evaluation grid" },
        { id: "02", label: "Technical tests", deliverables: "NVDA + Firefox · VoiceOver + Safari · Full keyboard navigation · 200% zoom" },
        { id: "03", label: "Report", deliverables: "Score 94/100 · 42 blocking criteria · 31 recommendations · Code examples" },
        { id: "04", label: "Follow-up", deliverables: "Prioritized remediation plan · Dev team support · Partial re-audit at 30 days" },
      ],
      metrics: [
        { value: "94/100", label: "Final RGAA 4.1 score", color: "#C43D20" },
        { value: "127", label: "Criteria tested", color: "#C43D20" },
        { value: "WCAG AA", label: "Compliance level achieved", color: "#C43D20" },
      ],
      retro: "The audit revealed that 80% of non-conformities came from 20% of components — data tables and modals. Addressing them in the design system would have prevented these issues from reaching production.",
      sections: [
        { leftText: "127 criteria tested across 14 views. NVDA, VoiceOver, keyboard navigation.", rightText: "Focus not visible on 60% of elements. Contrast ratio < 3:1 on 23% of text." },
        { leftText: "Score 94/100 · 42 blocking criteria · Prioritized remediation plan." },
      ],
    },
  },
  6: {
    fr: {
      badge: "Conception UX/UI · Concept personnel",
      contextTitle: "Lycée Don Bosco, du site vitrine au site qui inscrit",
      contextBody: "Garder l'identité du lycée et faire de son accueil un parcours : trouver, visiter, s'inscrire.",
      issues: [],
      phases: [],
      metrics: [],
      blocks: [
        {
          type: "case-hero",
          challenge: "Garder l'identité du lycée et faire de son accueil un parcours : trouver, visiter, s'inscrire.",
          cta1: "Voir les écrans",
          cta2: "Lire en 30 secondes",
          desktopSrc: "/projects/don-bosco/db-home-top.png",
          desktopAlt: "Accueil du lycée : logotype, devise, boutons Pré-inscription et Venir aux portes ouvertes.",
          mobileSrc: "/projects/don-bosco/db-m-home.png",
          mobileAlt: "Accueil sur mobile.",
          tag: "concept personnel",
        },
        {
          type: "meta",
          role: "Conception UX/UI",
          status: "Concept personnel",
          scope: "Accueil, formations, fiche, inscription",
          duration: "",
          tools: ["Figma", "Claude"],
          targets: "Familles et élèves",
          deliverables: "Audit, prototype, écrans, étude",
          note: "Concept non testé auprès d'utilisateurs : aucun chiffre de conversion n'est présenté.",
        },
        {
          type: "case-summary",
          problem: "L'accueil présentait le lycée mais ne guidait personne.",
          answer: "Un parcours par intention, construit dans l'identité existante.",
          result: "Chaque engagement part de l'accueil, en un ou deux écrans.",
          targets: [
            { label: "Le parent d'élève de 3e", desc: "Cherche la bonne voie, veut visiter avant de choisir." },
            { label: "L'élève en reprise d'études", desc: "Cherche une alternance et un interlocuteur." },
          ],
          constraints: [
            "Typo, couleurs et illustrations d'origine",
            "Chiffres vérifiés",
            "Formulaires au clavier",
            "Aucune donnée du personnel",
          ],
        },
        {
          type: "decisions",
          items: [
            {
              title: "Aiguiller par niveau",
              text: "Quatre cartes identiques deviennent quatre chemins : 3e, lycée, après le bac, rentrée.",
              why: "même composant, même place : seule la destination change.",
              stackedImages: true,
              images: [
                { src: "/projects/don-bosco/db-avant-cartes.png", alt: "Première version : quatre cartes au texte identique.", width: 1160, height: 155 },
                { src: "/projects/don-bosco/db-el-paths.png", alt: "Refonte : quatre cartes vers quatre destinations.", width: 1600, height: 156 },
              ],
            },
            {
              title: "Rendre la visite réservable",
              text: "Les dates de portes ouvertes deviennent des choix, suivis de deux champs.",
              why: "le bouton reprend la date : on sait à quoi on s'engage.",
              reversed: true,
              images: [
                { src: "/projects/don-bosco/db-el-jpo.png", alt: "Section portes ouvertes avec dates à choisir et formulaire.", width: 1600, height: 894 },
              ],
            },
            {
              title: "Structurer la fiche formation",
              text: "Accès, durée, diplôme et stage sous le titre, inscription toujours visible.",
              why: "les questions posées au téléphone trouvent leur réponse dans la page.",
              images: [
                { src: "/projects/don-bosco/db-detail-top.png", alt: "Fiche CAP Menuisier Fabricant avec repères clés et bloc d'inscription.", width: 1600, height: 1000 },
              ],
            },
          ],
        },
        {
          type: "case-recap",
          deliverables: [
            { tag: "Audit", text: "Frictions de la première version" },
            { tag: "Prototype", text: "Site du lycée codé" },
            { tag: "Écrans", text: "Refonte fidèle aux maquettes" },
            { tag: "Étude de cas", text: "Page web et PDF" },
          ],
          resultsDemonstrates: "Chaque engagement part de l'accueil, filtres et formulaires fonctionnent, l'identité est respectée.",
          resultsToMeasure: "Un test avec des parents d'élèves de 4e et de 3e : trouver, réserver, se pré-inscrire.",
          takeaways: [
            "Améliorer un parcours n'oblige pas à changer une identité.",
            "Les leviers de conversion étaient déjà dans le contenu : il fallait les rendre actionnables.",
          ],
        },
        {
          type: "next-case",
          nextTitle: "Étude de cas suivante",
          nextSlug: "pennyjuice",
          nextDesc: "PennyJuice, un e-commerce pour deux types d'acheteurs",
          nextCTA: "Lire l'étude PennyJuice",
        },
      ] as ModalBlock[],
    },
    en: {
      badge: "UX/UI Design · Personal concept",
      contextTitle: "Don Bosco School, from brochure site to enrollment site",
      contextBody: "Keep the school's identity and turn its home page into a journey: find, visit, enroll.",
      issues: [],
      phases: [],
      metrics: [],
      blocks: [
        {
          type: "case-hero",
          challenge: "Keep the school's identity and turn its home page into a journey: find, visit, enroll.",
          cta1: "See the screens",
          cta2: "Read in 30 seconds",
          desktopSrc: "/projects/don-bosco/db-home-top.png",
          desktopAlt: "School home page: logo, motto, Pre-enrollment and Open Day buttons.",
          mobileSrc: "/projects/don-bosco/db-m-home.png",
          mobileAlt: "Home page on mobile.",
          tag: "personal concept",
        },
        {
          type: "meta",
          role: "UX/UI Design",
          status: "Personal concept",
          scope: "Home, programs, program page, enrollment",
          duration: "",
          tools: ["Figma", "Claude"],
          targets: "Families and students",
          deliverables: "Audit, prototype, screens, case study",
          note: "Concept not tested with users: no conversion figures are presented.",
        },
        {
          type: "case-summary",
          problem: "The home page introduced the school but guided no one.",
          answer: "An intent-based journey built within the existing identity.",
          result: "Every conversion action starts from the home page, in one or two screens.",
          targets: [
            { label: "The year-10 student's parent", desc: "Looking for the right path, wants to visit before choosing." },
            { label: "The adult returning to education", desc: "Looking for an apprenticeship and a contact." },
          ],
          constraints: [
            "Original typeface, colours and illustrations",
            "Verified figures",
            "Keyboard-accessible forms",
            "No staff data",
          ],
        },
        {
          type: "decisions",
          items: [
            {
              title: "Route by level",
              text: "Four identical cards become four paths: year 10, high school, post-bac, re-entry.",
              why: "same component, same place: only the destination changes.",
              stackedImages: true,
              images: [
                { src: "/projects/don-bosco/db-avant-cartes.png", alt: "First version: four cards with identical text.", width: 1160, height: 155 },
                { src: "/projects/don-bosco/db-el-paths.png", alt: "Redesign: four cards leading to four destinations.", width: 1600, height: 156 },
              ],
            },
            {
              title: "Make the visit bookable",
              text: "Open day dates become choices, followed by two fields.",
              why: "the button echoes the date: you know what you're committing to.",
              reversed: true,
              images: [
                { src: "/projects/don-bosco/db-el-jpo.png", alt: "Open day section with selectable dates and a form.", width: 1600, height: 894 },
              ],
            },
            {
              title: "Structure the program page",
              text: "Access, duration, qualification and placement under the title, enrollment always visible.",
              why: "the questions asked by phone find their answer in the page.",
              images: [
                { src: "/projects/don-bosco/db-detail-top.png", alt: "CAP Carpenter program page with key facts and enrollment block.", width: 1600, height: 1000 },
              ],
            },
          ],
        },
        {
          type: "case-recap",
          deliverables: [
            { tag: "Audit", text: "Friction points in the first version" },
            { tag: "Prototype", text: "Coded school site" },
            { tag: "Screens", text: "Redesign faithful to the mockups" },
            { tag: "Case study", text: "Web page and PDF" },
          ],
          resultsDemonstrates: "Every conversion action starts from the home page, filters and forms work, the identity is preserved.",
          resultsToMeasure: "A test with parents of year-9 and year-10 students: find, book, pre-enroll.",
          takeaways: [
            "Improving a journey doesn't require changing an identity.",
            "The conversion levers were already in the content: they just needed to be made actionable.",
          ],
        },
        {
          type: "next-case",
          nextTitle: "Next case study",
          nextSlug: "pennyjuice",
          nextDesc: "PennyJuice, an e-commerce for two types of buyers",
          nextCTA: "Read the PennyJuice case study",
        },
      ] as ModalBlock[],
    },
  },
  7: {
    fr: {
      badge: "UX/UI designer — Concept auto-initié",
      contextTitle: "une marque, deux manières d'acheter du jus",
      contextBody: "Concevoir le e-commerce d'une marque de jus bio qui vend à la fois aux familles et aux crèches, sans qu'un parcours n'alourdisse l'autre. Enjeu : séparer les tunnels Pro et Particulier, et réduire la commande récurrente à un réglage.",
      noSidebar: true,
      issues: [
        { tag: "Problème 1", title: "Deux acheteurs dans le même panier", desc: "Un parent veut une bouteille, paiement par carte. Une directrice de crèche veut 40 briques toutes les deux semaines, virement à 30 jours, fiche technique pour la PMI. Un tunnel unique oblige chacun à ignorer la moitié de l'interface." },
        { tag: "Problème 2", title: "La recommande mensuelle B2B est une corvée", desc: "Pour une structure, refaire la même commande chaque mois crée de la friction inutile. Aucun système de livraison planifiée ni de calcul automatique des paliers de remise." },
        { tag: "Objectif", title: "Séparer les parcours, pas les sites", desc: "Un sélecteur de profil dans le header change le catalogue, la fiscalité et le tunnel — sans ajouter d'entrée au menu. La recommande devient un réglage.", accent: true },
      ],
      phases: [
        { id: "01", label: "Direction artistique", deliverables: "Palette par saveur · Typographie vitaminée · Composants accessibles AA" },
        { id: "02", label: "Architecture dual-funnel", deliverables: "Sélecteur de profil · Catalogues HT/TTC · Tunnels séparés" },
        { id: "03", label: "Quick-reorder B2B", deliverables: "Livraison planifiée · Paliers de remise en direct · Panier B2B" },
        { id: "04", label: "Prototype complet", deliverables: "2 tunnels fonctionnels · Calcul HT/TVA/remises · Formulaires accessibles" },
      ],
      metrics: [
        { value: "2 tunnels", label: "famille et structure, parcourus de bout en bout", color: "#C43D20" },
        { value: "3 étapes", label: "de commande, sans frais ajoutés à la fin", color: "#C43D20" },
        { value: "AA", label: "contrastes vérifiés sur chaque couleur porteuse de texte", color: "#C43D20" },
      ],
      retro: "Ne pas avoir eu accès à des données d'achat réelles (concept non commandé) m'a forcée à travailler par analogie avec des sites existants. Sur un vrai projet, j'aurais instrumenté le tunnel existant avant de toucher au design — les abandons pré-panier représentent probablement autant de levier.",
      blocks: [
        { type: "meta", status: "Concept auto-initié, non commandé par la marque", role: "UX/UI designer, seule sur le projet", scope: "Architecture e-commerce, tunnel B2B et B2C, design system, prototype codé", duration: "~10 semaines", tools: ["Figma", "Figma AI pour les visuels", "Claude pour le code du prototype"] },
        { type: "process-timeline", steps: [
          {
            label: "Empathie",
            description: "Deux profils aux besoins radicalement opposés partagent le même site. Un parent veut une bouteille, un paiement par carte, et une seule réponse : qu'est-ce que boit mon enfant ? Une directrice de crèche commande 40 briques toutes les deux semaines, avec virement à 30 jours, fiche technique pour la PMI et tarif HT.",
            images: [
              { src: "/projects/pennyjuice/cover-famille.png", alt: "Accueil Ma famille" },
              { src: "/projects/pennyjuice/cover-pro.png",     alt: "Accueil Ma structure" },
            ],
          },
          {
            label: "Définition",
            description: "Un tunnel unique oblige chaque profil à ignorer la moitié de l'interface. La directrice voit des prix TTC qui ne correspondent pas à sa comptabilité ; le parent voit des formulaires SIRET inutiles. Problème résumé : même site, deux acheteurs incompatibles sur la fiscalité, les moyens de paiement et la logistique.",
            images: [],
          },
          {
            label: "Idéation",
            description: "Solution retenue : un sélecteur « Ma famille / Ma structure » permanent dans l'en-tête, mémorisé sur toutes les pages. Il bascule le catalogue (TTC vs HT), les seuils de livraison et le tunnel de commande — sans dupliquer le site ni alourdir le menu. Un seul design system, deux parcours d'achat distincts.",
            images: [],
          },
          {
            label: "Prototypage",
            description: "Prototype React : deux tunnels fonctionnels bout en bout. Côté B2B : livraison planifiée, paliers de remise volume affichés en direct, formulaires comptables. Côté B2C : trois étapes, zéro champ administratif, abonnement −15 % configurable. Fiches produit accessibles AA avec information nutritionnelle structurée.",
            images: [
              { src: "/projects/pennyjuice/b2b-pdp.png",    alt: "Fiche produit B2B — livraison planifiée et remise volume" },
              { src: "/projects/pennyjuice/b2b-drawer.png",  alt: "Panier B2B — seuil de remise affiché en direct" },
            ],
          },
          {
            label: "Test",
            description: "Chaque couleur porteuse de texte vérifiée au contraste AA. Parcours simulés sur les deux profils : aucun élément d'un profil ne pollue l'interface de l'autre. Prochaine étape : entretiens avec des directrices de crèche et test chronométré de la recommande planifiée.",
            images: [
              { src: "/projects/pennyjuice/b2b-checkout.png", alt: "Tunnel de commande B2B — étape paiement" },
            ],
          },
        ]},
      ] as ModalBlock[],
    },
    en: {
      badge: "UX/UI designer — Self-initiated concept",
      contextTitle: "one brand, two ways to buy juice",
      contextBody: "Designing the e-commerce for a juice brand that sells to both families and daycares, without one journey weighing down the other. The challenge: separate the Pro and Consumer funnels, and reduce the recurring order to a single setting.",
      noSidebar: true,
      issues: [
        { tag: "Issue 1", title: "Two buyers in the same cart", desc: "A parent wants a bottle, card payment. A daycare director wants 40 cartons every two weeks, 30-day bank transfer, spec sheet for the inspector. A single funnel forces each to ignore half the interface." },
        { tag: "Issue 2", title: "Monthly B2B reorder is a chore", desc: "For institutions, repeating the same order every month creates unnecessary friction. No scheduled delivery or automatic volume discount calculation." },
        { tag: "Goal", title: "Split journeys, not sites", desc: "A profile selector in the header changes the catalog, pricing, and checkout — without adding a menu item. Reordering becomes a setting.", accent: true },
      ],
      phases: [
        { id: "01", label: "Art direction", deliverables: "Per-flavor palette · Vibrant typography · AA-compliant components" },
        { id: "02", label: "Dual-funnel architecture", deliverables: "Profile selector · Pre/post-tax catalogs · Separate checkouts" },
        { id: "03", label: "B2B quick-reorder", deliverables: "Scheduled delivery · Live volume discount thresholds · B2B cart" },
        { id: "04", label: "Full prototype", deliverables: "2 functional funnels · VAT/tax/discount calc · Accessible forms" },
      ],
      metrics: [
        { value: "2 funnels", label: "family and institution, end-to-end", color: "#C43D20" },
        { value: "3 steps", label: "to checkout, no hidden fees at the end", color: "#C43D20" },
        { value: "AA", label: "contrast verified on every text-bearing color", color: "#C43D20" },
      ],
      retro: "Not having access to real purchase data (self-initiated concept) forced me to reason by analogy with existing sites. On a real project, I would have instrumented the existing funnel before touching the design — pre-cart abandonments likely represent as much leverage.",
      blocks: [
        { type: "meta", status: "Self-initiated concept, not commissioned by the brand", role: "UX/UI designer, solo project", scope: "E-commerce architecture, B2B & B2C funnels, design system, coded prototype", duration: "~10 weeks", tools: ["Figma", "Figma AI for visuals", "Claude for prototype code"] },
        { type: "process-timeline", steps: [
          {
            label: "Empathize",
            description: "Two radically different profiles share the same site. A parent wants a bottle, card payment, and one answer: what is my child drinking? A daycare director orders 40 cartons every two weeks with 30-day bank transfer, spec sheet for the inspector and pre-tax pricing.",
            images: [
              { src: "/projects/pennyjuice/cover-famille.png", alt: "Ma famille homepage" },
              { src: "/projects/pennyjuice/cover-pro.png",     alt: "Ma structure homepage" },
            ],
          },
          {
            label: "Define",
            description: "A single funnel forces each profile to ignore half the interface. The daycare director sees post-tax prices that don't match her accounting; the parent sees SIRET fields and purchase orders she doesn't need. Core problem: one site, two incompatible buyers across pricing, payment and logistics.",
            images: [],
          },
          {
            label: "Ideate",
            description: "Solution: a permanent 'Ma famille / Ma structure' selector in the header, remembered across all pages. It switches the catalog (TTC vs HT), shipping thresholds and checkout funnel — without duplicating the site or adding menu entries. One design system, two distinct purchase journeys.",
            images: [],
          },
          {
            label: "Prototype",
            description: "React prototype: two functional funnels end-to-end. B2B: scheduled delivery, live volume discount tiers, accounting fields (SIRET, purchase order, 30-day transfer). B2C: three steps, zero administrative forms, −15% subscription configurable on every product. AA-accessible product pages with structured nutritional info.",
            images: [
              { src: "/projects/pennyjuice/b2b-pdp.png",    alt: "B2B product page — scheduled delivery and volume discount" },
              { src: "/projects/pennyjuice/b2b-drawer.png",  alt: "B2B cart — discount threshold shown live" },
            ],
          },
          {
            label: "Test",
            description: "AA contrast verified on every text-bearing color. Simulated journeys on both profiles: no UI element from one profile leaks into the other. Next step: interviews with daycare directors and a timed reorder test to measure the gain from scheduled delivery.",
            images: [
              { src: "/projects/pennyjuice/b2b-checkout.png", alt: "B2B checkout — payment step" },
            ],
          },
        ]},
      ] as ModalBlock[],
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
        { value: "80+", label: "Composants Figma", color: "#C43D20" },
        { value: "320", label: "Design tokens", color: "#C43D20" },
        { value: "-75 %", label: "Temps d'onboarding designer", color: "#C43D20" },
      ],
      retro: "Le plus difficile n'était pas le build technique, mais faire adopter le système. J'ai créé un « Figma office hours » hebdomadaire pour répondre aux questions — ça a été le meilleur investissement du projet.",
      sections: [
        { leftText: "6 designers · 3 produits · 0 système commun. Mise à jour couleur : 3 jours au lieu de 3 minutes.", rightText: "Aucun onboarding · 2h de mise à niveau à chaque sprint." },
        { leftText: "80+ composants · 320 tokens · Variables Figma · Dark mode · Storybook." },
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
        { value: "80+", label: "Figma components", color: "#C43D20" },
        { value: "320", label: "Design tokens", color: "#C43D20" },
        { value: "-75%", label: "Designer onboarding time", color: "#C43D20" },
      ],
      retro: "The hardest part wasn't the technical build, but getting the system adopted. I created weekly 'Figma office hours' to answer questions — that was the best investment of the project.",
      sections: [
        { leftText: "6 designers · 3 products · 0 shared system. Color update: 3 days instead of 3 minutes.", rightText: "No onboarding · 2h of catch-up per sprint." },
        { leftText: "80+ components · 320 tokens · Figma variables · Dark mode · Storybook." },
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
        { value: "4→1", label: "Apps remplacées", color: "#C43D20" },
        { value: "92 %", label: "Taux complétion onboarding", color: "#C43D20" },
        { value: "NPS 71", label: "Score satisfaction", color: "#C43D20" },
      ],
      retro: "La décision la plus difficile : limiter l'app aux patients chroniques uniquement pour le MVP, même si d'autres profils étaient intéressés. La spécialisation a rendu le produit 10× plus cohérent — et plus facile à tester.",
      sections: [
        { leftText: "4 applications distinctes pour un seul parcours patient. Ordonnances perdues par email.", rightText: "Consultation vidéo sans accès à l'historique. Renouvellements manuels systématiques." },
        { leftText: "48 écrans Figma · 8 patients chroniques testés · 3 itérations · NPS 71." },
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
        { value: "4→1", label: "Apps replaced", color: "#C43D20" },
        { value: "92%", label: "Onboarding completion rate", color: "#C43D20" },
        { value: "NPS 71", label: "Satisfaction score", color: "#C43D20" },
      ],
      retro: "The hardest decision: limiting the app to chronic patients only for the MVP, even though other profiles were interested. The specialization made the product 10× more coherent — and easier to test.",
      sections: [
        { leftText: "4 separate apps for a single patient journey. Prescriptions lost over email.", rightText: "Video consultation with no access to medical history. Manual renewals every time." },
        { leftText: "48 Figma screens · 8 chronic patients tested · 3 iterations · NPS 71." },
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
        { value: "-70 %", label: "Temps de planification", color: "#C43D20" },
        { value: "0", label: "Conflit détecté trop tard", color: "#C43D20" },
        { value: "15 min", label: "Onboarding complet", color: "#C43D20" },
      ],
      retro: "Le tableau de planning dense était un défi d'information design : comment afficher 20 employés sur 7 jours avec toutes leurs contraintes sans surcharger ? La réponse : progressive disclosure — vue compacte par défaut, détail au survol.",
      sections: [
        { leftText: "Fichiers Excel corrompus, conflits non détectés, 5 jours minimum pour valider un congé.", rightText: "Impossible de savoir qui était disponible à un instant T. Affectations à l'aveugle." },
        { leftText: "Temps de planification -70 % · 0 conflit détecté tard · Onboarding 15 min." },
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
        { value: "-70%", label: "Planning time", color: "#C43D20" },
        { value: "0", label: "Late-detected conflict", color: "#C43D20" },
        { value: "15 min", label: "Full onboarding", color: "#C43D20" },
      ],
      retro: "The dense scheduling table was an information design challenge: how do you show 20 employees across 7 days with all their constraints without overwhelming? The answer: progressive disclosure — compact view by default, detail on hover.",
      sections: [
        { leftText: "Corrupted Excel files, undetected conflicts, 5 days minimum to approve leave.", rightText: "No way to see who was available at any given time. Blind assignments." },
        { leftText: "Planning time -70% · 0 late-detected conflicts · Onboarding in 15 min." },
      ],
    },
  },
};
