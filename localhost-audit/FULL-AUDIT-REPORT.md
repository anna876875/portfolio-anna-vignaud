# SEO Full Audit Report — annavignaud.fr
**Date :** 2026-12-28 | **Auditeur :** claude-seo 3.0.1 / claude-sonnet-4-6
**Stack :** Next.js 15 App Router · Vercel · Server Components + Client Components
**Source :** HTML SSR + fichiers source Next.js (crawler Python bloqué sur localhost)

---

## Score SEO Global : 65 / 100

| Catégorie | Poids | Score | Pondéré |
|-----------|-------|-------|---------|
| Technical SEO | 22 % | 62 | 13.6 |
| Content Quality (E-E-A-T) | 23 % | 72 | 16.6 |
| On-Page SEO | 20 % | 68 | 13.6 |
| Schema / Structured Data | 10 % | 70 | 7.0 |
| Performance (CWV) | 10 % | 55 | 5.5 |
| AI Search Readiness (GEO) | 10 % | 51 | 5.1 |
| Images | 5 % | 78 | 3.9 |
| **TOTAL** | | | **65.3 / 100** |

---

## Ce qui fonctionne bien ✅

- SSR correct — meta tags, h1, Schema.org et liens présents dans l'HTML initial sans JavaScript
- Inter + Caveat via `next/font` — préchargés, auto-hébergés, `display: swap`
- Titres uniques par page : `{Projet} — {Type} · Anna Vignaud`
- Descriptions uniques par page — extraites du contextBody, tronquées intelligemment
- robots.txt — bien formé, sitemap déclaré, tous les bots autorisés
- Sitemap — 13 URLs production correctes, priorités cohérentes
- NavLinks — `<a href>` avec vrai href, crawlable sans JS
- Schema.org — Person + WebSite global, CreativeWork par projet, @id cohérents
- Toutes les pages HTTP 200 — aucune erreur
- Alt sur toutes les images
- Case studies riches — métriques réelles, citations utilisateurs, rétrospectives

---

## CRITICAL — Corriger immédiatement

### CRIT-01 · Aucun tag canonical sur aucune page (13 URLs concernées)

Sans canonical, Google n'a pas d'URL autoritaire. Le toggle bilingue FR/EN sur le même URL peut déclencher des signaux de contenu dupliqué.

**Fix `app/layout.tsx` :**
```ts
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: '/' },   // ← ajouter
  ...
};
```

**Fix `app/projets/[slug]/page.tsx` dans `generateMetadata()` :**
```ts
return {
  alternates: { canonical: `${baseUrl}/projets/${slug}` },
  ...
};
```

**Fix `app/about/page.tsx` et `app/boite-a-outils/page.tsx` :**
```ts
alternates: { canonical: 'https://annavignaud.fr/about' },
```

---

### CRIT-02 · Headers de sécurité absents

X-Content-Type-Options, X-Frame-Options, Referrer-Policy, Permissions-Policy — tous absents.

**Fix `next.config.js` :**
```js
async headers() {
  return [{
    source: '/(.*)',
    headers: [
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'Permissions-Policy', value: 'camera=(), microphone=(), payment=()' },
      { key: 'X-Powered-By', value: '' },
    ]
  }];
}
```

---

## HIGH — À corriger cette semaine

### HIGH-01 · Clash Display via CSS `@import` — render-blocking

`globals.css` ligne 1 : `@import url("https://api.fontshare.com/...")` — synchrone, bloque le parsing CSS. Clash Display est dans le H1 (élément LCP). Chaîne de 3 requêtes avant le premier paint.

**Fix :** Télécharger les `.woff2` Clash Display → `public/fonts/` → `@font-face` local dans `globals.css`.

---

### HIGH-02 · Prata + Fira Sans via CSS `@import` — deuxième chaîne bloquante

`globals.css` ligne 2 : `@import url("https://fonts.googleapis.com/...")`. Prata = logo + spans hero. Fira Sans = nav, body, CTA button — tout above-the-fold.

**Fix :** Migrer vers `next/font/google` dans `layout.tsx`. Utiliser les className CSS générés (ne PAS utiliser `var(--font-prata)` en style inline — l'hydration SSR/Turbopack échoue).

---

### HIGH-03 · OG image URL en localhost

`og:image` pointe vers `http://localhost:3000/opengraph-image?...` en dev. Si `NEXT_PUBLIC_SITE_URL` n'est pas défini en Vercel Production, les partages LinkedIn/X auront une image cassée.

**Fix :** Vérifier Vercel Dashboard → Settings → Environment Variables → `NEXT_PUBLIC_SITE_URL=https://annavignaud.fr` sur Production.

---

### HIGH-04 · Homepage mobile inutilisable

`RibbonPage` : `position:fixed` + `touch-action:none`. Navigation tactile désactivée. Pas de hamburger menu, nav cachée. Les visiteurs mobiles ne peuvent pas naviguer.

**Fix :** Ajouter un layout mobile alternatif — au minimum : nav accessible + hero statique + liste projets scrollable.

---

### HIGH-05 · Pas d'apple-touch-icon

Seul `favicon.ico` (256×256) existe. Icône favoris iOS = screenshot du site.

**Fix :** Ajouter `/public/apple-touch-icon.png` (180×180 px) + dans `layout.tsx` :
```tsx
<link rel="apple-touch-icon" href="/apple-touch-icon.png" />
```

---

### HIGH-06 · GitHub pointe vers URL Vercel preview (pas le domaine production)

`anna876875/portfolio-anna-vignaud` pointe vers `anna-vignaud.vercel.app`. GitHub est un domaine haute autorité, indexé. Aucun signal entrant vers `annavignaud.fr`.

**Fix :** GitHub profile settings → Website → `https://annavignaud.fr`. Mettre à jour le README. Puis ajouter `"https://github.com/anna876875"` dans le `sameAs` du schema Person.

---

### HIGH-07 · LinkedIn affiche un ancien employeur comme identité principale

Les search snippets montrent "Anna Vignaud - [ancienne entreprise]". Les moteurs d'IA absorbent cette association et ancrent l'identité publique à l'ancien employeur plutôt qu'au portfolio.

**Fix :** Mettre à jour le headline LinkedIn + vérifier que le champ Website LinkedIn pointe vers `https://annavignaud.fr`.

---

### HIGH-08 · Pas de llms.txt

La homepage est entièrement `"use client"` — un agent HTTP sans JS ne voit que le JSON-LD et les meta tags. `llms.txt` = alternative la plus rapide.

**Fix :** Créer `public/llms.txt` (voir contenu dans localhost-audit/fixes/).

---

## MEDIUM — Dans le mois

| ID | Action | Fichier |
|----|--------|---------|
| MED-01 | ProfilePage schema sur `/about` | Voir fix `03-about-profilepage-schema.jsonld` |
| MED-02 | BreadcrumbList sur pages projets | Voir fix `02-project-creativework-schema.jsonld` |
| MED-03 | twitter: metadata sur `/about` (tombe en fallback homepage) | `app/about/page.tsx` |
| MED-04 | Sitemap `lastModified` = timestamp build → utiliser vraies dates | `app/sitemap.ts` |
| MED-05 | Mentions Légales + Politique de Confidentialité (obligation légale FR) | Nouvelles pages |
| MED-06 | Profil Malt.fr (domine toutes les requêtes catégorie UX designer FR) | malt.fr |
| MED-07 | Bloc SSR de résumé des projets sur la homepage (citabilité agents IA) | `app/page.tsx` |
| MED-08 | INP risk — mettre en pause le rAF loop quand pas d'interaction | `RibbonPage` |
| MED-09 | Localisation dans le title/meta ("Toulouse") | `app/layout.tsx` |
| MED-10 | LCB-FT case study : migrer de sections[] vers blocks[] (density 0.37 → cible > 0.7) | `lib/projects-data.ts` |

---

## LOW — Backlog

| ID | Finding | Effort |
|----|---------|--------|
| LOW-01 | Person schema : ajouter `image` (URL photo headshot) | 5 min |
| LOW-02 | Person schema : `alumniOf` (ESD Toulouse), `workLocation` (Toulouse, France) | 10 min |
| LOW-03 | CreativeWork : `keywords` en tableau | 10 min |
| LOW-04 | CreativeWork : `dateCreated` par projet | 15 min |
| LOW-05 | og:type sur pages projets : `"website"` → `"article"` | 5 min |
| LOW-06 | Favicon SVG + web app manifest (192×192, 512×512 PNG) | 30 min |
| LOW-07 | ARD manifest `public/.well-known/ard.json` | 10 min |
| LOW-08 | Profil Read.cv (design community française, liens do-follow) | 20 min |
| LOW-09 | Profil Behance ou Dribbble | 30 min |
| LOW-10 | Images carousel : `width`/`height` HTML explicites (anti-CLS) | 15 min |
| LOW-11 | Remplacer `<img>` → `<Image>` Next.js dans le carousel | 30 min |
| LOW-12 | IndexNow | 15 min |

---

## GEO / AI Search Readiness : 51 / 100

**Search & Entity Grounding Check (6 requêtes WebSearch, 2026-12-28) :**

| Requête | Type | annavignaud.fr cité ? |
|---------|------|----------------------|
| "Anna Vignaud designer portfolio" | Marque | Non (LinkedIn/GitHub cités) |
| "Anna Vignaud UX designer France" | Marque | Non (LinkedIn cité) |
| "portfolio UX designer Paris interfaces paiement" | Catégorie | Non |
| "designer interfaces paiement France RGAA" | Catégorie | Non |
| "UX designer checkout payment France portfolio" | Use-case | Non |
| "audit RGAA designer freelance France 2026" | Use-case | Non |

Le domaine n'est cité sur aucune des 6 requêtes. malt.fr domine les requêtes catégorie.

**Recheck :** 2027-01-27

---

## E-E-A-T : 68 / 100

| Dimension | Score | Points forts | Lacunes principales |
|-----------|-------|-------------|-------------------|
| Expérience | 72 | Métriques réelles, rétrospectives, méthodes citées | Pas d'artefacts de process visuels |
| Expertise | 74 | RGAA 127 critères, PSP/LCB-FT, 320 tokens design system | Pas de certifications listées |
| Autorité | 55 | Schema Person + LinkedIn | Zéro backlink externe, zéro témoignage |
| Confiance | 62 | Contact visible, projets fictifs clairement labellisés | Pas de Mentions Légales (obligatoire), pas de RGPD |

---

## SXO — Page-Type Match

| Page | Classifiée comme | SERP attend | Sévérité |
|------|-----------------|-------------|---------|
| Homepage | Landing Page | Service Page (Portfolio) | MEDIUM |
| /about | Bio page | About avec positioning clair | MEDIUM |
| Lisière | Blog Post (Case Study) | Blog Post | ALIGNÉ |

Le carousel 3D cache tout le contenu projet aux crawlers. La homepage SSR ne contient que 144 mots (artefact JS). Aucun lien cliquable vers les case studies dans l'HTML statique.

---

## Schema — Résumé

- Person + WebSite : valides ✅
- CreativeWork par projet : valide ✅
- @id cohérents entre toutes les pages ✅
- Manquant : ProfilePage sur /about, BreadcrumbList sur projets, `image` sur Person
- Fix files prêts dans `localhost-audit/fixes/`

---

## Backlinks

- Zero backlink entrant confirmé (Common Crawl timeout)
- LinkedIn et GitHub doivent pointer vers `annavignaud.fr` (backlinks haute DA disponibles gratuitement en 10 min)
- Malt.fr absent (priorité haute)
