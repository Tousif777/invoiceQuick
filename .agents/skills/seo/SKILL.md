---
name: seo
description: QuickBillFree house SEO — audit on-page metadata, structured data, sitemap/lastmod, llms.txt and internal links on this static site, and keep its CI gates green. Use when adding or editing a page, changing titles/descriptions, adding JSON-LD, updating sitemap.xml, robots.txt or llms.txt, or when the user asks to "do SEO" or audit SEO on quickbillfree.com.
---

# QuickBillFree SEO

Static GitHub Pages site, no build step. Every page is hand-edited HTML. Two CI checks gate deploys: `scripts/check-seo.py` and `node scripts/update-sitemap.js && git diff --exit-code sitemap.xml`. Never break them.

## Site map (what exists and how it is indexed)

| Tier | Files | Indexing |
|---|---|---|
| Homepage | `index.html` | In sitemap. Marketing page + `WebSite`/`Organization`/`WebApplication`/`FAQPage` JSON-LD. Defines `#website` and `#organization` ids. |
| Editor | `editor.html` | In sitemap (priority 0.9). The real tool: customization sidebar, drawer, `WebApplication` `#app` JSON-LD. |
| Tool / niche / alternative / blog / business pages | ~70 root + `blog/*.html` | In sitemap. |
| Locale editors | `de/ es/ fr/ it/ pt/index.html` | In sitemap. Reciprocal `hreflang` cluster (en = `/`, x-default = `/`). |
| Programmatic local pages | `invoice-generator-<trade>-<city>.html` (~195) | **`noindex, follow`**, intentionally excluded from `sitemap.xml`. Do not add them. |
| Extension popup | `chrome-extension/popup.html` | `noindex, nofollow`, `Disallow: /chrome-extension/` in robots.txt. |

All HTML pages except `index.html` and `editor.html` load `daybreak.css` (relative path `daybreak.css` at root, `../daybreak.css` one level deep). `index.html` loads `style.css`, `homepage.css?v=N`, `editor.css?v=N`; `editor.html` loads `style.css`, `editor.css?v=N`, `js/invoice.js?v=N`. When you bump a cached asset, update its `?v=` on every page that uses it **and** the matching entry in `sw.js` (`STATIC_ASSETS` + `CACHE_NAME`).

## Tools

| Command | What it does |
|---|---|
| `node scripts/audit-seo.js` | On-page audit of all 283 HTML files: title/description length, duplicates, OG/Twitter completeness, canonical/host, JSON-LD presence, H1 count, missing `alt`, legacy indigo `theme-color`, `hreflang` targets, llms.txt links, orphan indexable pages. `--json` for machine output, `--only=rule1,rule2` to filter. **Must report 0 findings.** |
| `node scripts/update-sitemap.js` | Recomputes `lastmod` from the last git commit date per file (`index.html` → `/`), re-adds missing hub URLs, strips local pages. Run **after** committing (or with files staged), then commit any `sitemap.xml` diff. |
| `python3 scripts/check-seo.py` | CI gate (Python is not installed on the dev box; mirror its rules with `audit-seo.js` + careful edits). Writes `seo-work/validation.json`. |
| `node scripts/generate-local-pages.js` | Regenerates the noindex local pages from its template. Any template metadata/title change belongs here, not hand-edited into 195 files. |
| `node scripts/ping-indexnow.js` | CI runs this after deploy to push every sitemap URL to Bing/Yahoo/Naver. |

CI also runs `node --check js/*.js sw.js` and fails if `adsbygoogle` appears in any HTML.

## Hard rules from `check-seo.py`

Every URL in `sitemap.xml` must satisfy all of these or the deploy fails:

- Exactly **one** `<h1>`; non-empty `<title>`; exactly **one** non-empty `<meta name="description">`.
- `<link rel="canonical">` equals the sitemap URL (absolute `https://quickbillfree.com/...`, trailing slash for directory homes).
- No `noindex`/`none` robots meta; canonical values must be unique across the site.
- Every `application/ld+json` block parses and is an object or array.
- Every local `href`/`src` target exists on disk (strip query/fragment; honour `./`, `../`, `/abs`, and `https://quickbillfree.com/...`).
- **Reachability:** every sitemap page must be reachable from `https://quickbillfree.com/` by following `<a href>` links through sitemap pages only. A new page must be linked from an existing indexable page (not only from a `noindex` local page).
- `feed.xml` must stay valid XML.

## On-page standards (the audit script encodes these)

- **Title:** 15–65 chars, front-load the keyword, brand suffix `| QuickBillFree` (or `— QuickBillFree` on legal pages). No keyword stuffing.
- **Description:** 50–165 chars, reads like a sentence, includes the benefit/price and a differentiator (`Free`, `no signup`, `PDF`, `client-side`). Must differ from every other page.
- **Social:** every sitemap page has `og:type`, `og:url` (identical to canonical), `og:title`, `og:description`, `og:image` (`https://quickbillfree.com/assets/og-image.png`), `twitter:card` `summary_large_image`, `twitter:title`, `twitter:description`, `twitter:image`.
- **Theme colour:** `<meta name="theme-color" content="#f3f5f1">` (Daybreak paper). Business pages use `#102820`. Never the legacy indigo `#4f46e5`.
- **Images:** content images need real `alt` text; `alt=""` is fine for decorative logos inside a labelled link. Never omit the attribute.
- **`html lang`** set on every page; `viewport` on every public page.
- **Structured data:** homepage defines `#website`, `#organization`, `#app`; `editor.html` is `WebApplication` `#app`; business trio uses `Product`/`WebPage`/`ContactPage`; privacy/terms use `WebPage`; blog posts carry `Article` + `FAQPage`; JSON-LD must match visible page copy (never invent FAQs or ratings).
- **Internal links:** tool/blog CTAs point at `editor.html` (root pages) or `../editor.html` (blog); locale pages keep their own localized editor. `#inv=`, `?preset=`, `?currency=`, `?docType=` legacy params on `/` are redirected to `/editor.html` by an inline shim in `index.html`.
- **`llms.txt`:** every URL in it must exist; must include the editor (`editor.html`) and homepage (`/`). Add new public tools to its Key URLs section.
- **`robots.txt`:** keep `/marketing/`, `/packages/`, `/chrome-extension/` disallowed; keep the sitemap and llms.txt hints.

## Workflow

1. Before touching a title/H1/FAQ on a page that already ranks, follow `page-copy-and-h1-alignment` and `title-meta-rewrite` — audit GSC queries first if Search Console is connected; preserve existing click-driving terms.
2. Edit the page(s). When the same change applies to every page, script it and verify a sample — do not open 280 files by hand.
3. Run `node scripts/audit-seo.js` → must print 0 findings.
4. Run a syntax check on any touched JS (`node --check`), and your own brace/JSON checks on touched CSS/JSON-LD.
5. If you added or removed a page: update `scripts/update-sitemap.js` (`hubPages` for special cases) or `sitemap.xml`, add an internal link from a sitemap page, and add the URL to `llms.txt` when it is a key tool. Bump `sw.js` if it is a shell asset.
6. Commit, then run `node scripts/update-sitemap.js` and commit any `sitemap.xml` lastmod drift (`git diff --exit-code sitemap.xml` must be clean).
7. Report findings and files changed; remind the user to `git push` from their own terminal (agent pushes fail with 401).

## Task → skill routing

The GSC skills under `.agents/skills/` cover query-driven work when Search Console is connected; use the right one instead of guessing:

| Ask | Skill |
|---|---|
| Rewrite a title from GSC queries, pick FAQ topics | `page-copy-and-h1-alignment`, `title-meta-rewrite` |
| Low-hanging position 8–20 keywords / CTR bleed | `striking-distance-and-ctr-bleed` |
| One URL deep dive | `page-deep-dive` |
| Which pages to refresh | `content-decay-and-refresh` |
| Cannibalizing URLs | `keyword-cannibalization-audit` |
| Internal link opportunities | `internal-link-opportunities` |
| Sitemap hygiene | `sitemap-hygiene` |
| Index coverage / URL inspection | `index-coverage-audit`, `url-inspection-triage` |
| Traffic drop | `traffic-drop-triage` |
| AI Overviews / AI Mode share | `ai-search-share`, `ai-fanout-content-plan` |
| International / hreflang | `international-and-hreflang` |
| Migration, 301s, outages | `migration-outage-and-decay` |
| Reporting to stakeholders | `stakeholder-seo-report`, `baseline-snapshot` |
| Wildcard queries, query mining, intent | `keyword-discovery-from-gsc`, `query-intent-classification`, `ai-fanout-content-plan` |
| PPC overlap | `seo-ppc-overlap` |
| YoY / seasonality | `year-over-year-and-seasonality` |

## Do not

- Edit `sitemap.xml` by hand except to add/remove a URL block manually (then let `update-sitemap.js` fix dates).
- Add local programmatic pages to the sitemap or remove their `noindex`.
- Rewrite `daybreak.css` selectors here; that is the theme system, not an SEO lever.
- Inline `adsbygoogle` anywhere (CI fails).
- Claim a ranking outcome — record what was changed and what to measure in GSC after 28 days.
