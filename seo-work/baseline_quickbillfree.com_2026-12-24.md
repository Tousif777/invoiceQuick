# GSC Baseline Snapshot — quickbillfree.com — 2026-12-24

## Parameters

| Parameter | Value |
|---|---|
| Snapshot date | 2026-12-26 |
| Property | `https://quickbillfree.com/` (URL-prefix property) |
| Main window | 2026-11-27 → 2026-12-24 (28 settled days) |
| Prior window | 2026-10-30 → 2026-11-26 (28 settled days, weekday-aligned) |
| 91-day reference window | 2026-09-26 → 2026-12-24 (prior 91 days empty — see note) |
| Search type | `web` |
| Data state | `final` |
| Filters | none |
| Brand regex (fallback estimate) | `(quick\s*bill\|quickbill\|quickbillfree)`, case-insensitive, client-side over query rows |
| Row limits | totals 1 (no dimension); query/page tables `rowLimit: 25000` (all rows returned) |
| Tool | Google Search Console API v3 `searchAnalytics.query` + URL Inspection API v1, called directly with the saved MCP OAuth refresh token (the `gsc` MCP server is configured in `.mcp.json` but not mounted in this session) |

Window note: the property's first GSC daily row is 2026-10-07, so the 91-day prior window (2026-06-28 → 2026-09-25) returned no rows and the 28-day prior window covers only 2026-10-30 → 2026-11-26. This snapshot is a launch baseline (see `new-site-launch-tracking`); treat it as moment zero at ~11 weeks of data.

---

## 1. Totals

Totals come from requests with no query/page dimension.

| Metric | 28d (2026-11-27 → 2026-12-24) | Prior 28d (2026-10-30 → 2026-11-26) | Δ | 91d (2026-09-26 → 2026-12-24) |
|---|---:|---:|---:|---:|
| Clicks | 4 | 4 | 0 (0.0%) | 11 |
| Impressions | 5,313 | 4,456 | +857 (+19.2%) | 10,796 |
| CTR | 0.075% | 0.090% | −0.015 pp | 0.102% |
| Average position | 66.2 | 59.6 | +6.5 worse | 63.6 |

Monthly reference (settled, `final`): 2026-10 (from Oct 7) 1,190 impr / 3 clicks / pos 66.1; 2026-11 5,522 impr / 4 clicks / pos 61.9; 2026-12 (1–24) 4,084 impr / 4 clicks / pos 65.3.

## 2. Daily trend (28d window)

Coverage: 28 daily rows returned; sum = 4 clicks, 5,313 impressions (100% of totals).

| Date | Clicks | Impressions | Position |
|---|---:|---:|---:|
| 2026-11-27 | 0 | 286 | 68.7 |
| 2026-11-28 | 0 | 400 | 71.6 |
| 2026-11-29 | 0 | 310 | 70.1 |
| 2026-11-30 | 0 | 233 | 64.5 |
| 2026-12-01 | 1 | 262 | 59.6 |
| 2026-12-02 | 1 | 252 | 66.5 |
| 2026-12-03 | 0 | 243 | 72.5 |
| 2026-12-04 | 0 | 208 | 65.5 |
| 2026-12-05 | 0 | 179 | 67.7 |
| 2026-12-06 | 0 | 236 | 67.9 |
| 2026-12-07 | 0 | 188 | 63.0 |
| 2026-12-08 | 0 | 196 | 62.2 |
| 2026-12-09 | 1 | 285 | 65.3 |
| 2026-12-10 | 0 | 252 | 71.7 |
| 2026-12-11 | 0 | 210 | 63.9 |
| 2026-12-12 | 0 | 200 | 67.8 |
| 2026-12-13 | 0 | 271 | 72.3 |
| 2026-12-14 | 0 | 183 | 63.5 |
| 2026-12-15 | 0 | 143 | 54.6 |
| 2026-12-16 | 0 | 74 | 50.3 |
| 2026-12-17 | 0 | 97 | 49.4 |
| 2026-12-18 | 0 | 82 | 57.6 |
| 2026-12-19 | 0 | 99 | 62.3 |
| 2026-12-20 | 0 | 78 | 61.0 |
| 2026-12-21 | 0 | 62 | 63.7 |
| 2026-12-22 | 1 | 93 | 66.9 |
| 2026-12-23 | 0 | 111 | 75.2 |
| 2026-12-24 | 0 | 80 | 67.9 |

## 3. Top queries (28d)

Query-level rows: 1,107 rows, sum = 0 clicks, 4,270 impressions (80.4% of 5,313 impressions; 0 of 4 clicks — Google anonymizes clicked queries, so the 4 clicks do not appear in the query dimension). All query rows show 0 clicks; the top-50-by-clicks list (tie-break by impressions) is therefore identical to the top-50-by-impressions list below.

Coverage: top 50 queries cover 1,590 impressions = 29.9% of total impressions and 0 of 4 total clicks (0.0% of clicks visible at query level).

| # | Query | Clicks | Impressions | CTR | Position |
|---:|---|---:|---:|---:|---:|
| 1 | free invoice generator | 0 | 135 | 0.00% | 93.4 |
| 2 | invoice generator | 0 | 78 | 0.00% | 86.8 |
| 3 | online invoice generator | 0 | 71 | 0.00% | 76.9 |
| 4 | how to make an invoice for freelance work | 0 | 57 | 0.00% | 86.2 |
| 5 | free online invoice generator | 0 | 55 | 0.00% | 75.6 |
| 6 | best free invoice generator | 0 | 53 | 0.00% | 81.8 |
| 7 | billing invoice | 0 | 51 | 0.00% | 74.6 |
| 8 | car maintenance bill generator | 0 | 51 | 0.00% | 84.7 |
| 9 | create invoice online | 0 | 38 | 0.00% | 55.7 |
| 10 | free invoice maker | 0 | 38 | 0.00% | 81.8 |
| 11 | free online pdf invoice generator | 0 | 38 | 0.00% | 19.8 |
| 12 | invoice template google docs | 0 | 37 | 0.00% | 78.8 |
| 13 | billing invoices | 0 | 35 | 0.00% | 33.6 |
| 14 | online invoice maker | 0 | 35 | 0.00% | 41.5 |
| 15 | free invoice template pdf | 0 | 32 | 0.00% | 82.8 |
| 16 | invoice generator free | 0 | 31 | 0.00% | 86.9 |
| 17 | invoices templates free | 0 | 31 | 0.00% | 97.2 |
| 18 | make an invoice online free | 0 | 31 | 0.00% | 91.2 |
| 19 | freebillgenie | 0 | 29 | 0.00% | 13.9 |
| 20 | create invoice free | 0 | 28 | 0.00% | 76.0 |
| 21 | create invoice online free | 0 | 28 | 0.00% | 77.1 |
| 22 | free invoice | 0 | 28 | 0.00% | 79.2 |
| 23 | free bill generator | 0 | 27 | 0.00% | 86.4 |
| 24 | invoice online free pdf | 0 | 27 | 0.00% | 67.7 |
| 25 | invoice template free | 0 | 26 | 0.00% | 56.7 |
| 26 | blank invoice template pdf | 0 | 25 | 0.00% | 72.1 |
| 27 | invoice billing | 0 | 25 | 0.00% | 35.8 |
| 28 | invoice form pdf | 0 | 25 | 0.00% | 80.6 |
| 29 | invoice pdf | 0 | 24 | 0.00% | 96.6 |
| 30 | free online invoice | 0 | 23 | 0.00% | 82.8 |
| 31 | invoice generator online | 0 | 23 | 0.00% | 77.2 |
| 32 | free billing invoice template | 0 | 22 | 0.00% | 81.5 |
| 33 | free invoice builder | 0 | 20 | 0.00% | 78.6 |
| 34 | free invoice creator | 0 | 20 | 0.00% | 79.8 |
| 35 | free online invoice maker | 0 | 20 | 0.00% | 79.2 |
| 36 | google docs invoice template | 0 | 20 | 0.00% | 77.0 |
| 37 | online bill generator | 0 | 20 | 0.00% | 79.0 |
| 38 | vat calculation calculator | 0 | 20 | 0.00% | 76.8 |
| 39 | create free invoice | 0 | 19 | 0.00% | 64.4 |
| 40 | create invoice online free pdf | 0 | 19 | 0.00% | 67.9 |
| 41 | create online invoice | 0 | 19 | 0.00% | 30.6 |
| 42 | invoice template pdf | 0 | 19 | 0.00% | 84.1 |
| 43 | lawn mowing invoice | 0 | 19 | 0.00% | 73.1 |
| 44 | free invoice template | 0 | 18 | 0.00% | 52.2 |
| 45 | free receipt maker | 0 | 18 | 0.00% | 41.7 |
| 46 | online vat calculator | 0 | 18 | 0.00% | 74.0 |
| 47 | bill generator free | 0 | 16 | 0.00% | 90.1 |
| 48 | create bill online free | 0 | 16 | 0.00% | 87.9 |
| 49 | free billing invoice | 0 | 16 | 0.00% | 87.8 |
| 50 | invoice free | 0 | 16 | 0.00% | 80.7 |

## 4. Top pages (28d, by clicks)

Page-level rows: 73 rows, sum = 4 clicks, 5,396 impressions (page rows sum slightly above the 5,313 total = 101.6%, normal page aggregation behavior).
Coverage: top 50 pages cover 4 clicks = 100.0% of clicks and 5,348 impressions = 100.7% of total impressions.

| # | Page | Clicks | Impressions | CTR | Position |
|---:|---|---:|---:|---:|---:|
| 1 | / | 1 | 2,000 | 0.05% | 71.0 |
| 2 | /blog/cash-payment-receipt-rules.html | 1 | 162 | 0.62% | 15.6 |
| 3 | /bill-maker.html | 1 | 118 | 0.85% | 43.1 |
| 4 | /proforma-invoice-generator.html | 1 | 27 | 3.70% | 14.4 |
| 5 | /vat-calculator.html | 0 | 702 | 0.00% | 77.3 |
| 6 | /invoice-templates.html | 0 | 400 | 0.00% | 76.4 |
| 7 | /blog/billing-statement-vs-invoice.html | 0 | 386 | 0.00% | 44.2 |
| 8 | /blog/best-free-invoice-generators-no-signup.html | 0 | 255 | 0.00% | 63.8 |
| 9 | /blank-invoice-pdf.html | 0 | 225 | 0.00% | 75.5 |
| 10 | /google-docs-invoice-template.html | 0 | 143 | 0.00% | 76.3 |
| 11 | /receipt-maker.html | 0 | 126 | 0.00% | 45.2 |
| 12 | /mechanic-invoice-generator.html | 0 | 89 | 0.00% | 79.3 |
| 13 | /blog/invoice-vs-bill-vs-receipt.html | 0 | 84 | 0.00% | 64.9 |
| 14 | /blog/how-to-create-freelance-invoice.html | 0 | 83 | 0.00% | 85.2 |
| 15 | /blog/payment-terms-guide.html | 0 | 59 | 0.00% | 81.6 |
| 16 | /lawn-care-invoice-generator.html | 0 | 48 | 0.00% | 73.6 |
| 17 | /australia-gst-invoice-generator.html | 0 | 36 | 0.00% | 62.6 |
| 18 | /blog/how-to-write-overdue-payment-reminder-email.html | 0 | 35 | 0.00% | 57.3 |
| 19 | /blog/how-to-handle-unpaid-invoices-late-fees.html | 0 | 34 | 0.00% | 48.8 |
| 20 | /canada-invoice-generator.html | 0 | 34 | 0.00% | 66.6 |
| 21 | /trucking-invoice-generator.html | 0 | 25 | 0.00% | 80.6 |
| 22 | /blog/client-side-invoicing-privacy.html | 0 | 23 | 0.00% | 63.1 |
| 23 | /blog/how-to-invoice-as-a-subcontractor.html | 0 | 22 | 0.00% | 68.7 |
| 24 | /blog/lawn-care-and-landscaping-contracts-billing.html | 0 | 18 | 0.00% | 50.2 |
| 25 | /blog/net-30-payment-terms-meaning.html | 0 | 16 | 0.00% | 38.8 |
| 26 | /late-fee-calculator.html | 0 | 16 | 0.00% | 50.9 |
| 27 | /tax-invoice-generator.html | 0 | 16 | 0.00% | 66.9 |
| 28 | /cleaning-invoice-generator.html | 0 | 13 | 0.00% | 58.0 |
| 29 | /pt/ | 0 | 13 | 0.00% | 58.3 |
| 30 | /downloads/quickbillfree-invoice-template.docx | 0 | 12 | 0.00% | 11.1 |
| 31 | /blog/trucking-freight-invoicing-factoring.html | 0 | 11 | 0.00% | 44.4 |
| 32 | /electrician-invoice-generator.html | 0 | 11 | 0.00% | 77.9 |
| 33 | /free-invoice-generator-no-watermark.html | 0 | 11 | 0.00% | 44.3 |
| 34 | /freebillgenie-alternative.html | 0 | 9 | 0.00% | 14.3 |
| 35 | /hvac-invoice-generator.html | 0 | 9 | 0.00% | 63.1 |
| 36 | /best-free-invoice-generator.html | 0 | 8 | 0.00% | 58.9 |
| 37 | /invoice-tracker.html | 0 | 7 | 0.00% | 48.9 |
| 38 | /graphic-designer-invoice-generator.html | 0 | 6 | 0.00% | 89.2 |
| 39 | /blog/vat-exempt-vs-zero-rated.html | 0 | 5 | 0.00% | 54.2 |
| 40 | /contractor-invoice-generator.html | 0 | 5 | 0.00% | 89.0 |
| 41 | /embed.html | 0 | 5 | 0.00% | 47.2 |
| 42 | /freshbooks-alternative.html | 0 | 5 | 0.00% | 35.2 |
| 43 | /landscaping-invoice-generator.html | 0 | 5 | 0.00% | 60.0 |
| 44 | /payment-reminder-generator.html | 0 | 5 | 0.00% | 24.6 |
| 45 | /photography-invoice-generator.html | 0 | 5 | 0.00% | 50.0 |
| 46 | /zoho-invoice-alternative.html | 0 | 5 | 0.00% | 69.6 |
| 47 | /blog/australia-tax-invoice-requirements-ato.html | 0 | 4 | 0.00% | 72.8 |
| 48 | /blog/how-much-to-charge-freelance-design.html | 0 | 4 | 0.00% | 6.5 |
| 49 | /excel-invoice-template.html | 0 | 4 | 0.00% | 58.0 |
| 50 | /it/ | 0 | 4 | 0.00% | 39.0 |

## 5. Device (28d)

Coverage: 3 device rows; sum = 4 clicks, 5,313 impressions (100% of totals).

| Device | Clicks | Click share | Impressions | Impression share | CTR | Position |
|---|---:|---:|---:|---:|---:|---:|
| DESKTOP | 3 | 75.0% | 3,981 | 74.9% | 0.08% | 69.4 |
| MOBILE | 1 | 25.0% | 1,296 | 24.4% | 0.08% | 55.8 |
| TABLET | 0 | 0.0% | 36 | 0.7% | 0.00% | 77.6 |

## 6. Country (28d, top 10 + other)

Coverage: 117 country rows; sum = 4 clicks, 5,313 impressions (100% of totals).

| Country | Clicks | Impressions | CTR | Position |
|---|---:|---:|---:|---:|
| usa | 2 | 2,571 | 0.08% | 67.7 |
| gbr | 0 | 832 | 0.00% | 69.6 |
| aus | 0 | 336 | 0.00% | 67.1 |
| can | 0 | 335 | 0.00% | 60.0 |
| ind | 1 | 116 | 0.86% | 63.4 |
| bra | 0 | 105 | 0.00% | 60.3 |
| nzl | 0 | 97 | 0.00% | 75.9 |
| phl | 0 | 96 | 0.00% | 33.3 |
| mys | 0 | 64 | 0.00% | 70.4 |
| pak | 1 | 56 | 1.79% | 65.6 |
| other (107 countries) | 0 | 705 | 0.00% | — |

## 7. Brand share (28d)

Native `brandedClassification` dimension returned no rows for this property → **UNKNOWN** (not 0%).
Fallback regex estimate `(quick\s*bill|quickbill|quickbillfree)` over query rows:

| Window | Branded query rows | Branded impressions | Branded clicks | Share of query-level impressions |
|---|---:|---:|---:|---:|
| 28d | 4 (`quick bill`, `quick bill download`, `quick bill download pdf`, `quickbill`) | 7 | 0 | 0.16% of 4,270 query-level impressions |
| 91d | 4 (same) | 7 | 0 | 0.08% of 9,008 query-level impressions |

Label: estimate only (regex fallback, client-side, query rows cover 80.4% of impressions). Traffic is effectively 100% non-branded at launch.

## 8. Search appearance (28d)

Not available: `searchAppearance` dimension returned 0 rows for the property.

## 9. AI share (28d)

Not available: the public Search Analytics API v3 rejects `searchType: "generativeAi"` with HTTP 400 (`Invalid value at 'search_type'`); the generativeAi scope is exposed only in the Search Console UI. Re-pull from the UI if this metric is needed.

---

## Supporting checks (same snapshot date)

- Sitemap API (`sitemaps` endpoint): `https://quickbillfree.com/sitemap.xml`, lastSubmitted 2026-10-11T18:15, lastDownloaded 2026-12-24T17:16, isPending false, errors 0, warnings 0, submitted 84 (the `indexed` count field is deprecated and not reported).
- URL Inspection (33 URLs): 30 `Submitted and indexed`; `/es/` and `/fr/` `Discovered - currently not indexed`; `/de/` `URL is unknown to Google`. All inspected: crawler access ALLOWED, fetch SUCCESSFUL, canonical matches. `/freebillgenie-alternative.html` and `/embed.html` still report indexed because their last crawl (2026-12-09 / earlier) predates the noindex change in commit d51eb04 (2026-12-12).
- Index-coverage gaps: in sitemap but no impressions in 90d — `/es/`, `/de/`, `/fr/`, `/contact.html`, `/business.html`, `/business-contact.html`; impressions but not in sitemap — `/downloads/quickbillfree-invoice-template.docx` (12 impr, pos 11.1, binary non-HTML so not sitemap-eligible), `/embed.html` (noindex), `/freebillgenie-alternative.html` (noindex removed 2026-12-26, now in sitemap).
