# QuickBillFree keyword research and SEO changes

Researched 15 November 2026. Target: English-language searches by freelancers, contractors and small businesses. No paid keyword database or authenticated Search Console account was available. Search volume, keyword difficulty, Google position and expected traffic are **not measured** here. Priorities reflect product fit and observed search intent, not a claim of low competition.

## Keywords to target

| Priority | Keyword cluster | Existing destination | What the visitor needs |
| --- | --- | --- | --- |
| 1 | free invoice generator; invoice maker online; invoice generator PDF | `/` | An editor that works immediately and exports a PDF |
| 1 | freelance invoice generator; hourly invoice template; invoice for freelance work | `/freelance-invoice-generator.html` | Hours, rates, fixed-price items and an editable example |
| 1 | contractor invoice generator; labor and materials invoice; contractor invoice with deposit | `/contractor-invoice-generator.html` | Separate labor/materials, job reference and balance after a deposit |
| 1 | free receipt maker; cash payment receipt PDF; payment receipt generator | `/receipt-maker.html` | Record an actual payment and export the receipt |
| 1 | printable blank invoice PDF; blank invoice form to print | `/blank-invoice-pdf.html` | A blank form ready to print or fill in |
| 2 | invoice generator without signup; invoice maker without account | `/free-invoice-generator-no-sign-up.html` | Create a document without registration or email capture |
| 2 | free invoice generator without watermark; unbranded invoice PDF | `/free-invoice-generator-no-watermark.html` | Clear instructions for removing the footer before exporting |
| 2 | free quote maker; online estimate maker; job quote PDF | `/quote-maker.html` | Itemized costs, scope and proposal terms |
| 2 | freelance hourly rate calculator; salary to freelance rate | `/hourly-rate-calculator.html` | Estimate a billable rate from explicit assumptions |
| 2 | online bill maker; bill generator PDF | `/bill-maker.html` | Start the bill template and export it |
| 3 | invoice vs bill vs receipt | `/blog/invoice-vs-bill-vs-receipt.html` | Understand which document to use |
| 3 | browser invoice storage; invoice generator privacy; client-side invoicing | `/blog/client-side-invoicing-privacy.html` | Understand draft persistence, backups, tracking and sharing |

The homepage is the main invoice editor. Supporting pages should focus on their own task and link to that editor. The no-signup and no-watermark pages overlap with the homepage; monitor which URL Google shows for those queries before considering consolidation. No existing URLs were removed, redirected or excluded from indexing in this batch.

## What the search results showed

Current product pages commonly pair invoice generation with PDF export and no registration. Their task-specific pages explain hours, fixed project fees, labor/materials and deposits. This supports the keyword-to-task mapping above; it does not establish search demand or competitor traffic.

Examples reviewed:

- [MakeMeABill](https://makemeabill.com/) — immediate invoice editing and PDF export.
- [EasyInvoicePDF](https://easyinvoicepdf.com/) — browser-based generation without login.
- [Billwise freelance invoice generator](https://billwise.dev/freelance-invoice-generator) — hours, projects and browser drafts.
- [Invoice to PDF contractor generator](https://invoice-to-pdf.com/contractor-invoice-generator) — labor, materials and deposits.
- [Contractor Invoice Generator](https://contractorinvoicegenerator.com/) — job and contractor-specific fields.

Descriptions and invoice examples added to QuickBillFree were written for this project; competitor copy was not reused.

## Implemented locally

- Updated titles, descriptions and social metadata on ten pages around their specific tasks. No keyword-volume claims, keyword stuffing or additional near-duplicate landing pages were added.
- Added a concise how-to section and contextual tool links on the homepage.
- Added worked examples for freelance billing and contractor deposits, with illustrative prices explicitly labeled.
- Connected freelance and contractor creation buttons to their existing editor presets.
- Added a blank receipt preset and connected receipt buttons to it. It does not automatically mark an unverified payment as paid.
- Removed unsupported aggregate ratings from 27 HTML pages. No review evidence supporting those counts was present on those pages.
- Synchronized homepage FAQ structured data with its five visible questions, and added WebSite identity markup. This does not guarantee a rich result.
- Rewrote the browser-storage guide to distinguish local drafts from encryption, backups, external tracking and link sharing. Corrected unsupported claims about guaranteed privacy and compliance in that guide.
- Corrected receipt guidance and watermark-removal instructions on the edited pages.
- Updated sitemap modification dates for the 31 HTML pages changed in this batch.
- Fixed 16 unescaped ampersands that made the RSS feed invalid XML.

Guidance used: Google's [title-link recommendations](https://developers.google.com/search/docs/appearance/title-link), [snippet guidance](https://developers.google.com/search/docs/appearance/snippet), [people-first content guidance](https://developers.google.com/search/docs/fundamentals/creating-helpful-content), and [structured-data policies](https://developers.google.com/search/docs/appearance/structured-data/sd-policies). Google controls indexing and rankings; these changes do not guarantee the first position.

## Validation and publication status

`python3 scripts/check-seo.py` passed: all 80 sitemap resources exist, 79 HTML pages have the checked metadata and local targets, the RSS XML parses, and 77 JSON-LD blocks parse. The command generates `seo-work/validation.json`, which is ignored by Git. These are structural checks, not a Google Rich Results Test or a visual browser test.

`node --check js/invoice.js` passed. A Node VM check of the actual preset/loading code passed for the blank receipt, freelance and contractor templates, query cleanup, saved drafts and unknown-preset fallback. A browser interaction test was not performed.

**Publication update:** the earlier homepage, freelance, contractor and receipt-preset changes were subsequently confirmed on the live website. The downloadable-template and analytics changes described below were subsequently confirmed on the live website on November 17. The November 17 search-informed batch below remains local: GitHub dry-run publishing fails because CLI authentication is unavailable. No claim is made that Google has crawled either batch.

## Measure after deployment

Use [Search Console Performance and URL Inspection](https://developers.google.com/search/docs/monitor-debug/search-console-start) to confirm indexing and compare queries, landing pages, impressions, clicks and click-through rate over comparable periods. Check whether the right page is appearing for each task. Use the app's existing PDF-download events to distinguish visitors from people who complete a useful document. No traffic baseline, ranking gain or conversion improvement was available to report in this task.

Broader competitor-comparison pages and jurisdiction-specific tax/legal guides were not independently audited in this batch. They should be fact-checked before treating their claims as a source of authority.

## Downloadable templates and conversion improvements

The Excel, Google Sheets and Google Docs landing pages previously promised templates while routing their main buttons to the browser editor. They now link to two real downloads: an XLSX invoice workbook and an editable DOCX invoice. Both files contain no macros and no client data. They have no forced QuickBillFree branding in the printed invoice.

The workbook supports ten item rows, one subtotal-level tax rate, amount paid and balance due. Sample calculations and incomplete-input behavior were tested, then the inputs were restored to a blank template. The workbook was visually checked with Artifact Tool and printed through bundled LibreOffice to confirm one A4 page. The DOCX was rendered and visually checked on one page. Both download buttons were tested successfully in the local in-app browser. The document landing page was also checked at a 390-pixel viewport, with no horizontal overflow. Native Excel and native Google import were not tested. The pages explain the import steps and manual-total limitation of the DOCX rather than claiming native Google template links.

The template directory and homepage link to these resources. A new `invoice_template_download_click` event records the format of a clicked download link; it does not claim that the browser finished saving the file. PDF failures emit `invoice_pdf_fallback` instead of a successful lead. Print-dialog openings no longer generate a lead event. Successful PDF-generation events no longer send the invoice amount or a filename containing the client name. The missing-library fallback also restores the download button and temporary styles before opening Print.

## Prepared promotion copy

The following copy is prepared for use after the new template downloads are publicly available. It has not been posted or sent from a social or email account.

**Freelance demonstration:** “Billing hours and fixed-price work together? In QuickBillFree, 7.5 hours at 60 plus a project fee of 300 gives a subtotal of 750. Add your own details, check the tax and save a PDF without creating an account. Try the freelance template: https://quickbillfree.com/freelance-invoice-generator.html”

**Contractor demonstration:** “Keep labor, materials and deposits clear: 520 labor + 180 materials − 200 already paid leaves 500 due before tax. QuickBillFree has a contractor starter template you can edit and export as a PDF: https://quickbillfree.com/contractor-invoice-generator.html”

**Template resource pitch:** “QuickBillFree offers a free XLSX invoice workbook with editable line items, tax and deposit calculations, plus a DOCX invoice for Word or Google Docs import. Downloads do not require registration. The pages explain what calculates automatically and how to import the files. If these fit your freelance or small-business resources, the download hub is https://quickbillfree.com/invoice-templates.html.”

A new TechTools Launchpad listing was published and independently retrieved through its public API. Its receipt is kept with the existing campaign records. No additional traffic, search indexing or ranking gains have been measured.

## November 17: improvements selected from connected search reports

Both the QuickBillFree GA4 property and Search Console URL-prefix property are now connected through Windsor.ai. The whole-property search report showed opportunities on existing pages beyond the homepage. These analytics were used to prioritize the work; private analytics exports are not stored in the public site.

- Replaced the blank-PDF page's editor-mediated primary actions with direct, one-page A4 and US Letter PDF downloads. Both files are unbranded printable forms with six item rows, payment instructions, amount paid and balance due. They are not interactive fillable PDFs. Added an actual rendered preview, a worked deposit example, matching visible FAQ/schema and links to the existing Excel, DOCX and browser-editor alternatives.
- Replaced unsupported claims of testing and ranking ten competitors with a disclosed, sourced three-option comparison. Checked the other providers' public product pages on November 17; did not claim their full export workflows were tested. Synchronized the homepage, blog index and RSS references.
- Rewrote the invoice/bill/receipt guide to explain seller and buyer perspectives, seller-issued bills, deposit requests, partial-payment receipts and a complete worked example. Removed blanket claims about legal validity and tax deductions; connected readers directly to appropriate tools and files.
- Updated titles, descriptions, social metadata and structured data on the revised pages. Updated sitemap last-modified dates only for changed resources. Added PDF format support to the existing download-click event; clicks do not prove a completed save. Corrected the obsolete zero-tracking claim in package metadata.

Validation: all 80 sitemap resources resolve locally; metadata, canonical, local-link, RSS XML and 77 JSON-LD checks pass. Both PDFs were rendered and visually reviewed, then checked for one page and correct paper dimensions. Both primary PDF buttons completed browser downloads. All three revised pages fit a 390-pixel viewport without document-level horizontal overflow. Node VM checks confirmed PDF/XLSX/DOCX click tracking and that unavailable/throwing analytics cannot block downloads. The preview is a rendering of the actual A4 download.

Publication: this batch is local and has not been deployed by the assistant. `git push --dry-run` cannot authenticate to GitHub. Google indexing and ranking changes remain unmeasured. GA4 currently reports zero key events; changing its key-event configuration is separate from these source changes and was not performed.

Primary sources: [Invoice-Generator.com](https://invoice-generator.com/), [Zoho free generator](https://www.zoho.com/us/invoice/free-invoice-generator.html), [Zoho document comparison](https://www.zoho.com/billing/academy/invoicing-operations/difference-invoice-bill-receipt.html), [Zoho partial-payment receipt guidance](https://www.zoho.com/inventory/help/sales-orders/invoices.html), [Google people-first content guidance](https://developers.google.com/search/docs/fundamentals/creating-helpful-content).

## December 10: OpenSEO keyword research

The [OpenSEO Keyword Generator](https://openseo.so/keyword-generator) returned U.S. estimates for four seeds: invoice generator, invoice template, receipt maker, and blank invoice PDF. Volumes are estimated monthly Google searches. Difficulty is OpenSEO's 0–100 estimate. Close variants can share the same volume, so the rows should not be added together.

| OpenSEO keyword | U.S. monthly estimate | Difficulty | Target page |
| --- | ---: | ---: | --- |
| free invoice generator | 40,500 | 50 | `/` |
| invoice generator with logo | 12,100 | 60 | `/` |
| invoice template free | 33,100 | 40 | `/invoice-templates.html` |
| invoice template google docs | 9,900 | 0 | `/google-docs-invoice-template.html` |
| invoice template word | 9,900 | 15 | `/google-docs-invoice-template.html` |
| invoice format template excel | 4,400 | 17 | `/excel-invoice-template.html` |
| free receipt maker | 2,900 | 4 | `/receipt-maker.html` |
| free receipt maker pdf | 880 | 22 | `/receipt-maker.html` |
| blank invoice pdf | 480 | 34 | `/blank-invoice-pdf.html` |

QuickBillFree's last 28 days of Search Console data helped validate the page assignments. The homepage owns online invoice creation and mentions how to add a logo. The template directory helps visitors choose a format, while the individual pages provide the specific download or editor. Word and Google Docs use the same DOCX, so both are covered on one page. The receipt maker explains how to record a payment and export a PDF. The changes update six existing pages, their relevant metadata, and the template links. No new landing pages were created.

## December 10: focused homepage and VAT improvements

Used the explicitly requested `seo:seo` skill and its audit/on-page workflows. The SEO Optimizer `check_seo_page` tool returned an internal error on the initial homepage check and one retry. No plugin score or before/after score is available. Continued by reviewing the source and connected Search Console page/query reports for November 10–December 7. Private report exports were not added to the site.

Implemented:

- Homepage: removed unsupported no-tracking, complete-isolation, universal payment-term and late-charge claims. Explained local drafts and optional footer removal consistently with the implemented product, and added contextual privacy/storage links. Added accessible names to fourteen static editor fields and promoted the FAQ section title to H2. Homepage title and description were kept stable.
- VAT calculator: clarified its add/remove workflow and editor handoff. New title is 47 characters, meta description 143. Added visible labels for amount, currency and rate, a named calculation-mode group, a worked-examples table, descriptive template links and a dated primary source for UK VAT rates. Replaced the unsourced international rate table; percentage shortcuts no longer imply jurisdictional eligibility. Replaced four mismatched structured FAQ answers with five questions and answers also shown on the page. Clarified that opening the editor passes calculated values in the URL and that the site uses analytics and advertising. The calculator arithmetic was not changed.
- Sitemap: refreshed the VAT page's last-modified date to December 10 for its substantive changes. The homepage already carried December 10.

Validation: `scripts/check-seo.py` passes for 86 sitemap HTML pages, one RSS XML file, 81 parseable JSON-LD blocks, local targets, canonical/noindex checks and crawl paths from the homepage. A separate check confirmed all five VAT FAQ questions and answers are visible and the fourteen edited homepage fields have accessible names without duplicate attributes. Browser checks confirmed 100 net + 20% = 120 gross, 120 gross / 1.20 = 100 net, and 100 gross / 1.20 = 83.33 net with 16.67 VAT. The invoice handoff link carried the expected net/rate/currency, changing currency preserved the selected rate, and the VAT page fit a 390-pixel viewport without document overflow.

Publication: local changes only. CLI push dry run failed because credentials are unavailable. The connected GitHub integration could read the repository, but denied creation of `codex/seo-vat-homepage-december` with HTTP 403 “Resource not accessible by integration.” No branch or PR was created and no remote changes were published.

Source checked: https://www.gov.uk/vat-rates . The source supports the UK rate categories; it is not evidence of automatic invoice compliance or future rankings.

## December 10 keyword research: prioritized existing-page map

Audience: English-speaking freelancers, contractors and small businesses; worldwide English intent, without a country-specific keyword-volume database. Research used connected Search Console query/page reports for November 10–December 7, 2026, and current search-result examples. Search Console impressions are appearances of this site, not market-wide monthly search volume. No keyword difficulty scores or traffic forecasts were measured. Priorities are editorial judgments based on product fit, existing visibility and readiness; they do not mean low competition.

### Seed topics

PDF invoice creation; receipts for actual payments; printable blank invoices; freelance hourly/project billing; pro forma offers; invoice/bill/receipt definitions. Secondary seeds: Excel/Google Docs templates, agreed deposits and payment terms.

O = observed in the selected Search Console reports. S = suggested expansion requiring further validation; not a measured query opportunity. Each cluster has one existing target URL. Similar wording belongs on that page rather than additional near-duplicate landing pages.

### High priority: PDF invoice creation

Intent: transactional/tool use. Target: `/`.

| Keyword | Type / evidence | Reason |
| --- | --- | --- |
| free online pdf invoice generator | Long tail / O | Existing visibility and an exact match to the editor's output |
| create online invoice | Long tail / O | Clear immediate document-creation intent |
| pdf invoice generator | Head / O | Same editor and output; group with the PDF phrase |
| invoice generator no signup | Long tail / S | Fits the no-account workflow; a modifier rather than a reason to create another page |
| how do I create an invoice online without an account | Question / S | Explain the editor steps in the existing how-to/FAQ |

Primary target: free online PDF invoice generator. Keep broad free-invoice wording as supporting language; do not claim the broader term will rank quickly. The homepage overlaps existing no-signup/no-watermark pages; do not assign the same primary keyword to each.

### High priority: receipt creation

Intent: transactional/tool use. Target: `/receipt-maker.html`.

| Keyword | Type / evidence | Reason |
| --- | --- | --- |
| free receipt maker | Head / O | Existing impressions and direct product fit |
| receipt maker free | Head / O | Same intent; use natural wording, not repetitive exact-match text |
| create a receipt | Long tail / O | Action-oriented search |
| online receipt maker | Long tail / O | Matches the browser-based workflow |
| receipt PDF without signup | Long tail / S | Precise format and access expectation |
| how do I make a receipt for a payment received | Question / S | Supports legitimate payment-recording guidance |

Primary target: free receipt maker. The page must distinguish recording confirmed payments from collecting or verifying them. Do not target exact-store receipt replicas, fake receipts or thermal-print formats the product does not provide.

### High priority: printable blank invoice

Intent: transactional/download. Target: `/blank-invoice-pdf.html`.

| Keyword | Type / evidence | Reason |
| --- | --- | --- |
| blank invoice pdf | Long tail / O | A direct match to the live downloadable files |
| blank invoice template pdf | Long tail / O | Same printable-file task |
| free printable invoice templates | Long tail / O | Existing visibility and downloadable output |
| blank invoice PDF A4 | Long tail / S | Supported paper size; useful precision |
| blank invoice PDF US Letter | Long tail / S | Supported paper size; useful precision |
| can I print a blank invoice and fill it in by hand | Question / S | The exact use case for the static PDFs |

Primary target: blank invoice PDF. Keep PDF-download intent separate from an online invoice editor. Do not describe these files as interactive fillable PDFs.

### Medium priority: freelance invoice editor

Intent: transactional/tool use. Target: `/freelance-invoice-generator.html`.

| Keyword | Type / evidence | Reason |
| --- | --- | --- |
| freelance invoice generator | Long tail / O | Direct audience and product match, with existing but weaker visibility |
| freelance invoice maker | Long tail / O | Same task, alternate wording |
| hourly freelance invoice generator | Long tail / S | Product-specific hours/rate workflow |
| freelance invoice with deposit | Long tail / S | Supported amount-paid/balance workflow |
| invoice for hourly and fixed-price work | Long tail / S | Distinctive, useful example the editor supports |

Primary target: freelance invoice generator. Keep informational `how to make an invoice for freelance work` on `/blog/how-to-create-freelance-invoice.html`, linking to this editor page. File-template searches are mixed with Word/Excel/Google Docs/PDF results, so offer real downloads or link clearly to the appropriate format pages rather than treating every template query as an editor query.

### Medium priority: pro forma document creation

Intent: transactional/tool use. Target: `/proforma-invoice-generator.html`.

| Keyword | Type / evidence | Reason |
| --- | --- | --- |
| proforma invoice generator | Long tail / O | Direct intended product-page topic; limited exact-query evidence |
| free invoice proforma generator | Long tail / O | Observed variant, but use natural English in page copy |
| free proforma invoice PDF | Long tail / S | Clear expected output |
| pro forma invoice maker | Long tail / S | Common spelling variation, same page |
| what's the best free proforma invoice generator for exporters? | Question / O | Repeated appearances in this sample; not proof of durable page-one rankings |

Primary target: proforma invoice generator. Readiness check before promotion: the current page's main CTA opens the default editor rather than an explicit pro forma preset. Verify the exported document heading and workflow. Remove unsupported customs-compliance claims before strengthening export-related targeting. `Customs invoice generator` appearing against this URL is a possible intent mismatch, not a keyword to adopt automatically.

### Medium priority: invoice/bill/receipt definitions

Intent: informational. Target: `/blog/invoice-vs-bill-vs-receipt.html`.

| Keyword | Type / evidence | Reason |
| --- | --- | --- |
| invoice vs bill vs receipt | Long tail / O | Exact guide topic |
| bill vs receipt | Head / O | Existing visibility closer to the first results than many broad tool terms |
| bill vs invoice vs receipt | Long tail / O | Same three-document comparison |
| bill vs invoice | Head / O | Related definition within the guide |
| can a receipt show a partial payment | Question / S | A useful distinction already explained in the revised guide |

Primary target: invoice vs bill vs receipt. Give a direct answer and a clear path to the appropriate tool; informational traffic is not automatically invoice-generation demand. Keep `billing statement vs invoice` and Net 30 definitions on their existing separate guides because they answer different questions.

### Later candidates and exclusions

- `/google-docs-invoice-template.html`: invoice template Google Docs, Google Docs invoice template, free Google Docs invoice template. Existing evidence is weaker; keep import instructions accurate because the download is a DOCX rather than a native Google template link.
- `/excel-invoice-template.html`: Excel invoice template, invoice template with deposit Excel, invoice workbook with amount paid and balance due. These are product-fit suggestions; no demand claim is made for the deposit variants.
- `/blog/net-30-payment-terms-meaning.html`: invoice terms Net 30, invoice Net 30 days, Net 30 meaning. Observed informational phrases; do not duplicate this guide under a new URL.
- Exclude malformed phrases such as `100?ree invoice maker`, historical rate queries such as `freelance graphic design rates 2018`, arbitrary arithmetic and other brands' navigational searches from the immediate campaign.

### Result examples used to check intent

These are examples from current research, not a measured Google top-ten census or proof of competitor traffic:

- https://easyinvoicepdf.com/en/about — online editor/PDF/no-account workflow.
- https://www.ashdocs.com/tools/receipt-maker — payment receipt editor/PDF workflow.
- https://www.toolmellow.com/proforma-invoice-generator/ — pro forma document creation.
- https://www.freshbooks.com/invoice-templates/freelancers — file-template intent across formats.
- https://www.smartsheet.com/content/simple-invoice-template — downloadable freelance and contractor templates.
- https://stripe.com/resources/more/how-to-make-a-billing-statement-a-guide-for-businesses — informational comparison intent.

### Execution order

Start with the PDF-generator and receipt-maker clusters, then printable downloads. Use the freelance tutorial to introduce the existing freelance editor. Check the pro forma flow before promoting that cluster. Measure query/page appearances, clicks and users triggering the actual `download_invoice_pdf` event; keep template-link clicks separate. Priorities can be revised after a comparable reporting period, without promising ranking or traffic gains.
