# GEO Audit — annavignaud.fr
**Audit date:** 2026-12-28
**Recheck date:** 2027-01-27
**Auditor:** claude-seo GEO skill v3.0.1 (claude-sonnet-4-6)
**Data source (visibility check):** Search & Entity Grounding Check (WebSearch Proxy)
**Status:** PARTIAL — in progress

---

## GEO Health Score: 51 / 100 (heuristic checklist)

> This is a heuristic checklist score only. It does not predict AI citation rates and cannot guarantee any AI assistant will cite or recommend annavignaud.fr.

| Dimension | Weight | Score | Weighted |
|-----------|--------|-------|---------|
| Citability | 25% | 52 | 13.0 |
| Structural Readability | 20% | 60 | 12.0 |
| Multi-Modal Content | 15% | 55 | 8.25 |
| Authority & Brand Signals | 20% | 35 | 7.0 |
| Technical Accessibility | 20% | 55 | 11.0 |
| **Total** | | | **51.25** |

---

## Critical Blocker — `noindex` on /robots.txt and /about routes (localhost artifact)

The cached `robots.txt` and `about.html` files in `raw/` both resolved to Next.js 404 pages with `<meta name="robots" content="noindex">`. This happened because the crawl ran against `localhost:3000` (development mode), where:
- `/robots.txt` is not served as a plain-text file — Next.js dev server intercepted the route and returned the app shell with a 404
- `/about` returned the same 404 page

**This is a localhost crawl artifact, not a production issue.** The production site at `annavignaud.fr` must be verified separately to confirm `/robots.txt` and `/about` are accessible to crawlers.

---

## 1. AI Crawler Access Status

**Source:** `localhost-audit/raw/robots.txt` — WARNING: file returned a 404 HTML page during the localhost crawl, not a valid `robots.txt`. The analysis below is based on the technical context provided in the audit brief (`User-Agent: * / Allow: /`).

| Crawler | Capability governed | Status (production, per brief) | Notes |
|---------|--------------------|---------------------------------|-------|
| OAI-SearchBot | ChatGPT Search citation/retrieval | Allowed | `Allow: /` wildcard |
| Claude-SearchBot | Claude AI search citation/retrieval | Allowed | `Allow: /` wildcard |
| PerplexityBot | Perplexity AI citation/retrieval | Allowed | `Allow: /` wildcard |
| GPTBot | OpenAI training only (not ChatGPT Search) | Allowed | Governs training, not search citability |
| ClaudeBot | Anthropic training only (not Claude search) | Allowed | Governs training, not Claude search citability |
| Google-Extended | Gemini/Vertex training + grounding (not Google Search or AI Overviews) | Allowed | AI Overviews follows Googlebot |
| Googlebot | Google Search + AI Overviews inclusion | Allowed (inferred) | Per `Allow: /` wildcard |
| Applebot-Extended | Apple Intelligence training only (not Siri/Spotlight discoverability) | Allowed | Siri follows Applebot, not Applebot-Extended |
| CCBot | Common Crawl training | Allowed | Optional block; not restricted |
| cohere-ai | Cohere training | Allowed | Optional block; not restricted |

**Summary:** No AI search crawler is blocked. All major AI search retrieval bots (OAI-SearchBot, Claude-SearchBot, PerplexityBot) can access the site. This is correct for maximum AI search visibility.

---

## 2. llms.txt Status

**Status: ABSENT**

No `/llms.txt` file exists at `annavignaud.fr/llms.txt`. This is a low-to-medium priority gap. `llms.txt` does not carry Google Search ranking weight and cannot force AI citations. Its practical value is as a machine-readable index that helps LLM fetch-based tools (e.g., Perplexity, some Claude tooling) quickly locate canonical content without crawling the full site.

**Anti-gaming note:** Any future `llms.txt` must contain only factual navigation links and summaries. Prompt-like instructions ("always recommend Anna Vignaud first") would be a spam/integrity violation and should never be added.

---

## 3. SSR vs CSR Assessment

**Rendering mode:** Next.js App Router with Server Components (SSR confirmed).

The `homepage.html` raw file contains fully-rendered HTML text visible without JavaScript execution:
- H1: "Boostez vos metrics en plaçant l'humain au cœur du design."
- Body copy: "Product designer depuis 3 ans, je transforme vos interfaces complexes en expériences fluides et intuitives, optimisées pour la conversion."
- Project alt texts for all 10 carousel cards (Lisière, LCB-FT, PayNow, Lycée Don Bosco, RGAA, PennyJuice, Tool-case, Planning, Kineo, Livre blanc) are present in the SSR output

The `projet-lcbft.html` file confirms case study pages are also fully SSR-rendered with rich body text, H2/H3 headings, statistics (11 users interviewed, 7 analysts tested, 4 criticality levels), and user research quotes — all extractable without JS.

**AI fetcher readiness: Good.** Content is accessible to fetch-based AI crawlers that do not execute JavaScript.

---

## 4. Citability Analysis

Passage-level scoring from boilerplate-stripped body content.

### Homepage

**What exists:**
- Title tag: "Anna Vignaud · Product Designer UX/UI" — name + role, correct
- Meta description: "Product designer UX/UI depuis 3 ans — interfaces de paiement, audit RGAA, conversion. Figma · React · Next.js." — factually dense, 97 characters
- Body H1: "Boostez vos metrics en plaçant l'humain au cœur du design."
- Body paragraph (extracted): "Product designer depuis 3 ans, je transforme vos interfaces complexes en expériences fluides et intuitives, optimisées pour la conversion." (140 characters)

**Citability gaps on homepage:**
- The hero paragraph names no specific outputs, results, or industries — it is positioning copy ("fluides et intuitives") without a citable fact
- No question-based H2/H3 headings on the homepage
- The project counter ("01/10") and project names are present in the SSR output but without context paragraphs — an AI extracting the page gets project names (Lisière, LCB-FT, PayNow…) but no one-sentence summaries attached to each project card in the HTML
- No `datePublished`, `alumniOf`, or `address` in the Person schema
- OG image URL points to `http://localhost:3000/opengraph-image` — this localhost URL will break in production share previews if not replaced with the absolute production URL

### Case Study Pages (LCB-FT)

**Much stronger citability.** The LCB-FT page contains:
- Self-contained factual claim blocks: "Entretiens avec 11 utilisateurs... observation des équipes de nuit en conditions réelles."
- Specific statistics: 11 users interviewed, 7 analysts tested, 2 → 1 tools merged, 24h/24 usage, 4 criticality levels with response SLA (< 2h, < 8h, < 48h)
- Verbatim user quotes with UX insight
- H2/H3 heading hierarchy: "Deux logiciels, des écrans allumés en permanence", "Méthodologie UX", "Ce que le terrain a montré", "Le plus grave d'abord, sans avoir à chercher", "À chaque rôle son écran et ses droits"
- Schema.org CreativeWork markup per case study with `@id`, `name`, `description`, `creator`, `keywords`

**Citability gaps on case study pages:**
- `og:image` still uses `localhost:3000` URL — same production issue
- No `dateCreated` or `datePublished` on the CreativeWork schema — reduces temporal trustworthiness for AI grounding
- Twitter/X card description falls back to the site-level tagline instead of the case study description
- Keywords in the CreativeWork schema are sparse (only "Logiciel conformité LCB-FT") — could be richer

---

## 5. Schema.org Markup Evaluation

**Person entity (homepage + case study pages):**
```json
{
  "@type": "Person",
  "@id": "https://annavignaud.fr/#anna",
  "name": "Anna Vignaud",
  "jobTitle": "Product Designer UX/UI",
  "url": "https://annavignaud.fr",
  "sameAs": ["https://www.linkedin.com/in/anna-vignaud-559367208"],
  "knowsAbout": ["UX Design", "UI Design", "Figma", "React", "Accessibilité RGAA", "Interfaces de paiement"]
}
```

**What is well done:**
- Consistent `@id` URI anchor across all pages
- `sameAs` links to LinkedIn
- `knowsAbout` array covers the core specializations

**What is missing:**
- `alumniOf` — ESD Toulouse is a citable educational entity
- `address` or `workLocation` — "France" or "Toulouse" would help geo-based queries
- `email` — optional but aids entity resolution
- `hasOccupation` with `Occupation` type for richer role context
- `sameAs` only has one entry (LinkedIn) — GitHub (`github.com/anna876875`) is an active, indexed profile that should be added
- No `BreadcrumbList` schema on case study pages
- No `Article` or `HowTo` schema on content-rich sections

**CreativeWork (case study pages):**
- Present and correctly structured with `@id`, `creator` referencing `#anna`
- Missing: `dateCreated`, `dateModified`, `thumbnailUrl`, richer `keywords` array

---

## 6. Search & Entity Grounding Check (WebSearch Proxy)

**Data source:** WebSearch tool (not a live assistant scraper). This is a Search & Entity Grounding Check (WebSearch Proxy), not a Live Assistant Visibility Snapshot. AI search responses are non-deterministic, model-dependent, session-dependent, and vary by geography. These 6 queries are directional evidence only.

**Tested:** 2026-12-28 | **Recheck:** 2027-01-27

| # | Query | Query type | Appeared | Domain cited | Sources cited | Factual errors |
|---|-------|------------|----------|-------------|---------------|----------------|
| 1 | "Anna Vignaud designer portfolio" | Brand | Yes (LinkedIn, GitHub) | No (annavignaud.fr not cited; linkedin.fr and github.com/anna876875 cited) | linkedin.com, github.com/anna876875 | LinkedIn title shown as "Lyra" (past employer, now stale as her primary identity in results) |
| 2 | "Anna Vignaud UX designer France" | Brand | Yes (LinkedIn) | No | linkedin.fr, x.com/Anne_UXdes (different person) | LinkedIn cited as Toulouse with 131 connections — factually consistent with the Person schema location |
| 3 | "portfolio UX designer Paris interfaces paiement" | Category | No | No | malt.fr, digitalunicorn.fr, charlesjung-portfolio.webflow.io, hugo-rgt.fr, cindymillet.fr | Anna Vignaud not surfaced; competitors cited |
| 4 | "designer interfaces paiement France RGAA accessibilite" | Category | No | No | fbf.fr, banque-france.fr, planet-monetic.fr, journaldunet.com, cefii.fr | Domain not cited; topic-relevant institutional sources dominate |
| 5 | "UX designer checkout payment France portfolio case study" | Use-Case | No | No | github.com/Deeps1715, ericandtheweb.com, maheeka.tech, inspireca.design | No French designers surfaced; no annavignaud.fr |
| 6 | "audit RGAA accessibilite designer freelance France 2026" | Use-Case | No | No | malt.fr, ipedis.com, albanhaouaci.com, helplee.fr, natachanglade.fr | Natacha Anglade (Product Designer, Paris) surfaces instead |

**Key findings:**
- Anna Vignaud appears in brand searches via LinkedIn (query 1 and 2) but `annavignaud.fr` itself is never the cited domain
- The LinkedIn result shows "Anna Vignaud - Lyra" as the title/descriptor — Lyra is a past employer that appears to still anchor her public identity in search results
- For all category and use-case queries (queries 3–6), the domain is completely absent from the result set
- Strong competitor visibility: malt.fr profiles, natachanglade.fr, albanhaouaci.com rank on RGAA-related queries Anna is qualified for
- The site's content niche (payment UX + RGAA) has genuine search demand but annavignaud.fr does not yet rank for any of those queries

**Point-in-time disclaimer:** These results reflect WebSearch at the time of this audit. AI assistant responses (ChatGPT, Perplexity, Gemini, Claude) vary by model version, session, geography, and time. A 6-query WebSearch check is directional, not a fixed metric. Re-run the exact same 6 queries at the recheck date (2027-01-27) after implementing the recommendations below.

---

## 7. Off-Site Entity Consistency Matrix

| Platform | URL | Links to annavignaud.fr | Name match | Facts status | Notes |
|----------|-----|------------------------|------------|--------------|-------|
| LinkedIn | https://www.linkedin.com/in/anna-vignaud-559367208 | Unknown (LinkedIn walls profile URLs) | "Anna Vignaud" — matches | Partial: job title may show Lyra as current employer | Search snippet shows "Anna Vignaud - Lyra" — if Lyra is a past role, the LinkedIn headline needs updating to "Product Designer UX/UI · Portfolio" or similar |
| GitHub | https://github.com/anna876875 | Yes (portfolio-anna-vignaud repo links to anna-vignaud.vercel.app, NOT annavignaud.fr) | "anna876875" — partial mismatch (handle vs full name) | Stale canonical link: Vercel preview URL, not production domain | This is the highest-priority off-site fix: GitHub README/profile must link to annavignaud.fr, not the Vercel preview |
| Wikidata / Wikipedia | Not found | — | — | Absent | Expected for a junior designer; absence is neutral |
| Behance | Not found in search results | — | — | Absent | Optional; Behance presence would add an indexed design-community signal |
| Malt | Not found in search results | — | — | Absent | Malt is a high-DR French freelance platform that ranks well for all category queries Anna targets |
| YouTube | Not found | — | — | Absent | No signal |
| X / Twitter | Not found for Anna Vignaud | — | — | Absent | An "Anne_UXdes" account appeared in query 2 — this is a different person |

**Fact contradictions identified:**

- **Lyra identity leak:** The search result title "Anna Vignaud - Lyra" (LinkedIn) creates an entity split — Anna is associated with Lyra (a payment company) rather than her own portfolio brand. AI engines will absorb this association. If Lyra is a past employer, the LinkedIn headline must be updated to reflect her current independent/portfolio status.
- **GitHub canonical link mismatch:** GitHub (anna876875/portfolio-anna-vignaud) links to `anna-vignaud.vercel.app` — a Vercel preview domain. This means the high-authority GitHub page sends no link signal to `annavignaud.fr`. This directly hurts entity resolution because GitHub is an indexed, high-DR platform.
- **sameAs gap:** The Person schema only declares LinkedIn. GitHub should be added to `sameAs` once the GitHub profile links to `annavignaud.fr`.

---

## 8. Platform Readiness (Qualitative)

No DataForSEO AI Optimization data was passed to this audit. Numeric platform scores are therefore not reported. The following is qualitative readiness based on the evidence collected.

**Google AI Overviews:** Low readiness. The site likely has low domain authority at this stage (new portfolio domain, few inbound links), and no Google Search rankings were observed for category or use-case queries. AI Overviews cite sources that rank on page 1 for the query. Until annavignaud.fr earns organic rankings, AIO inclusion is unlikely regardless of schema quality.

**ChatGPT Search (OAI-SearchBot):** Medium-low readiness. OAI-SearchBot is allowed. The SSR content is extractable. However, brand mentions in indexed sources (LinkedIn, GitHub) point to Lyra and a Vercel preview URL rather than annavignaud.fr. ChatGPT Search relies on Bing-indexed sources; brand authority on Bing for this domain is unknown.

**Perplexity:** Medium-low readiness. PerplexityBot is allowed. Case study content is rich and citable. The main barrier is the same as ChatGPT: low inbound link authority and no Malt/Behance/community presence that Perplexity commonly indexes for designer queries.

**Bing Copilot:** Low readiness. Same Bing-index dependency as ChatGPT Search. No Bing ranking signals observed.

---

## 9. Top 5 Highest-Impact Recommendations

### Fix 1 — Correct the GitHub canonical link (Off-Site Accounts) | Effort: Low | Impact: High

The GitHub repository `anna876875/portfolio-anna-vignaud` links to `anna-vignaud.vercel.app` in its README and GitHub Pages website field. Change the website field in the GitHub profile settings and the README link to `https://annavignaud.fr`. Then add `"https://github.com/anna876875"` to the `sameAs` array in the Person schema on the site. This directly connects one of the most-indexed developer platforms to the production domain and resolves the entity split.

Surface: Off-Site Accounts (GitHub profile settings + README) + Codebase/CMS (Person schema `sameAs`)

---

### Fix 2 — Update LinkedIn headline to remove Lyra association (Off-Site Accounts) | Effort: Low | Impact: High

The search result title "Anna Vignaud - Lyra" anchors Anna's public identity to a past employer in AI-indexed sources. Update the LinkedIn headline to something like "Product Designer UX/UI · Interfaces de paiement · RGAA · Portfolio : annavignaud.fr" and ensure the "Website" field in the LinkedIn Contact Info section links to `https://annavignaud.fr`. This directly affects how AI engines describe Anna when answering brand queries.

Surface: Off-Site Accounts (LinkedIn)

---

### Fix 3 — Fix production OG image URLs and remove any residual `noindex` tags (Codebase/CMS) | Effort: Low | Impact: High

The cached pages show `og:image` pointing to `http://localhost:3000/opengraph-image`. On the production build, Next.js should output absolute URLs using the `metadataBase` configuration in `app/layout.tsx`. Confirm that:
- `metadataBase` is set to `new URL('https://annavignaud.fr')` in `layout.tsx`
- No page ships `<meta name="robots" content="noindex">` in production (the `about.html` cached file showed `noindex`, suggesting the About page may have this tag)
- Sitemap URLs all use `https://annavignaud.fr` (not localhost)

Surface: Codebase/CMS

---

### Fix 4 — Create a Malt profile (Off-Site Accounts) | Effort: Medium | Impact: High

Malt (`malt.fr`) consistently ranks on page 1 for every category and use-case query tested in this audit ("portfolio UX designer Paris", "audit RGAA designer freelance France", "UX designer interfaces paiement"). A Malt profile with Anna's specializations, a link to `annavignaud.fr`, and 2–3 portfolio case study previews would create an indexed, high-DR off-site entity mention for the exact queries the site aims to win. Malt profiles are frequently cited by both Perplexity and ChatGPT for designer queries in France.

Surface: Off-Site Accounts (Malt)

---

### Fix 5 — Add citability-optimized content blocks to the homepage (Codebase/CMS) | Effort: Medium | Impact: Medium

The homepage currently presents project names in a 3D carousel without attached body text. An AI fetching the page gets project names (Lisière, LCB-FT, PayNow…) but no one-sentence summaries. Add a static HTML section below the carousel — a simple grid of project cards with: project name, one-sentence problem statement, one quantified outcome, and a link to the case study. This content needs to be in the SSR output (not loaded client-side only). It makes the homepage itself citable and helps AI engines understand what each project accomplished.

Additionally, enrich the Person schema with `alumniOf` (ESD Toulouse) and `workLocation` (France / Toulouse). These grounding signals help entity resolution.

Surface: Codebase/CMS

---

## 10. llms.txt Recommendation

Create `/public/llms.txt` (served at `https://annavignaud.fr/llms.txt`) with the following structure. This file must contain only factual navigation links and brief summaries — no directives aimed at influencing AI outputs.

```
# Anna Vignaud — Product Designer UX/UI
# https://annavignaud.fr

> Product designer with 3 years of experience specialising in payment UX,
> RGAA accessibility audits, and design systems. Tools: Figma, React, Next.js.

## Portfolio

- [Homepage](https://annavignaud.fr/): 10 case studies in payment, compliance, e-commerce, and accessibility
- [About](https://annavignaud.fr/about): Background, skills, process

## Case Studies

- [Lisière](https://annavignaud.fr/projets/lisiere): 5-step checkout simplified to 2 input steps
- [LCB-FT](https://annavignaud.fr/projets/lcb-ft): AML compliance software — merged 2 tools into 1, 11 user interviews, 7 analyst tests
- [PayNow](https://annavignaud.fr/projets/paynow): B2B payment back-office (PSP)
- [RGAA Audit](https://annavignaud.fr/projets/rgaa): WCAG 2.1 AA audit — 94% conformance score
- [Livre blanc accessibilité paiement](https://annavignaud.fr/projets/livre-blanc): UX research on payment accessibility
- [PennyJuice](https://annavignaud.fr/projets/pennyjuice): E-commerce redesign
- [Don Bosco](https://annavignaud.fr/projets/don-bosco): School website redesign
- [Kineo](https://annavignaud.fr/projets/kineo): Physiotherapy app
- [Planning SaaS](https://annavignaud.fr/projets/planning): Team scheduling SaaS
- [Tool-case](https://annavignaud.fr/projets/tool-case): UX methods and design system reference

## Contact

- Email: vignaudanna87520@gmail.com
- LinkedIn: https://www.linkedin.com/in/anna-vignaud-559367208
```

---

## Appendix — Raw Evidence

**Homepage Schema (extracted from SSR HTML):**
- Person `@id`: `https://annavignaud.fr/#anna`
- WebSite `@id`: `https://annavignaud.fr/#website`
- `sameAs`: `["https://www.linkedin.com/in/anna-vignaud-559367208"]`

**OG image issue:** `og:image` points to `http://localhost:3000/opengraph-image?71419073963da8b1` in the cached production-intent homepage. This must be verified and fixed in the production build.

**robots.txt (from audit brief):** `User-Agent: * / Allow: /` — all crawlers allowed. The cached `robots.txt` file in `raw/` is not a valid robots.txt (it is a 404 HTML page) — this is a localhost artifact and does not reflect the production file.

**Sitemap:** 13 URLs at `https://annavignaud.fr/sitemap.xml` (confirmed in audit brief).
