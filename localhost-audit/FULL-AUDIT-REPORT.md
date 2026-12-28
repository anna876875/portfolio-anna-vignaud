# SEO Audit — Portfolio Anna Vignaud
**URL analysée :** http://localhost:3000 (analyse de source statique)
**Date :** 2026-12-28
**Type de site :** Portfolio — Designer UX/UI freelance
**Score SEO estimé : 44/100**

---

## Résumé exécutif

Le portfolio est techniquement bien construit (Next.js App Router, OG image dynamique, metadata par page) mais présente **trois lacunes critiques** qui empêchent Google de l'indexer correctement : absence de robots.txt, absence de sitemap, et absence de `metadataBase`. Ces trois points à eux seuls représentent ~30 points perdus sur 100. Le reste des problèmes sont des opportunités de moyens à hauts gains, notamment la faiblesse du titre principal et l'absence de Schema.org.

---

## 🔴 CRITICAL — Bloquant pour l'indexation

### C1 — Pas de robots.txt
**Signal :** `/robots.txt` retourne une page 404 HTML.
**Impact :** Googlebot reçoit une 404 sur robots.txt. Le comportement par défaut est de tout crawler, mais l'absence est un signal négatif et empêche de bloquer les routes d'API ou de dev.
**Première observation :** Il n'existe ni `app/robots.ts` ni `public/robots.txt` dans le projet.
**Comment savoir si le correctif échoue :** Google Search Console rapporte toujours une erreur robots.txt après déploiement.
**Indicateur de suivi :** Google Search Console → Couverture → Erreurs robots.

**Fix :**
```ts
// app/robots.ts
import type { MetadataRoute } from 'next'
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: 'https://VOTRE-DOMAINE.fr/sitemap.xml',
  }
}
```

---

### C2 — Pas de sitemap.xml
**Signal :** `/sitemap.xml` retourne une page 404 HTML.
**Impact :** Google doit découvrir les 13 pages du site par crawl de liens. Avec une navigation en `<button>` (voir M1), plusieurs pages sont potentiellement non-découvrables.
**Première observation :** `PROJECT_TILES` contient 10 projets + home + about + boite-a-outils = 13 URLs.
**Comment savoir si le correctif échoue :** Google Search Console → Sitemaps montre 0 URL ou des erreurs.
**Indicateur de suivi :** Nombre d'URLs indexées dans GSC 30 jours après soumission du sitemap.

**Fix :**
```ts
// app/sitemap.ts
import type { MetadataRoute } from 'next'
import { PROJECT_TILES } from '@/lib/projects-data'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://VOTRE-DOMAINE.fr'
  const projects = PROJECT_TILES.map(t => ({
    url: `${baseUrl}/projets/${t.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }))
  return [
    { url: baseUrl,                     lastModified: new Date(), priority: 1.0 },
    { url: `${baseUrl}/about`,           lastModified: new Date(), priority: 0.9 },
    { url: `${baseUrl}/boite-a-outils`,  lastModified: new Date(), priority: 0.6 },
    ...projects,
  ]
}
```

---

### C3 — `metadataBase` absent
**Signal :** `app/layout.tsx` n'inclut pas `metadataBase` dans l'objet `metadata`.
**Impact :** Next.js ne peut pas générer des URLs absolues pour `og:image`. En production, l'image OG pointe vers `localhost:3000` au lieu de ton vrai domaine — les previews LinkedIn/Twitter seront cassés.
**Comment savoir si le correctif échoue :** L'image OG dans la source de prod contient encore `localhost:3000`.
**Indicateur de suivi :** Vérifier via un outil de preview OG (opengraph.xyz) après déploiement.

**Fix dans `app/layout.tsx` :**
```ts
export const metadata: Metadata = {
  metadataBase: new URL('https://VOTRE-DOMAINE.fr'),
  title: "Anna Vignaud · Product Designer UX/UI",
  // ...
}
```

---

## 🟠 HIGH — Impact fort sur le ranking

### H1 — Titre principal non-optimisé
**Signal :** `<title>Anna · Vibe Coder</title>`
**Impact :** "Vibe Coder" est un terme tendance mais sans volume de recherche pour des recruteurs ou des clients. Les cibles réelles (`product designer UX`, `designer freelance France`, `UX/UI designer Paris`) sont absentes du titre.
**Dépend de :** Définir ton persona recruteur/client avant de réécrire.
**Comment savoir si le correctif échoue :** Google Search Console montre toujours un CTR < 2% sur les impressions portfolio.
**Indicateur de suivi :** CTR et position moyenne dans GSC pour les requêtes "designer UX portfolio".

**Propositions :**
- `Anna Vignaud · Product Designer UX/UI — Portfolio`
- `Anna Vignaud · Designer UX/UI & Vibe Coder — Portfolio`
- `Anna Vignaud — Product Designer UX/UI · Figma · React`

---

### H2 — Polices chargées via CSS @import (render-blocking)
**Signal :** `globals.css` lignes 1-2 : `@import url("https://api.fontshare.com/...")` et `@import url("https://fonts.googleapis.com/...")`.
**Impact :** Un `@import` dans une feuille CSS est render-blocking : le navigateur parse le CSS, découvre l'import, puis bloque le rendu pour télécharger la police. Cela nuit à LCP (Largest Contentful Paint) et CLS.
**Dépend de :** Migration vers `next/font/google` pour Inter (déjà fait), Caveat (déjà fait). À faire pour Prata, Fira Sans, Clash Display.
**Comment savoir si le correctif échoue :** Lighthouse rapporte un LCP > 2.5s ou un "Eliminate render-blocking resources" persistant.
**Indicateur de suivi :** Score Lighthouse Performance après migration.

**Fix partiel (Prata + Fira Sans) :**
```ts
// app/layout.tsx
import { Prata, Fira_Sans } from "next/font/google"
const prata = Prata({ subsets: ["latin"], weight: "400", variable: "--font-prata", display: "swap" })
const firaSans = Fira_Sans({ subsets: ["latin"], weight: ["300","400","500","700"], variable: "--font-fira", display: "swap" })
```
> Clash Display (Fontshare) n'est pas disponible via `next/font/google` — utiliser `next/font/local` avec le fichier téléchargé.

---

### H3 — Pas de Schema.org structuré
**Signal :** Aucun JSON-LD détecté dans le HTML de la homepage ou des pages projets.
**Impact :** Google ne peut pas identifier Anna comme une entité `Person` ni les projets comme des `CreativeWork`. Faiblesse E-E-A-T. Les IA (ChatGPT, Perplexity) n'ont pas de données structurées à citer.
**Comment savoir si le correctif échoue :** Google Rich Results Test ne retourne aucun résultat enrichi après déploiement.

**Fix — `app/layout.tsx` :**
```tsx
// Ajouter dans <head>
<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Anna Vignaud",
  "jobTitle": "Product Designer UX/UI",
  "url": "https://VOTRE-DOMAINE.fr",
  "sameAs": ["https://www.linkedin.com/in/anna-vignaud-559367208"],
  "knowsAbout": ["UX Design", "UI Design", "Figma", "React", "Accessibilité"],
}) }} />
```

---

### H4 — Page "À propos" sans metadata
**Signal :** `app/about/page.tsx` n'exporte pas de `metadata`. La page hérite du titre global "Anna · Vibe Coder".
**Impact :** Googlebot voit deux pages avec le même titre. La page d'expérience, qui contient ton parcours professionnel (contenu E-E-A-T fort), n'est pas optimisée pour des requêtes comme "Anna Vignaud designer UX".
**Dépend de :** Réécriture du titre principal (H1) pour cohérence.
**Comment savoir si le correctif échoue :** Google Search Console montre encore le titre "Anna · Vibe Coder" pour `/about`.

**Fix — ajouter dans `app/about/page.tsx` :**
```ts
export const metadata: Metadata = {
  title: "À propos — Anna Vignaud · Product Designer UX/UI",
  description: "Parcours d'Anna Vignaud, product designer UX/UI spécialisée en interfaces de paiement et conversion. 3 ans d'expérience, Figma, React, accessibilité RGAA.",
  openGraph: { title: "À propos — Anna Vignaud", type: "profile" },
}
```

---

## 🟡 MEDIUM — Optimisations importantes

### M1 — Navigation en `<button>` : liens invisibles aux crawlers
**Signal :** Dans le HTML rendu, les liens "Accueil" et "À propos" sont des `<button>` sans `href`.
**Impact :** Googlebot ne suit pas les `<button>`. Si la page About n'est pas dans le sitemap ET non-liée via `<a>`, elle peut ne pas être indexée.
**Comment savoir si le correctif échoue :** Google Search Console → Pages non indexées inclut `/about`.
**Indicateur de suivi :** `/about` présent dans l'index Google après 4-6 semaines.
**Note :** Ce point sera corrigé automatiquement une fois le sitemap (C2) en place, mais idéalement la nav devrait utiliser des `<Link>` Next.js.

---

### M2 — Descriptions meta incohérentes
**Signal :** `metadata.description` = "Je crée des produits centrés sur l'utilisateur..." vs `openGraph.description` = "UI/UX · React · Figma · 3D."
**Impact :** Google utilise la meta description HTML pour les snippets. L'OG description est utilisée par les réseaux sociaux. Elles devraient être cohérentes et keyword-rich.
**Fix :** Utiliser la même description compacte et orientée bénéfice partout :
> "Product designer UX/UI depuis 3 ans — interfaces de paiement, audit RGAA, conversion. Figma · React · Next.js."

---

### M3 — Duplication de chargement Prata/Fira Sans
**Signal :** `globals.css` charge Prata + Fira Sans via @import, ET `app/boite-a-outils/page.tsx` ajoute manuellement des `<link>` Google Fonts pour les mêmes familles.
**Impact :** Deux requêtes réseau pour les mêmes polices sur la page boîte à outils.
**Fix :** Supprimer les `<link>` manuels dans `boite-a-outils/page.tsx` une fois la migration `next/font` (H2) effectuée.

---

### M4 — OG type "article" sans métadonnées article
**Signal :** `openGraph: { type: "article" }` dans `projets/[slug]/page.tsx` sans `article:published_time` ni `article:author`.
**Impact :** Facebook/LinkedIn interprète la page comme un article de blog incomplet. `type: "website"` serait plus propre.
**Fix :** Remplacer `type: "article"` par `type: "website"` dans les pages projets, ou ajouter les champs article manquants.

---

### M5 — Pas de hreflang malgré un `LanguageContext`
**Signal :** `LanguageContext` et `LanguageProvider` suggèrent un contenu bilingue, mais aucun `<link rel="alternate" hreflang="...">` n'est présent.
**Impact :** Si les versions FR et EN coexistent sur le même domaine, Google pourrait choisir la mauvaise version par langue.
**TO CONFIRM :** Vérifier si l'alternance FR/EN est gérée côté client uniquement (sans changer d'URL) ou via des routes dédiées (`/en/...`). Si côté client uniquement → pas de problème hreflang.

---

## ⚪ LOW — Backlog

### L1 — Favicon limitée
Seul format ICO 256×256. Ajouter `apple-touch-icon` (180×180 PNG) et icône 512×512 pour PWA/Android.

### L2 — Footer lien GitHub mort
`href="#"` pour GitHub. À compléter ou supprimer.

### L3 — Pas de `<meta name="author">`
Renforce les signaux de paternité pour E-E-A-T. Ajouter `author: "Anna Vignaud"` dans le metadata.

### L4 — Pas d'OG image par projet
Les pages projets héritent de l'OG image globale. Générer une image dynamique par projet (avec le titre du projet et la couleur de fond) améliorerait le CTR sur les partages LinkedIn.

### L5 — Description projets tronquée potentiellement
`contextBody?.slice(0, 155)` peut couper en milieu de phrase. Préférer un champ `summary` dédié dans les données projets.

---

## Inventaire des pages
| Page | Statut metadata | Schema.org | OG Image |
|------|----------------|------------|----------|
| `/` | ✅ Présent | ❌ Absent | ✅ Dynamique |
| `/about` | ❌ Absent | ❌ Absent | ❌ Héritée |
| `/boite-a-outils` | ✅ Présent | ❌ Absent | ❌ Héritée |
| `/projets/[slug]` (×10) | ✅ Dynamique | ❌ Absent | ❌ Héritée |
| `/lcb-ft` | ? Non vérifié | ❌ Absent | ❌ Héritée |
| `robots.txt` | ❌ 404 | — | — |
| `sitemap.xml` | ❌ 404 | — | — |
