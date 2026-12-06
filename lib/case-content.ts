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
  technicalParagraphs?:  string[];
  designParagraphs?:     string[];
  outcomes?:             CasePlainCard[];
  learnings?:            CaseLearning[];
}

/* Placeholder réutilisable */
const LP_S = "Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor.";
const LP_M = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam quis nostrud exercitation.";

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
  6: { fr: donBoscoFr, en: donBoscoEn },
};
