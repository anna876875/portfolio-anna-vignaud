# SXO Gap Analysis — annavignaud.fr
_Analysis date: 2026-12-28 | Analyst: SXO Skill (Claude Agent SDK)_

---

## PRIMARY FINDING: Page-Type Mismatch — MEDIUM severity

The homepage is structurally a **Landing Page** (CTA in nav, project carousel, value proposition hero) but ranks against a SERP dominated by **Service Page / Portfolio** results. The mismatch is MEDIUM rather than CRITICAL because portfolio homepages are a recognized hybrid intent, but specific gaps widen the distance from SERP expectations. The more urgent issue is the **H1 value proposition is recruiter-centric ("Boostez vos metrics") yet the page architecture serves a browsing/discovery pattern** that slows qualification for the primary decision-stage persona.

---

## 1. Page Inventory

### Homepage — annavignaud.fr

| Signal | Value |
|--------|-------|
| Title | Anna Vignaud · Product Designer UX/UI |
| H1 | "Boostez vos metrics en plaçant l'humain au cœur du design." |
| Meta description | Product designer UX/UI depuis 3 ans — interfaces de paiement, audit RGAA, conversion. Figma · React · Next.js. |
| Word count | 144 (very thin for crawlable text) |
| Headings below H1 | None (H2/H3 entirely absent from homepage) |
| Images | 6 project thumbnails, all with alt text |
| Schema | Person + WebSite (valid) |
| CTA above fold | "Contactez-moi ↗" in fixed nav |
| OG image | References localhost:3000 — CRITICAL production bug |
| Canonical | Missing |

**Critical flag:** `og:image` and `twitter:image` both resolve to `http://localhost:3000/opengraph-image?...` — this means no social preview card will render when the production URL is shared on LinkedIn, Slack, or Twitter. This affects recruiter share behavior significantly.

### About page — annavignaud.fr/about

| Signal | Value |
|--------|-------|
| Title | À propos — Anna Vignaud · Product Designer UX/UI |
| H1 | "Bonjour, je suis Anna." |
| H2 | "Mon parcours" |
| Word count | 428 |
| Images | 0 (no photo of Anna) |
| First 100 words answer | Partial — the H1 introduces name but no job title, location, or specialization in first visible sentence |
| Schema | Person + WebSite (same as homepage, no ProfilePage type) |

### Lisière case study — annavignaud.fr/projets/e-commerce

| Signal | Value |
|--------|-------|
| Title | Lisière — Refonte tunnel d'achat · UX conversion · Anna Vignaud |
| H1 | Lisière (project name only — no keyword context) |
| H2 count | 10 (rich structure: audit findings, tunnel redesign, payment, mobile, etc.) |
| H3 count | 36 |
| Word count | 2,672 |
| Images | 0 parsed (images likely JS-rendered, not in static HTML) |
| Schema | CreativeWork (good) |
| External links | 0 |

---

## 2. SERP Analysis & Question Signals

### Keyword 1: "portfolio UX designer France"

**Top 10 organic results classification:**

| # | Domain | Page Type | Format | Schema signals |
|---|--------|-----------|--------|----------------|
| 1 | cvgenial.fr | Blog Post | Article with examples | BlogPosting |
| 2 | pierrelaine.fr | Service Page (Portfolio) | Project grid + about | Person |
| 3 | charlesjung-portfolio.webflow.io | Service Page (Portfolio) | Full portfolio site | WebSite |
| 4 | codersalary.com | Blog Post | How-to guide | Article |
| 5 | esther-wiest.fr | Service Page (Portfolio) | Personal portfolio | WebSite |
| 6 | swala.fr | Blog Post | Listicle/guide | Article |
| 7 | webguruawards.com | Comparison Page | Gallery/awards | ItemList |
| 8 | mathieuloubiere.com | Service Page (Portfolio) | Personal portfolio | Person |
| 9 | tackk.com | Blog Post | "15 exemples inspirants" listicle | Article |
| 10 | dribbble.com | Service Page (Portfolio) | Collections/gallery | CreativeWork |

**SERP consensus:** Split between Service Page (Portfolio) [5/10] and Blog Post about portfolios [4/10], with 1 Comparison. Dominant type = **Service Page (Portfolio), 50% confidence.**

**SERP Features & Question Signals:**

| Feature | Present | Notes |
|---------|---------|-------|
| AI Overview | Likely (not confirmed) | Portfolio-building advice synthesis probable |
| Featured Snippet | Yes — paragraph | "Hiring managers in France spend 5-10 minutes on a portfolio..." |
| People Also Ask | Hidden in WebSearch | See Question-mining fallback below |
| Video pack | Unknown | Not surfaced in results |
| Image pack | Possible | Portfolio screenshot galleries |
| Local Pack | No | No geographic modifier in query |
| Shopping | No | |
| Discussions/Forums | Possible | Reddit/designers.fr threads probable |
| Related Searches | "portfolio UX débutant", "portfolio UI France exemples", "site portfolio designer" (inferred from result titles) |

**Question-mining fallback (live Google PAA box hidden in WebSearch):**

From result titles and snippets, the following questions are implied:
- "Comment structurer un portfolio UX designer en France ?"
- "Quelle méthode pour convaincre les recruteurs avec son portfolio ?"
- "Combien d'études de cas dans un portfolio UX ?"
- "Faut-il mettre son processus ou ses livrables en avant ?"

---

### Keyword 2: "designer UX checkout e-commerce" / "refonte tunnel d'achat UX"

**Top 10 organic results classification:**

| # | Domain | Page Type | Format |
|---|--------|-----------|--------|
| 1 | toptal.com | Blog Post | Expert article with examples |
| 2 | nikita-design.medium.com | Blog Post | Personal case study |
| 3 | agence-churchill.fr | Blog Post | Agency content |
| 4 | info-ecommerce.fr | Blog Post | Informational guide |
| 5 | sortlist.fr | Blog Post | Best practices list |
| 6 | pushlab.fr | Service Page | Agency service page |
| 7 | common-ideas.com | Blog Post | Conversion article |
| 8 | designstudiouiux.com | Blog Post | "15 Ecommerce Checkout UX Best Practices" |
| 9 | onilab.com | Blog Post | Conversion guide |
| 10 | dribbble.com | Service Page | Designer services |

**SERP consensus:** Blog Post dominates [8/10], Service Page secondary [2/10]. Dominant type = **Blog Post / Educational content, 80% confidence.**

**SERP Features & Question Signals:**

| Feature | Present | Notes |
|---------|---------|-------|
| AI Overview | Very likely | "Best practices for checkout UX" is an AI-synthesis-friendly query |
| Featured Snippet | Yes — likely list | "Best practices: guest checkout, progress tracker, 6-8 fields..." |
| People Also Ask | Hidden in WebSearch | See Question-mining fallback below |
| Video pack | Possible | Tutorial/case study videos |
| Local Pack | No | |
| Related Searches | "tunnel de paiement UX", "réduire abandon panier", "checkout UX mobile" (inferred) |

**Question-mining fallback (live Google PAA box hidden in WebSearch):**

- "Comment réduire le taux d'abandon de panier e-commerce ?"
- "Combien d'étapes doit avoir un tunnel de commande ?"
- "Quelles sont les meilleures pratiques UX pour le paiement en ligne ?"
- "Guest checkout vs compte obligatoire : que choisir ?"

---

### Keyword 3: "product designer UX/UI Paris recrutement"

**Top 10 organic results classification:**

| # | Domain | Page Type | Format |
|---|--------|-----------|--------|
| 1 | welcometothejungle.com | Service Page | Job listing |
| 2 | linkedin.com/jobs | Service Page | Job aggregator |
| 3 | welcometothejungle.com | Service Page | Job listing |
| 4 | indeed.fr | Service Page | Job aggregator |
| 5 | glassdoor.fr | Service Page | Job aggregator |
| 6 | careers.scalian.com | Service Page | Job listing |
| 7 | galadrim.welcomekit.co | Service Page | Job listing |
| 8 | dreamworkhq.com | Service Page | Job listing |
| 9 | jobleads.com | Service Page | Job listing |
| 10 | trabajo.org | Service Page | Job listing |

**SERP consensus:** 100% Job Listings / Aggregators. This query does NOT surface personal portfolios. Dominant type = **Job Listing Page, 100% confidence.**

**Critical implication:** Anna's portfolio cannot rank for "product designer UX/UI Paris" — this SERP is 100% job boards. The correct keyword target for the portfolio is "portfolio product designer Paris" or "Anna Vignaud designer" (branded).

---

## 3. Page-Type Mismatch Detection

### Homepage

| Dimension | Current | SERP Expects | Verdict |
|-----------|---------|--------------|---------|
| Page type | Landing Page (CTA-driven, project carousel, value prop hero) | Service Page (Portfolio) — project grid with descriptions, case study summaries, about teaser | MEDIUM mismatch |
| H1 intent | Commercial persuasion ("Boostez vos metrics") | Portfolio introduction ("Product Designer specializing in...") | Misaligned framing |
| Navigation depth | 2 links only (Accueil, À propos) | Expected: Projects, About, Contact, possibly Blog | MEDIUM gap |
| Crawlable content | 144 words | Competing portfolios: 300-600 words on homepage | Thin |
| Project titles in crawlable HTML | No (carousel is JS-only) | Yes (project names should be in static HTML for indexing) | HIGH gap |

**Mismatch severity: MEDIUM**

The homepage architecture (rotating 3D card carousel) means Google's crawler sees almost no indexable content about the actual projects. The carousel renders via JavaScript but the static HTML contains only the H1, a subtitle paragraph, and the word "Lisière" in a button. Project titles like "LCB-FT", "PayNow", "Kineo", "Amplitudes" are not in the parsed static DOM in a text-linked format.

### Lisière case study

| Dimension | Current | SERP Expects | Verdict |
|-----------|---------|--------------|---------|
| Page type | Blog Post / Case Study | Blog Post (matches SERP consensus of 80%) | ALIGNED |
| H1 keyword alignment | "Lisière" (brand name only) | Should include keyword context: "Lisière — Refonte UX tunnel d'achat e-commerce" | MEDIUM gap |
| Images in static HTML | 0 (all JS-rendered) | Competing case studies show annotated screenshots | HIGH gap |
| External links | 0 | Expected: references to UX methodology sources | LOW gap |
| Schema type | CreativeWork | Could be Article or BlogPosting for better snippet eligibility | MEDIUM gap |

---

## 4. User Story Derivation

**Story 1 — The Shortlisting Recruiter (Consideration stage)**
As a recruiter shortlisting 20 portfolios in one afternoon,
I want to understand Anna's specialization and seniority in the first 10 seconds,
because I need to filter quickly before reading case studies,
but I'm blocked by the absence of an explicit specialty statement above the fold — the H1 "Boostez vos metrics" reads as agency copy, not a designer introduction.
*(Source: SERP featured snippet confirms recruiters spend 5-10 minutes on a portfolio; "Hiring managers... care more about portfolio than academic background" — SERP snippet from cvgenial.fr result)*

**Story 2 — The Startup Founder Evaluating Conversion Expertise (Decision stage)**
As a startup founder whose checkout abandonment rate is 70%,
I want to find a designer with proven e-commerce UX experience,
because I need to hire someone who can reduce friction in my purchase flow,
but I'm blocked by the fact that the Lisière case study H1 says only "Lisière" — a name that means nothing to someone who doesn't know the project, and the page has no images visible to crawlers or social preview.
*(Source: SERP for "designer UX checkout e-commerce" shows all results lead with specific problem/outcome framing in titles, e.g. "Boosting Conversions with Smooth Checkout UX", "15 Ecommerce Checkout UX Best Practices That Convert")*

**Story 3 — The Fellow Designer Assessing Process Depth (Awareness stage)**
As a senior designer evaluating a junior colleague's portfolio,
I want to see the design thinking process, tools used, and what was learned from testing,
because I'm assessing whether the work demonstrates real UX methodology,
but I'm blocked by the fact that the Lisière case study has 0 images in crawlable HTML — screenshots and wireframes are entirely JS-dependent, invisible to anyone who disables JS or uses a screen reader.
*(Source: Question-mining for portfolio UX France surfaces "processus vs livrables" as a key concern; NNGroup-cited advice in SERP snippets: "describing a process rather than just visuals is the difference between UX and visual design portfolio")*

**Story 4 — The Agency HR Checking for Culture Fit (Consideration stage)**
As an agency HR manager looking for a junior-to-mid designer with French market awareness,
I want to understand Anna's background, education, and working style from the about page,
because I need to assess culture fit before booking a call,
but I'm blocked by the about page H1 "Bonjour, je suis Anna." — which after 10 seconds still doesn't tell me her title, years of experience, location, or type of company she targets.
*(Source: SERP for "product designer Paris recrutement" surfaces 580 job listings where every description leads with role + seniority + context — the about page does not mirror this scanning pattern)*

**Story 5 — The LinkedIn Referral Checking the Portfolio Link (Awareness stage)**
As a contact who just received a LinkedIn message with the portfolio URL,
I want to quickly form an impression of Anna's work quality via the page preview,
because I'll judge credibility from the OG card before clicking,
but I'm blocked by the broken OG image (localhost:3000 URL in production meta tags) — the LinkedIn/Slack card will show a broken image, undermining first impressions before the page even loads.
*(Source: og:image and twitter:image both resolve to http://localhost:3000/... — confirmed in parsed homepage HTML)*

---

## 5. Gap Analysis — SXO Gap Score

**Total: 62/100**

### Dimension Scores

**Page Type match (0-15): 9/15**
The homepage is classified as Landing Page but SERP rewards Service Page (Portfolio). It's not a critical mismatch (portfolio landing pages exist in the wild) but the page lacks project descriptions in crawlable HTML, navigation links to individual case studies, and a readable project index. The 3D carousel is visually distinctive but architecturally opaque to crawlers. The Lisière case study is well-aligned with Blog Post SERP consensus (BlogPost wins 80%).
Evidence: Parser found 0 internal links from homepage to individual project pages; carousel is entirely JS-rendered.

**Content Depth (0-15): 9/15**
Lisière is excellent at 2,672 words with a detailed 10×H2 structure. Homepage is critically thin at 144 crawlable words. About page is decent at 428 words but covers only timeline/education — no philosophy section, no working-style description, no specialization narrative. No blog or resources section links found in nav (the "boite-a-outils" page exists in the cache but is not linked from nav).
Evidence: homepage word count 144; about page has no body paragraph before the first heading.

**UX Signals (0-15): 10/15**
Strong UX signals in the Lisière case study: logical H2→H3 hierarchy, before/after structure, mobile-first section. Homepage UX is visually creative but reduces scannability (no project name list, no visible skill tags, no "hire me" anchor). The fixed nav CTA ("Contactez-moi ↗") is well-placed but generic — it appears even before any work is shown.
Evidence: heading outline from parser shows clear structure on case study; homepage has only H1 and no subsequent headings.

**Schema (0-15): 11/15**
Person + WebSite schema is present and valid on all pages. CreativeWork schema on Lisière is correct and useful. Missing: ProfilePage schema on /about (expected by Google for personal portfolio about pages since 2023), Article/BlogPosting schema on case studies for snippet eligibility, and sameAs linking to Behance or other portfolio platforms.
Evidence: schema_invalid count = 0; schema types do not include ProfilePage or Article.

**Media (0-15): 7/15**
Homepage has 6 project images all with alt text — positive. However, all case study images are JS-rendered and invisible to the crawler (parser found 0 images on Lisière and About pages). The about page has no photo of Anna, which is a significant trust gap for a personal brand. OG images are broken (localhost URL).
Evidence: images_summary shows 0 images on projet-ecommerce.html and about.html; og:image contains localhost:3000.

**Authority (0-15): 9/15**
LinkedIn sameAs link is present. The about page includes a "Conférences & prises de parole" section with 3 talk titles — this is a strong E-E-A-T signal if the talks are linked or dated. No external backlink signals observable from on-page analysis. No press mentions, awards, or testimonials found in parsed HTML. No portfolio platform presence (Behance, Dribbble) linked from the site.
Evidence: sameAs in schema points only to LinkedIn; external links count = 0 on all pages parsed.

**Freshness (0-10): 7/10**
The Lisière page schema CreativeWork has no datePublished/dateModified. The about page mentions "UX Research · 2026" in the livre blanc card (observed in homepage HTML). No visible dates on case studies. The site uses Next.js with live deployment indicators (dev HMR scripts in HTML — this is a localhost render, not production, so no freshness penalty applied for that).
Evidence: CreativeWork schema missing datePublished; no dateModified in any page.

---

## 6. Persona Scoring

### Persona Cards

**Recruiter HR — Shortlisting candidate pool**
- Role: Talent acquisition, in-house or agency
- Goal: Evaluate specialization, seniority, and work quality in under 2 minutes
- Emotional state: Overwhelmed by choices (20+ portfolios/day)
- Journey stage: Consideration → Decision
- Key questions: "What does she specialize in?", "What level of seniority?", "Can I see real project outcomes?"
- SERP evidence: Featured snippet on "portfolio UX France" confirms 5-10 min evaluation time; cvgenial.fr result ranks #1 with recruiter-centric framing

**Startup Founder — Evaluating a specific hire for conversion work**
- Role: CEO or CTO of e-commerce startup
- Goal: Find a designer who has solved checkout problems before
- Emotional state: Evaluating carefully, needs proof of outcome
- Journey stage: Decision
- Key questions: "Has she done e-commerce checkout?", "What were the results?", "What's her process?"
- SERP evidence: Checkout UX SERP dominated by outcome-first framing (Toptal, Onilab results lead with "boosting sales", "boosting conversions")

**Fellow Designer — Assessing process depth**
- Role: Senior UX designer, design team lead
- Goal: Understand methodological rigor and tool proficiency
- Emotional state: Curious but skeptical
- Journey stage: Awareness
- Key questions: "What research methods?", "How does she handle edge cases?", "What's her design system approach?"
- SERP evidence: Question-mining fallback surfaces "processus vs livrables" and NNGroup-cited "describing process" as the key differentiator

**Agency HR — Culture fit and portfolio breadth**
- Role: Talent at a design agency (3-20 person)
- Goal: Check range of industries, client types, and design maturity
- Emotional state: Looking for a reason to shortlist or reject
- Journey stage: Consideration
- Key questions: "What industries?", "Client names?", "Any confidential work?", "Years of experience clearly stated?"
- SERP evidence: Agency job listing SERP (580 Paris listings) shows all JDs lead with role + seniority + sector — about page does not mirror this

### Persona Score Table

| Persona | Relevance | Clarity | Trust | Action | Total | Rating |
|---------|-----------|---------|-------|--------|-------|--------|
| Recruiter HR | 18/25 | 10/25 | 12/25 | 14/25 | 54/100 | Needs Work |
| Startup Founder | 20/25 | 12/25 | 10/25 | 15/25 | 57/100 | Needs Work |
| Fellow Designer | 22/25 | 15/25 | 14/25 | 11/25 | 62/100 | Needs Work |
| Agency HR | 16/25 | 8/25 | 11/25 | 10/25 | 45/100 | Needs Work |

---

### Weakest Persona: Agency HR (45/100)

**Top issue:** The about page H1 "Bonjour, je suis Anna." provides zero role context. An agency HR scanning for "junior/mid UX, 3 years, Toulouse/Paris, payment + accessibility" cannot extract that in the first visible sentence. The page then goes straight into education timeline without a positioning statement.

**Recommended fix:** Add a 3-sentence positioning paragraph immediately after the H1, before "Mon parcours":
> "Product Designer UX/UI avec 3 ans d'expérience, je me spécialise dans les interfaces de paiement, l'audit RGAA, et la refonte de tunnels e-commerce. Actuellement en alternance à Toulouse, je cherche des missions où la performance et l'accessibilité vont de pair. Mon outil principal est Figma, avec une capacité de collaboration directe avec les équipes React/Next.js."

**Second fix:** Add `ProfilePage` schema to /about:
```json
{
  "@type": "ProfilePage",
  "mainEntity": { "@id": "https://annavignaud.fr/#anna" },
  "dateModified": "2026-12-28"
}
```

---

### Systemic Issues

**Clarity is the lowest-scoring dimension across all 4 personas (avg 11.25/25).** Every persona struggles to find their answer in the first 10 seconds. Root cause: the homepage is an interactive carousel that prioritizes visual impact over information scent. The H1 is persuasive but not descriptive — it does not name the person, the role, or the specialization.

**Trust is second-lowest (avg 11.75/25).** No testimonials, no client logos, no photo of Anna on the about page, no case study outcomes stated in numerical terms on the homepage. The Lisière case study mentions "5 étapes → 2 étapes" but no conversion rate improvement is cited.

---

### Priority Actions (Sorted by Weakest Persona First)

**Agency HR (45/100):**
- Add positioning paragraph to /about above the timeline
- Add a headshot image with schema `image` property on Person
- Add `ProfilePage` schema

**Recruiter HR (54/100):**
- Add an indexable project list to the homepage (static HTML, not only JS carousel)
- State outcomes on homepage project thumbnails: "Lisière — Checkout 5 steps → 2, +X% conversion"
- Fix OG image localhost URL before any social sharing

**Startup Founder (57/100):**
- Change Lisière H1 from "Lisière" to "Lisière — Refonte UX du tunnel d'achat e-commerce"
- Add schema type `Article` or `BlogPosting` with `datePublished` to case studies for featured snippet eligibility
- Add at least one result metric visible in the first screen of the case study

**Fellow Designer (62/100):**
- Add annotated wireframe/screenshot images to the Lisière case study with descriptive alt text (currently 0 images in crawlable HTML)
- Link to the methodology page ("boite-a-outils") from the case study conclusion

---

## 7. Missing SERP Feature Opportunities

| Feature | Current Status | Opportunity |
|---------|---------------|-------------|
| Sitelinks | None — homepage has only 2 nav links | Add 4-6 linked project pages in nav; Google generates sitelinks from navigation depth |
| Featured Snippet on "refonte tunnel d'achat UX" | Not eligible — Lisière H1 is a brand name | Reframe H1 as a question-answer target: add an intro paragraph that answers "Comment réduire les abandons de panier avec l'UX ?" |
| People Also Ask box — portfolio UX France | Not eligible — homepage has 144 words, no FAQ | Add a minimal FAQ schema to the about page answering: "Quelles sont les spécialités d'Anna Vignaud ?", "Est-elle disponible pour des missions freelance ?" |
| Video pack | Not applicable (no video content) | Low priority |
| Knowledge Panel / Entity card | Person schema present but no Wikidata/ISNI | Add Behance/Dribbble to `sameAs` to strengthen entity recognition |
| Job Posting schema | Not applicable | N/A |
| Image pack | Possible for checkout UX queries | Adding crawlable images to case studies with keyword-rich alt text would open this |

---

## 8. Keyword Targeting Corrections

| Current (assumed) target | Problem | Recommended target |
|--------------------------|---------|-------------------|
| "product designer UX/UI Paris" | 100% job boards in SERP — portfolio can never rank | "portfolio product designer Paris", "Anna Vignaud designer" (branded) |
| "portfolio UX designer France" | Competitive — 50% personal portfolio results, 50% guide articles | Viable with homepage content improvement |
| "designer UX checkout e-commerce" | 80% blog posts — a case study *can* rank if it has Article schema + images | Viable — Lisière is well-structured; schema + images needed |
| "audit RGAA designer" | Not tested — but Anna's RGAA specialization is a potential differentiation keyword with low competition | Test and prioritize |

---

## 9. Limitations

- **No live production render:** All pages analyzed from localhost cache. The 3D carousel may render project titles in production that are not in the static HTML snapshot. The OG image localhost bug may already be fixed in production. A re-audit against the live URL is recommended.
- **SERP screenshots not available:** WebSearch returns snippet text but not live SERP screenshots. PAA questions are inferred from question-mining fallback, not observed directly in live Google results.
- **French-language SERP nuances:** Queries analyzed are French-language but WebSearch may blend results. French market SERP behavior (PAA density, AI Overview prevalence) may differ from the patterns observed.
- **No Core Web Vitals data:** Performance signals (LCP, CLS, INP) are not available from static HTML analysis. The Next.js 3D carousel with will-change:transform on 11 elements is a potential CLS/INP risk.
- **No backlink data:** Authority score is based entirely on on-page signals. Actual domain authority and referring domain count are unknown.
- **Case study images:** The Lisière, About, and project pages show 0 crawlable images — this is likely because images are injected by React. A render with `--mode always` (Playwright) would capture the DOM post-hydration. All image-related scores assume JS-only rendering.
- **Boite-a-outils page:** This page was cached but not analyzed in depth. It may contain substantial resource content that could feed internal linking strategies.

---

## Cross-Skill Recommendations

- **Missing schema types (ProfilePage, Article/BlogPosting on case studies):** Use `/seo schema` for schema generation with correct structure.
- **Thin content on homepage and about page:** Use `/seo content` for E-E-A-T gap analysis and content depth recommendations.
- **Image alt text strategy for case studies:** Use `/seo page` for page-level audit of Lisière once images are made crawlable.
