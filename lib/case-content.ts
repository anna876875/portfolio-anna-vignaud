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

export interface CaseScreenshot { src: string; caption: string }

export interface CaseContent {
  heroParagraphs?:       string[];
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
}

/* Placeholder réutilisable */
const LP_S = "Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor.";
const LP_M = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam quis nostrud exercitation.";

/* ── LCB-FT / Sentinelle (id: 2) ────────────────────────────── */
const lcbftFr: CaseContent = {
  heroParagraphs: [
    "Les équipes compliance traitaient les alertes LCB-FT dans des tableurs Excel : sans priorisation automatique, sans audit trail, sans vue unifiée des risques.",
    "Rôle : designer UX/UI seule, de la recherche au prototype interactif. Projet réalisé en alternance dans une fintech (client confidentiel).",
    "Livrable principal : Sentinelle, un logiciel de traitement des alertes conçu pour remplacer les processus manuels — 4 écrans clés, un design system sobre, un workflow réglementaire de bout en bout.",
  ],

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
    "Role: solo UX/UI designer, from research to interactive prototype. Project completed during a work-study placement at a fintech (confidential client).",
    "Main deliverable: Sentinelle, an alert-processing tool designed to replace manual workflows — 4 key screens, a sober design system, a full regulatory workflow end to end.",
  ],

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
    "Rôle : UX/UI designer, seule, de l'audit au prototype codé. Concept personnel.",
    LP_S,
  ],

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
    "Role: UX/UI designer, solo, from audit to coded prototype. Personal concept.",
    LP_S,
  ],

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

/* ══════════════════════════════════════════════════════════════════
   EXPORT
══════════════════════════════════════════════════════════════════ */
export const CASE_CONTENT: Record<number, { fr?: CaseContent; en?: CaseContent }> = {
  2: { fr: lcbftFr,    en: lcbftEn    },
  4: { fr: donBoscoFr, en: donBoscoEn },
};
