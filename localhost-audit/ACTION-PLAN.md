# Action Plan SEO — Portfolio Anna Vignaud
**Généré le :** 2026-12-28

---

## Quick Wins (< 1h chacun)

| # | Action | Effort | Débloque | Indicateur |
|---|--------|--------|----------|------------|
| 1 | Créer `app/robots.ts` | 10 min | Indexation | GSC → robots OK |
| 2 | Créer `app/sitemap.ts` | 20 min | Découverte des 13 pages | GSC → Sitemaps |
| 3 | Ajouter `metadataBase` dans layout.tsx | 5 min | OG images en prod | Preview LinkedIn |
| 4 | Ajouter metadata dans `app/about/page.tsx` | 15 min | Indexation page About | GSC → titre About |
| 5 | Corriger le titre global → keyword-riche | 5 min | CTR sur impressions | GSC → CTR |
| 6 | Harmoniser description HTML ↔ OG | 5 min | Cohérence snippets | Snippets Google |

---

## Investissements stratégiques (> 1h)

| # | Action | Effort | Priorité | Impact attendu |
|---|--------|--------|----------|----------------|
| A | Migrer Prata + Fira Sans vers `next/font` | 1-2h | Haute | LCP -400ms, CLS réduit |
| B | Ajouter JSON-LD `Person` + `WebSite` | 45 min | Haute | E-E-A-T, visibilité IA |
| C | JSON-LD `CreativeWork` sur pages projets | 1h | Moyenne | Rich results potentiels |
| D | Vérifier et corriger nav `<button>` → `<Link>` | 1h | Moyenne | Crawlabilité About |
| E | OG images dynamiques par projet | 2-3h | Basse | CTR social +20% |

---

## Ordre d'exécution recommandé

**Semaine 1 — Critiques :**
Robots.ts → Sitemap.ts → metadataBase → Soumettre dans Google Search Console

**Semaine 2 — Metadata :**
Titre global → About metadata → Descriptions cohérentes → Schema Person

**Semaine 3+ — Performance & enrichissement :**
Migration next/font → Schema CreativeWork par projet → OG images par projet

---

## Vérification finale avant mise en prod

- [ ] `https://DOMAINE.fr/robots.txt` retourne du texte, pas du HTML
- [ ] `https://DOMAINE.fr/sitemap.xml` retourne du XML valide avec 13+ URLs
- [ ] Preview LinkedIn/Twitter de la homepage affiche le bon titre + image
- [ ] Google Rich Results Test détecte le schema Person
- [ ] Lighthouse Performance ≥ 85 sur mobile
- [ ] GSC → Couverture → aucune erreur critique

---

## 30-Day Recheck

Après déploiement et soumission du sitemap dans Google Search Console :
- Vérifier le nombre d'URLs indexées (cible : 13/13)
- Vérifier que l'erreur robots.txt a disparu
- Vérifier que l'OG image affiche bien le domaine de prod (pas localhost)
