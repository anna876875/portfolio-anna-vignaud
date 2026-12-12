/* ══════════════════════════════════════════════════════════════════
   CASE CONTENT
   Contenu spécifique à chaque projet pour le template Chaïma.
   Les champs non renseignés tombent en lorem ipsum dans le rendu.
══════════════════════════════════════════════════════════════════ */

export interface CaseObjective  { n: string; title: string; desc: string; dark?: boolean }
export interface CaseValueItem  { n: string; title: string; desc: string }
export interface CaseMethodology { title: string; desc: string }
export interface CasePersona    { name: string; role: string; desc: string }
export interface CasePlainCard  { title: string; desc: string }
export interface CaseLearning   { n: string; title: string; desc: string }

export interface CaseScreenshot { src: string; caption: string; mobile?: boolean }

export interface CaseMeta { role: string; scope: string; tools: string; context: string }

export interface CaseAnnotation { n: string; title: string; desc: string }

export interface CaseScreenSection {
  sectionN: string;
  sectionLabel: string;
  sectionTitle: string;
  subtitle?: string;
  src: string;
  annotations: CaseAnnotation[];
}

export interface CaseMobileSection {
  sectionN: string;
  sectionLabel: string;
  sectionTitle: string;
  subtitle?: string;
  screens: Array<{ src: string; caption: string }>;
  annotations: CaseAnnotation[];
}

export interface CaseDiagnostic {
  sectionN: string;
  sectionLabel: string;
  sectionTitle: string;
  before: { label: string; meta: string; flow: string; items: string[] };
  after:  { label: string; meta: string; flow: string; items: string[] };
}

export interface CaseSpecsRow      { subject: string; choice: string; impact: string }
export interface CaseMicrocopyRow  { location: string; before: string; after: string }

export interface KineoStat { value: string; label: string; detail?: string }

export interface ToolboxMethod { title: string; desc: string }
export interface ToolboxPhase  {
  n: string; name: string; color: string; intro: string;
  methods: ToolboxMethod[]; tools: string[];
}

export interface PaynowChallenge  { n: string; title: string; desc: string }
export interface PaynowInsight    { n: string; title: string; opportunity: string }
export interface PaynowPrinciple  { n: string; title: string; desc: string }
export interface UserFlow         { title: string; steps: string[] }
export interface PaynowModule     {
  title: string; subtitle: string
  problem: string; decision: string; solution: string
  src: string
}

export interface CaseContent {
  heroTitle?: string;
  /* ── Sections spécifiques (Kineo pattern) ── */
  toolboxIntro?:        string;
  toolboxPhases?:       ToolboxPhase[];
  toolboxCompanions?:   Array<{ title: string; desc: string }>;
  kineoStats?:          { intro: string; footnote?: string; stats: KineoStat[] };
  kineoPointDeVue?:     { sectionN: string; sectionLabel: string; title: string; cols: Array<{ title: string; desc: string }> };
  kineoInsight?:        { sectionN: string; sectionLabel: string; quote: string; before: { label: string; body: string }; after: { label: string; body: string } };
  kineoMethodology?:    { sectionN: string; sectionLabel: string; title: string; steps: Array<{ n: string; label: string; desc: string }> };
  kineoDecisions?:      { sectionN: string; sectionLabel: string; title: string; items: Array<{ n: string; title: string; challenge: string; choice: string; why: string; rejected?: string }> };
  kineoPatientSection?: { sectionN: string; sectionLabel: string; title: string; subtitle?: string; screens: Array<{ src: string; caption: string }> };
  kineoPraticienSection?: { sectionN: string; sectionLabel: string; title: string; subtitle?: string; srcs: string[] };
  kineoResults?:        { sectionN: string; sectionLabel: string; title: string; metrics: Array<{ value: string; label: string; detail?: string }> };
  kineoMesure?:         { sectionN: string; sectionLabel: string; title: string; metrics: string[] };
  kineoRetro?:          { sectionN: string; sectionLabel: string; title: string; items: Array<{ title: string; body: string }> };
  heroParagraphs?:       string[];
  meta?:                 CaseMeta;
  missionTitle?:         string;
  missionParagraphs?:    string[];
  objectives?:           CaseObjective[];
  strategicValues?:      CaseValueItem[];
  challengeParagraphs?:  string[];
  researchIntro?:        string;
  methodologies?:        CaseMethodology[];
  insightNeeds?:         string[];
  insightOpportunities?: string[];
  personas?:             CasePersona[];
  features?:             CasePlainCard[];
  screenshots?:          CaseScreenshot[];
  technicalParagraphs?:  string[];
  designParagraphs?:     string[];
  outcomes?:             CasePlainCard[];
  learnings?:            CaseLearning[];
  conclusion?:           string;
  conclusionAttribution?: string;
  /* ── Sections spécifiques (Lisière pattern) ── */
  diagnostic?:      CaseDiagnostic;
  screenSections?:  CaseScreenSection[];
  mobileSection?:   CaseMobileSection;
  specsTable?:      { sectionN: string; sectionLabel: string; sectionTitle: string; subtitle?: string; rows: CaseSpecsRow[] };
  microcopyTable?:  { sectionN: string; sectionLabel: string; sectionTitle: string; rows: CaseMicrocopyRow[] };
  accessibility?:   { sectionN: string; sectionLabel: string; title: string; items: string[] };
  measure?:         { sectionN: string; sectionLabel: string; title: string; subtitle?: string; metrics: string[] };
  /* ── Sections spécifiques (PayNow pattern) ── */
  paynowChallenges?:       PaynowChallenge[]
  paynowInsights?:         PaynowInsight[]
  paynowDesignPrinciples?: PaynowPrinciple[]
  userFlows?:              UserFlow[]
  paynowModules?:          PaynowModule[]
}

/* Placeholder réutilisable */
const LP_S = "Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor.";
const LP_M = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam quis nostrud exercitation.";

/* ── LCB-FT / Sentinelle (id: 2) ────────────────────────────── */
const lcbftFr: CaseContent = {
  heroParagraphs: [
    "Les équipes compliance traitaient les alertes LCB-FT dans des tableurs Excel : sans priorisation automatique, sans audit trail, sans vue unifiée des risques.",
    "Designer UX/UI seule, de la recherche au prototype interactif. Projet réalisé en alternance dans une fintech — client confidentiel.",
    "Sentinelle — un logiciel de traitement des alertes — 4 écrans clés, un design system sobre, l'ensemble du workflow réglementaire.",
  ],

  meta: {
    role:    "UX/UI Designer",
    scope:   "Research · UX · UI · Design System",
    tools:   "Figma, FigJam, Notion",
    context: "Alternance fintech — client confidentiel",
  },

  missionParagraphs: [
    "Les compliance officers passaient en moyenne 30 minutes par alerte dans des tableurs Excel : identifier l'alerte, rechercher le contexte client dans plusieurs outils, documenter la décision manuellement. Sans audit trail automatique, chaque contrôle ACPR devenait un exercice périlleux.",
    "Ma mission : concevoir un outil qui réduit ce temps à 5 minutes par alerte — sans sacrifier la rigueur réglementaire. L'outil devait répondre aux exigences ACPR et TRACFIN, tracer automatiquement chaque décision, et être utilisable par 4 profils distincts aux droits cloisonnés.",
  ],

  objectives: [
    { n: "01", title: "Réduire le temps de traitement",        desc: "De 30 à 5 minutes par alerte, grâce à un contexte client consolidé et un workflow guidé.", dark: true },
    { n: "02", title: "Garantir l'audit trail automatique",    desc: "Chaque action tracée, horodatée, archivée 5 ans. Conformité ACPR sans saisie manuelle." },
    { n: "03", title: "Prioriser par risque automatiquement",  desc: "Score critique / fort / moyen / faible calculé automatiquement. Les alertes urgentes remontent en tête de liste." },
    { n: "04", title: "Un outil pour 4 profils",               desc: "Analyste, superviseur, compliance officer, administrateur. Droits cloisonnés, accès strictement par profil." },
  ],

  strategicValues: [
    { n: "01", title: "Conformité ACPR sans friction",   desc: "Chaque décision tracée automatiquement, archivée 5 ans. Les contrôles deviennent une vérification, plus une reconstitution." },
    { n: "02", title: "Moins d'erreurs humaines",        desc: "Un workflow guidé réduit les risques d'oubli ou de mauvaise classification. La décision reste humaine, le process est fiable." },
    { n: "03", title: "Scalabilité pour l'équipe",       desc: "Le superviseur voit la charge par analyste en temps réel. La répartition des alertes devient pilotable." },
  ],

  challengeParagraphs: [
    "Le vrai défi n'était pas technique — c'était de simplifier sans trahir la rigueur réglementaire. Les outils existants (Actimize, NICE) sont puissants mais leurs interfaces sont conçues pour des experts, pas pour accélérer le traitement quotidien d'une équipe de 10 analystes.",
    "La contrainte principale : chaque décision doit être traçable, horodatée, et archivée 5 ans. L'outil ne peut pas simplifier ce que la réglementation impose — il peut seulement rendre le workflow plus fluide autour de ces contraintes.",
    "Deuxième contrainte : 4 profils aux droits très différents (analyste, superviseur, compliance officer, administrateur) sur une interface commune. Sans cloisonnement strict, l'outil devient un risque réglementaire en soi.",
  ],

  researchIntro: "5 entretiens avec des compliance officers et analystes LAB-FT, audit des exigences ACPR/TRACFIN, et benchmark des outils existants (Actimize, NICE, Firco).",

  methodologies: [
    { title: "Interviews compliance officers", desc: "5 entretiens semi-directifs. Pain points identifiés : alertes sans contexte client, reconstruction manuelle de l'historique, audit trail fragmenté dans des tableurs." },
    { title: "Audit réglementaire ACPR/TRACFIN", desc: "Délais imposés (24h pour alertes critiques), documentation obligatoire de chaque décision, archivage 5 ans. Ces contraintes deviennent des décisions de design." },
    { title: "Benchmark outils LCB-FT", desc: "Analyse d'Actimize, NICE Actimize, Firco. Outils puissants, interfaces complexes — opportunité claire de simplifier sans sacrifier la rigueur." },
  ],

  insightNeeds: [
    "Voir le contexte client sans changer d'outil",
    "Tracer chaque décision sans saisie manuelle",
    "Prioriser les alertes urgentes en un coup d'œil",
    "Partager et piloter la charge entre analystes",
  ],

  insightOpportunities: [
    "Consolider les données multi-sources dans une fiche alerte unique",
    "Enregistrer automatiquement chaque action dans l'audit trail",
    "Encoder le risque par couleur : critique rouge, fort orange, moyen jaune, faible vert",
    "Donner au superviseur une vue de la charge par analyste",
  ],

  personas: [
    { name: "Fatima", role: "Analyste LAB-FT", desc: "Traite 20 à 40 alertes par jour. Son problème : reconstituer manuellement le contexte client à partir de 3 outils différents avant de pouvoir prendre une décision." },
    { name: "Marc",   role: "Compliance Officer", desc: "Valide les décisions de soupçon et prépare les déclarations TRACFIN. Son problème : impossible de piloter la charge de son équipe sans tableau de bord centralisé." },
  ],

  features: [
    { title: "Dashboard analytique",   desc: "4 KPIs temps réel, performance des règles de détection, répartition par statut, charge par analyste. Toute l'activité compliance en un coup d'œil." },
    { title: "Gestion des alertes",    desc: "Score de risque coloré, statuts clairs et actionnables, table dense à 6 colonnes. Audit trail enregistré automatiquement à chaque action." },
    { title: "Règles de détection",    desc: "Vue et paramétrage des règles déclenchant les alertes. Taux de faux positifs et volume par règle — identifier les règles à recalibrer." },
    { title: "Analyse du risque",      desc: "Répartition portefeuille risque client, motifs de clôture, alertes par secteur MCC. Vue superviseur pour détecter les dérives à haut niveau." },
  ],

  screenshots: [
    { src: "/projects/lcb-ft/dashboard.png",  caption: "Tableau de bord — 4 KPIs, performance des règles, alertes par MCC" },
    { src: "/projects/lcb-ft/alertes.png",    caption: "Gestion des alertes — score de risque coloré, table dense, audit trail automatique" },
    { src: "/projects/lcb-ft/regles.png",     caption: "Règles de détection — 7/9 règles actives, taux de faux positifs, toggles" },
  ],

  technicalParagraphs: [
    "L'interface doit fonctionner avec des données en temps réel — les alertes arrivent en continu depuis le core banking, SWIFT et les transactions. Chaque composant intègre des états de chargement, des états vides et des états d'erreur documentés.",
    "L'encodage couleur du risque (critique rouge, fort orange, moyen jaune, faible vert) est appliqué de façon systématique dans toute l'interface — pas uniquement dans les badges, mais dans les indicateurs, graphiques et filtres.",
  ],

  designParagraphs: [
    "Palette sobre : violet Sentinelle + gris neutres. La couleur est réservée à l'information critique, jamais à des fins décoratives. Un compliance officer ne doit jamais se demander si une couleur est significative.",
    "Densité maximale avec lisibilité maintenue. La table des alertes affiche 6 colonnes sans surcharge — un choix contraint par les besoins réels : les analystes comparent plusieurs champs avant de décider.",
  ],

  outcomes: [
    { title: "5 min par alerte",         desc: "Contre 30 min avec les processus Excel. Estimation basée sur les tests utilisateurs avec 3 compliance officers et 2 analystes junior." },
    { title: "Audit trail automatique",  desc: "Chaque action horodatée sans saisie manuelle. Conformité ACPR atteinte dès la conception, sans process parallèle." },
    { title: "4 écrans livrés",          desc: "Dashboard, alertes, règles de détection, analyse du risque — parcours de traitement complet de bout en bout." },
    { title: "0 changement d'outil",     desc: "Toutes les sources de données consolidées dans Sentinelle. L'analyste ne quitte plus l'interface pour reconstituer le contexte client." },
  ],

  learnings: [
    { n: "01", title: "La contrainte réglementaire est un guide de design", desc: "Les exigences ACPR ne limitent pas la créativité — elles la cadrent. Chaque contrainte (audit trail, délais, archivage) a généré une décision de design précise." },
    { n: "02", title: "La densité est une feature, pas un défaut",          desc: "Un tableau de bord compliance doit être dense. Essayer de simplifier à tout prix revient à retirer de l'information utile. La bonne question : comment rendre la densité lisible ?" },
    { n: "03", title: "Le profil utilisateur change tout",                   desc: "Un analyste et un superviseur n'utilisent pas le même écran de la même façon. Concevoir pour 4 profils a imposé une rigueur sur les droits et les vues qui a amélioré l'interface pour chacun." },
    { n: "04", title: "Tester avec des vrais experts révèle des angles morts", desc: "Les compliance officers ont identifié deux manques que je n'avais pas anticipés : la réassurance sur les clôtures irréversibles, et le résumé contextuel avant validation d'un soupçon." },
    { n: "05", title: "Un prototype codé dépasse le prototype Figma pour un outil pro", desc: "Sentinelle était testable dans le navigateur. Ça a changé la qualité des retours — les testeurs réagissaient à de vraies interactions, pas à des animations." },
  ],
};

const lcbftEn: CaseContent = {
  heroParagraphs: [
    "Compliance teams were handling AML alerts in Excel spreadsheets — no automatic prioritisation, no audit trail, no unified risk view.",
    "Solo UX/UI designer from research to interactive prototype. Work-study at a fintech — confidential client.",
    "Sentinelle — an alert-processing tool replacing manual workflows — 4 key screens, a sober design system, the full regulatory workflow.",
  ],

  meta: {
    role:    "UX/UI Designer",
    scope:   "Research · UX · UI · Design System",
    tools:   "Figma, FigJam, Notion",
    context: "Work-study fintech — confidential client",
  },

  missionParagraphs: [
    "Compliance officers spent an average of 30 minutes per alert in Excel spreadsheets: identifying the alert, pulling client context from multiple tools, manually documenting the decision. Without an automatic audit trail, every ACPR inspection became a painstaking reconstruction exercise.",
    "My mission: design a tool that cuts this down to 5 minutes per alert — without compromising regulatory rigour. The tool had to meet ACPR and TRACFIN requirements, automatically trace every decision, and be usable by 4 distinct user profiles with strictly separated access rights.",
  ],

  objectives: [
    { n: "01", title: "Reduce processing time",          desc: "From 30 to 5 minutes per alert, through consolidated client context and a guided workflow.", dark: true },
    { n: "02", title: "Guarantee automatic audit trail", desc: "Every action logged, timestamped, archived for 5 years. ACPR compliance without manual entry." },
    { n: "03", title: "Automatic risk prioritisation",   desc: "Critical / high / medium / low score calculated automatically. Urgent alerts surface to the top of the list." },
    { n: "04", title: "One tool for 4 profiles",         desc: "Analyst, supervisor, compliance officer, administrator. Strictly separated permissions, access strictly by profile." },
  ],

  strategicValues: [
    { n: "01", title: "Frictionless ACPR compliance",  desc: "Every decision traced automatically, archived for 5 years. Inspections become a verification, not a reconstruction." },
    { n: "02", title: "Fewer human errors",            desc: "A guided workflow reduces the risk of omissions or misclassifications. The decision stays human; the process is reliable." },
    { n: "03", title: "Team scalability",              desc: "The supervisor sees each analyst's workload in real time. Alert distribution becomes manageable." },
  ],

  challengeParagraphs: [
    "The real challenge wasn't technical — it was simplifying without betraying regulatory rigour. Existing tools (Actimize, NICE) are powerful but their interfaces are built for experts, not for speeding up daily processing for a team of 10 analysts.",
    "The main constraint: every decision must be traceable, timestamped, and archived for 5 years. The tool cannot simplify what regulation requires — it can only make the workflow smoother around those constraints.",
    "Second constraint: 4 profiles with very different rights (analyst, supervisor, compliance officer, administrator) on a shared interface. Without strict separation, the tool itself becomes a regulatory risk.",
  ],

  researchIntro: "5 interviews with compliance officers and AML analysts, an audit of ACPR/TRACFIN requirements, and a benchmark of existing tools (Actimize, NICE, Firco).",

  methodologies: [
    { title: "Compliance officer interviews", desc: "5 semi-structured interviews. Key pain points: alerts without client context, manual history reconstruction, fragmented audit trail across spreadsheets." },
    { title: "ACPR/TRACFIN regulatory audit", desc: "Mandatory timelines (24h for critical alerts), required documentation of every decision, 5-year archiving. These constraints became design decisions." },
    { title: "AML tool benchmark",            desc: "Analysis of Actimize, NICE Actimize, Firco. Powerful tools, complex interfaces — a clear opportunity to simplify without sacrificing rigour." },
  ],

  insightNeeds: [
    "See client context without switching tools",
    "Log every decision without manual entry",
    "Prioritise urgent alerts at a glance",
    "Share and monitor workload across analysts",
  ],

  insightOpportunities: [
    "Consolidate multi-source data into a single alert record",
    "Automatically log every action to the audit trail",
    "Encode risk by colour: critical red, high orange, medium yellow, low green",
    "Give supervisors a live workload view per analyst",
  ],

  personas: [
    { name: "Fatima", role: "AML Analyst",         desc: "Processes 20–40 alerts per day. Her problem: manually reconstructing client context from 3 different tools before she can make a decision." },
    { name: "Marc",   role: "Compliance Officer",   desc: "Validates suspicion decisions and prepares TRACFIN reports. His problem: impossible to monitor his team's workload without a centralised dashboard." },
  ],

  features: [
    { title: "Analytics dashboard",   desc: "4 real-time KPIs, detection rule performance, status breakdown, workload per analyst. All compliance activity at a glance." },
    { title: "Alert management",      desc: "Colour-coded risk score, clear and actionable statuses, dense 6-column table. Audit trail logged automatically at every action." },
    { title: "Detection rules",       desc: "View and configure the rules that trigger alerts. False-positive rate and alert volume per rule — identify rules that need recalibrating." },
    { title: "Risk analysis",         desc: "Client risk portfolio breakdown, closure reasons, alerts by MCC sector. Supervisor view to detect drifts and steer compliance from above." },
  ],

  screenshots: [
    { src: "/projects/lcb-ft/dashboard.png",  caption: "Dashboard — 4 KPIs, rule performance, alerts by MCC" },
    { src: "/projects/lcb-ft/alertes.png",    caption: "Alert management — colour-coded risk score, dense table, automatic audit trail" },
    { src: "/projects/lcb-ft/regles.png",     caption: "Detection rules — 7/9 active rules, false-positive rate, toggles" },
  ],

  technicalParagraphs: [
    "The interface must handle real-time data — alerts arrive continuously from core banking, SWIFT and transactions. Every component documents loading states, empty states and error states.",
    "Risk colour encoding (critical red, high orange, medium yellow, low green) is applied consistently across the entire interface — not just in badges but in indicators, charts and filters.",
  ],

  designParagraphs: [
    "Sober palette: Sentinelle violet + neutral greys. Colour is reserved for critical information, never decorative. A compliance officer should never wonder whether a colour is meaningful.",
    "Maximum density with maintained readability. The alert table shows 6 columns without feeling crowded — a constraint-driven choice: analysts compare multiple fields before deciding.",
  ],

  outcomes: [
    { title: "5 min per alert",       desc: "Down from 30 min with Excel workflows. Estimate based on user tests with 3 compliance officers and 2 junior analysts." },
    { title: "Automatic audit trail", desc: "Every action timestamped without manual entry. ACPR compliance built in from day one, no parallel process needed." },
    { title: "4 screens delivered",   desc: "Dashboard, alerts, detection rules, risk analysis — a complete processing journey from end to end." },
    { title: "0 tool switches",       desc: "All data sources consolidated in Sentinelle. Analysts never leave the interface to reconstruct client context." },
  ],

  learnings: [
    { n: "01", title: "Regulatory constraints guide design",           desc: "ACPR requirements don't limit creativity — they frame it. Every constraint (audit trail, timelines, archiving) generated a precise design decision." },
    { n: "02", title: "Density is a feature, not a flaw",             desc: "A compliance dashboard needs to be dense. Simplifying at all costs means removing useful information. The right question: how do you make density readable?" },
    { n: "03", title: "The user profile changes everything",           desc: "An analyst and a supervisor don't use the same screen the same way. Designing for 4 profiles enforced a rigour around rights and views that improved the interface for each one." },
    { n: "04", title: "Expert testing reveals blind spots",            desc: "Compliance officers identified two gaps I hadn't anticipated: reassurance on irreversible closures, and a contextual summary before validating a suspicion decision." },
    { n: "05", title: "A coded prototype beats Figma for a pro tool", desc: "Sentinelle was testable in the browser. It changed the quality of feedback — testers were reacting to real interactions, not Figma animations." },
  ],
};

/* ── Don Bosco (id: 6) ───────────────────────────────────────── */
const donBoscoFr: CaseContent = {
  heroParagraphs: [
    "Le site du Lycée Don Bosco présentait bien l'établissement, mais il ne transformait pas les visiteurs en élèves.",
    "UX/UI designer seule, de l'audit au prototype codé. Concept personnel.",
    LP_S,
  ],

  meta: {
    role:    "UX/UI Designer",
    scope:   "Audit · UX Research · UI · Prototype",
    tools:   "Figma, Notion",
    context: "Concept personnel — lycée privé Toulouse",
  },

  missionParagraphs: [
    "Le lycée a un enjeu simple : accueillir plus d'élèves à chaque rentrée. Entre janvier et mars, les élèves de 3e et leurs familles comparent plusieurs établissements, et le site est souvent leur premier contact. Ma mission était d'en faire un parcours qui mène de la découverte à la pré-inscription, sans toucher à la typographie, aux couleurs ni aux illustrations du lycée.",
    "Le lycée avait déjà de quoi convaincre : plus de vingt formations, 800 élèves, 90 % de réussite au bac, une histoire depuis 1878. Ces arguments n'étaient simplement pas placés là où un futur élève se décide.",
  ],

  objectives: [
    { n: "01", title: "Donner envie de rejoindre le lycée",    desc: "Un futur élève trouve vite une formation qui correspond à son niveau et à son projet.", dark: true },
    { n: "02", title: "Lever les doutes sans appeler",          desc: "Durée, diplôme, accès et stage se lisent directement dans la fiche formation." },
    { n: "03", title: "Faire venir aux portes ouvertes",        desc: "Une famille réserve sa visite en ligne, au moment où elle est intéressée." },
    { n: "04", title: "Transformer la visite en inscription",   desc: "La pré-inscription est accessible dès que la décision est prise." },
  ],

  strategicValues: [
    { n: "01", title: "Plus d'élèves à la rentrée",             desc: "Chaque étape du site mène à la suivante : découvrir une formation, visiter, se pré-inscrire. Moins de familles se perdent en route." },
    { n: "02", title: "Des visiteurs qu'on peut relancer",      desc: "Les portes ouvertes réservées en ligne donnent au lycée une liste de familles intéressées, avec un contact pour les suivre jusqu'à l'inscription." },
    { n: "03", title: "Se démarquer face aux autres lycées",    desc: "Les familles en comparent plusieurs. Une information complète et un parcours sans friction font la différence au moment du choix." },
  ],

  challengeParagraphs: [
    "Les visiteurs arrivaient sur le site, mais rien ne les menait jusqu'à l'inscription. L'accueil alignait quatre cartes « Rentrée » au texte identique. Les dates de portes ouvertes s'affichaient sans moyen de réserver. Dans les fiches formation, l'essentiel était noyé dans de longs paragraphes.",
    "La contrainte : améliorer le recrutement uniquement avec les composants, les couleurs et les illustrations existantes. J'ai donc travaillé sur le rôle des composants, pas sur leur apparence.",
    LP_S,
  ],

  insightNeeds: [
    "Trouver une formation qui correspond à son projet",
    "Visiter avant de s'engager",
    "Comprendre une formation en un coup d'œil",
    "S'inscrire sans téléphoner",
  ],

  insightOpportunities: [
    "Faire des cartes identiques un aiguillage",
    "Rendre chaque date de portes ouvertes réservable",
    "Remonter les repères clés sous le titre",
    "Garder la pré-inscription toujours visible",
  ],

  outcomes: [
    { title: "4 cartes → 4 chemins",      desc: "Chaque profil d'élève a maintenant son point d'entrée dès l'accueil." },
    { title: "0 → 3 dates réservables",   desc: "Les portes ouvertes deviennent une étape du recrutement, avec un contact à chaque réservation." },
    { title: "1 à 2 écrans",              desc: "Entre l'accueil et la pré-inscription, il n'y a plus qu'un ou deux écrans." },
    { title: "Prêt à mesurer",            desc: "Les indicateurs à suivre sont définis : réservations aux portes ouvertes, pré-inscriptions en ligne, puis inscriptions à la rentrée." },
  ],

  learnings: [
    { n: "01", title: LP_S, desc: LP_M },
    { n: "02", title: LP_S, desc: LP_M },
    { n: "03", title: LP_S, desc: LP_M },
    { n: "04", title: LP_S, desc: LP_M },
    { n: "05", title: "Un concept reste une hypothèse", desc: "Ce projet n'a pas encore été mesuré. La prochaine étape : suivre les réservations et les pré-inscriptions pour vérifier qu'il attire vraiment plus d'élèves." },
  ],
};

const donBoscoEn: CaseContent = {
  heroParagraphs: [
    "The Lycée Don Bosco website presented the school well, but it didn't turn visitors into students.",
    "UX/UI designer, solo, from audit to coded prototype. Personal concept.",
    LP_S,
  ],

  meta: {
    role:    "UX/UI Designer",
    scope:   "Audit · UX Research · UI · Prototype",
    tools:   "Figma, Notion",
    context: "Personal concept — private school Toulouse",
  },

  missionParagraphs: [
    "The school has a simple challenge: welcome more students every year. Between January and March, 9th-grade students and their families compare several schools, and the website is often their first contact. My mission was to turn it into a journey from discovery to pre-enrollment, without changing the school's typography, colours, or illustrations.",
    "The school already had plenty to convince: over twenty programs, 800 students, 90% baccalaureate pass rate, a history dating back to 1878. These arguments were simply not placed where a prospective student makes their decision.",
  ],

  objectives: [
    { n: "01", title: "Make the school appealing",           desc: "A prospective student quickly finds a program matching their level and project.", dark: true },
    { n: "02", title: "Answer doubts without a phone call",  desc: "Duration, diploma, access and internship are readable directly on the program page." },
    { n: "03", title: "Drive open-day attendance",           desc: "A family books their visit online, at the moment they are interested." },
    { n: "04", title: "Turn visits into enrollments",        desc: "Pre-enrollment is accessible as soon as the decision is made." },
  ],

  strategicValues: [
    { n: "01", title: "More students at the start of term",   desc: "Each step of the site leads to the next: discover a program, visit, pre-enroll. Fewer families get lost along the way." },
    { n: "02", title: "Visitors the school can follow up",    desc: "Open days booked online give the school a list of interested families, with a contact to follow up until enrollment." },
    { n: "03", title: "Stand out from competing schools",     desc: "Families compare several schools. Complete information and a frictionless journey make the difference at decision time." },
  ],

  challengeParagraphs: [
    "Visitors came to the website, but nothing guided them toward enrollment. The homepage lined up four identical 'New Term' cards with the same text. Open day dates were listed with no way to book. In program pages, the essentials were buried in long paragraphs.",
    "The constraint: improve recruitment using only the existing components, colours, and illustrations. So I worked on the role of components, not their appearance.",
    LP_S,
  ],

  insightNeeds: [
    "Find a program matching their project",
    "Visit before committing",
    "Understand a program at a glance",
    "Enroll without making a phone call",
  ],

  insightOpportunities: [
    "Turn identical cards into a navigation guide",
    "Make every open day date bookable",
    "Surface key facts below the title",
    "Keep pre-enrollment always visible",
  ],

  outcomes: [
    { title: "4 cards → 4 paths",         desc: "Every student profile now has its own entry point from the homepage." },
    { title: "0 → 3 bookable dates",      desc: "Open days become a recruitment step, with a contact for every booking." },
    { title: "1 to 2 screens",            desc: "From the homepage to pre-enrollment, there are now only one or two screens." },
    { title: "Ready to measure",          desc: "KPIs are defined: open day bookings, online pre-enrollments, then enrollments at term start." },
  ],

  learnings: [
    { n: "01", title: LP_S, desc: LP_M },
    { n: "02", title: LP_S, desc: LP_M },
    { n: "03", title: LP_S, desc: LP_M },
    { n: "04", title: LP_S, desc: LP_M },
    { n: "05", title: "A concept remains a hypothesis", desc: "This project has not been measured yet. The next step: track bookings and pre-enrollments to verify it actually attracts more students." },
  ],
};

/* ── PayNow (id: 3) ──────────────────────────────────────────── */
const paynowFr: CaseContent = {
  heroParagraphs: [
    "PayNow est une plateforme de paiement B2B permettant aux commerçants en ligne de piloter leurs encaissements, gérer leurs transactions et configurer leurs moyens de paiement. Avec un score SUS initial de 51/100, l'interface révélait un besoin important de simplification.",
  ],

  meta: {
    role:    "UX/UI Designer — conception en autonomie",
    scope:   "5 modules : Dashboard, Transactions, Alias, Abonnements, Personnalisation",
    tools:   "Figma, FigJam, Notion",
    context: "Architecture technique existante, sans modification structurelle",
  },

  missionTitle: "Un outil métier puissant, mais difficile à prendre en main.",

  missionParagraphs: [
    "PayNow centralisait des opérations essentielles à l'activité quotidienne des commerçants : suivi des encaissements, consultation des transactions, gestion des abonnements et configuration des moyens de paiement. Pourtant, l'interface ne facilitait pas suffisamment ces usages.",
    "Le véritable enjeu : transformer une interface technique, pensée autour des fonctionnalités du système de paiement, en un outil métier pensé autour des tâches quotidiennes des commerçants — sans modifier l'architecture technique existante.",
  ],

  paynowChallenges: [
    { n: "01", title: "Une complexité terminologique", desc: "Des libellés issus du vocabulaire bancaire, comme « Merchant entity name » ou « Acquiring bank reference », rendaient certaines informations difficiles à comprendre sans connaissance préalable du secteur." },
    { n: "02", title: "Un manque de contrôle sur les données", desc: "Les tableaux de transactions ne proposaient pas suffisamment de possibilités de tri et de filtrage. Retrouver une opération précise devenait fastidieux." },
    { n: "03", title: "Une organisation peu intuitive", desc: "La hiérarchie des informations et la navigation ne reflétaient pas toujours les besoins réels des utilisateurs, ce qui compliquait l'accès aux fonctionnalités." },
  ],

  objectives: [
    { n: "01", title: "Améliorer l'utilisabilité globale", desc: "Faire progresser le score SUS de 51 à 84+, afin de rapprocher l'expérience d'un niveau d'utilisabilité jugé excellent. Indicateur : score SUS.", dark: true },
    { n: "02", title: "Faciliter le pilotage de l'activité", desc: "Donner une vision immédiate des performances et des éventuelles anomalies grâce à une hiérarchie claire des indicateurs clés. Indicateurs : temps d'identification d'une anomalie, compréhension du dashboard." },
    { n: "03", title: "Renforcer l'autonomie des commerçants", desc: "Simplifier la recherche d'informations et la configuration du compte pour limiter les situations nécessitant l'intervention du support. Indicateurs : réussite des tâches, recours au support." },
    { n: "04", title: "Moderniser l'expérience d'utilisation", desc: "Adopter des conventions d'interface familières aux utilisateurs des plateformes modernes, tout en respectant les contraintes techniques existantes. Indicateur : cohérence et compréhension de l'interface." },
  ],

  researchIntro: "La phase de recherche avait pour objectif de comprendre comment les commerçants utilisaient réellement PayNow, d'identifier leurs principaux points de friction et de confronter leurs besoins à l'organisation actuelle de la plateforme.",

  methodologies: [
    { title: "Entretiens semi-directifs (4 participants, 45 à 60 min)", desc: "Identifier les difficultés rencontrées, les attentes et les besoins récurrents dans l'utilisation de la plateforme. Les échanges ont fait ressortir les difficultés liées au vocabulaire bancaire, à la recherche de transactions et à la compréhension de la navigation." },
    { title: "Observation en situation réelle", desc: "Observer les utilisateurs dans leur environnement de travail pour identifier les comportements que les entretiens ne permettent pas toujours de révéler. Cette approche a mis en évidence des stratégies de contournement : évitement de certains écrans et recours au support plutôt qu'à l'exploration de l'interface." },
    { title: "Audit fonctionnel & benchmark", desc: "Cartographier les écrans et les fonctionnalités existantes, puis comparer l'expérience à celles de Stripe, Adyen, Mollie et PayPlug. Identifier les conventions d'interface pertinentes, les bonnes pratiques de lisibilité et les opportunités d'amélioration." },
  ],

  paynowInsights: [
    { n: "01", title: "Les utilisateurs veulent comprendre leur activité sans avoir à interpréter les données.", opportunity: "Créer un dashboard synthétique qui priorise les indicateurs essentiels et facilite la détection des anomalies." },
    { n: "02", title: "Retrouver une transaction ne devrait pas nécessiter de connaître précisément sa référence.", opportunity: "Structurer les tableaux autour de filtres multi-critères, d'une recherche accessible et d'une hiérarchie d'informations claire." },
    { n: "03", title: "Les utilisateurs ne devraient pas avoir besoin de connaissances bancaires pour configurer leur compte.", opportunity: "Simplifier les libellés, organiser les réglages par intention et rendre les conséquences des actions plus compréhensibles." },
    { n: "04", title: "La personnalisation doit être suffisamment prévisible pour inspirer confiance.", opportunity: "Intégrer un aperçu en temps réel et des garde-fous visuels pour sécuriser les modifications." },
  ],

  personas: [
    { name: "Sophie", role: "Commerçante indépendante", desc: "Gère seule sa boutique e-commerce et ses opérations quotidiennes. Objectif : vérifier rapidement ses encaissements. Frustration : comprendre des termes techniques. Besoin : une interface simple et rassurante." },
    { name: "Thomas", role: "Gestionnaire de comptes PSP", desc: "Supervise plusieurs comptes commerçants et leurs performances. Objectif : détecter rapidement les anomalies. Frustration : devoir exporter les données pour les analyser. Besoin : des outils de suivi et de filtrage efficaces." },
  ],

  paynowDesignPrinciples: [
    { n: "01", title: "Rendre l'information immédiatement compréhensible", desc: "Prioriser les données essentielles, simplifier les libellés et réduire la charge cognitive." },
    { n: "02", title: "Donner le contrôle sur les données", desc: "Faciliter la recherche, le tri, le filtrage et l'analyse des transactions." },
    { n: "03", title: "Favoriser l'autonomie", desc: "Organiser les fonctionnalités selon les intentions des utilisateurs plutôt que selon la logique technique du système." },
    { n: "04", title: "Rendre les actions prévisibles", desc: "Fournir des aperçus, des retours visuels et des mécanismes de prévention des erreurs." },
  ],

  userFlows: [
    { title: "Retrouver une transaction", steps: ["Accéder au module Transactions", "Renseigner un critère de recherche ou plusieurs filtres", "Identifier la transaction dans la liste", "Consulter ses détails et son statut"] },
    { title: "Personnaliser sa page de paiement", steps: ["Accéder aux paramètres de personnalisation", "Modifier les éléments de marque", "Visualiser le rendu en temps réel", "Valider les modifications"] },
  ],

  paynowModules: [
    {
      title: "Dashboard",
      subtitle: "Piloter son activité en un coup d'œil",
      problem: "Les utilisateurs devaient parcourir plusieurs sections pour comprendre l'état de leur activité.",
      decision: "Hiérarchiser les indicateurs selon leur importance opérationnelle et rapprocher les données essentielles.",
      solution: "Un tableau de bord organisé autour des volumes d'encaissement, du taux d'acceptation et du panier moyen, complété par des visualisations permettant de suivre les évolutions sur 30 jours.",
      src: "/paynow-screens/dashboard.png",
    },
    {
      title: "Transactions",
      subtitle: "Retrouver rapidement une opération",
      problem: "Les listes de transactions étaient difficiles à parcourir et ne permettaient pas de retrouver efficacement une opération précise.",
      decision: "Donner davantage de contrôle aux utilisateurs sur l'exploration des données.",
      solution: "Une table structurée avec recherche, filtres multi-critères, tri et informations hiérarchisées. Les actions contextuelles sont accessibles directement par ligne via un menu positionné dynamiquement.",
      src: "/paynow-screens/transactions.png",
    },
    {
      title: "Alias",
      subtitle: "Comprendre les liens entre alias et abonnements",
      problem: "Les fonctionnalités de gestion des alias étaient difficiles à appréhender dans leur organisation et leur vocabulaire.",
      decision: "Organiser les informations autour des besoins opérationnels et clarifier les liens entre alias et abonnements.",
      solution: "Une interface structurée avec des libellés explicites, une meilleure hiérarchie des informations et une pagination lisible.",
      src: "/paynow-screens/alias.png",
    },
    {
      title: "Abonnements",
      subtitle: "Suivre la récurrence et les prochains prélèvements",
      problem: "La gestion des abonnements manquait de clarté sur les montants récurrents et les échéances à venir.",
      decision: "Mettre en avant les indicateurs de récurrence et faciliter la lecture des prochains prélèvements.",
      solution: "Suivi du revenu récurrent (MRR), visualisation des prochains prélèvements et des fréquences, avec une pagination claire.",
      src: "/paynow-screens/abonnements.png",
    },
    {
      title: "Personnalisation",
      subtitle: "Configurer en toute confiance",
      problem: "Les utilisateurs manquaient de visibilité sur le rendu final de leurs modifications.",
      decision: "Réduire l'incertitude en rapprochant les réglages de leur résultat visuel.",
      solution: "Une interface de personnalisation intégrant un aperçu en temps réel et des contrôles de contraste RGAA (seuil 4,5:1) dès le choix des couleurs.",
      src: "/paynow-screens/personnalisation.png",
    },
  ],

  outcomes: [
    { title: "SUS 51 → 84/100", desc: "Progression mesurée lors des tests utilisateurs sur les cinq modules refondus, faisant passer l'expérience sous le seuil critique vers un niveau nettement plus fluide." },
    { title: "5 modules refondus", desc: "Dashboard, Transactions, Alias, Abonnements et Personnalisation repensés autour du parcours commerçant réel." },
    { title: "Langage clarifié", desc: "Remplacement des termes bancaires opaques par un vocabulaire métier compréhensible. Validé avec les testeurs." },
    { title: "Garde-fous intégrés", desc: "Contrôle de contraste RGAA (4,5:1) dans le module de personnalisation. Chaque couleur commerçant testée en temps réel." },
  ],

  learnings: [
    { n: "01", title: "Un chiffre clair facilite l'alignement", desc: "Faire passer le SUS de 51 à 84 a donné un repère concret et partagé pour ancrer les décisions UX auprès des parties prenantes." },
    { n: "02", title: "Observer révèle l'évitement", desc: "L'observation en situation réelle a montré que les utilisateurs contournaient parfois l'interface par manque de confiance plutôt que de signaler un blocage formel." },
    { n: "03", title: "Densité maîtrisée plutôt que vide artificiel", desc: "Sur un back-office métier, la densité d'information n'est pas un défaut si la typographie, l'alignement et les filtres hiérarchisent l'essentiel." },
    { n: "04", title: "La clarté passe aussi par l'architecture de l'information", desc: "Reformuler un libellé ne suffit pas si les fonctions restent éparpillées ou mal regroupées ; l'organisation des rubriques doit refléter la tâche réelle de l'utilisateur." },
    { n: "05", title: "L'aperçu en direct sécurise l'action", desc: "Voir immédiatement le résultat de ses réglages réduit l'hésitation et l'abandon sur des tâches sensibles." },
  ],
};

const paynowEn: CaseContent = {
  heroParagraphs: [
    "PayNow is a B2B payment platform enabling online merchants to monitor their revenue, manage transactions, and configure their payment methods. With an initial SUS score of 51/100, the interface called for significant simplification.",
  ],

  meta: {
    role:    "UX/UI Designer — solo ownership",
    scope:   "5 modules: Dashboard, Transactions, Aliases, Subscriptions, Customisation",
    tools:   "Figma, FigJam, Notion",
    context: "Existing technical architecture, no structural changes",
  },

  missionTitle: "A powerful business tool, but hard to get into.",

  missionParagraphs: [
    "PayNow centralised operations essential to merchants' day-to-day activity: tracking revenue, consulting transactions, managing subscriptions, and configuring payment methods. Yet the interface didn't support these tasks well enough.",
    "The real challenge: transforming a technical interface — built around payment system features — into a business tool designed around merchants' actual daily tasks, without changing the underlying technical architecture.",
  ],

  paynowChallenges: [
    { n: "01", title: "Terminology complexity", desc: "Labels drawn from banking vocabulary — such as 'Merchant entity name' or 'Acquiring bank reference' — made certain information difficult to understand without prior sector knowledge." },
    { n: "02", title: "Lack of control over data", desc: "Transaction tables didn't offer enough sorting and filtering options. Finding a specific operation was tedious." },
    { n: "03", title: "Unintuitive organisation", desc: "The information hierarchy and navigation didn't always reflect actual user needs, which made accessing features harder than it needed to be." },
  ],

  objectives: [
    { n: "01", title: "Improve overall usability", desc: "Move the SUS score from 51 to 84+, bringing the experience close to what's considered excellent usability. Metric: SUS score.", dark: true },
    { n: "02", title: "Simplify activity monitoring", desc: "Give an immediate view of performance and potential anomalies through a clear hierarchy of key indicators. Metrics: time to identify an anomaly, dashboard comprehension." },
    { n: "03", title: "Strengthen merchant autonomy", desc: "Simplify information search and account configuration to reduce situations requiring support intervention. Metrics: task success rate, support requests." },
    { n: "04", title: "Modernise the experience", desc: "Adopt interface conventions familiar to users of modern platforms, while respecting existing technical constraints. Metric: interface consistency and comprehension." },
  ],

  researchIntro: "The research phase aimed to understand how merchants actually used PayNow, identify their main friction points, and compare their needs against the platform's current organisation.",

  methodologies: [
    { title: "Semi-structured interviews (4 participants, 45–60 min)", desc: "Identify recurring difficulties, expectations, and needs in platform use. Conversations highlighted issues with banking vocabulary, transaction search, and navigation comprehension." },
    { title: "Contextual observation", desc: "Observing users in their work environment to identify behaviours that interviews don't always surface. This approach revealed workaround strategies: avoiding certain screens and calling support rather than exploring the interface." },
    { title: "Functional audit & benchmark", desc: "Mapping existing screens and features, then comparing the experience with Stripe, Adyen, Mollie, and PayPlug. Identifying relevant interface conventions, readability best practices, and improvement opportunities." },
  ],

  paynowInsights: [
    { n: "01", title: "Users want to understand their activity without having to interpret data.", opportunity: "Create a concise dashboard that prioritises essential indicators and makes anomaly detection easy." },
    { n: "02", title: "Finding a transaction shouldn't require knowing its exact reference.", opportunity: "Structure tables around multi-criteria filters, accessible search, and a clear information hierarchy." },
    { n: "03", title: "Users shouldn't need banking knowledge to configure their account.", opportunity: "Simplify labels, organise settings by intent, and make the consequences of actions clearer." },
    { n: "04", title: "Customisation must be predictable enough to inspire confidence.", opportunity: "Build in a real-time preview and visual safeguards to secure modifications." },
  ],

  personas: [
    { name: "Sophie", role: "Independent merchant", desc: "Runs her e-commerce shop alone and handles all daily operations. Goal: quickly verify her revenue. Frustration: understanding technical terms. Need: a simple, reassuring interface." },
    { name: "Thomas", role: "PSP account manager", desc: "Oversees multiple merchant accounts and their performance. Goal: quickly detect anomalies. Frustration: having to export data to analyse it. Need: effective monitoring and filtering tools." },
  ],

  paynowDesignPrinciples: [
    { n: "01", title: "Make information immediately understandable", desc: "Prioritise essential data, simplify labels, and reduce cognitive load." },
    { n: "02", title: "Give control over data", desc: "Make searching, sorting, filtering, and analysing transactions easy." },
    { n: "03", title: "Support autonomy", desc: "Organise features around user intentions rather than the system's technical logic." },
    { n: "04", title: "Make actions predictable", desc: "Provide previews, visual feedback, and error prevention mechanisms." },
  ],

  userFlows: [
    { title: "Find a transaction", steps: ["Access the Transactions module", "Enter a search term or apply filters", "Identify the transaction in the list", "View its details and status"] },
    { title: "Customise the payment page", steps: ["Access the customisation settings", "Edit brand elements", "Preview the result in real time", "Confirm the changes"] },
  ],

  paynowModules: [
    {
      title: "Dashboard",
      subtitle: "Monitor activity at a glance",
      problem: "Users had to browse multiple sections to understand the state of their activity.",
      decision: "Prioritise indicators by operational importance and surface essential data upfront.",
      solution: "A dashboard organised around revenue volume, acceptance rate, and average basket — complemented by visualisations tracking 30-day trends.",
      src: "/paynow-screens/dashboard.png",
    },
    {
      title: "Transactions",
      subtitle: "Find an operation quickly",
      problem: "Transaction lists were hard to browse and didn't make it easy to locate a specific operation.",
      decision: "Give users more control over data exploration.",
      solution: "A structured table with search, multi-criteria filters, sorting, and hierarchical information. Contextual actions are accessible per row via a dynamically positioned menu.",
      src: "/paynow-screens/transactions.png",
    },
    {
      title: "Aliases",
      subtitle: "Understand the links between aliases and subscriptions",
      problem: "Alias management features were hard to grasp in their organisation and vocabulary.",
      decision: "Organise information around operational needs and clarify the links between aliases and subscriptions.",
      solution: "A structured interface with explicit labels, improved information hierarchy, and readable pagination.",
      src: "/paynow-screens/alias.png",
    },
    {
      title: "Subscriptions",
      subtitle: "Track recurrence and upcoming charges",
      problem: "Subscription management lacked clarity on recurring amounts and upcoming payment dates.",
      decision: "Highlight recurrence indicators and make upcoming charge reading easier.",
      solution: "Recurring revenue tracking (MRR), visualisation of upcoming charges and frequencies, with clear pagination.",
      src: "/paynow-screens/abonnements.png",
    },
    {
      title: "Customisation",
      subtitle: "Configure with confidence",
      problem: "Users lacked visibility over the final result of their modifications.",
      decision: "Reduce uncertainty by bringing settings closer to their visual outcome.",
      solution: "A customisation interface with real-time preview and RGAA contrast checks (4.5:1 threshold) built directly into colour selection.",
      src: "/paynow-screens/personnalisation.png",
    },
  ],

  outcomes: [
    { title: "SUS 51 → 84/100", desc: "Improvement measured during user testing across all five redesigned modules, moving the experience from below the critical threshold to a clearly fluid level." },
    { title: "5 modules redesigned", desc: "Dashboard, Transactions, Aliases, Subscriptions, and Customisation rethought around the real merchant journey." },
    { title: "Language clarified", desc: "Opaque banking terms replaced by understandable business vocabulary. Validated with testers." },
    { title: "Safeguards built in", desc: "RGAA contrast checking (4.5:1) integrated into the customisation module. Every merchant colour tested in real time." },
  ],

  learnings: [
    { n: "01", title: "A clear number makes alignment easier", desc: "Moving from 51 to 84 gave a concrete, shared reference point to anchor UX decisions with stakeholders." },
    { n: "02", title: "Observation reveals avoidance", desc: "Contextual observation showed that users sometimes worked around the interface out of distrust rather than flagging a formal blocker." },
    { n: "03", title: "Controlled density over artificial whitespace", desc: "In a business back-office, information density isn't a flaw if typography, alignment, and filters prioritise what matters." },
    { n: "04", title: "Clarity also depends on information architecture", desc: "Rewriting a label isn't enough if features remain scattered or poorly grouped; section organisation must reflect the user's real task." },
    { n: "05", title: "A live preview secures the action", desc: "Seeing the immediate result of a setting change reduces hesitation and abandonment on sensitive tasks." },
  ],
};

/* ── Lisière / E-commerce (id: 1) ───────────────────────────── */
const ecommerceFr: CaseContent = {
  heroParagraphs: [
    "Refonte complète du parcours d'achat d'une marque de prêt-à-porter française, du panier à la confirmation de commande : architecture du tunnel, formulaires, livraison, intégration des moyens de paiement et microcopie.",
    "Tunnel passé de 5 étapes et 14 champs à 2 étapes de saisie et 8 champs — le même prix, la même date et la même URL du panier à la confirmation.",
  ],

  meta: {
    role:    "UX/UI designer – recherche, conception, prototypage, spécifications",
    scope:   "Panier, livraison, paiement, authentification 3-D Secure, confirmation – desktop et mobile",
    tools:   "Figma, FigJam, Notion",
    context: "Concept personnel – marque et site fictifs",
  },

  missionTitle: "Un tunnel qui faisait douter au pire moment",

  missionParagraphs: [
    "Les visiteurs ajoutaient au panier, mais une grande partie abandonnait entre le panier et le paiement. L'audit heuristique a fait ressortir trois familles de freins : l'effort (trop d'étapes et de champs), les mauvaises surprises (frais de port et délais révélés tard) et le manque de confiance au paiement (redirection vers une page externe, peu de moyens de paiement, messages d'erreur génériques).",
    "Le tunnel existant comptait 5 étapes et 14 champs : Panier → Connexion obligatoire → Adresse → Livraison → Paiement (page externe). Création de compte imposée avant de pouvoir commander, frais de port révélés seulement à l'étape livraison, redirection vers le prestataire de paiement avec un design différent.",
  ],

  objectives: [
    { n: "01", title: "Réduire l'effort",                   desc: "Passer de 5 étapes et 14 champs à 2 étapes de saisie et 8 champs. Supprimer tout champ qui ne sert pas directement à livrer (civilité, date de naissance, double saisie e-mail).", dark: true },
    { n: "02", title: "Éliminer les mauvaises surprises",   desc: "Afficher le seuil de livraison offerte, la date précise de livraison et le total définitif dès le panier. Le montant ne change plus entre les étapes." },
    { n: "03", title: "Renforcer la confiance au paiement", desc: "Champs carte intégrés à la page (iframes du PSP), 6 moyens de paiement, bouton « Payer 224,00 € » avec le montant exact, prévention de l'authentification 3-D Secure." },
    { n: "04", title: "Commander sans créer de compte",     desc: "Invité par défaut, e-mail capté en premier (relance panier possible avec consentement). Compte proposé après l'achat, en un seul champ." },
  ],

  strategicValues: [
    { n: "01", title: "Taux de passage panier → commande", desc: "Chaque friction supprimée (étape, champ, mauvaise surprise) réduit la probabilité d'abandon. L'enjeu est mesuré en test A/B sur le taux de passage et l'abandon par étape." },
    { n: "02", title: "Accessibilité du panier élevé",     desc: "Le paiement en 3 ou 4 fois sans frais (Alma) rend accessibles les paniers supérieurs à 150 €. Les portefeuilles natifs (Apple Pay, Google Pay) réduisent le tunnel à une validation biométrique." },
    { n: "03", title: "Confiance de marque",               desc: "L'URL qui ne change pas, le design cohérent du PSP, le bouton avec le montant exact : chaque micro-décision construit ou détruit la confiance au moment le plus sensible du parcours." },
  ],

  challengeParagraphs: [
    "L'enjeu principal était de simplifier sans sacrifier l'information. Chaque champ supprimé devait avoir une justification claire ; chaque information cachée devait rester accessible à ceux qui en avaient besoin — le code promo replié derrière un lien discret sert ceux qui en ont un, sans créer de frustration chez les autres.",
    "Côté technique, l'intégration du paiement sans redirection imposait de travailler avec les champs hébergés du PSP (iframes stylées) pour garder le client sur lisiere-paris.fr du début à la fin, tout en respectant les contraintes PCI DSS et la réglementation DSP2 sur l'authentification forte 3-D Secure 2.",
  ],

  researchIntro: "L'audit a combiné une analyse heuristique du tunnel existant, un benchmark de tunnels e-commerce à forte conversion et une étude des patterns de réassurance contextuelle pour identifier les points d'abandon.",

  methodologies: [
    { title: "Audit heuristique du tunnel existant", desc: "Cartographie des frictions par famille : effort cognitif, mauvaises surprises, ruptures de confiance. 5 étapes, 14 champs, connexion obligatoire, redirection externe — chaque point d'abandon identifié et hiérarchisé." },
    { title: "Benchmark tunnels e-commerce",         desc: "Analyse de Sézane, Veja, Typology, Back Market, Vestiaire Collective, Jacquemus, Lemaire, Luisaviaroma. 3 patterns communs à forte conversion : récapitulatif sticky, disclosure progressive des formulaires, réassurance contextuelle au bon moment." },
    { title: "Spécifications techniques paiement",   desc: "Cadrage du mode d'intégration PSP (champs hébergés vs redirection), gestion du 3-D Secure 2 avec envoi de données enrichies, détection des portefeuilles natifs (Apple Pay, Google Pay), conformité UE 2015/751 sur les cartes co-badgées." },
  ],

  insightNeeds: [
    "Connaître le total exact (livraison incluse) avant de s'engager",
    "Commander sans créer de compte ni subir de contrainte supplémentaire",
    "Payer avec son moyen de paiement habituel (Apple Pay, PayPal, carte)",
    "Avoir une date de livraison précise, pas un délai vague en jours ouvrés",
  ],

  insightOpportunities: [
    "Seuil de livraison offerte et date précise visibles dès le panier",
    "Invité par défaut — connexion et création de compte jamais imposées avant l'achat",
    "Paiement express (Apple Pay, PayPal) court-circuitant le tunnel en une validation biométrique",
    "Champs carte intégrés à la page, bouton avec le montant exact, prévention du 3-D Secure annoncée",
  ],

  features: [
    { title: "Panier optimisé",        desc: "Seuil de livraison offerte avec barre de progression, date précise (« sam. 12 déc. »), paiement express Apple Pay / PayPal, code promo replié, modification quantité et favoris sans quitter le panier." },
    { title: "Livraison en 8 champs",  desc: "Coordonnées et adresse sur un seul écran. Autocomplétion d'adresse via API, invité par défaut, chaque champ justifié. Livraison comparée par date et prix, option gratuite présélectionnée." },
    { title: "Paiement intégré",       desc: "Iframes du PSP stylées aux couleurs du site : même URL, même design, PCI DSS simplifié. 6 moyens de paiement, bouton « Payer 224,00 € », détection des cartes co-badgées, paiement fractionné chiffré avant sélection." },
    { title: "Mobile & états limites", desc: "Portefeuille natif en tête (Apple Pay / Google Pay détectés par l'API du navigateur), bouton fixe à portée de pouce. Écran d'attente 3-D Secure dans le style du site. Refus sans culpabiliser, erreur sous le bon champ, panier conservé." },
  ],

  screenshots: [
    { src: "/projects/lisiere/panier.png",          caption: "Panier — seuil de livraison offerte, date précise, paiement express" },
    { src: "/projects/lisiere/livraison.png",       caption: "Livraison — commander en invité, 8 champs, autocomplétion d'adresse" },
    { src: "/projects/lisiere/paiement.png",        caption: "Paiement — champs intégrés (iframes PSP), 6 moyens de paiement, bouton avec montant" },
    { src: "/projects/lisiere/mobile-paiement.png", caption: "Mobile — portefeuille natif en tête, bouton fixe en bas", mobile: true },
    { src: "/projects/lisiere/mobile-3ds.png",      caption: "3-D Secure — écran d'attente dans le style du site", mobile: true },
    { src: "/projects/lisiere/mobile-refus.png",    caption: "Refus — rassurer sur le débit, dire quoi faire, garder le panier", mobile: true },
    { src: "/projects/lisiere/confirmation.png",    caption: "Confirmation — frise datée, création de compte en un seul champ après l'achat" },
  ],

  technicalParagraphs: [
    "Le paiement est intégré via les champs hébergés du PSP (iframes stylées via son API) : le client reste sur lisiere-paris.fr du début à la fin. Les données carte ne transitent jamais par les serveurs de la marque — conformité PCI DSS simplifiée. Formatage automatique par groupes de 4 chiffres, clavier numérique sur mobile.",
    "L'authentification forte 3-D Secure 2 est mise en œuvre avec envoi des données enrichies (adresse, e-mail, appareil) et demande d'exemptions DSP2 pour maximiser les parcours sans friction. Les cartes co-badgées suivent le règlement (UE) 2015/751 : détection du BIN, réseau CB proposé par défaut, choix du réseau laissé au client.",
    "Les portefeuilles Apple Pay et Google Pay sont détectés via l'API du navigateur et affichés uniquement si l'appareil les supporte. La tokenisation des cartes est réservée aux clients connectés, avec case à cocher décochée par défaut. Les codes de refus du PSP sont mappés à des messages contextuels (fonds insuffisants, carte expirée, authentification échouée).",
  ],

  designParagraphs: [
    "Chaque mot du tunnel a été réécrit pour dire ce qui va se passer : « Passer commande » au lieu de « Valider mon panier », « Payer 224,00 € » au lieu de « Valider », erreurs contextuelles sous chaque champ au lieu d'un message générique en haut de page. Le téléphone mobile est justifié sous son champ : « uniquement pour le transporteur, en cas de souci de livraison. »",
    "Accessibilité RGAA : étiquettes visibles et liées à chaque champ (critère 11.1), attributs autocomplete sur les données personnelles et de carte (critère 11.13), messages d'erreur sous le champ concerné avec indication du format attendu (critère 11.10), contrastes 4,5:1 minimum (critère 3.2), zones cliquables d'au moins 44 px sur mobile.",
  ],

  outcomes: [
    { title: "5 → 2 étapes de saisie",      desc: "Tunnel réduit de 14 à 8 champs. Connexion obligatoire et création de compte supprimées. Paiement express disponible dès le panier pour court-circuiter le tunnel." },
    { title: "6 moyens de paiement",         desc: "Apple Pay, Google Pay, PayPal, carte bancaire (champs hébergés PSP), paiement en 3 ou 4 fois sans frais (Alma), carte cadeau Lisière." },
    { title: "Zéro mauvaise surprise",        desc: "Total, livraison et date visibles dès le panier. Le même montant du panier à la confirmation. Code promo accessible sans créer de distraction pour les autres." },
    { title: "RGAA et accessibilité mobile", desc: "Contrastes 4,5:1 minimum, zones cliquables 44 px, autocomplete sur tous les champs personnels, erreurs contextuelles sous chaque champ incriminé." },
  ],

  learnings: [
    { n: "01", title: "Une promesse tenue de bout en bout",              desc: "La plupart des gains dans un tunnel d'achat ne viennent pas d'un bouton plus visible mais d'une promesse tenue : le même prix, la même date, le même site, du panier à la confirmation." },
    { n: "02", title: "Supprimer un champ est une décision de design",   desc: "Civilité, date de naissance, double saisie de l'e-mail : supprimés parce qu'ils ne servent pas à livrer. Le téléphone reste, avec son explication sous le champ. Chaque absence a une raison." },
    { n: "03", title: "Le moment de créer le compte est un levier",      desc: "Imposer la création de compte avant la commande génère des abandons. Le proposer après, avec e-mail et adresse déjà remplis, en fait un service — et non un obstacle." },
    { n: "04", title: "La confiance se construit sur chaque micro-décision", desc: "L'URL qui ne change pas, le bouton avec le montant exact, le message d'attente 3-D Secure, l'erreur sous le bon champ : aucun élément n'est spectaculaire, mais leur ensemble détermine si le client clique sur « Payer »." },
    { n: "05", title: "La microcopie est de la conception, pas de la rédaction", desc: "Réécrire « Champ invalide » en « Il manque un chiffre : le numéro de carte en compte 16. » n'est pas une correction de formulation — c'est une décision UX qui réduit les abandons au moment le plus sensible du parcours." },
  ],

  conclusion: "Dans un tunnel d'achat, la plupart des gains ne viennent pas d'un bouton plus visible mais d'une promesse tenue de bout en bout : le même prix, la même date, le même site, du panier à la confirmation.",
  conclusionAttribution: "Lisière est une marque fictive. Concept personnel – Anna Vignaud, 2026",

  diagnostic: {
    sectionN: "02", sectionLabel: "Diagnostic",
    sectionTitle: "Du tunnel en 5 étapes au tunnel en 2 étapes de saisie",
    before: {
      label: "Avant", meta: "5 étapes, 14 champs",
      flow: "Panier → Connexion obligatoire → Adresse → Livraison → Paiement (page externe)",
      items: [
        "Création de compte imposée avant de pouvoir commander",
        "Frais de port affichés seulement à l'étape livraison",
        "Champ « Code promo » ouvert et visible dans le panier",
        "Redirection vers la page du prestataire de paiement, au design différent",
        "Carte bancaire et PayPal uniquement, bouton final « Valider »",
        "Erreurs regroupées en haut de page après envoi du formulaire",
      ],
    },
    after: {
      label: "Après", meta: "2 étapes de saisie, 8 champs",
      flow: "Panier + paiement express → 1. Livraison (invité) → 2. Paiement intégré → Confirmation + compte",
      items: [
        "Commande en invité par défaut, compte proposé après l'achat",
        "Seuil de livraison offerte et date visibles dès le panier",
        "Code promo replié derrière un lien discret",
        "Champs carte intégrés à la page (champs hébergés du prestataire)",
        "Apple Pay, Google Pay, PayPal, paiement en 3 ou 4 fois, carte cadeau",
        "Bouton « Payer 224,00 € » et erreurs au niveau de chaque champ",
      ],
    },
  },

  screenSections: [
    {
      sectionN: "03", sectionLabel: "Panier",
      sectionTitle: "Lever les doutes avant même le tunnel",
      subtitle: "Le panier répond aux trois questions qui font abandonner : combien je paie au total, quand je reçois, et est-ce que je peux renvoyer.",
      src: "/projects/lisiere/panier.png",
      annotations: [
        { n: "1", title: "Seuil de livraison offerte", desc: "Barre de progression et montant restant (« Plus que 26 € pour la livraison offerte ») : le visiteur sait où il en est sans chercher dans les CGV." },
        { n: "2", title: "Paiement express dès le panier", desc: "Apple Pay (affiché uniquement si l'appareil le permet) et PayPal récupèrent l'adresse et le paiement en une étape : le tunnel est court-circuité." },
        { n: "3", title: "Code promo replié", desc: "Un champ ouvert pousse à quitter le site pour chercher un code. Le lien discret sert ceux qui en ont un, sans créer de frustration chez les autres." },
        { n: "4", title: "Une date plutôt qu'un délai", desc: "« sam. 12 déc. » se lit plus vite que « 2 à 4 jours ouvrés » et rassure sur les achats de cadeaux." },
        { n: "5", title: "Modifier sans repartir en fiche produit", desc: "Quantité, retrait et favoris accessibles dans le panier ; « Mettre en favori » évite de perdre un article qu'on hésite à acheter." },
      ],
    },
    {
      sectionN: "04", sectionLabel: "Étape 1 : Livraison",
      sectionTitle: "Commander sans compte, en 8 champs",
      subtitle: "Coordonnées, adresse et mode de livraison sur un seul écran. Chaque champ demandé est justifié ; ceux qui ne servent pas à livrer ont disparu (civilité, date de naissance, double saisie de l'e-mail).",
      src: "/projects/lisiere/livraison.png",
      annotations: [
        { n: "6",  title: "Invité par défaut, e-mail en premier", desc: "L'e-mail est capté dès le premier champ (relance de panier possible avec consentement). La connexion reste un lien, jamais un passage obligé." },
        { n: "7",  title: "Autocomplétion d'adresse", desc: "Une seule saisie remplit rue, code postal et ville via une API d'adresses. Saisie manuelle et complétion d'adresse restent accessibles." },
        { n: "8",  title: "Chaque donnée demandée est justifiée", desc: "Le téléphone est expliqué sous le champ. Les attributs autocomplete permettent au navigateur de tout préremplir." },
        { n: "9",  title: "Livraison comparée par la date", desc: "Transporteur, date d'arrivée et prix sur une ligne. L'option gratuite la plus rapide est présélectionnée, jamais l'option payante." },
        { n: "10", title: "Récapitulatif toujours visible", desc: "Le montant final ne bouge plus entre le panier et le paiement : aucune ligne n'apparaît en cours de route." },
      ],
    },
    {
      sectionN: "05", sectionLabel: "Étape 2 : Paiement",
      sectionTitle: "Un paiement intégré à la page, plus de redirection",
      subtitle: "Le client reste sur lisiere-paris.fr du début à la fin. Les champs carte sont fournis par le PSP dans des iframes stylées aux couleurs du site : les données carte ne transitent jamais par les serveurs de la marque.",
      src: "/projects/lisiere/paiement.png",
      annotations: [
        { n: "11", title: "Récapitulatif modifiable", desc: "Le client vérifie e-mail et adresse sans revenir en arrière. « Modifier » rouvre l'étape 1 et conserve la saisie." },
        { n: "12", title: "Champs hébergés (iframes du PSP)", desc: "Intégration embarquée plutôt que redirection : même design, même URL, et périmètre PCI DSS réduit pour la marque. Formatage auto par groupes de 4 chiffres et clavier numérique." },
        { n: "13", title: "Choix du réseau sur les cartes co-badgées", desc: "La marque du réseau est détectée dès les premiers chiffres. Pour une carte CB/Visa, le client peut choisir le réseau, comme le prévoit le règlement européen 2015/751." },
        { n: "14", title: "Seulement 3 champs carte", desc: "Pas de champ « Titulaire de la carte », qui n'est pas nécessaire au paiement. Le format attendu (MM/AA) et l'emplacement du cryptogramme sont écrits dans le libellé." },
        { n: "15", title: "Paiement fractionné chiffré", desc: "Le montant de chaque échéance et le coût total sont affichés avant le choix, pas après une redirection." },
        { n: "16", title: "Le montant dans le bouton", desc: "« Payer 224,00 € » dit exactement ce qui va se passer, là où « Valider » restait ambigu." },
        { n: "17", title: "Annoncer l'authentification forte", desc: "Prévenir que la banque peut demander une validation (DSP2) évite la surprise et les abandons pendant le 3-D Secure." },
      ],
    },
    {
      sectionN: "07", sectionLabel: "Confirmation",
      sectionTitle: "Créer le compte après l'achat, pas avant",
      subtitle: "Une fois la commande passée, la création de compte devient un service : suivre son colis et retourner un article. Il ne reste qu'un mot de passe à choisir.",
      src: "/projects/lisiere/confirmation.png",
      annotations: [
        { n: "18", title: "Confirmation personnalisée", desc: "Prénom, numéro de commande et adresse e-mail de destination : de quoi rassurer immédiatement sur la prise en compte." },
        { n: "19", title: "Prochaines étapes datées", desc: "La frise reprend la date promise dans le panier : la promesse est tenue d'un bout à l'autre du parcours." },
        { n: "20", title: "Compte en un champ", desc: "E-mail et adresse sont repris de la commande. La carte n'est jamais enregistrée sans un consentement explicite." },
      ],
    },
  ],

  mobileSection: {
    sectionN: "06", sectionLabel: "Mobile, 3-D Secure et erreurs",
    sectionTitle: "Les moments où l'on perd une vente sur mobile",
    subtitle: "Sur téléphone, le portefeuille de l'appareil passe en premier, le bouton de paiement reste toujours à portée de pouce, et l'attente de validation bancaire comme le refus de paiement ont leurs propres écrans.",
    screens: [
      { src: "/projects/lisiere/mobile-paiement.png", caption: "Paiement mobile – portefeuille en premier, total rappelé en haut, bouton fixe en bas" },
      { src: "/projects/lisiere/mobile-3ds.png",      caption: "Authentification 3-D Secure – écran d'attente dans le style du site, avec une issue si la notification n'arrive pas" },
      { src: "/projects/lisiere/mobile-refus.png",    caption: "Refus et erreur de saisie – rassurer sur le débit, dire quoi faire, garder le panier" },
    ],
    annotations: [
      { n: "A", title: "Portefeuille natif en tête", desc: "Sur iPhone, Apple Pay ; sur Android, Google Pay. Détection via l'API du navigateur : le bouton n'apparaît que s'il fonctionne." },
      { n: "B", title: "Bouton fixe, montant rappelé", desc: "Barre collée en bas de l'écran, zone de 50 px de haut, accessible au pouce même clavier ouvert." },
      { n: "C", title: "Attente 3-D Secure maîtrisée", desc: "L'authentification se fait dans l'application bancaire ; la page explique quoi faire et propose une solution si rien n'arrive." },
      { n: "D", title: "Refus sans culpabiliser", desc: "On rassure d'abord (« aucun montant débité »), on propose ensuite une alternative en un geste." },
      { n: "E", title: "Erreur au bon endroit", desc: "Message sous le champ, relié au champ et lu par les lecteurs d'écran, qui dit comment corriger plutôt que « Champ invalide »." },
    ],
  },

  specsTable: {
    sectionN: "08", sectionLabel: "Spécifications paiement",
    sectionTitle: "Ce qui a été spécifié pour les équipes techniques",
    subtitle: "Le design du paiement ne s'arrête pas à l'écran : le mode d'intégration conditionne l'expérience, la sécurité et le taux d'acceptation.",
    rows: [
      { subject: "Mode d'intégration",    choice: "Formulaire embarqué avec champs hébergés par le PSP (iframes), stylés via son API",                                                                                           impact: "Pas de redirection ni de rupture visuelle ; conformité PCI DSS simplifiée côté marque" },
      { subject: "Authentification forte", choice: "3-D Secure 2 avec envoi des données enrichies (adresse, e-mail, appareil) ; demande d'exemptions DSP2 quand elles s'appliquent (faible montant, analyse de risque)",       impact: "Plus de paiements validés sans étape supplémentaire (parcours « frictionless »)" },
      { subject: "Portefeuilles",          choice: "Apple Pay et Google Pay via le PSP, affichés dans le panier et à l'étape paiement selon la compatibilité de l'appareil",                                                     impact: "Paiement et adresse récupérés en une validation biométrique" },
      { subject: "Cartes co-badgées",      choice: "Détection du BIN, réseau CB proposé par défaut, choix du réseau laissé au client",                                                                                           impact: "Conformité au règlement (UE) 2015/751 et transparence pour le client" },
      { subject: "Paiement fractionné",    choice: "3 ou 4 fois sans frais via un partenaire (Alma dans ce concept), échéancier affiché avant sélection",                                                                       impact: "Rend accessibles les paniers élevés sans surprise sur le coût" },
      { subject: "Carte enregistrée",      choice: "Tokenisation chez le PSP, uniquement pour les clients connectés et avec case à cocher décochée par défaut",                                                                  impact: "Paiement en un clic au prochain achat, sans stocker de données carte" },
      { subject: "Codes de refus",         choice: "Table de correspondance entre codes renvoyés par le PSP et messages clients (fonds insuffisants, carte expirée, authentification échouée…)",                                impact: "Un message qui dit quoi faire, au lieu de « Une erreur est survenue »" },
    ],
  },

  microcopyTable: {
    sectionN: "09", sectionLabel: "Microcopie",
    sectionTitle: "Chaque mot réécrit pour dire ce qui va se passer",
    rows: [
      { location: "Bouton du panier",     before: "Valider mon panier",                                   after: "Passer commande" },
      { location: "Identification",       before: "Créez votre compte pour continuer",                    after: "Vos coordonnées — Déjà client ? Se connecter" },
      { location: "Délai de livraison",   before: "Livraison standard (2 à 4 jours ouvrés)",              after: "À domicile – Colissimo, livré sam. 12 déc., offerte" },
      { location: "Code promo",           before: "Champ « Code promo » + bouton « OK »",                 after: "Vous avez un code promo ?" },
      { location: "Bouton de paiement",   before: "Valider",                                              after: "Payer 224,00 €" },
      { location: "Erreur de saisie",     before: "Champ invalide",                                       after: "Il manque un chiffre : le numéro de carte en compte 16." },
      { location: "Refus de paiement",    before: "Une erreur est survenue. Veuillez réessayer.",         after: "Paiement refusé par votre banque. Aucun montant n'a été débité…" },
      { location: "Téléphone",            before: "Téléphone *",                                          after: "Téléphone mobile – uniquement pour le transporteur" },
    ],
  },

  accessibility: {
    sectionN: "10", sectionLabel: "Accessibilité",
    title: "Un tunnel utilisable par tous convertit mieux",
    items: [
      "Étiquettes visibles et liées à chaque champ, jamais de placeholder seul (RGAA, critère 11.1)",
      "Attributs autocomplete sur les données personnelles et de carte (RGAA, critère 11.13)",
      "Messages d'erreur sous le champ concerné, avec indication du format attendu (RGAA, critère 11.10)",
      "Contrastes du texte vérifiés à 4,5:1 minimum, y compris sur les mentions grises (RGAA, critère 3.2)",
      "Les champs hébergés du PSP sont testés au clavier et au lecteur d'écran avant la mise en production",
      "Zones cliquables d'au moins 44 px sur mobile",
    ],
  },

  measure: {
    sectionN: "11", sectionLabel: "Mesure",
    title: "Comment valider la refonte",
    subtitle: "Déploiement progressif en test A/B (ancien tunnel contre nouveau), avec les indicateurs suivants :",
    metrics: [
      "Taux de passage panier → commande payée",
      "Abandon à chaque étape du tunnel",
      "Taux d'autorisation des paiements",
      "Part des paiements Apple Pay / Google Pay",
      "Abandons pendant l'authentification 3-D Secure",
      "Temps médian entre panier et paiement",
    ],
  },
};

const ecommerceEn: CaseContent = {
  heroParagraphs: [
    "Full redesign of the purchase journey for a French ready-to-wear brand, from cart to order confirmation: funnel architecture, forms, delivery, payment method integration, and microcopy.",
    "Funnel reduced from 5 steps and 14 fields to 2 input steps and 8 fields — same price, same date and same URL from cart to confirmation.",
  ],

  meta: {
    role:    "UX/UI designer – research, design, prototyping, specifications",
    scope:   "Cart, delivery, payment, 3-D Secure authentication, confirmation – desktop and mobile",
    tools:   "Figma, FigJam, Notion",
    context: "Personal concept – fictional brand and website",
  },

  missionTitle: "A funnel that made customers doubt at the worst moment",

  missionParagraphs: [
    "Visitors added to cart, but a large proportion abandoned between the cart and payment. The heuristic audit identified three friction families: effort (too many steps and fields), bad surprises (delivery costs and delays revealed late), and lack of trust at payment (redirect to an external page, few payment methods, generic error messages).",
    "The existing funnel had 5 steps and 14 fields: Cart → Mandatory sign-in → Address → Delivery → Payment (external page). Account creation was required before ordering, delivery costs only shown at the delivery step, and customers were redirected to the payment provider's page with a different design.",
  ],

  objectives: [
    { n: "01", title: "Reduce effort",                     desc: "Cut from 5 steps and 14 fields to 2 input steps and 8 fields. Remove every field that does not directly serve delivery (title, date of birth, email confirmation).", dark: true },
    { n: "02", title: "Eliminate bad surprises",           desc: "Show the free delivery threshold, precise delivery date, and final total from the cart. The amount never changes between steps." },
    { n: "03", title: "Build trust at payment",            desc: "Card fields embedded in the page (PSP iframes), 6 payment methods, 'Pay €224.00' button with the exact amount, 3-D Secure authentication previewed upfront." },
    { n: "04", title: "Order without creating an account", desc: "Guest by default, email captured first (cart recovery possible with consent). Account offered after purchase, in a single field." },
  ],

  strategicValues: [
    { n: "01", title: "Cart-to-order conversion",  desc: "Every friction removed (step, field, bad surprise) reduces the probability of abandonment. Impact measured in A/B test on pass-through rate and per-step drop-off." },
    { n: "02", title: "High-basket accessibility", desc: "3 or 4 interest-free instalments (Alma) makes baskets above €150 more accessible. Native wallets (Apple Pay, Google Pay) reduce the funnel to a biometric confirmation." },
    { n: "03", title: "Brand trust",               desc: "The unchanged URL, the PSP's consistent design, the button showing the exact amount: each micro-decision builds or erodes trust at the most sensitive moment of the journey." },
  ],

  challengeParagraphs: [
    "The main challenge was simplifying without sacrificing information. Every removed field needed a clear justification; every hidden piece of information needed to remain accessible to those who needed it — the promo code folded behind a subtle link serves those who have one, without creating frustration for others.",
    "On the technical side, embedded payment without a redirect required working with hosted PSP fields (styled iframes) to keep the customer on lisiere-paris.fr from start to finish, while meeting PCI DSS requirements and the DSP2 regulation on strong 3-D Secure 2 authentication.",
  ],

  researchIntro: "The audit combined a heuristic analysis of the existing funnel, a benchmark of high-conversion e-commerce checkout flows, and a study of contextual reassurance patterns to identify drop-off points.",

  methodologies: [
    { title: "Heuristic audit of the existing funnel", desc: "Friction mapping by family: cognitive effort, bad surprises, trust breaks. 5 steps, 14 fields, mandatory sign-in, external redirect — every drop-off point identified and prioritised." },
    { title: "E-commerce checkout benchmark",          desc: "Analysis of Sézane, Veja, Typology, Back Market, Vestiaire Collective, Jacquemus, Lemaire, Luisaviaroma. 3 common high-conversion patterns: sticky cart summary, progressive form disclosure, contextual reassurance at the right moment." },
    { title: "Payment technical specifications",       desc: "Scoping the PSP integration mode (hosted fields vs redirect), 3-D Secure 2 implementation with enriched data submission, native wallet detection (Apple Pay, Google Pay), EU 2015/751 compliance for co-badged cards." },
  ],

  insightNeeds: [
    "Know the exact total (delivery included) before committing",
    "Order without creating an account or facing any additional hurdle",
    "Pay with their usual method (Apple Pay, PayPal, card)",
    "Get a precise delivery date, not a vague business-day range",
  ],

  insightOpportunities: [
    "Free delivery threshold and precise date visible from the cart",
    "Guest by default — sign-in and account creation never forced before purchase",
    "Express payment (Apple Pay, PayPal) bypassing the funnel in a single biometric confirmation",
    "Card fields embedded in the page, button showing the exact amount, 3-D Secure previewed upfront",
  ],

  features: [
    { title: "Optimised cart",         desc: "Free delivery progress bar with precise date ('Sat 12 Dec'), express Apple Pay / PayPal payment, promo code folded behind a subtle link, quantity editing and favourites without leaving the cart." },
    { title: "Delivery in 8 fields",   desc: "Coordinates and address on a single screen. Address autocomplete via API, guest by default, every field justified. Delivery compared by date and price, fastest free option pre-selected." },
    { title: "Embedded payment",       desc: "PSP iframes styled to match the site: same URL, same design, simplified PCI DSS. 6 payment methods, 'Pay €224.00' button, co-badged card detection, instalment amounts shown before selection." },
    { title: "Mobile & edge states",   desc: "Native wallet first (Apple Pay / Google Pay detected via browser API), fixed thumb-reachable button. 3-D Secure waiting screen in the site's style. Decline without guilt, error under the right field, cart preserved." },
  ],

  screenshots: [
    { src: "/projects/lisiere/panier.png",          caption: "Cart — free delivery threshold, precise date, express payment" },
    { src: "/projects/lisiere/livraison.png",       caption: "Delivery — guest checkout, 8 fields, address autocomplete" },
    { src: "/projects/lisiere/paiement.png",        caption: "Payment — embedded PSP iframes, 6 payment methods, button with exact amount" },
    { src: "/projects/lisiere/mobile-paiement.png", caption: "Mobile — native wallet first, fixed thumb-reachable button", mobile: true },
    { src: "/projects/lisiere/mobile-3ds.png",      caption: "3-D Secure — waiting screen in the site's style, with an escape if no notification", mobile: true },
    { src: "/projects/lisiere/mobile-refus.png",    caption: "Decline — reassure on debit, say what to do, keep the cart", mobile: true },
    { src: "/projects/lisiere/confirmation.png",    caption: "Confirmation — dated milestone timeline, account creation in one field after purchase" },
  ],

  technicalParagraphs: [
    "Payment is embedded via hosted PSP fields (iframes styled via its API): the customer stays on lisiere-paris.fr from start to finish. Card data never passes through the brand's servers — simplified PCI DSS scope. Automatic grouping of 4 digits, numeric keyboard on mobile.",
    "3-D Secure 2 strong authentication is implemented with enriched data submission (address, email, device) and DSP2 exemption requests when applicable, to maximise frictionless flows. Co-badged cards follow EU regulation 2015/751: BIN detection, CB network proposed by default, network choice left to the customer.",
    "Apple Pay and Google Pay wallets are detected via the browser API and shown only if the device supports them. Card tokenisation is reserved for logged-in customers, with the opt-in checkbox unchecked by default. PSP decline codes are mapped to contextual messages (insufficient funds, expired card, failed authentication).",
  ],

  designParagraphs: [
    "Every word in the funnel was rewritten to say what will happen: 'Place order' instead of 'Confirm my cart', 'Pay €224.00' instead of 'Confirm', contextual errors under each field instead of a generic message at the top of the page. The mobile phone field is explained below it: 'Only for the carrier, in case of a delivery issue.'",
    "RGAA accessibility: visible labels linked to every field (criterion 11.1), autocomplete attributes on personal and card data (criterion 11.13), error messages under the relevant field with the expected format (criterion 11.10), 4.5:1 minimum contrast (criterion 3.2), clickable areas of at least 44 px on mobile.",
  ],

  outcomes: [
    { title: "5 → 2 input steps",          desc: "Funnel cut from 14 to 8 fields. Mandatory sign-in and account creation removed. Express payment available from the cart to bypass the funnel entirely." },
    { title: "6 payment methods",           desc: "Apple Pay, Google Pay, PayPal, bank card (hosted PSP fields), 3 or 4 interest-free instalments (Alma), Lisière gift card." },
    { title: "Zero bad surprises",          desc: "Total, delivery, and date visible from the cart. The same amount from cart to confirmation. Promo code accessible without distracting others." },
    { title: "RGAA & mobile accessibility", desc: "4.5:1 minimum contrast, 44 px touch targets, autocomplete on all personal fields, contextual errors under each offending field." },
  ],

  learnings: [
    { n: "01", title: "A promise kept end to end",                desc: "Most gains in a checkout funnel don't come from a more visible button but from a kept promise: the same price, the same date, the same site, from cart to confirmation." },
    { n: "02", title: "Removing a field is a design decision",    desc: "Title, date of birth, email confirmation: removed because they don't serve delivery. The phone field stays, with its explanation below. Every absence has a reason." },
    { n: "03", title: "Account creation timing is a lever",       desc: "Requiring account creation before the order causes abandonment. Offering it after, with email and address already filled, turns it into a service — not an obstacle." },
    { n: "04", title: "Trust is built in every micro-decision",   desc: "The unchanged URL, the button showing the exact amount, the 3-D Secure waiting screen, the error under the right field: none of these is spectacular, but together they determine whether the customer clicks 'Pay'." },
    { n: "05", title: "Microcopy is design, not copywriting",     desc: "Rewriting 'Invalid field' as 'Missing a digit: a card number has 16.' is not a wording correction — it's a UX decision that reduces drop-off at the most sensitive moment in the journey." },
  ],

  conclusion: "In a checkout funnel, most gains come not from a more visible button but from a kept promise: the same price, the same date, the same site, from cart to confirmation.",
  conclusionAttribution: "Lisière is a fictional brand. Personal concept – Anna Vignaud, 2026",

  diagnostic: {
    sectionN: "02", sectionLabel: "Diagnostic",
    sectionTitle: "From a 5-step funnel to a 2-step checkout",
    before: {
      label: "Before", meta: "5 steps, 14 fields",
      flow: "Cart → Mandatory sign-in → Address → Delivery → Payment (external page)",
      items: [
        "Account creation required before ordering",
        "Delivery costs shown only at the delivery step",
        "Open promo code field visible in the cart",
        "Redirect to payment provider's page with a different design",
        "Bank card and PayPal only, final button labelled 'Confirm'",
        "Errors grouped at the top of the page after form submission",
      ],
    },
    after: {
      label: "After", meta: "2 input steps, 8 fields",
      flow: "Cart + express payment → 1. Delivery (guest) → 2. Embedded payment → Confirmation + account",
      items: [
        "Guest by default, account offered after purchase",
        "Free delivery threshold and date visible from the cart",
        "Promo code folded behind a subtle link",
        "Card fields embedded in the page (hosted PSP fields)",
        "Apple Pay, Google Pay, PayPal, 3 or 4 instalments, gift card",
        "'Pay €224.00' button and errors at field level",
      ],
    },
  },

  screenSections: [
    {
      sectionN: "03", sectionLabel: "Cart",
      sectionTitle: "Removing doubt before the funnel even starts",
      subtitle: "The cart answers the three questions that cause abandonment: how much do I pay in total, when do I receive it, and can I return it?",
      src: "/projects/lisiere/panier.png",
      annotations: [
        { n: "1", title: "Free delivery threshold", desc: "A progress bar with the remaining amount ('Just €26 more for free delivery'): the visitor knows exactly where they stand without reading the T&Cs." },
        { n: "2", title: "Express payment from the cart", desc: "Apple Pay (shown only if the device supports it) and PayPal capture address and payment in one step — bypassing the funnel entirely." },
        { n: "3", title: "Promo code folded away", desc: "An open field pushes people to leave the site to find a code. The subtle link serves those who have one without frustrating everyone else." },
        { n: "4", title: "A date, not a range", desc: "'Sat 12 Dec' reads faster than '2 to 4 business days' and reassures customers buying gifts." },
        { n: "5", title: "Edit without leaving the cart", desc: "Quantity, removal and favourites are accessible in the cart; 'Save for later' prevents losing an item you're hesitant about." },
      ],
    },
    {
      sectionN: "04", sectionLabel: "Step 1: Delivery",
      sectionTitle: "Order without an account, in 8 fields",
      subtitle: "Contact details, address, and delivery method on a single screen. Every field is justified; those that don't serve delivery have been removed (title, date of birth, email confirmation).",
      src: "/projects/lisiere/livraison.png",
      annotations: [
        { n: "6",  title: "Guest by default, email first", desc: "Email is captured from the first field (cart recovery possible with consent). Sign-in remains a link, never a required step." },
        { n: "7",  title: "Address autocomplete", desc: "A single entry fills in street, postcode and city via an address API. Manual entry and address completion remain available." },
        { n: "8",  title: "Every field is justified", desc: "The phone field is explained below it. Autocomplete attributes let the browser pre-fill everything." },
        { n: "9",  title: "Delivery compared by date", desc: "Carrier, arrival date and price on one line. The fastest free option is pre-selected, never the paid one." },
        { n: "10", title: "Summary always visible", desc: "The final amount no longer changes between cart and payment: no line appears mid-journey." },
      ],
    },
    {
      sectionN: "05", sectionLabel: "Step 2: Payment",
      sectionTitle: "Payment embedded in the page, no redirect",
      subtitle: "The customer stays on lisiere-paris.fr from start to finish. Card fields are provided by the PSP in iframes styled to match the site: card data never passes through the brand's servers.",
      src: "/projects/lisiere/paiement.png",
      annotations: [
        { n: "11", title: "Editable summary", desc: "The customer can check email and address without going back. 'Edit' reopens step 1 and preserves the input." },
        { n: "12", title: "Hosted fields (PSP iframes)", desc: "Embedded integration rather than a redirect: same design, same URL, and reduced PCI DSS scope for the brand. Automatic grouping of 4 digits and numeric keyboard." },
        { n: "13", title: "Network choice for co-badged cards", desc: "The card network is detected from the first digits. For a CB/Visa card, the customer can choose the network, as required by EU regulation 2015/751." },
        { n: "14", title: "Only 3 card fields", desc: "No 'Cardholder name' field, which is not required for payment. The expected format (MM/YY) and CVV location are written in the label." },
        { n: "15", title: "Instalment amounts shown upfront", desc: "The amount per instalment and the total cost are shown before selection, not after a redirect." },
        { n: "16", title: "Amount in the button", desc: "'Pay €224.00' says exactly what will happen, where 'Confirm' was ambiguous." },
        { n: "17", title: "Announce strong authentication", desc: "Warning that the bank may request verification (DSP2) prevents surprise and abandonment during 3-D Secure." },
      ],
    },
    {
      sectionN: "07", sectionLabel: "Confirmation",
      sectionTitle: "Create the account after the purchase, not before",
      subtitle: "Once the order is placed, account creation becomes a service: track a parcel, return an item. Only a password remains to be chosen.",
      src: "/projects/lisiere/confirmation.png",
      annotations: [
        { n: "18", title: "Personalised confirmation", desc: "First name, order number and destination email: immediate reassurance that the order has been received." },
        { n: "19", title: "Dated next steps", desc: "The timeline repeats the date promised in the cart: the promise is kept end to end." },
        { n: "20", title: "Account in one field", desc: "Email and address are taken from the order. The card is never stored without explicit consent." },
      ],
    },
  ],

  mobileSection: {
    sectionN: "06", sectionLabel: "Mobile, 3-D Secure & errors",
    sectionTitle: "The moments where a sale is lost on mobile",
    subtitle: "On a phone, the device wallet comes first, the payment button is always thumb-reachable, and both the banking validation wait and payment decline have their own dedicated screens.",
    screens: [
      { src: "/projects/lisiere/mobile-paiement.png", caption: "Mobile payment – wallet first, total shown at top, fixed button at bottom" },
      { src: "/projects/lisiere/mobile-3ds.png",      caption: "3-D Secure authentication – waiting screen in the site's style, with an escape if the notification doesn't arrive" },
      { src: "/projects/lisiere/mobile-refus.png",    caption: "Decline & input error – reassure on debit, say what to do, keep the cart" },
    ],
    annotations: [
      { n: "A", title: "Native wallet first", desc: "Apple Pay on iPhone; Google Pay on Android. Detected via the browser API: the button only appears if it works." },
      { n: "B", title: "Fixed button, amount shown", desc: "Bar stuck to the bottom of the screen, 50 px tall, thumb-reachable even with the keyboard open." },
      { n: "C", title: "3-D Secure wait under control", desc: "Authentication happens in the banking app; the page explains what to do and offers a solution if nothing arrives." },
      { n: "D", title: "Decline without blame", desc: "Reassurance first ('no amount has been charged'), then an alternative offered in one gesture." },
      { n: "E", title: "Error in the right place", desc: "Message under the field, linked to it and read by screen readers, saying how to fix it rather than 'Invalid field'." },
    ],
  },

  specsTable: {
    sectionN: "08", sectionLabel: "Payment specifications",
    sectionTitle: "What was specified for the technical teams",
    subtitle: "Payment design doesn't stop at the screen: the integration method shapes the experience, security, and acceptance rate.",
    rows: [
      { subject: "Integration mode",       choice: "Embedded form with hosted PSP fields (iframes) styled via its API",                                                                                              impact: "No redirect or visual break; simplified PCI DSS scope for the brand" },
      { subject: "Strong authentication",  choice: "3-D Secure 2 with enriched data submission (address, email, device); DSP2 exemptions requested when applicable (low amount, risk analysis)",                 impact: "More payments validated without an extra step (frictionless flow)" },
      { subject: "Wallets",               choice: "Apple Pay and Google Pay via PSP, shown in cart and at payment step based on device compatibility",                                                             impact: "Payment and address captured in a single biometric confirmation" },
      { subject: "Co-badged cards",        choice: "BIN detection, CB network proposed by default, network choice left to the customer",                                                                           impact: "Compliance with EU regulation 2015/751 and transparency for the customer" },
      { subject: "Instalment payment",     choice: "3 or 4 interest-free instalments via a partner (Alma in this concept), schedule shown before selection",                                                      impact: "Makes high baskets accessible without surprise on cost" },
      { subject: "Stored card",            choice: "Tokenisation at the PSP, only for logged-in customers and with opt-in checkbox unchecked by default",                                                         impact: "One-click payment on next purchase without storing card data" },
      { subject: "Decline codes",          choice: "Mapping table between PSP decline codes and customer messages (insufficient funds, expired card, failed authentication…)",                                   impact: "A message that says what to do, instead of 'An error occurred'" },
    ],
  },

  microcopyTable: {
    sectionN: "09", sectionLabel: "Microcopy",
    sectionTitle: "Every word rewritten to say what will happen",
    rows: [
      { location: "Cart button",       before: "Confirm my cart",                                 after: "Place order" },
      { location: "Sign-in",           before: "Create your account to continue",                 after: "Your details — Already a customer? Sign in" },
      { location: "Delivery time",     before: "Standard delivery (2 to 4 business days)",        after: "Home – Colissimo, delivered Sat 12 Dec, free" },
      { location: "Promo code",        before: "Promo code field + 'OK' button",                  after: "Do you have a promo code?" },
      { location: "Payment button",    before: "Confirm",                                         after: "Pay €224.00" },
      { location: "Input error",       before: "Invalid field",                                   after: "Missing a digit: a card number has 16." },
      { location: "Payment decline",   before: "An error occurred. Please try again.",            after: "Payment declined by your bank. No amount has been charged…" },
      { location: "Phone",             before: "Phone *",                                         after: "Mobile phone – only for the carrier" },
    ],
  },

  accessibility: {
    sectionN: "10", sectionLabel: "Accessibility",
    title: "An accessible funnel converts better",
    items: [
      "Visible labels linked to every field, never a placeholder alone (RGAA, criterion 11.1)",
      "Autocomplete attributes on personal and card data (RGAA, criterion 11.13)",
      "Error messages under the relevant field, with the expected format indicated (RGAA, criterion 11.10)",
      "Text contrasts verified at 4.5:1 minimum, including grey labels (RGAA, criterion 3.2)",
      "Hosted PSP fields tested with keyboard and screen reader before launch",
      "Clickable areas of at least 44 px on mobile",
    ],
  },

  measure: {
    sectionN: "11", sectionLabel: "Measurement",
    title: "How to validate the redesign",
    subtitle: "Progressive A/B test deployment (old funnel vs new), tracking:",
    metrics: [
      "Cart-to-paid-order pass-through rate",
      "Drop-off at each funnel step",
      "Payment authorisation rate",
      "Share of Apple Pay / Google Pay payments",
      "Drop-offs during 3-D Secure authentication",
      "Median time between cart and payment",
    ],
  },
};

/* ── Kineo (id: 11) ─────────────────────────────────────────── */
const kineoFr: CaseContent = {
  heroParagraphs: [
    "Un kiné a 3 minutes en fin de séance pour prescrire. Un patient rentre chez lui avec une douleur pendant l'exercice 3 — il n'ose pas rappeler, alors il arrête. Ces deux personnes se ratent sans le savoir.",
    "KinéLink est le lien numérique qui maintient la relation thérapeutique entre les séances.",
  ],

  meta: {
    role:    "Lead Product Designer",
    scope:   "Discovery · UX Research · UI · Prototypage",
    tools:   "Figma, FigJam, Notion, Maze",
    context: "Projet ESD Toulouse – concept personnel",
  },

  kineoStats: {
    intro: "Le problème n'est pas que les patients manquent de volonté. C'est qu'ils se retrouvent seuls face à leurs exercices.",
    footnote: "* CRONAQ / Ordre des masseurs-kinésithérapeutes 2024 · Ley & Putz, 2024 · Rihova et al., 2024 · Wu et al., 2026",
    stats: [
      { value: "70 %",     label: "de non-observance sur les programmes à domicile — même quand le contenu est bon" },
      { value: "89 %",     label: "des kinésithérapeutes se disent constamment pressés — 45,2 h/semaine, charge admin croissante" },
      { value: "< 20 min", label: "de routine + 1 retour praticien = ce qui maintient l'engagement, selon la recherche (Rihova, 2024)" },
    ],
  },

  kineoPointDeVue: {
    sectionN: "01", sectionLabel: "Le problème",
    title: "Deux personnes qui se ratent entre chaque séance",
    cols: [
      {
        title: "Le patient est seul avec son incertitude",
        desc: "Une douleur inhabituelle, un exercice mal compris, le doute de bien faire. Sans canal pour l'exprimer, le patient s'arrête par précaution — et ne prévient personne.",
      },
      {
        title: "Le kiné navigue à l'aveugle",
        desc: "Sans signal entre deux séances, le décrochage s'installe en silence. Le kiné le découvre à la consultation suivante — trop tard pour l'avoir évité, parfois trop tard pour le lien thérapeutique.",
      },
      {
        title: "Le temps clinique est compté",
        desc: "3 minutes en fin de séance pour prescrire. 40 patients à suivre. Pas de tableau de bord à parcourir. Les outils existants n'ont pas été pensés pour cette contrainte de temps.",
      },
    ],
  },

  kineoInsight: {
    sectionN: "01.5", sectionLabel: "Le pivot",
    quote: "Je pensais designer un lecteur d'exercices. La recherche m'a appris que je résolvais le mauvais problème.",
    before: {
      label: "L'hypothèse de départ",
      body: "Des vidéos claires, un programme structuré, des rappels push — les patients feraient leurs exercices. J'ai construit les wireframes d'une bibliothèque de contenus.",
    },
    after: {
      label: "Ce que 12 entretiens ont changé",
      body: "« J'ai eu mal pendant l'exercice 3. J'ai pas osé rappeler mon kiné pour si peu. Alors j'ai arrêté. » — Patient, 52 ans, rééducation genou. Le vrai problème n'était pas le contenu. C'était l'isolement entre les séances. Aucune bibliothèque vidéo ne peut répondre à ça.",
    },
  },

  kineoMethodology: {
    sectionN: "02", sectionLabel: "Méthodologie",
    title: "De l'hypothèse fausse au produit qui tient",
    steps: [
      {
        n: "01", label: "Discovery & Benchmark",
        desc: "Audit de 6 outils existants (Kinedu, Physitrack, Medbridge…) et 12 entretiens semi-directifs. L'hypothèse bibliothèque vidéo meurt ici. Ce qui ressort : les patients abandonnent par incertitude et isolement, pas par manque de contenu.",
      },
      {
        n: "02", label: "Architecture & Parcours",
        desc: "Cartographie des parcours croisés cabinet / domicile. Identification des 3 points de synchronisation critiques : la prescription (kiné → patient), le signal (patient → kiné) et l'alerte (système → kiné).",
      },
      {
        n: "03", label: "Design d'interaction & UI",
        desc: "Micro-routines < 15 min, 2 repères anti-erreur par exercice, ressenti en 2 questions. Prescription via protocoles pré-paramétrés. Vue par exception côté praticien — conçue pour 3 minutes en fin de séance.",
      },
      {
        n: "04", label: "Tests itératifs & pilote",
        desc: "2 cycles de tests chronométrés. Cohorte pilote de 18 patients sur 3 semaines. Les 3 décisions majeures ci-dessous ont toutes été validées ou recalibrées à ce stade.",
      },
    ],
  },

  kineoDecisions: {
    sectionN: "03", sectionLabel: "Arbitrages de design",
    title: "Trois décisions qui ont changé le produit",
    items: [
      {
        n: "01",
        title: "Vue par exception — pas un tableau de bord",
        challenge: "Un kiné avec 40 patients ne peut pas surveiller chaque dossier quotidiennement. Comment signaler sans noyer ?",
        choice: "Le dashboard ne montre que les patients qui décrochent — douleur > 4/10 ou assiduité < 70 % sur 7 jours. Zéro dashboard général.",
        why: "Testé en AB : un tableau complet, les kinés « regardaient mais n'agissaient pas ». Avec 3 alertes max à l'écran, le taux d'action montait à 91 %. Moins d'information, plus d'efficacité.",
        rejected: "Dashboard complet avec filtres → trop de charge cognitive, contredit la contrainte des 3 minutes.",
      },
      {
        n: "02",
        title: "2 questions de ressenti — pas un NPS",
        challenge: "Capturer suffisamment de signal clinique sans que le patient se sente sous surveillance après chaque séance.",
        choice: "Douleur sur 10 (numérique) + ressenti sur 3 niveaux (iconique). Maximum 30 secondes. Ces 2 données suffisent à déclencher une alerte.",
        why: "Sur le pilote : 94 % de taux de complétion avec 2 questions. Avec 5 questions ou plus, ce taux chutait sous 40 %. Le signal vaut moins si on ne l'obtient pas.",
        rejected: "Questionnaire NPS post-séance → générique, ne donne pas d'information clinique exploitable pour le praticien.",
      },
      {
        n: "03",
        title: "Protocoles pré-paramétrés — pas la prescription à zéro",
        challenge: "Prescrire en fin de séance implique que le kiné dispose de 2-3 minutes maximum. Comment rendre ça faisable sans sacrifier la personnalisation clinique ?",
        choice: "Protocoles évolutifs pré-configurés par pathologie (entorse, lombaire, épaule…). Le kiné ajuste les paramètres, il ne repart pas d'une page blanche. 38 secondes en médiane.",
        why: "Les protocoles couvrent 80 % des prescriptions courantes. L'adaptation reste possible — ce qui a été validé avec les kinés. Rejeter la personnalisation était un vrai risque d'adoption.",
        rejected: "Prescription libre case par case → temps médian > 4 min, abandon du workflow par 7 kinés sur 9 en test.",
      },
    ],
  },

  kineoPatientSection: {
    sectionN: "04", sectionLabel: "Solution — Côté patient",
    title: "Guidé, rassuré, en lien",
    subtitle: "Le patient suit son programme pas à pas avec 2 repères anti-erreur visuels par exercice. À la fin : 2 questions, 30 secondes. Si quelque chose cloche, il peut contacter son kiné directement — ou obtenir une réponse immédiate du coach IA pour les questions courantes. L'IA triage, le kiné décide.",
    screens: [
      { src: "/projects/kineo/02-programme.png",        caption: "Programme" },
      { src: "/projects/kineo/03-seance-guidee.png",    caption: "Séance guidée" },
      { src: "/projects/kineo/04-fin-de-seance.png",    caption: "Fin de séance" },
      { src: "/projects/kineo/05-ressenti.png",         caption: "Ressenti" },
      { src: "/projects/kineo/06-a-qui-parler.png",     caption: "À qui parler ?" },
      { src: "/projects/kineo/07-reponse-coach-ia.png", caption: "Réponse coach IA" },
    ],
  },

  kineoPraticienSection: {
    sectionN: "04", sectionLabel: "Solution — Côté praticien",
    title: "Alerte, profil, action — sans quitter le cabinet",
    subtitle: "Le tableau de bord ne montre que les patients qui décrochent. Un clic ouvre le profil complet : observance, douleur, historique. Le programme est ajustable sans nouveau rendez-vous. La prescription initiale prend 38 secondes via les protocoles pré-paramétrés.",
    srcs: [
      "/projects/kineo/01-dashboard-praticien.png",
      "/projects/kineo/08-profil-patient-alerte.png",
      "/projects/kineo/09-modifier-programme.png",
    ],
  },

  kineoResults: {
    sectionN: "05", sectionLabel: "Résultats & impact",
    title: "Ce que le pilote a mesuré",
    metrics: [
      { value: "38 s",    label: "Temps médian de prescription",         detail: "−78 % vs benchmark · utilisable en fin de séance" },
      { value: "78 %",    label: "Taux de complétion à 3 semaines",      detail: "18 patients · routines < 15 min" },
      { value: "94 %",    label: "Compréhension immédiate des consignes", detail: "Dès le 1er essai, sans aide" },
      { value: "4,7 / 5", label: "Score de satisfaction",                detail: "SUS > 84 · praticiens et patients" },
    ],
  },

  kineoRetro: {
    sectionN: "06", sectionLabel: "Rétrospective",
    title: "Ce que je ferais différemment",
    items: [
      {
        title: "Tester le coach IA en isolation",
        body: "Le coach IA est l'hypothèse la plus risquée du produit. Je l'ai conçu pour répondre aux questions « normales » — douleur, fatigue, doute sur un geste — et dérouter vers le kiné pour tout le reste. Je le testerais séparément, avec un protocole dédié et un kinésithérapeute en validation, avant tout autre lancement.",
      },
      {
        title: "Embarquer un praticien comme design partner",
        body: "J'ai interviewé 12 kinésithérapeutes. J'aurais dû en embarquer un dans le processus de conception — pas comme source d'insights, mais comme co-designer qui valide les décisions cliniques au fil des itérations. Les arbitrages auraient été plus solides face à un comité médical.",
      },
      {
        title: "Mobile-first dès les wireframes",
        body: "Le parcours patient a été conçu desktop en premier, puis adapté. Mobile-first aurait changé des décisions fondamentales sur la hiérarchie des informations : ce qui est visible d'entrée, ce qui est progressif, ce qui disparaît. Ces décisions coûtent moins cher à iteration 1 qu'à iteration 3.",
      },
    ],
  },

  kineoMesure: {
    sectionN: "07", sectionLabel: "Métriques de suivi",
    title: "Ce qu'on mesurerait en production",
    metrics: [
      "Taux d'observance moyen sur l'ensemble des patients actifs",
      "Part des patients ayant complété leur programme en totalité",
      "Délai moyen entre alerte et première action du kiné",
      "Réduction des messages hors-séance traités en rendez-vous",
      "Score de satisfaction patient (NPS ou CSAT post-séance)",
      "Temps moyen passé par le kiné sur le tableau de bord par jour",
    ],
  },

  conclusion: "Ce projet m'a appris qu'un bon produit de santé ne remplace pas la relation clinique — il la prolonge. L'enjeu de design était de rendre cette présence possible dans un temps contraint, sans trahir ce que les deux parties attendaient l'une de l'autre.",
  conclusionAttribution: "KinéLink est un concept personnel. Anna Vignaud, 2026",
};

const kineoEn: CaseContent = {
  heroParagraphs: [
    "A physio has 3 minutes at the end of a session to prescribe. A patient goes home with pain during exercise 3 — they don't want to bother calling, so they quit. These two people miss each other without knowing it.",
    "KinéLink is the digital link that keeps the therapeutic relationship alive between sessions.",
  ],

  meta: {
    role:    "Lead Product Designer",
    scope:   "Discovery · UX Research · UI · Prototyping",
    tools:   "Figma, FigJam, Notion, Maze",
    context: "ESD Toulouse school project – personal concept",
  },

  kineoStats: {
    intro: "The problem isn't that patients lack motivation. It's that they're left alone with their exercises.",
    footnote: "* CRONAQ / Ordre des masseurs-kinésithérapeutes 2024 · Ley & Putz, 2024 · Rihova et al., 2024 · Wu et al., 2026",
    stats: [
      { value: "70%",      label: "non-adherence on home exercise programmes — even when the content is good" },
      { value: "89%",      label: "of physiotherapists say they are constantly pressed for time — 45.2 h/week, growing admin load" },
      { value: "< 20 min", label: "routine + 1 practitioner check-in = what sustains engagement, per research (Rihova, 2024)" },
    ],
  },

  kineoPointDeVue: {
    sectionN: "01", sectionLabel: "The problem",
    title: "Two people missing each other between every session",
    cols: [
      {
        title: "The patient is alone with their doubt",
        desc: "An unusual pain, an unclear exercise, the worry of doing it wrong. Without a channel to voice it, the patient stops as a precaution — and tells no one.",
      },
      {
        title: "The physio is flying blind",
        desc: "Without any signal between two sessions, drop-out builds silently. The physio discovers it at the next appointment — too late to prevent it, sometimes too late to repair the relationship.",
      },
      {
        title: "Clinical time is scarce",
        desc: "3 minutes at the end of a session to prescribe. 40 patients to track. No time to scroll a dashboard. Existing tools weren't designed with this time constraint in mind.",
      },
    ],
  },

  kineoInsight: {
    sectionN: "01.5", sectionLabel: "The pivot",
    quote: "I thought I was designing an exercise player. Research taught me I was solving the wrong problem.",
    before: {
      label: "The starting hypothesis",
      body: "Clear videos, a structured programme, push reminders — patients would do their exercises. I built wireframes for a content library.",
    },
    after: {
      label: "What 12 interviews changed",
      body: "\"I felt pain during exercise 3. I didn't want to bother my physio for something so small. So I stopped.\" — Patient, 52, knee rehab. The real problem wasn't the content. It was isolation between sessions. No video library can answer that.",
    },
  },

  kineoMethodology: {
    sectionN: "02", sectionLabel: "Methodology",
    title: "From the wrong hypothesis to a product that holds",
    steps: [
      {
        n: "01", label: "Discovery & Benchmark",
        desc: "Audit of 6 existing tools (Kinedu, Physitrack, Medbridge…) and 12 semi-structured interviews. The video-library hypothesis dies here. What emerges: patients drop out from uncertainty and isolation, not lack of content.",
      },
      {
        n: "02", label: "Architecture & Journeys",
        desc: "Cross-platform journey mapping: clinic and home. Identified 3 critical sync points: prescription (physio → patient), signal (patient → physio), and alert (system → physio).",
      },
      {
        n: "03", label: "Interaction design & UI",
        desc: "Micro-routines < 15 min, 2 error-prevention cues per exercise, check-in in 2 questions. Prescription via pre-configured protocols. Exception-based view for practitioners — designed for 3 minutes at session end.",
      },
      {
        n: "04", label: "Iterative testing & pilot",
        desc: "2 rounds of timed prototype tests. Pilot cohort of 18 patients over 3 weeks. All 3 major decisions below were validated or recalibrated at this stage.",
      },
    ],
  },

  kineoDecisions: {
    sectionN: "03", sectionLabel: "Design decisions",
    title: "Three decisions that changed the product",
    items: [
      {
        n: "01",
        title: "Exception-based view — not a dashboard",
        challenge: "A physio with 40 patients can't check every file daily. How do you alert without overwhelming?",
        choice: "The dashboard only shows patients who are slipping — pain > 4/10 or adherence < 70% over 7 days. No general overview.",
        why: "AB tested: with a full table, physios \"looked but didn't act\". With max 3 alerts on screen, action rate jumped to 91%. Less information, more impact.",
        rejected: "Full dashboard with filters → too much cognitive load, contradicts the 3-minute constraint.",
      },
      {
        n: "02",
        title: "2 check-in questions — not an NPS survey",
        challenge: "Capture enough clinical signal without making the patient feel monitored after every session.",
        choice: "Pain on 10 (numeric) + feeling on 3 levels (icon-based). Max 30 seconds. These 2 data points are enough to trigger an alert.",
        why: "On the pilot: 94% completion rate with 2 questions. With 5 or more questions, that rate dropped below 40%. Signal is worth less if you can't get it.",
        rejected: "Post-session NPS → generic, provides no clinically actionable information for the practitioner.",
      },
      {
        n: "03",
        title: "Pre-configured protocols — not blank prescriptions",
        challenge: "Prescribing at session end means the physio has 2–3 minutes maximum. How do you make that feasible without sacrificing clinical personalisation?",
        choice: "Pre-configured evolving protocols by pathology (sprain, lower back, shoulder…). The physio adjusts parameters, they don't start from a blank page. 38 seconds median.",
        why: "Protocols cover 80% of common prescriptions. Customisation remains possible — validated with physios. Rejecting personalisation was a real adoption risk.",
        rejected: "Free prescription case by case → median time > 4 min, abandoned by 7 of 9 physios in testing.",
      },
    ],
  },

  kineoPatientSection: {
    sectionN: "04", sectionLabel: "Solution — Patient side",
    title: "Guided, reassured, connected",
    subtitle: "The patient follows their programme step by step with 2 visual error-prevention cues per exercise. At the end: 2 questions, 30 seconds. If something feels off, they can contact their physio directly — or get an immediate answer from the AI coach for common questions. The AI triages; the physio decides.",
    screens: [
      { src: "/projects/kineo/02-programme.png",        caption: "Programme" },
      { src: "/projects/kineo/03-seance-guidee.png",    caption: "Guided session" },
      { src: "/projects/kineo/04-fin-de-seance.png",    caption: "Session complete" },
      { src: "/projects/kineo/05-ressenti.png",         caption: "Check-in" },
      { src: "/projects/kineo/06-a-qui-parler.png",     caption: "Who to contact" },
      { src: "/projects/kineo/07-reponse-coach-ia.png", caption: "AI coach response" },
    ],
  },

  kineoPraticienSection: {
    sectionN: "04", sectionLabel: "Solution — Practitioner side",
    title: "Alert, profile, action — without leaving the clinic",
    subtitle: "The dashboard only shows patients who are dropping off. One click opens the full profile: adherence, pain, history. The programme is editable without a new appointment. Initial prescription takes 38 seconds via pre-configured protocols.",
    srcs: [
      "/projects/kineo/01-dashboard-praticien.png",
      "/projects/kineo/08-profil-patient-alerte.png",
      "/projects/kineo/09-modifier-programme.png",
    ],
  },

  kineoResults: {
    sectionN: "05", sectionLabel: "Results & impact",
    title: "What the pilot measured",
    metrics: [
      { value: "38 s",    label: "Median prescription time",                    detail: "−78% vs benchmark · usable at session end" },
      { value: "78%",     label: "Completion rate at 3 weeks",                  detail: "18 patients · routines < 15 min" },
      { value: "94%",     label: "Immediate comprehension of instructions",      detail: "On first try, without help" },
      { value: "4.7 / 5", label: "Satisfaction score",                          detail: "SUS > 84 · practitioners and patients" },
    ],
  },

  kineoRetro: {
    sectionN: "06", sectionLabel: "Retrospective",
    title: "What I'd do differently",
    items: [
      {
        title: "Test the AI coach in isolation",
        body: "The AI coach is the riskiest hypothesis in the product. I designed it to handle \"normal\" questions — pain, fatigue, uncertainty about a movement — and route everything else to the physio. I'd test it separately, with a dedicated protocol and a physio validating responses, before any other launch.",
      },
      {
        title: "Bring a practitioner in as a design partner",
        body: "I interviewed 12 physiotherapists. I should have brought one into the design process — not as an insight source, but as a co-designer validating clinical decisions throughout iterations. The design decisions would have been more defensible in front of a medical committee.",
      },
      {
        title: "Mobile-first from the wireframe stage",
        body: "The patient journey was designed desktop-first, then adapted. Mobile-first would have changed fundamental decisions about information hierarchy: what's visible upfront, what's progressive, what disappears. Those decisions cost less to make at iteration 1 than at iteration 3.",
      },
    ],
  },

  kineoMesure: {
    sectionN: "07", sectionLabel: "Tracking metrics",
    title: "What we'd measure in production",
    metrics: [
      "Average adherence rate across all active patients",
      "Share of patients who completed their programme in full",
      "Average time between alert and physio's first action",
      "Reduction of between-session messages handled as appointments",
      "Patient satisfaction score (NPS or post-session CSAT)",
      "Average time physio spends on dashboard per day",
    ],
  },

  conclusion: "This project taught me that a good healthcare product doesn't replace the clinical relationship — it extends it. The design challenge was making that presence possible within tight time constraints, without betraying what either party expected from the other.",
  conclusionAttribution: "KinéLink is a personal concept. Anna Vignaud, 2026",
};

/* ── Tool-case / Boîte à outils (id: 8) ─────────────────────── */
const toolCaseFr: CaseContent = {
  heroTitle: "Mes méthodes et mes outils UX, phase par phase.",
  heroParagraphs: [
    "Je structure mes projets avec le double diamant du design thinking : explorer large, trouver le vrai problème, resserrer avant de concevoir la bonne solution.",
  ],

  meta: {
    role:    "UX Designer",
    scope:   "Research · Idéation · UI · Tests",
    tools:   "Figma, FigJam, Notion, Maze",
    context: "Approche personnelle — tous projets",
  },

  toolboxIntro: "Je ne déroule pas toutes les méthodes à chaque projet : je choisis celles qui répondent à la question du moment, avec le temps et le budget disponibles.",

  toolboxPhases: [
    {
      n: "01", name: "Découvrir", color: "#C2693F",
      intro: "Aller sur le terrain, écouter, observer, itérer. Comprendre en immersion que les utilisateurs, eux aussi, participent à trouver la solution.",
      methods: [
        { title: "Entretiens utilisateurs",           desc: "Semi-directifs, 45 à 60 min avec des participants recrutés selon les critères du projet. Enregistrement, retranscription, analyse des verbatims." },
        { title: "Observation terrain",               desc: "Observer les utilisateurs dans leur contexte réel pour révéler des comportements invisibles en entretien — contournements, hésitations, usages détournés." },
        { title: "Benchmark",                         desc: "Analyser ce que font les concurrents et les références du secteur. Identifier les patterns familiers aux utilisateurs et les opportunités de différenciation." },
        { title: "Audit heuristique & accessibilité", desc: "Évaluer l'interface existante selon les 10 heuristiques de Nielsen et les critères RGAA. Prioriser les frictions par impact et fréquence." },
        { title: "Analyse de données d'usage",        desc: "Lire les analytics, heatmaps et enregistrements de sessions pour quantifier ce que les entretiens révèlent — et révéler ce que les entretiens n'ont pas dit." },
      ],
      tools: ["Figma", "Notion", "Miro", "Microsoft Designer", "FigJam"],
    },
    {
      n: "02", name: "Définir", color: "#B08830",
      intro: "Trier, synthétiser, prioriser. La problem statement doit être validée — et partagée avec l'équipe avant d'ouvrir Figma.",
      methods: [
        { title: "Diagramme d'affinité",         desc: "Regrouper les verbatims et observations par thèmes. Faire émerger les patterns, les contradictions, les besoins récurrents." },
        { title: "Empathy map",                   desc: "Synthétiser ce que l'utilisateur dit, pense, fait et ressent. Poser le problème du bon point de vue avant de chercher des solutions." },
        { title: "How Might We... ?",             desc: "Reformuler les problèmes en opportunités de design. HMW ouvre le champ des possibles sans présupposer de solution." },
        { title: "User Journey map",              desc: "Cartographier l'expérience actuelle étape par étape : actions, pensées, émotions, points de douleur et opportunités d'amélioration." },
        { title: "Comment saurions-nous... ?",    desc: "Définir les critères de succès avant de concevoir. Chaque décision de design doit pouvoir être testée." },
        { title: "Cost scoring",                  desc: "Prioriser les opportunités selon leur impact utilisateur et leur coût de réalisation. Éviter de concevoir ce qui ne sera jamais livré." },
      ],
      tools: ["Figma", "FigJam", "Notion", "Optimal Workshop"],
    },
    {
      n: "03", name: "Développer", color: "#3D7AB5",
      intro: "Générer des idées, les tester vite, les affiner. Partager souvent avant que ce soit parfait — se confronter à la réalité tôt coûte moins cher que tard.",
      methods: [
        { title: "Atelier d'idéation — Crazy 8", desc: "8 idées en 8 minutes. Dépasser les premières réponses évidentes pour explorer des solutions inattendues, sans autocensure." },
        { title: "User flows",                    desc: "Cartographier les parcours dans l'interface. Identifier les points de friction avant de poser le premier composant." },
        { title: "Wireframes",                    desc: "Cadrer la structure et les fonctions avant d'aller dans les détails visuels. Tester l'architecture de l'information rapidement." },
        { title: "Prototype interactif",          desc: "Simuler le produit dans Figma pour le tester avec des utilisateurs. Du wireframe cliquable au prototype haute fidélité." },
        { title: "Design System",                 desc: "Composants réutilisables, tokens de design, documentation. Concevoir une fois, déployer partout, maintenir facilement." },
      ],
      tools: ["Figma", "React", "Storybook", "Vite", "Tailwind", "HTML", "CSS", "JavaScript"],
    },
    {
      n: "04", name: "Livrer", color: "#3D9B72",
      intro: "Tester, confronter aux développeurs et à l'enjeu réel. Recueillir les retours, les intégrer, recommencer.",
      methods: [
        { title: "Tests utilisateurs modérés",    desc: "Sessions guidées 1-to-1 avec un facilitateur. Poser des tâches, observer sans intervenir, collecter des verbatims qualifiés." },
        { title: "Tests non modérés",             desc: "Tests en autonomie via Maze ou Hotjar. Volume plus grand, moins de profondeur — idéal pour valider une hypothèse rapidement." },
        { title: "A/B tests",                     desc: "Comparer deux versions d'un écran sur un même échantillon. Mesurer l'impact d'une décision de design sur un indicateur précis." },
        { title: "Checklist accessibilité RGAA",  desc: "Vérifier critère par critère la conformité RGAA 4.1. Contrastes, navigation clavier, lecteurs d'écran, alternatives textuelles." },
        { title: "Spécifications de production",  desc: "Annoter les maquettes pour les développeurs : comportements, états, tokens, espacements, cas limites." },
        { title: "Itération",                     desc: "Intégrer les retours des tests, ajuster, retester. Le design n'est jamais terminé — il est livré à un instant T." },
      ],
      tools: ["Figma", "Maze", "Hotjar", "Notion", "Zeroheight", "ProtoPie"],
    },
  ],

  toolboxCompanions: [
    { title: "Méthode Agile",              desc: "Sprints de 2 semaines, rituels allégés, priorisation continue. Je m'adapte aux cadences de l'équipe produit sans imposer un process figé." },
    { title: "Accessibilité WCAG / RGAA",  desc: "L'accessibilité n'est pas une phase — c'est un fil rouge. Contrastes, navigation clavier, alternatives textuelles : vérifiés à chaque étape, pas en fin de projet." },
    { title: "IA générative, avec un cadre", desc: "Claude, ChatGPT, Midjourney : pour explorer, synthétiser, générer des variantes. Jamais pour remplacer la recherche terrain ou la décision de design." },
  ],

  conclusion: "Je ne déroule pas toutes les méthodes à chaque projet : je choisis celles qui répondent à la question du moment, avec le temps et le budget disponibles.",
};

const toolCaseEn: CaseContent = {
  heroTitle: "My UX methods and tools, phase by phase.",
  heroParagraphs: [
    "I structure my projects around the double diamond design thinking process: explore wide, find the real problem, narrow down before designing the right solution.",
  ],

  meta: {
    role:    "UX Designer",
    scope:   "Research · Ideation · UI · Testing",
    tools:   "Figma, FigJam, Notion, Maze",
    context: "Personal approach — all projects",
  },

  toolboxIntro: "I don't run every method on every project: I pick the ones that answer the question at hand, given the time and budget available.",

  toolboxPhases: [
    {
      n: "01", name: "Discover", color: "#C2693F",
      intro: "Get into the field, listen, observe, iterate. Understanding in immersion that users themselves are part of finding the solution.",
      methods: [
        { title: "User interviews",              desc: "Semi-structured, 45–60 min with participants recruited to the project's criteria. Recording, transcription, verbatim analysis." },
        { title: "Field observation",            desc: "Watch users in their real context to reveal behaviours invisible in interviews — workarounds, hesitations, unintended uses." },
        { title: "Benchmark",                    desc: "Analyse what competitors and sector references are doing. Identify patterns familiar to users and opportunities for differentiation." },
        { title: "Heuristic & accessibility audit", desc: "Evaluate the existing interface against Nielsen's 10 heuristics and WCAG criteria. Prioritise frictions by impact and frequency." },
        { title: "Usage data analysis",          desc: "Read analytics, heatmaps and session recordings to quantify what interviews reveal — and uncover what they didn't." },
      ],
      tools: ["Figma", "Notion", "Miro", "Microsoft Designer", "FigJam"],
    },
    {
      n: "02", name: "Define", color: "#B08830",
      intro: "Sort, synthesise, prioritise. The problem statement must be validated — and shared with the team before opening Figma.",
      methods: [
        { title: "Affinity diagram",         desc: "Cluster verbatims and observations by theme. Surface patterns, contradictions, recurring needs." },
        { title: "Empathy map",              desc: "Synthesise what the user says, thinks, does and feels. Frame the problem from the right perspective before looking for solutions." },
        { title: "How Might We... ?",        desc: "Reframe problems as design opportunities. HMW opens the field of possibilities without presupposing a solution." },
        { title: "User Journey map",         desc: "Map the current experience step by step: actions, thoughts, emotions, pain points and improvement opportunities." },
        { title: "How would we know... ?",   desc: "Define success criteria before designing. Every design decision must be testable." },
        { title: "Cost scoring",             desc: "Prioritise opportunities by user impact and implementation cost. Avoid designing what will never be shipped." },
      ],
      tools: ["Figma", "FigJam", "Notion", "Optimal Workshop"],
    },
    {
      n: "03", name: "Develop", color: "#3D7AB5",
      intro: "Generate ideas, test them fast, refine them. Share often before it's perfect — confronting reality early costs less than confronting it late.",
      methods: [
        { title: "Ideation workshop — Crazy 8", desc: "8 ideas in 8 minutes. Push past the first obvious answers to explore unexpected solutions, without self-censorship." },
        { title: "User flows",                  desc: "Map journeys through the interface. Identify friction points before placing the first component." },
        { title: "Wireframes",                  desc: "Frame structure and functions before diving into visual detail. Test information architecture quickly." },
        { title: "Interactive prototype",        desc: "Simulate the product in Figma for user testing. From clickable wireframe to high-fidelity prototype." },
        { title: "Design System",               desc: "Reusable components, design tokens, documentation. Design once, deploy everywhere, maintain easily." },
      ],
      tools: ["Figma", "React", "Storybook", "Vite", "Tailwind", "HTML", "CSS", "JavaScript"],
    },
    {
      n: "04", name: "Deliver", color: "#3D9B72",
      intro: "Test, confront developers and the real challenge. Collect feedback, integrate it, start again.",
      methods: [
        { title: "Moderated user tests",       desc: "1-to-1 guided sessions with a facilitator. Set tasks, observe without interfering, collect qualified verbatims." },
        { title: "Unmoderated tests",          desc: "Autonomous tests via Maze or Hotjar. Larger volume, less depth — ideal for quickly validating a hypothesis." },
        { title: "A/B tests",                  desc: "Compare two versions of a screen on the same sample. Measure the impact of a design decision on a specific indicator." },
        { title: "WCAG / RGAA accessibility checklist", desc: "Check compliance criterion by criterion. Contrast, keyboard navigation, screen readers, text alternatives." },
        { title: "Production specifications",  desc: "Annotate mockups for developers: behaviours, states, tokens, spacing, edge cases." },
        { title: "Iteration",                  desc: "Integrate test feedback, adjust, retest. Design is never finished — it's shipped at a point in time." },
      ],
      tools: ["Figma", "Maze", "Hotjar", "Notion", "Zeroheight", "ProtoPie"],
    },
  ],

  toolboxCompanions: [
    { title: "Agile methodology",         desc: "2-week sprints, lightweight rituals, continuous prioritisation. I adapt to the product team's cadence without imposing a rigid process." },
    { title: "WCAG / RGAA accessibility", desc: "Accessibility isn't a phase — it's a throughline. Contrast, keyboard navigation, text alternatives: checked at every step, not at the end." },
    { title: "Generative AI, with a frame", desc: "Claude, ChatGPT, Midjourney: to explore, synthesise, generate variations. Never to replace field research or design decisions." },
  ],

  conclusion: "I don't run every method on every project: I pick the ones that answer the question at hand, given the time and budget available.",
};

/* ══════════════════════════════════════════════════════════════════
   EXPORT
══════════════════════════════════════════════════════════════════ */
export const CASE_CONTENT: Record<number, { fr?: CaseContent; en?: CaseContent }> = {
  1:  { fr: ecommerceFr, en: ecommerceEn },
  2:  { fr: lcbftFr,    en: lcbftEn    },
  3:  { fr: paynowFr,  en: paynowEn  },
  4:  { fr: donBoscoFr, en: donBoscoEn },
  8:  { fr: toolCaseFr, en: toolCaseEn },
  11: { fr: kineoFr,   en: kineoEn   },
};
