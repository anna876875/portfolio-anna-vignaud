# Action Plan SEO — annavignaud.fr
**Date :** 2026-12-28 | **Recheck :** 2027-01-27

---

## Quick Wins — ≤ 1h, impact immédiat

| # | Action | Fichier / Destination | Effort |
|---|--------|----------------------|--------|
| QW-1 | Ajouter `alternates: { canonical }` sur toutes les pages | `layout.tsx`, `about/page.tsx`, `boite-a-outils/page.tsx`, `projets/[slug]/page.tsx` | 20 min |
| QW-2 | Ajouter security headers dans `next.config.js` | `next.config.js` | 10 min |
| QW-3 | Créer `public/llms.txt` | nouveau fichier | 10 min |
| QW-4 | Vérifier `NEXT_PUBLIC_SITE_URL` dans Vercel Production | Vercel Dashboard | 5 min |
| QW-5 | Mettre à jour headline LinkedIn (supprimer ancien employeur) | LinkedIn | 5 min |
| QW-6 | GitHub : website → `annavignaud.fr`, mettre à jour README | GitHub profile + README | 5 min |
| QW-7 | Ajouter `twitter:` metadata sur `/about` | `app/about/page.tsx` | 10 min |
| QW-8 | Créer profil Malt.fr avec lien portfolio | malt.fr | 30 min |

---

## Sprint 1 — Performance fonts (1–2 jours)

**Objectif :** Éliminer les deux chaînes `@import` bloquantes → améliorer LCP.

- Télécharger Clash Display woff2 sur Fontshare → `public/fonts/`
- Remplacer le `@import` Fontshare par `@font-face` local dans `globals.css`
- Migrer Prata + Fira Sans vers `next/font/google` dans `layout.tsx`
  - **Attention :** Utiliser les className CSS générés (ne PAS utiliser `var(--font-prata)` en style inline)
- Vérifier : `npm run build && npm run start`, naviguer sur toutes les pages

**Leading indicator :** LCP < 2.5s sur Lighthouse production.

---

## Sprint 2 — Schema enrichissement (2h)

- ProfilePage schema sur `/about` (fix ready : `localhost-audit/fixes/03-about-profilepage-schema.jsonld`)
- BreadcrumbList sur les pages projets (fix ready : `localhost-audit/fixes/02-project-creativework-schema.jsonld`)
- Person node dans `layout.tsx` : ajouter `image` (URL headshot), `alumniOf` (ESD Toulouse), `workLocation` (Toulouse, France)
- Person `sameAs` : ajouter `"https://github.com/anna876875"` (après avoir corrigé le lien GitHub)

---

## Sprint 3 — Légal (2h)

- Créer `/mentions-legales` : nom, hébergeur (Vercel), contact
- Créer `/confidentialite` : données collectées, durée conservation, droits RGPD
- Ajouter ces liens dans le footer

---

## Sprint 4 — Mobile homepage (3–5 jours)

- Détecter mobile (`useWindowSize`) dans `RibbonPage`
- Sur mobile : hero statique + liste projets scrollable
- Ajouter menu hamburger ou rendre la nav `SiteHeader` visible en mobile
- Supprimer `touch-action: none` sur mobile

---

## Sprint 5 — Citabilité homepage (1–2 jours)

Ajouter un bloc Server Component en dessous du carousel — visible en SSR :

```tsx
// Server Component — visible sans JS
export function ProjectsSummary() {
  return (
    <section aria-label="Études de cas">
      {PROJECT_TILES.map(t => (
        <article key={t.slug}>
          <h2><a href={`/projets/${t.slug}`}>{t.title}</a></h2>
          <p>{TILE_DESCS[t.id].fr}</p>
        </article>
      ))}
    </section>
  );
}
```

---

## Investissements stratégiques (1–3 mois)

| Action | Surface | Impact | Effort |
|--------|---------|--------|--------|
| Profil Behance ou Dribbble avec reposts | Off-site | Backlinks + visibilité design | 2–4h |
| Profil Read.cv (très utilisé FR design) | Off-site | Backlink + communauté | 1h |
| Article Medium/Substack sur payment UX ou RGAA | Contenu | Backlink + autorité thématique | 4–8h |
| Page spécialisation "Interfaces de Paiement" | On-site | Hub commercial (3 projets) | 4h |
| Livre blanc comme page indexable (HTML) | On-site | Link-earning, featured snippet | 4h |
| Témoignage collègue/client sur LinkedIn | Social proof | E-E-A-T Autorité | n/a |

---

## Vérification (comment savoir si ça a marché)

| Action | Test | Délai |
|--------|------|-------|
| Canonicals | `curl https://annavignaud.fr \| grep canonical` | Immédiat |
| OG image | Partager l'URL sur LinkedIn, vérifier la preview | Immédiat |
| Font blocking | Lighthouse → LCP < 2.5s | Après déploiement |
| GitHub backlink | Google Search Console → Liens → Domaines référents | 2–4 semaines |
| Malt profil indexé | Google : "Anna Vignaud Malt" | 2–4 semaines |
| Citabilité agents IA | Relancer 6 requêtes WebSearch | 2027-01-27 |

---

## Priorité absolue — 4 actions à faire aujourd'hui

**QW-1 → QW-4 → QW-5 → QW-6** dans cet ordre. Ces 4 quick wins sont réversibles, sans risque de régresser le visuel, et débloquent les signaux les plus critiques pour l'indexation et l'identité de l'entité.
