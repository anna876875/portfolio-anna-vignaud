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
  1:  { fr: "Refonte e-commerce · UX conversion",        en: "E-commerce redesign · UX conversion"  },
  2:  { fr: "Logiciel conformité LCB-FT",                en: "LCB-FT compliance software"           },
  3:  { fr: "Refonte back-office PSP",                   en: "PSP back-office redesign"             },
  4:  { fr: "Calendrier connecté · Vibe Coding",         en: "Connected calendar · Vibe Coding"     },
  5:  { fr: "Audit accessibilité RGAA · WCAG AA",        en: "RGAA accessibility audit · WCAG AA"   },
  6:  { fr: "Architecture de l'information · Site institutionnel", en: "Information Architecture · Institutional website" },
  7:  { fr: "E-commerce dual-funnel · B2B & B2C",         en: "Dual-funnel e-commerce · B2B & B2C"   },
  8:  { fr: "Design system & boîte à outils",            en: "Design system & toolkit"              },
  9:  { fr: "App mobile santé & suivi médical",          en: "Health & medical tracking mobile app" },
  10: { fr: "SaaS gestion de planning & équipes",        en: "Team scheduling SaaS"                 },
};

export const TILE_DESCS: Record<number, { fr: string; en: string }> = {
  1:  { fr: "Site e-commerce mode & outdoor redessiné",  en: "Fashion & outdoor e-commerce redesign" },
  2:  { fr: "Remplacement logiciel NOTO — conformité",   en: "NOTO software replacement — compliance" },
  3:  { fr: "Dashboard SUS 51 → 84 · PSP multi-marchés", en: "Dashboard SUS 51 → 84 · multi-merchant PSP" },
  4:  { fr: "Calendrier connecté avec groupes et fil de discussion — Vibe Coding", en: "Connected calendar with groups and chat thread — Vibe Coding" },
  5:  { fr: "Audit RGAA 4.1 · Score 94/100 · WCAG AA",  en: "RGAA 4.1 audit · Score 94/100 · WCAG AA" },
  6:  { fr: "Découplage ENT / site vitrine · Arborescence repensée pour convertir les futurs inscrits", en: "LMS / marketing site decoupling · Sitemap rebuilt around enrollment conversion" },
  7:  { fr: "Architecture dual-funnel · Boutique jus bio B2B/B2C", en: "Dual-funnel architecture · B2B/B2C organic juice shop" },
  8:  { fr: "Kit composants + documentation design",     en: "Component kit + design documentation"  },
  9:  { fr: "Suivi santé, téléconsultation & ordonnances", en: "Health tracking, telemedicine & prescriptions" },
  10: { fr: "Gestion d'équipes, congés et plannings",    en: "Team, leave & schedule management"     },
};


export const PROJECT_TILES: Tile[] = [
  { id:1,  slug:"e-commerce",  kind:"project", label:"PROJECT 01", title:"E-commerce",  desc:"Site e-commerce mode & outdoor redessiné", href:null, coverImage:"/thumbnails/ecommerce.png",  coverBg:"#7C8983" },
  { id:2,  slug:"lcb-ft",      kind:"project", label:"PROJECT 02", title:"LCB-FT",      desc:"Remplacement logiciel NOTO — conformité",  href:null, design:"lcbft"   },
  { id:3,  slug:"paynow",      kind:"project", label:"PROJECT 03", title:"PayNow",      desc:"Dashboard SUS 51 → 84",                    href:null, design:"paynow"  },
  { id:4,  slug:"calendrier",  kind:"project", label:"PROJECT 04", title:"Calendrier",  desc:"Calendrier connecté · groupes + discussion · Vibe Coding", href:null, coverImage:"/thumbnails/calendrier.png", coverBg:"#1E1E1E" },
  { id:5,  slug:"rgaa",        kind:"project", label:"PROJECT 05", title:"RGAA",        desc:"Audit RGAA 4.1 · Score 94/100",            href:null, design:"rgaa"    },
  { id:6,  slug:"don-bosco",   kind:"project", label:"PROJECT 06", title:"Don Bosco",   desc:"Refonte et nouvelle arborescence — Lycée Don Bosco Marseille", href:null, coverImage:"/thumbnails/donbosco.svg",   coverBg:"#DFBEF4" },
  { id:7,  slug:"pennyjuice",  kind:"project", label:"PROJECT 07", title:"PennyJuice",  desc:"E-commerce dual-funnel · B2B & B2C",      href:null, coverImage:"/thumbnails/pennyjuce.svg",  coverBg:"#FFF8F0" },
  { id:8,  slug:"tool-case",   kind:"project", label:"PROJECT 08", title:"Tool-case",   desc:"Kit composants + documentation design",    href:null, design:"toolcase" },
  { id:9,  slug:"medical-app", kind:"project", label:"PROJECT 09", title:"Medical app", desc:"Suivi santé & téléconsultation",           href:null, design:"medical"  },
  { id:10, slug:"planning",    kind:"project", label:"PROJECT 10", title:"Planning",    desc:"Gestion d'équipes, congés et plannings",   href:null, design:"planning" },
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
  | { type: "meta"; status: string; role: string; scope: string; duration: string; tools: string[] }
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
  | { type: "callout"; label: string; text: string };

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
      badge: "UX/UI Designer · 4 mois",
      contextTitle: "Un site mode & outdoor vieilli",
      contextBody: "Boutique e-commerce avec un taux d'abandon panier de 72 % et une navigation produit fragmentée. Les pages mobiles n'étaient pas optimisées — les conversions sur smartphone étaient quasi nulles.",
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
      badge: "UX/UI Designer · 4 months",
      contextTitle: "An outdated fashion & outdoor store",
      contextBody: "An e-commerce site with a 72% cart abandonment rate and fragmented product navigation. Mobile pages weren't optimized — smartphone conversions were near zero.",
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
        { value: "+33 pts", label: "SUS 51 → 84", color: "#C43D20" },
        { value: "-XX %", label: "Tickets évitables", color: "#C43D20" },
        { value: "6 mois", label: "Déployé en marque blanche", color: "#C43D20" },
      ],
      retro: "J'aurais embarqué des power users dès la phase de recherche, pas uniquement pour les tests. Les sessions finales ont révélé des raccourcis clavier attendus que je n'avais pas mappés. Un entretien amont aurait corrigé ça en vingt minutes.",
      sections: [
        { leftText: "Interface datée. Vocabulaire bancaire opaque : 'merchant entity name', 'settlement batch'.", rightText: "SUS baseline mesuré à 51/100 auprès de 8 commerçants." },
        { leftText: "Prototype React · Cursor · Testé sur 5 commerçants réels.", rightText: "Design system B2B from scratch · Dashboard, transactions, rapports." },
        { leftText: "SUS 51 → 84 · +33 points · Déployé en marque blanche en 6 mois." },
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
        { value: "+33 pts", label: "SUS 51 → 84", color: "#C43D20" },
        { value: "-XX%", label: "Avoidable tickets", color: "#C43D20" },
        { value: "6 months", label: "Deployed white label", color: "#C43D20" },
      ],
      retro: "I would have involved power users from the research phase, not only during testing. Final sessions revealed expected keyboard shortcuts I hadn't mapped. One upfront interview would have fixed that in twenty minutes.",
      sections: [
        { leftText: "Outdated interface. Opaque banking jargon: 'merchant entity name', 'settlement batch'.", rightText: "SUS baseline measured at 51/100 with 8 merchants." },
        { leftText: "React prototype · Cursor · Tested with 5 real merchants.", rightText: "B2B design system from scratch · Dashboard, transactions, reports." },
        { leftText: "SUS 51 → 84 · +33 points · Deployed as white-label in 6 months." },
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
      badge: "Lead UX/UI Designer · Architecture de l'Information",
      contextTitle: "Un site vitrine qui servait aussi d'intranet",
      contextBody: "L'Ensemble Scolaire Don Bosco gérait tout sur une même interface : accès Pronote, circulaires, actualités internes — et quelque part dans ce flux opérationnel, le contenu censé convaincre un futur lycéen de choisir cet établissement. Objectif business : augmenter le taux de transformation des journées portes ouvertes et les demandes d'inscription.",
      issues: [],
      phases: [],
      metrics: [],
      blocks: [
        {
          type: "meta",
          status: "Projet fictif",
          role: "Lead UX/UI Designer · UX Research, Personas, Architecture de l'Information, UI",
          scope: "Site institutionnel · Mobile & Desktop",
          duration: "10 semaines",
          tools: ["Figma", "FigJam", "Maze", "Optimal Workshop"],
        },
        {
          type: "metrics",
          items: [
            { value: "3 personas", label: "Définis et validés en research", color: "#C43D20" },
            { value: "3 clics", label: "Pour accéder à n'importe quelle formation", color: "#C43D20" },
            { value: "÷ 2", label: "Temps de recherche d'une filière", color: "#C43D20" },
          ],
        },
        { type: "section-header", number: "01", title: "Le Problème" },
        {
          type: "text",
          body: "Le site servait deux maîtres à la fois : l'outil de gestion quotidienne des familles existantes (accès Pronote, circulaires, planning) et la vitrine pour les futurs inscrits. Un parent qui découvrait l'établissement pour la première fois se retrouvait sur la même page d'entrée que les familles en poste depuis trois ans. Incompatible avec un objectif d'inscription.",
        },
        {
          type: "highlight",
          text: "Quand un site vitrine sert aussi d'intranet, la conversion tombe à zéro. Il faut choisir.",
        },
        {
          type: "image-text",
          imageAlt: "Comparaison — ancienne arborescence vs. nouvelle architecture découplée",
          leftText: "Avant : 4 publics, 1 entrée. L'élève, le parent, le prof et le prospect empruntent le même chemin.",
          rightText: "Après : 2 portails distincts. L'ENT pour les usagers actuels, le site vitrine pour les prospects.",
        },
        { type: "section-header", number: "02", title: "Démarche UX" },
        {
          type: "text",
          body: "Trois personas structurent la démarche : le parent qui évalue la sécurité du cadre avant tout, le futur lycéen qui cherche une option ou une spécialité précise, et l'élève actuel qui veut accéder à son espace sans navigation inutile. Ces trois profils ont des objectifs, des niveaux d'urgence et des vocabulaires différents — ils ne peuvent pas partager la même page d'entrée.",
        },
        {
          type: "text",
          body: "Premier chantier : scinder l'architecture. Le portail ENT (Pronote, messagerie, notes) est découplé du site institutionnel. Les deux coexistent sur le même domaine, mais avec des chemins d'entrée distincts. Deuxième chantier : refondre l'arborescence du site vitrine autour des deux priorités identifiées en research : la sécurité du cadre d'apprentissage et l'orientation des enfants. Les filières, les options, le projet pédagogique et le formulaire de pré-inscription deviennent accessibles en 3 clics depuis la page d'accueil.",
        },
        {
          type: "image",
          imageAlt: "Sitemap repensé — arborescence à 3 niveaux, card sorting et fiches personas",
        },
        {
          type: "microcopy",
          label: "Fil directeur stratégique",
          text: "Une arborescence repensée autour de 2 priorités parents : la sécurité du cadre et l'orientation des enfants.",
          note: "Toute décision d'architecture en découle.",
        },
        { type: "section-header", number: "03", title: "Résultats" },
        {
          type: "text",
          body: "L'arborescence repensée divise par deux le temps nécessaire pour trouver une filière. Le tunnel de pré-inscription passe de sept étapes éparpillées à un formulaire guidé en trois étapes claires. La direction graphique repositionne l'établissement au niveau de son enseignement : typographie modernisée, palette cohérente, photographies valorisantes. Une école qui prend soin de sa communication prend aussi soin de ses élèves.",
        },
        {
          type: "image",
          imageAlt: "Composants UI — typographie, carte de formation, boutons et palette",
        },
        { type: "section-header", number: "04", title: "Rétrospective" },
        {
          type: "text",
          body: "Travailler pour un établissement scolaire, c'est naviguer entre trois parties prenantes aux intérêts distincts : l'administration (efficacité opérationnelle), les parents (réassurance) et les élèves (accessibilité rapide). La vraie décision UX était de choisir lequel de ces trois publics servirait de fil conducteur pour le site vitrine. La réponse : le prospect, pas l'usager actuel. Cette priorisation a rendu toutes les autres décisions de design plus claires.",
        },
      ] as ModalBlock[],
    },
    en: {
      badge: "Lead UX/UI Designer · Information Architecture",
      contextTitle: "A marketing site that doubled as an intranet",
      contextBody: "The Don Bosco school was managing everything on one interface: Pronote access, circulars, internal news — and somewhere in that operational noise, the content that should convince a prospective student to choose the school. Business goal: increase the conversion rate of open days and enrollment requests.",
      issues: [],
      phases: [],
      metrics: [],
      blocks: [
        {
          type: "meta",
          status: "Fictional project",
          role: "Lead UX/UI Designer · UX Research, Personas, Information Architecture, UI",
          scope: "Institutional website · Mobile & Desktop",
          duration: "10 weeks",
          tools: ["Figma", "FigJam", "Maze", "Optimal Workshop"],
        },
        {
          type: "metrics",
          items: [
            { value: "3 personas", label: "Defined and validated in research", color: "#C43D20" },
            { value: "3 clicks", label: "To reach any program", color: "#C43D20" },
            { value: "÷ 2", label: "Time to find a program", color: "#C43D20" },
          ],
        },
        { type: "section-header", number: "01", title: "The Problem" },
        {
          type: "text",
          body: "The site served two masters at once: a daily management tool for existing families (Pronote access, circulars, schedules) and a marketing site for prospective students. A parent discovering the school for the first time landed on the same entry page as families who had been there for three years. That's incompatible with an enrollment goal.",
        },
        {
          type: "highlight",
          text: "When a marketing site doubles as an intranet, conversion drops to zero. You have to choose.",
        },
        {
          type: "image-text",
          imageAlt: "Comparison — old sitemap vs. new decoupled architecture",
          leftText: "Before: 4 audiences, 1 entry. Students, parents, teachers, and prospects all take the same path.",
          rightText: "After: 2 distinct portals. The LMS for current users, the institutional site for prospects.",
        },
        { type: "section-header", number: "02", title: "UX Process" },
        {
          type: "text",
          body: "Three personas structure the work: the parent who evaluates the safety of the environment first, the prospective student looking for a specific program or elective, and the current student who needs to reach their space without unnecessary steps. These three profiles have different goals, urgency levels, and vocabularies — they can't share the same entry point.",
        },
        {
          type: "text",
          body: "First step: split the architecture. The LMS portal (Pronote, messaging, grades) is decoupled from the institutional site. Both coexist on the same domain, but with distinct entry paths. Second step: rebuild the marketing site's sitemap around the two priorities identified in research: safety of the learning environment and guidance on programs. Programs, electives, the educational project, and the pre-enrollment form all become reachable in 3 clicks from the home page.",
        },
        {
          type: "image",
          imageAlt: "Redesigned sitemap — 3-level architecture, card sorting, and persona sheets",
        },
        {
          type: "microcopy",
          label: "Strategic thread",
          text: "A sitemap rebuilt around 2 parent priorities: safety of the learning framework and guidance on programs.",
          note: "Every architecture decision follows from this.",
        },
        { type: "section-header", number: "03", title: "Results" },
        {
          type: "text",
          body: "The redesigned sitemap cuts in half the time needed to find a program. The pre-enrollment flow goes from seven scattered steps to a guided three-step form. The visual direction repositions the school at the level of its teaching: updated typography, consistent palette, flattering photography. A school that takes care of its communication takes care of its students.",
        },
        {
          type: "image",
          imageAlt: "UI components — typography, program card, buttons and palette",
        },
        { type: "section-header", number: "04", title: "Retrospective" },
        {
          type: "text",
          body: "Working for a school means navigating between three stakeholders with different interests: administration (operational efficiency), parents (reassurance), and students (quick access). The real UX decision was choosing which of these three audiences would be the guiding thread for the marketing site. The answer: the prospect, not the current user. That prioritization made every other design decision much clearer.",
        },
      ] as ModalBlock[],
    },
  },
  7: {
    fr: {
      badge: "UX/UI designer — Concept auto-initié",
      contextTitle: "une marque, deux manières d'acheter du jus",
      contextBody: "Concevoir le e-commerce d'une marque de jus bio qui vend à la fois aux familles et aux crèches, sans qu'un parcours n'alourdisse l'autre. Enjeu : séparer les tunnels Pro et Particulier, et réduire la commande récurrente à un réglage.",
      noHero: true,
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
        { type: "metrics", items: [
          { value: "2 tunnels", label: "famille et structure, parcourus de bout en bout", color: "#C43D20" },
          { value: "3 étapes", label: "de commande, sans frais cachés à la fin", color: "#C43D20" },
          { value: "AA", label: "contrastes vérifiés sur chaque couleur porteuse de texte", color: "#C43D20" },
        ]},

        { type: "showcase", bg: "#FCEEF5",
          images: [
            { src: "/projects/pennyjuice/cover-famille.png", alt: "Accueil Ma famille : Des vergers américains au goûter de 16 h." },
            { src: "/projects/pennyjuice/cover-pro.png",     alt: "Accueil Ma structure : Le jus du goûter, pour 12 ou pour 120 enfants." },
          ],
          captionLabel: "Un en-tête, deux sites.",
          caption: "Le sélecteur « Ma famille / Ma structure » change le catalogue, la fiscalité, les seuils et le tunnel, sans ajouter d'entrée au menu.",
        },

        { type: "split", title: "Le problème : deux acheteurs dans le même panier", body: "Une crèche et un parent n'achètent pas de la même façon. Un tunnel unique mélange prix HT et TTC, frais de port, remises et moyens de paiement : chaque profil doit ignorer la moitié de l'interface.",
          cards: [
            { title: "Le parent",               body: "Une bouteille, paiement par carte, et une question : qu'est-ce que boit mon enfant ?", color: "pink" },
            { title: "La directrice de crèche", body: "Quarante briques toutes les deux semaines, virement à 30 jours, fiche technique pour la PMI.", color: "green" },
          ],
        },

        { type: "funnel-diagram",
          entry: "Arrivée sur le site", entryDesc: "Le profil se choisit dans l'en-tête, sur chaque page, et reste mémorisé",
          leftLabel: "Ma famille",
          leftSteps: [
            { title: "Catalogue TTC",   desc: "Bouteilles 1 L et packs, prix unitaire ou abonnement sur chaque carte" },
            { title: "Fiche produit",   desc: "Achat unique ou abonnement −15 %, toutes les 2, 4 ou 6 semaines" },
            { title: "Panier famille",  desc: "Livraison offerte dès 45 €, suggestion pour atteindre le seuil" },
            { title: "Commande",        desc: "Adresse, livraison express possible, carte ou portefeuille mobile" },
          ],
          rightLabel: "Ma structure",
          rightSteps: [
            { title: "Catalogue HT",      desc: "Cartons de 40 briques, fontaines de 5 L, packs de rentrée" },
            { title: "Fiche produit",     desc: "Livraison planifiée −10 % et palier volume affiché en direct" },
            { title: "Panier structure",  desc: "Remise −6 % dès 5 cartons, −10 % dès 10, seuil à 150 € HT" },
            { title: "Commande",          desc: "SIRET, créneau du matin, bon de commande, virement à 30 jours ou mandat" },
          ],
          commonTitle: "Socle commun",
          commonDesc: "Un design system, les mêmes fiches de transparence et deux paniers séparés pour ne jamais additionner HT et TTC",
        },

        { type: "process-timeline", steps: [
          {
            label: "Empathie",
            description: "Observation des deux profils : un parent qui achète une bouteille de jus pour le goûter de la semaine, et une directrice de crèche qui commande 40 briques toutes les deux semaines avec virement à 30 jours. Leurs besoins, leurs mots et leurs contraintes administratives sont radicalement différents.",
            images: [],
          },
          {
            label: "Définition",
            description: "Un tunnel unique force chaque profil à ignorer la moitié de l'interface : la directrice de crèche voit des prix TTC qui ne correspondent pas à sa comptabilité, le parent voit des formulaires SIRET et des bons de commande inutiles. Le problème central : un seul site sert deux acheteurs incompatibles.",
            images: [
              { src: "/projects/pennyjuice/cover-famille.png", alt: "Accueil Ma famille" },
              { src: "/projects/pennyjuice/cover-pro.png", alt: "Accueil Ma structure" },
            ],
          },
          {
            label: "Idéation",
            description: "Solution retenue : un sélecteur de profil permanent dans l'en-tête, mémorisé sur toutes les pages. Il change le catalogue (HT / TTC), la fiscalité, les seuils de livraison et le tunnel de paiement — sans dupliquer le site ni alourdir la navigation.",
            images: [],
          },
          {
            label: "Prototypage",
            description: "Prototype codé avec React : deux tunnels fonctionnels bout en bout. Le parcours B2B intègre la livraison planifiée, le calcul des paliers de remise volume en direct et les informations comptables (SIRET, bon de commande, virement à 30 jours). Le parcours B2C reste simple : trois étapes, zéro formulaire administratif.",
            images: [
              { src: "/projects/pennyjuice/b2b-pdp.png", alt: "Fiche produit B2B — livraison planifiée et remise volume" },
              { src: "/projects/pennyjuice/b2b-drawer.png", alt: "Panier B2B — seuil de remise affiché en direct" },
            ],
          },
          {
            label: "Test",
            description: "Vérification des contrastes AA sur chaque couleur porteuse de texte. Parcours simulés sur les deux profils pour valider que aucun élément de l'interface d'un profil ne pollue l'autre. Prochaine étape : entretiens avec des directrices de crèche et test chronométré de la recommande planifiée.",
            images: [
              { src: "/projects/pennyjuice/b2b-checkout.png", alt: "Tunnel de commande B2B — étape paiement" },
            ],
          },
        ]},

        { type: "split", title: "La commande récurrente comme réglage, pas comme corvée", body: "Pour une structure, la friction est de recommander chaque mois. La livraison planifiée se règle une fois : quantité, fréquence, créneau du matin. La remise volume s'applique par ligne et le panier indique combien de cartons manquent pour le palier suivant." },
        { type: "images-pair",
          left:  { src: "/projects/pennyjuice/b2b-pdp.png",    alt: "Fiche Carton Pomme : livraison planifiée −10 %, 26,10 € HT, fréquence 2/4/6 semaines." },
          right: { src: "/projects/pennyjuice/b2b-drawer.png",  alt: "Panier structure : 6 cartons en livraison planifiée, remise −6 %, encore 4 pour −10 %." },
          caption: "Quick-reorder UX. Le palier suivant et le produit qui débloque la livraison sont calculés en direct, sans quitter le panier.",
        },

        { type: "split", title: "Fiches produit lisibles pour les familles et les crèches", body: "J'ai hiérarchisé l'information nutritionnelle comme une réponse à une inspection : ingrédients complets, ferme d'origine, tableau pour 100 ml, allergènes, conservation après ouverture. Même ordre sur chaque produit, pour qu'une PMI ou un parent vérifie en quelques secondes." },
        { type: "images-pair",
          left:  { src: "/projects/pennyjuice/pdp-top.png",   alt: "Fiche Cerise & pomme : photo sur fond de la saveur, badges bio, achat unique ou abonnement 4,59 €." },
          right: { src: "/projects/pennyjuice/pdp-nutri.png", alt: "Onglet Ingrédients : composition, producteur, tableau nutritionnel pour 100 ml." },
        },

        { type: "split", title: "Checkout B2B : complet et transparent", body: "Le tunnel structure demande ce qu'une comptabilité attend : SIRET, bon de commande, créneau de livraison, virement à 30 jours ou mandat administratif. Le récapitulatif détaille remises, HT, TVA et TTC à chaque étape." },
        { type: "image", imageSrc: "/projects/pennyjuice/b2b-checkout.png", imageAlt: "Commande structure, étape paiement : virement 30 jours, mandat ou carte ; récapitulatif remise planifiée, remise volume, HT, TVA 5,5 % et TTC." },

        { type: "section-header", number: "", title: "Design system : accessible et coloré" },
        { type: "text", body: "Aucun noir dans la palette — des aplats plutôt que des contours, une teinte par saveur. Chaque couleur porteuse de texte est vérifiée au contraste AA." },
        { type: "subheader", title: "Couleurs et contrastes" },
        { type: "color-swatches", items: [
          { label: "Action",     ratio: "4,8:1",  bg: "#C94B3A", fg: "#FFFFFF" },
          { label: "Framboise",  ratio: "5,5:1",  bg: "#C2355A", fg: "#FFFFFF" },
          { label: "Économies",  ratio: "5,6:1",  bg: "#2A6B4A", fg: "#FFFFFF" },
          { label: "Mangue",     ratio: "10,4:1", bg: "#F0A500", fg: "#3A0E2A" },
          { label: "Ciel",       ratio: "8,9:1",  bg: "#5BB0D8", fg: "#3A0E2A" },
          { label: "Pomme",      ratio: "11,1:1", bg: "#7CC67E", fg: "#3A0E2A" },
        ], note: "Texte prune #3A0E2A sur fond crème : 15,6:1." },
        { type: "subheader", title: "Typographie" },
        { type: "text", body: "Baloo 2 — titres, boutons, prix mis en avant. Atkinson Hyperlegible (conçue pour les lecteurs malvoyants) — prix, nutrition, formulaires. Gochi Hand — pour les notes manuscrites." },
        { type: "subheader", title: "Composants" },
        { type: "text", body: "Cibles tactiles de 44 px, focus visible, animations coupées si l'utilisateur le demande." },

        { type: "split", title: "Résultats", body: "C'est un concept, pas encore testé auprès d'utilisateurs : je ne présente donc aucun chiffre de conversion. Le prototype, lui, est complet : parcours d'achat segmenté selon l'intention, deux tunnels fonctionnels, calcul HT, TVA et remises cumulées, formulaires conçus pour le clavier et les lecteurs d'écran.\n\nProchaine étape : cinq entretiens avec des directrices de crèche, puis un test chronométré de recommande pour mesurer le gain de la livraison planifiée." },
        { type: "metrics", items: [
          { value: "2 tunnels", label: "famille et structure, parcourus de bout en bout", color: "#C43D20" },
          { value: "3 étapes",  label: "de commande, sans frais ajoutés à la fin",        color: "#C43D20" },
          { value: "AA",        label: "vérifié sur chaque couleur porteuse de texte",     color: "#C43D20" },
        ]},
        { type: "callout", label: "Méthode.", text: "Brief, direction artistique et arbitrages : moi. Le code du prototype a été produit avec Claude et les visuels générés avec Figma AI, ce qui m'a permis de tester les parcours dans un vrai navigateur plutôt qu'en maquettes statiques. PennyJuice est utilisé comme sujet d'un concept non officiel. Produits, prix, fermes et avis sont des contenus de démonstration." },
      ] as ModalBlock[],
    },
    en: {
      badge: "UX/UI designer — Self-initiated concept",
      contextTitle: "one brand, two ways to buy juice",
      contextBody: "Designing the e-commerce for a juice brand that sells to both families and daycares, without one journey weighing down the other. The challenge: separate the Pro and Consumer funnels, and reduce the recurring order to a single setting.",
      noHero: true,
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
        { type: "metrics", items: [
          { value: "2 funnels", label: "family and institution, end-to-end", color: "#C43D20" },
          { value: "3 steps", label: "to checkout, no hidden fees at the end", color: "#C43D20" },
          { value: "AA", label: "contrast verified on every text-bearing color", color: "#C43D20" },
        ]},

        { type: "showcase", bg: "#FCEEF5",
          images: [
            { src: "/projects/pennyjuice/cover-famille.png", alt: "Ma famille homepage: From American orchards to the 4pm snack." },
            { src: "/projects/pennyjuice/cover-pro.png",     alt: "Ma structure homepage: The snack juice, for 12 or 120 children." },
          ],
          captionLabel: "One header, two sites.",
          caption: "The 'Ma famille / Ma structure' selector changes the catalog, pricing, thresholds and checkout, without adding a menu item.",
        },

        { type: "split", title: "The problem: two buyers in the same cart", body: "A daycare and a parent don't shop the same way. A single funnel mixes pre- and post-tax prices, shipping rules, volume discounts and payment methods — each profile has to ignore half the interface.",
          cards: [
            { title: "The parent",           body: "A bottle, card payment, and one question: what is my child drinking?", color: "pink" },
            { title: "The daycare director", body: "Forty cartons every two weeks, 30-day bank transfer, spec sheet for the inspector.", color: "green" },
          ],
        },

        { type: "funnel-diagram",
          entry: "Site entry", entryDesc: "Profile chosen in the header, on every page, and remembered",
          leftLabel: "Ma famille",
          leftSteps: [
            { title: "TTC catalog",    desc: "1 L bottles and packs, unit price or subscription on each card" },
            { title: "Product page",   desc: "One-time or subscription −15%, every 2, 4 or 6 weeks" },
            { title: "Family cart",    desc: "Free shipping from €45, suggestion to reach the threshold" },
            { title: "Checkout",       desc: "Address, optional express delivery, card or mobile wallet" },
          ],
          rightLabel: "Ma structure",
          rightSteps: [
            { title: "Pre-tax catalog",    desc: "40-carton cases, 5L fountains, back-to-school packs" },
            { title: "Product page",       desc: "Scheduled delivery −10% and live volume tier" },
            { title: "Institution cart",   desc: "−6% from 5 cartons, −10% from 10, threshold at €150" },
            { title: "Checkout",           desc: "SIRET, morning slot, purchase order, 30-day transfer or mandate" },
          ],
          commonTitle: "Shared core",
          commonDesc: "One design system, same transparency sheets, separate carts to never mix pre- and post-tax",
        },

        { type: "process-timeline", steps: [
          {
            label: "Empathize",
            description: "Observing two distinct profiles: a parent buying a bottle of juice for the week's snack, and a daycare director ordering 40 cartons every two weeks with 30-day bank transfer. Their needs, language and administrative constraints are radically different.",
            images: [],
          },
          {
            label: "Define",
            description: "A single funnel forces each profile to ignore half the interface: the daycare director sees post-tax prices that don't match her accounting, the parent sees SIRET fields and purchase orders she doesn't need. The core problem: one site serving two incompatible buyers.",
            images: [
              { src: "/projects/pennyjuice/cover-famille.png", alt: "Ma famille homepage" },
              { src: "/projects/pennyjuice/cover-pro.png", alt: "Ma structure homepage" },
            ],
          },
          {
            label: "Ideate",
            description: "Chosen solution: a permanent profile selector in the header, remembered across all pages. It switches the catalog (pre/post-tax), pricing rules, shipping thresholds and checkout funnel — without duplicating the site or adding menu entries.",
            images: [],
          },
          {
            label: "Prototype",
            description: "Coded prototype with React: two fully functional funnels end-to-end. The B2B journey includes scheduled delivery, live volume discount tier calculation and accounting fields (SIRET, purchase order, 30-day transfer). The B2C journey stays simple: three steps, zero administrative forms.",
            images: [
              { src: "/projects/pennyjuice/b2b-pdp.png", alt: "B2B product page — scheduled delivery and volume discount" },
              { src: "/projects/pennyjuice/b2b-drawer.png", alt: "B2B cart — discount threshold shown live" },
            ],
          },
          {
            label: "Test",
            description: "AA contrast verified on every text-bearing color. Simulated journeys on both profiles to confirm no UI element from one profile leaks into the other. Next step: interviews with daycare directors and a timed reorder test to measure the gain from scheduled delivery.",
            images: [
              { src: "/projects/pennyjuice/b2b-checkout.png", alt: "B2B checkout funnel — payment step" },
            ],
          },
        ]},

        { type: "split", title: "Recurring order as a setting, not a chore", body: "For institutions, the main friction is reordering every month. Scheduled delivery is set up once: quantity, frequency, morning slot. Volume discounts apply per line and the cart shows how many cartons are missing for the next tier." },
        { type: "images-pair",
          left:  { src: "/projects/pennyjuice/b2b-pdp.png",    alt: "Apple Carton product page: scheduled delivery −10%, €26.10 excl. tax, frequency 2/4/6 weeks." },
          right: { src: "/projects/pennyjuice/b2b-drawer.png",  alt: "Institution cart: 6 cartons on scheduled delivery, −6% applied, 4 more for −10%." },
          caption: "Quick-reorder UX. The next tier and the product that unlocks free shipping are calculated live, without leaving the cart.",
        },

        { type: "split", title: "Product pages readable for families and daycares", body: "I structured nutritional information like a response to an inspection: full ingredients, farm of origin, table per 100ml, allergens, storage after opening. Same order on every product, so an inspector or a parent can verify in seconds." },
        { type: "images-pair",
          left:  { src: "/projects/pennyjuice/pdp-top.png",   alt: "Cherry & apple product page: photo on flavor background, organic badges, one-time or subscription at €4.59." },
          right: { src: "/projects/pennyjuice/pdp-nutri.png", alt: "Ingredients tab: composition, producer, nutritional values per 100ml." },
        },

        { type: "split", title: "B2B checkout: complete and transparent", body: "The institution checkout asks what an accounting department expects: SIRET, purchase order, morning delivery slot, 30-day bank transfer or administrative mandate. The summary breaks down discounts, pre-tax, VAT and total at every step." },
        { type: "image", imageSrc: "/projects/pennyjuice/b2b-checkout.png", imageAlt: "Institution checkout, payment step: 30-day transfer, mandate or card; summary with discounts, excl. tax, VAT 5.5% and total." },

        { type: "section-header", number: "", title: "Design system: accessible and colorful" },
        { type: "text", body: "No black in the palette — flat fills rather than outlines, one hue per flavor. Every text-bearing color is AA-verified." },
        { type: "subheader", title: "Colors and contrast" },
        { type: "color-swatches", items: [
          { label: "Action",    ratio: "4.8:1",  bg: "#C94B3A", fg: "#FFFFFF" },
          { label: "Raspberry", ratio: "5.5:1",  bg: "#C2355A", fg: "#FFFFFF" },
          { label: "Savings",   ratio: "5.6:1",  bg: "#2A6B4A", fg: "#FFFFFF" },
          { label: "Mango",     ratio: "10.4:1", bg: "#F0A500", fg: "#3A0E2A" },
          { label: "Sky",       ratio: "8.9:1",  bg: "#5BB0D8", fg: "#3A0E2A" },
          { label: "Apple",     ratio: "11.1:1", bg: "#7CC67E", fg: "#3A0E2A" },
        ], note: "Plum text #3A0E2A on cream background: 15.6:1." },
        { type: "subheader", title: "Typography" },
        { type: "text", body: "Baloo 2 — headings, buttons, featured prices. Atkinson Hyperlegible (designed for low-vision readers) — prices, nutrition, forms. Gochi Hand — handwritten notes." },
        { type: "subheader", title: "Components" },
        { type: "text", body: "44 px touch targets, visible focus ring, animations disabled on request." },

        { type: "split", title: "Results", body: "This is a concept, not yet tested with users — so I'm presenting no conversion figures. The prototype is complete: segmented purchase journey by intent, two functional funnels, pre-tax/VAT/discount calculation, forms designed for keyboard and screen readers.\n\nNext step: five interviews with daycare directors, then a timed reorder test to measure the gain from scheduled delivery." },
        { type: "metrics", items: [
          { value: "2 funnels", label: "family and institution, end-to-end", color: "#C43D20" },
          { value: "3 steps", label: "to checkout, no fees added at the end", color: "#C43D20" },
          { value: "AA", label: "verified on every text-bearing color", color: "#C43D20" },
        ]},
        { type: "callout", label: "Method.", text: "Brief, art direction and decisions: me. Prototype code produced with Claude, product visuals generated with Figma AI — which let me test journeys in a real browser rather than static mockups. PennyJuice is used here as the subject of an unofficial concept. Products, prices, farms and reviews are demo content." },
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
