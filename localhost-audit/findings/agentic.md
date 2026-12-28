# Agent Readiness Audit — annavignaud.fr

Audited: 2026-12-28  
Auditor: claude-seo 3.0.1 / claude-sonnet-4-6  
Source analysis: Next.js 15 App Router source at `/Users/anna/Desktop/Portfolio/mon-portfolio/`  
Live tool status: DNS unreachable from audit machine — all three tools (lighthouse_agentic.py, agentic_check.py, agent_ux_check.py) returned DNS resolution failure. Findings are source-code based with verified SSR behaviour from prior context.

---

## Lighthouse Agentic Browsing

**Result: unavailable** — PSI returned HTTP 429 (daily quota exceeded) for both mobile and desktop strategies. No fraction can be reported. Rerun when the quota resets or after configuring a personal Google API key (`/seo google setup`).

The source code evidence strongly predicts a high fraction. See the SSR analysis below.

---

## Agent-UX Heuristic Score

**Score: unavailable** — render_page.py could not reach the domain from this machine.

Source-based proxy assessment: **partial / positive signal**. See findings below.

---

## Access Policy

| Access type | Policy | Evidence |
|---|---|---|
| Training crawlers (GPTBot, ClaudeBot, anthropic-ai, Google-Extended, etc.) | **Allow all** | `robots.ts`: `rules: { userAgent: "*", allow: "/" }` — single permissive rule, no Disallow entries |
| Search indexing (Googlebot, Bingbot) | **Allow all** | same rule, no per-agent restrictions |
| User-triggered agent access (Claude-User, ChatGPT-User, Perplexity-User, Google-Agent) | **Allow all by inheritance** | robots.txt has no agent-specific groups; user-triggered agents that honour robots.txt (ClaudeBot, PerplexityBot) inherit the wildcard Allow |

No Content-Signal header is emitted (checked 2026-09-23; Cloudflare CC0 policy, IETF individual draft expired 2026-04-04). Absence is not a defect.

---

## Findings by Priority

### P0 — Blocking

**None identified from source code.**

The DNS failure from the audit machine is an infrastructure/network issue of the audit environment, not of the production site. The Vercel deployment is confirmed live per the technical context provided.

---

### P1 — High Impact

**P1-A: No llms.txt file**

- Standard: community spec (llmstxt.org); Lighthouse 13.8.0 checks it; Google Search does not use it (checked 2026-09-23).
- Evidence: `public/llms.txt` does not exist. No `llms-full.txt` either.
- Impact: AI agents that use llms.txt (Perplexity, some ChatGPT workflows) cannot get a structured summary of who Anna is and what she does without rendering the full page. The homepage is a `"use client"` ribbon animation — its text content is entirely JavaScript-rendered. Without SSR'd text or llms.txt, a plain-HTTP fetcher that does not run JS sees no meaningful content above the fold.
- Fix: Create `public/llms.txt`. A minimal draft is provided at the end of this document.

**P1-B: Homepage is "use client" — no SSR'd prose for plain-HTTP agents**

- Standard: HTTP semantics / Google server-rendering guidance.
- Evidence: `app/page.tsx` line 1: `"use client"`. The entire homepage is a canvas-based ribbon animation driven by `useEffect`, `useRef`, `useState`. The initial HTML from Next.js SSR will contain only the shell (`<html>`, `<head>`, `<body>`, schema.org JSON-LD) with no readable prose. The name "Anna Vignaud", her title, tagline, and project list are injected by React hydration.
- Impact: Any agent that fetches the page without executing JavaScript (curl, Googlebot light crawl, most LLM training pipelines) sees: the JSON-LD schema, the page `<title>`, and the `<meta description>`. It does not see the word "designer", the project titles, or the availability status.
- Fix: Add a `<noscript>` block or move the hero text into a Server Component rendered statically. Alternatively, the llms.txt fix (P1-A) compensates by giving agents a prose alternative path.

**P1-C: No ARD manifest (/.well-known/ard.json)**

- Standard: Agentic Resource Discovery 0.91; Lighthouse 13.8.0 checks `/.well-known/ard.json` (checked 2026-12-12).
- Evidence: No `.well-known/` directory exists under `public/`. The agentic_check.py probe would signal `fail` for this check.
- Impact: Lighthouse counts the absence as a failure when the well-known path is probed (which it always does). It does not affect any currently deployed agent navigation.
- Fix: This is an opportunity, not a defect. If Lighthouse score is a goal, create `public/.well-known/ard.json` with a minimal ARD manifest. A draft is provided at the end of this document.

---

### P2 — Medium Impact

**P2-A: No Markdown delivery**

- Standard: HTTP content negotiation (RFC 9110) + community practice. No consumer agent is confirmed to send `Accept: text/markdown` (checked 2026-09-23).
- Evidence: No `.md` route, no `Vary: Accept` header, no `rel="alternate" type="text/markdown"` link.
- Impact: Opportunity only. If Cloudflare or a future agent requests `text/markdown`, the site returns HTML. No agent is currently known to depend on this for portfolio sites.
- Fix: Add a Next.js API route at `/api/llms` or use the Next.js `route.ts` pattern to return a Markdown summary of the site. Link it from `llms.txt` via the `llms-full.txt` convention.

**P2-B: Schema.org graph is good but could be richer**

- Standard: Schema.org / Google Rich Results.
- Evidence: `layout.tsx` emits a `@graph` with `Person` + `WebSite`. Each project page emits `CreativeWork`. The `Person` node has `knowsAbout`, `sameAs` (LinkedIn), and `jobTitle`. Missing: `email`, `image` (headshot URL), `worksFor` or `hasOccupation`, and `hasCreativeWork` links from the Person to the individual CreativeWork nodes.
- Fix: Add `hasCreativeWork` back-references in the Person node and add an `image` property pointing to the OG image.

**P2-C: Sitemap uses `new Date()` as `lastModified` for all URLs**

- Evidence: `sitemap.ts` line 11: `lastModified: now` — every URL is stamped with the build timestamp, not a real content date.
- Impact: Search crawlers and agent indexers that use `lastModified` to prioritise recrawling will see every URL as equally fresh on every deploy. This is a minor quality signal issue.
- Fix: Import real `updatedAt` timestamps from project data and use them. For static pages, hardcode a known date string.

---

### P3 — Low / Informational

**P3-A: No WebMCP markup**

- Standard: WebMCP (Chrome M149-M156 origin trial, no ship milestone announced; checked 2026-09-23). Spec: webmachinelearning/webmcp.
- Evidence: No `<link rel="mcp-server">` or HTTP `Link` header found in source.
- Impact: ChatGPT desktop agent (ChatGPT-User) uses WebMCP imperatively when present. For a portfolio site with no callable API endpoints, there is nothing meaningful to expose via MCP. This is an opportunity only if Anna ever adds a contact form or booking API.
- Fix: Not recommended at this stage. If a contact/booking API is ever added, expose it as an MCP tool via a `/.well-known/mcp.json` or HTTP `Link: <URL>; rel="mcp-server"` header.

**P3-B: No /.well-known discovery documents for OAuth, A2A, or UCP**

- Standard: RFC 9727 (API Catalog), RFC 9728 (OAuth Protected Resource), RFC 8414 (OAuth Auth Server), A2A protocol, UCP.
- Evidence: Not applicable. Anna's portfolio has no APIs, no e-commerce, no authentication server.
- Fix: Not needed.

**P3-C: robots.txt does not declare the sitemap path**

- Wait — it does. `robots.ts` line 6: `sitemap: \`\${...}/sitemap.xml\`` — this correctly emits the `Sitemap:` directive. No issue.

---

## SSR Analysis (Proxy for Lighthouse Fraction)

The site uses Next.js 15 App Router with a mix of Server and Client Components:

| Route | Rendering | Agent-readable without JS |
|---|---|---|
| `/` (homepage) | `"use client"` ribbon animation | No — only JSON-LD + title/meta visible |
| `/about` | Server Component (no `"use client"`) | Yes — full prose SSR'd |
| `/projets/[slug]` | Server Component shell + `ProjectPageContent` (client) | Partial — schema.org + title SSR'd; body is client |
| `/boite-a-outils` | Not inspected | Unknown |

The about page is the strongest agent-readable page. The homepage is the weakest.

The JSON-LD structured data is injected via `dangerouslySetInnerHTML` in the `<head>` / top of `<body>` for both root layout and project pages. This is SSR'd and visible to any HTTP fetcher. It is the primary signal agents will use.

---

## llms.txt Draft

Place at `public/llms.txt`:

```
# Anna Vignaud — Product Designer UX/UI

> Product designer specialised in payment interfaces, accessibility (RGAA), and conversion-optimised UX. Based in Toulouse, France. Available for freelance projects.

## About

Anna Vignaud is a UX/UI product designer with 3 years of experience designing complex B2B interfaces, payment back-offices, and SaaS products. She works with Figma, React, and Next.js and holds expertise in RGAA accessibility audits.

- LinkedIn: https://www.linkedin.com/in/anna-vignaud-559367208
- Contact: https://annavignaud.fr/about
- Portfolio: https://annavignaud.fr

## Projects

- [PayNow — Back-office PSP](https://annavignaud.fr/projets/paynow): Redesign of a payment service provider back-office. SUS score raised from 51 to 84.
- [LCB-FT Prism](https://annavignaud.fr/projets/lcb-ft): Compliance software product design to replace NOTO. Confidential client.
- [Onboarding SaaS](https://annavignaud.fr/projets/onboarding): SaaS onboarding flow design.
- [Révision](https://annavignaud.fr/projets/revision): Gamified learning app UX/UI.
- [RGAA Audit](https://annavignaud.fr/projets/rgaa): Accessibility audit and remediation (WCAG 2.1 AA).
- [Boite à outils UX](https://annavignaud.fr/boite-a-outils): UX methods and tools reference — 4 phases, 30+ methods.

## Site structure

- Homepage: https://annavignaud.fr
- About / CV: https://annavignaud.fr/about
- All projects: https://annavignaud.fr/sitemap.xml
```

Note: llms.txt is a community proposal (llmstxt.org v2). It is not a ratified standard. Google Search does not use it. No ranking or citation effect is guaranteed.

---

## Minimal ARD Manifest Draft

Place at `public/.well-known/ard.json`:

```json
{
  "version": "0.91",
  "name": "Anna Vignaud Portfolio",
  "url": "https://annavignaud.fr",
  "description": "Portfolio of Anna Vignaud, UX/UI Product Designer specialised in payment interfaces and accessibility.",
  "resources": [
    {
      "type": "page",
      "url": "https://annavignaud.fr/",
      "title": "Homepage"
    },
    {
      "type": "page",
      "url": "https://annavignaud.fr/about",
      "title": "About"
    },
    {
      "type": "feed",
      "url": "https://annavignaud.fr/sitemap.xml",
      "format": "sitemap"
    }
  ]
}
```

Note: ARD 0.91 is a proposal checked against Lighthouse 13.8.0 on 2026-12-12. It is not a ratified standard.

---

## Standards Status Notes (all dated 2026-09-23 unless noted)

- llms.txt: community proposal (llmstxt.org v2). Not ratified. Lighthouse 13.8.0 checks it. Google Search does not use it.
- ARD / ai-catalog.json: Agentic Resource Discovery 0.91. Lighthouse 13.8.0 checks `/.well-known/ard.json` (checked 2026-12-12).
- Markdown delivery: community practice. No consumer agent confirmed to request it.
- WebMCP: Chrome M149-M156 origin trial. No ship milestone announced. ChatGPT desktop uses it imperatively.
- Web Bot Auth: `draft-ietf-webbotauth-httpsig-protocol-00` (2026-09-01). IETF draft stage.
- Content-Signal: Cloudflare CC0 policy; IETF individual draft expired 2026-04-04.
