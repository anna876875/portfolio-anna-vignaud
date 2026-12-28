# Backlink Profile — annavignaud.fr

**Analysis date:** 2026-12-28
**Skill:** seo-backlinks
**Tier:** 0 — Common Crawl + Verify only
**Validator:** PASS

---

## Data Sources

| Source | Status | Confidence | Note |
|--------|--------|-----------|------|
| Common Crawl (cc-main-2026-oct-nov-dec) | Error — download limit exceeded | — | No domain metrics available; retry after indexing |
| Bing Webmaster API | Unavailable | — | No API key configured |
| DataForSEO | Unavailable | — | Not passed by orchestrator |
| Backlink Verification Crawler | Not run | — | No known inbound URLs to verify |
| Homepage HTML parse | Complete | 0.95 | localhost-audit/raw/homepage.html |

**Common Crawl source:** https://commoncrawl.org/web-graphs — release `cc-main-2026-oct-nov-dec` (the three crawl months Oct–Nov–Dec 2026). Exceeded 500 MiB download limit during lookup; domain metrics could not be retrieved this run.

---

## Backlink Health Score

**INSUFFICIENT DATA**

0 of 7 scoring factors have a data source. The Common Crawl download timed out and no other source is configured at Tier 0. Producing a numeric score would be misleading. A score requires at minimum Bing Webmaster data (Tier 1) or DataForSEO (Tier 2).

---

## Critical Findings

### BL-CRIT-01 — robots noindex is active [Critical]

The homepage HTML contains `<meta name="robots" content="noindex"/>`.

Source: Parsed from `localhost-audit/raw/homepage.html` (confidence: 0.95)

Every page on the site is currently invisible to Google, Bing, and all other search crawlers. No backlink profile can build authority while this directive is active, because search engines will not follow links to or from an noindex-ed domain in their ranking graph.

This is very likely a Next.js development-mode artifact — the dev server sometimes injects noindex automatically to prevent accidental indexing of local builds. It must be explicitly removed for the production deployment.

**Action:** Verify your `next.config.js` or root `layout.tsx` metadata export. Ensure no `robots: { index: false }` or equivalent is present. After deploying to production, confirm removal with `curl -s https://annavignaud.fr | grep -i robots`.

---

### BL-CRIT-02 — OG image URL hardcoded to localhost:3000 [Critical]

Both `og:image` and `twitter:image` point to `http://localhost:3000/opengraph-image`. When someone shares the portfolio URL on LinkedIn, Twitter/X, or any platform that unfurls Open Graph previews, the preview card image will be broken.

Source: Parsed from `localhost-audit/raw/homepage.html` (confidence: 0.95)

This matters for backlinks because the most likely sources of your first inbound links — LinkedIn posts, design community shares, recruiter forwards — all rely on OG previews. A broken card reduces clicks and therefore reduces the organic signals that give a new backlink weight.

**Action:** Set `NEXT_PUBLIC_SITE_URL=https://annavignaud.fr` (or your equivalent env variable) in the production environment before deploying. Confirm with https://www.opengraph.xyz after launch.

---

## High Findings

### BL-HIGH-01 — Zero confirmed inbound backlinks [High]

No inbound backlinks detected from any available source. This is expected and not alarming for a recently launched portfolio site — the domain has no history to penalize, only a clean slate to build from.

Source: CC timeout; Bing unavailable; no known links to verify (confidence: N/A)

**Action:** Execute the link-building plan in the recommendations section below, starting with the zero-effort quick wins.

---

### BL-HIGH-02 — LinkedIn does not appear to link back to portfolio [High]

The site links out to `https://www.linkedin.com/in/anna-vignaud-559367208` from the /about page. The reverse link — LinkedIn profile pointing to `annavignaud.fr` — was not confirmed.

Source: Inferred from outbound link analysis (confidence: 0.80 — LinkedIn profile was not fetched; this is an inference, not a verified fact)

LinkedIn's domain authority is very high. A link from your LinkedIn profile's "Website" field to `https://annavignaud.fr` is the single fastest, highest-impact, zero-cost backlink available to you right now.

**Action:** LinkedIn profile > Edit > Contact info > Website — add `https://annavignaud.fr` with label "Portfolio".

---

## Medium Findings

### BL-MED-01 — Single social profile link across all pages [Medium]

Across all five crawled pages (homepage, about, boite-a-outils, projet-ecommerce, projet-lcbft), only one navigational outbound link to an external domain was found: LinkedIn on /about. No Behance, Dribbble, Read.cv, Contra, Malt, or GitHub profile links observed.

Source: Parsed from raw HTML across 5 pages (confidence: 0.95)

For a UX portfolio, presence on design community platforms serves two functions simultaneously: audience reach and backlink diversity from trusted domains.

**Action:** Create profiles on at minimum two design platforms and link `annavignaud.fr` in each bio. See recommendations below.

---

### BL-MED-02 — Common Crawl data unavailable this cycle [Medium]

The Common Crawl graph download for `cc-main-2026-oct-nov-dec` exceeded the 500 MiB bandwidth limit. Domain-level metrics — PageRank, harmonic centrality, in-degree, crawl/ranking presence — could not be retrieved.

Source: CC script error response

This is a retrieval failure, not necessarily a signal that the domain is absent from the crawl. Once `annavignaud.fr` is indexed (after noindex is removed), it should appear in the next CC web graph release.

**Action:** Re-run `/seo backlinks annavignaud.fr` after the site is live with indexing enabled. The next CC release covering Jan–Mar 2027 would be the earliest to expect domain presence.

---

## Homepage Outbound Links (Observed)

Source: Parsed from `localhost-audit/raw/homepage.html` and sibling raw pages (confidence: 0.95)

| URL | Page | Type | Rel |
|-----|------|------|-----|
| mailto:vignaudanna87520@gmail.com | / | Contact | — |
| https://www.linkedin.com/in/anna-vignaud-559367208 | /about | Social profile | noopener noreferrer |
| https://api.fontshare.com | Multiple | CDN preconnect | preconnect |
| https://fonts.googleapis.com | Multiple | CDN preconnect | preconnect |
| https://fonts.gstatic.com | Multiple | CDN preconnect | preconnect |

**Navigational outbound count: 1** (LinkedIn only). CDN preconnects are infrastructure, not editorial links.

---

## Platform Detection

**Platform:** Next.js, development build with Turbopack

Signals confirmed from raw HTML (confidence: 0.95):
- `/_next/static/` path pattern throughout all asset URLs
- `self.__next_f` RSC payload serialization
- `node_modules/next/dist/compiled/next-devtools` script tag
- `turbopack` in chunk filenames
- `b: "development"` in RSC payload

The dev build is the source of the noindex meta tag and the localhost OG image URL. Both will need explicit production configuration.

---

## Link Building Recommendations

These are ranked by impact-to-effort ratio, appropriate for a UX/UI designer portfolio without paid links.

**Do these before any outreach — they unblock everything else:**

- Fix `noindex` for production build (Critical — effort: 1 hour)
- Fix OG image URL to point to `annavignaud.fr` (Critical — effort: 30 minutes)

**Quick wins (this week):**

- Add `https://annavignaud.fr` to LinkedIn profile website field (5 minutes, highest-authority free backlink available)
- Create a Read.cv profile (read.cv) — widely used in French design community, provides a do-follow profile link (30 minutes)
- Create a Malt.fr freelancer profile linking to the portfolio — Malt is the dominant French freelance platform for UX designers (1 hour)

**Medium effort (this month):**

- Publish case study content on Behance or Dribbble — both allow a portfolio website link in bio and in project descriptions. Cross-posting the Amplitudes and LCB-FT case studies creates two quality inbound links per platform
- Submit to Awwwards (honorable mention is free) and CSS Design Awards — editorial directory links from design curators carry real authority
- Request a listing on codrops.com Collective if content is published

**Ongoing:**

- Publish one UX process article per month on Medium or Substack, linking back to the relevant portfolio case study. Editorial links from published content are the highest-quality links available without paid placement
- Participate in French UX community spaces (UX République Slack, Designers.fr, OpenClassrooms forums) with portfolio URL in profile — brand mention velocity matters for a new domain
- When presenting work (ESD Toulouse, client projects), ask the institution or client if they publish student/agency mentions on their site — an institutional .edu or .fr backlink is very high value

---

## Upgrade Path

| Step | Action | Impact |
|------|--------|--------|
| Tier 1 | Register `annavignaud.fr` in Bing Webmaster Tools (free), add API key | Provides actual inbound link list, link count, anchor text breakdown |
| Tier 2 | DataForSEO via audit orchestrator | Unlocks full 7-factor health score: referring domains, domain quality, toxicity, velocity, follow ratio, geo relevance |

Bing Webmaster registration: https://www.bing.com/webmasters

---

## Complementary Audits

This skill covers inbound link authority only.

- For crawlability, indexing configuration, and sitemap: `/seo technical annavignaud.fr`
- For E-E-A-T signals and content authority: `/seo content annavignaud.fr`

Both are relevant given the noindex finding and the fact that the site is a localhost dev build, not yet confirmed in production.
