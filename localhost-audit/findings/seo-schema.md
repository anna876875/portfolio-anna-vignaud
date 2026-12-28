# Schema.org Audit — annavignaud.fr
Source: `/Users/anna/Desktop/Portfolio/mon-portfolio/`
Pages crawled (from raw/): homepage, about, projet-ecommerce, projet-lcbft

---

## 1. Detection — What schema exists

### Global (app/layout.tsx — injected on every page)
- `@graph` container with two nodes:
  - `Person` — `@id: https://annavignaud.fr/#anna`
  - `WebSite` — `@id: https://annavignaud.fr/#website`

### Per-project pages (app/projets/[slug]/page.tsx)
- Standalone `CreativeWork` block per project slug
- `creator` links back to `https://annavignaud.fr/#anna` via `@id` reference
- Confirmed present on: `/projets/e-commerce`, `/projets/lcb-ft`

### About page (app/about/page.tsx)
- No page-specific schema block — only the global `@graph` from layout

### Boite-a-outils page (app/boite-a-outils/page.tsx)
- No page-specific schema block — only the global `@graph` from layout

---

## 2. Validation — Block-by-block

### Block A — Person
```
@context  https://schema.org  PASS
@type     Person               PASS
@id       absolute URL         PASS
name      "Anna Vignaud"       PASS
jobTitle  present              PASS
url       absolute URL         PASS
sameAs    LinkedIn URL         PASS
knowsAbout array of strings    PASS (valid, though not a formal schema property — mapped to schema:knowsAbout)
image     MISSING              FAIL — required for Person rich result eligibility
email     MISSING              INFO — recommended but not required
alumniOf  MISSING              INFO — recommended
```

**Result: valid but incomplete. The absence of `image` is the most impactful gap.**

### Block B — WebSite
```
@context     https://schema.org  PASS
@type        WebSite             PASS
@id          absolute URL        PASS
url          absolute URL        PASS
name         present             PASS
description  present             PASS
author       @id reference       PASS
inLanguage   "fr-FR"             PASS
potentialAction (SearchAction)   MISSING — INFO, not required but enables Sitelinks Searchbox
```

**Result: valid.**

### Block C — CreativeWork (project pages)
```
@context     https://schema.org  PASS
@type        CreativeWork        PASS (see note on type choice below)
@id          absolute URL        PASS
name         tile.title          PASS
description  trimmed contextBody PASS
url          absolute URL        PASS
creator      @id reference       PASS — correctly back-links to Person
genre        "Portfolio Case Study"  PASS
keywords     type string         PASS (minor: ideally an array)
inLanguage   "fr-FR"             PASS
dateCreated  MISSING             INFO
image        MISSING             INFO
```

**Result: valid. No broken references. `@id` consistency check: all `creator` values point to `https://annavignaud.fr/#anna` — consistent with the global Person node.**

---

## 3. Answers to the six questions

### Q1 — Is the Person schema complete enough?

It is syntactically valid but missing properties that matter for discoverability:

- `image` — absent and impactful. Without it, Google cannot display a person knowledge panel thumbnail. For a designer portfolio, the headshot is the strongest trust signal.
- `email` — absent. Valid to include; use the public contact email.
- `alumniOf` — absent. The about page PARCOURS data contains education entries (ESD Toulouse visible in the brand context doc). These can be encoded as `alumniOf` with an `EducationalOrganization` node. TO CONFIRM exact school names and years before including.
- `address` / `nationality` — optional, low-priority. `address` with just `addressLocality: "Toulouse"` and `addressCountry: "FR"` is a low-risk addition. Nationality is rarely useful for schema.

### Q2 — Is CreativeWork the right type for portfolio case studies?

`CreativeWork` is correct and preferable to the alternatives for this use case:

- `Article` / `BlogPosting` / `NewsArticle` — these trigger Article rich results, which require `author`, `datePublished`, and an article-structured page. The project pages are case study presentations, not articles. Using Article would be semantically misleading and could attract Google's Article eligibility checks without meeting them.
- `DigitalDocument` — a subtype of CreativeWork, intended for downloadable files, not web pages presenting work.
- `CreativeWork` — the correct supertype for original design work. It accurately represents a portfolio case study: a creative work authored by Anna, presented on a web page, not a news article or a document.

**Recommendation: keep `CreativeWork`. Add `dateCreated` and an `image` property to strengthen the block.**

### Q3 — Are all @id references consistent?

Yes. Every `CreativeWork` block uses `creator: { "@id": "https://annavignaud.fr/#anna" }`, which matches the Person node's `@id` exactly. The WebSite block's `author` also references the same `@id`. Consistency is clean across all checked pages.

One note: the global `@graph` block and each project's standalone block are emitted as two separate `<script type="application/ld+json">` tags on project pages (one from layout, one from the page). This is valid — Google processes multiple ld+json blocks per page. However, the `@context` is duplicated. This is harmless but slightly redundant.

### Q4 — Is the WebSite schema missing potentialAction (SearchAction)?

Yes. The `potentialAction` / `SearchAction` pattern enables a Sitelinks Searchbox in Google Search for high-authority sites. For a personal portfolio of this scale, Google is very unlikely to show a Sitelinks Searchbox — the feature is reserved for large, high-traffic sites with meaningful internal search. Adding the markup would be technically correct but brings no practical benefit here. Mark as Low priority, skip unless a site search is later added.

### Q5 — Any validation issues with the current markup?

No blocking validation errors. The markup is well-formed JSON-LD throughout. Minor issues:

- `keywords` on CreativeWork is a single string with ` · ` as a separator rather than an array. Schema.org accepts both, but an array is more semantically precise.
- The `@context` is correctly `https://schema.org` (not `http`). No issue.
- `inLanguage: "fr-FR"` — this is a valid BCP 47 tag. No issue.
- The about page has no page-level schema despite being a rich personal biography page. This is a missed opportunity (see Q6).

### Q6 — What additional schema would help visibility?

#### High priority — `ProfilePage` on /about

The `/about` page is the strongest candidate for schema enhancement. It contains a career timeline, conference speaking history, tools, and biography. `ProfilePage` (a subtype of `WebPage`) signals to search engines that this page represents a person's professional profile. It is the correct type for a portfolio "about" page.

Properties to include: `about` referencing the Person `@id`, `mainEntity` referencing the Person `@id`, `breadcrumb`.

#### High priority — `BreadcrumbList` on project pages

Project pages (`/projets/e-commerce`, etc.) currently have no breadcrumb markup. BreadcrumbList is a Google-confirmed rich result type with active SERP display. Adding it on project pages gives:
- Breadcrumb trails in search results (Accueil > Projets > Lisière)
- Cleaner URL display in SERPs

#### Medium priority — `image` on Person

Adding a `headshot` image URL to the Person node enables knowledge panel thumbnail display. The image must be publicly accessible and square-ish. TO CONFIRM: a stable absolute URL for Anna's headshot exists in the public/ directory.

#### Low priority — `potentialAction` on WebSite (see Q4 above, skip)

#### Do not add — `FAQPage`

Google retired FAQ rich results for all sites as of May 7, 2026. Any existing or future FAQPage markup produces no SERP feature. Not recommended.

#### Do not add — `HowTo`, `SpecialAnnouncement`, `CourseInfo`

Deprecated or retired types. Not applicable here.

---

## 4. TO CONFIRM (unverified facts — excluded from fix files)

The following properties would strengthen the schema but require Anna to confirm the exact values before deployment. They are intentionally omitted from the generated `.jsonld` files:

- `Person.image` — public absolute URL to Anna's headshot (e.g. `https://annavignaud.fr/anna-vignaud.jpg`). Must exist in `public/`.
- `Person.alumniOf` — exact school name(s) and graduation year(s) from the about page PARCOURS. The brand context mentions "ESD Toulouse" but the exact official name and dates need confirmation.
- `Person.email` — confirm whether the Gmail address should appear in public schema (it is already exposed in `page.tsx` as `vignaudanna87520@gmail.com`, so this is a user decision, not a data gap).
- `CreativeWork.dateCreated` — year each project was produced. Not present in `projects-data.ts` currently.
- `CreativeWork.image` — a representative screenshot URL per project (some have `coverImage` paths in projects-data.ts that could be promoted to schema `image` if they are publicly accessible absolute URLs).

---

## 5. Implementation notes

**Two `<script>` tags on project pages** — The current architecture emits the global `@graph` from `layout.tsx` and the per-project `CreativeWork` from `page.tsx` as separate tags. This is valid per the JSON-LD spec and Google's parser. No change required, but if you ever consolidate them, merge into a single `@graph` and add `@context` once at the document level.

**BreadcrumbList injection point** — The cleanest place to add breadcrumbs is inside `app/projets/[slug]/page.tsx`, alongside the existing `CreativeWork` schema block.

**ProfilePage injection point** — Add a `<script type="application/ld+json">` block directly in `app/about/page.tsx`, before the page's return JSX.

**`keywords` as array** — Change `keywords: type` (a string) to `keywords: type.split(" · ")` or define the array explicitly in `projects-data.ts`. Low impact but cleaner.
