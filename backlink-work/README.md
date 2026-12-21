# QuickBillFree backlink campaign — 15 November 2026

## Completed submissions

| Directory | Submission page | Server result | Placement status |
| --- | --- | --- | --- |
| CareerFlora | https://careerflora.com/open-source-tools | HTTP 201 accepted earlier; November 17 public HTML includes the QuickBillFree tool card and structured data | Published in fetched HTML; browser visit encountered a browser-check page |
| LaunchPedia | https://launchpedia.co/submit/ | HTTP 200, `success: true`; “Your submission was successful.” | Submitted; public placement unverified |
| Lorik Roo | https://lorikroo.com/ | HTTP 200, `ok: true` | Pending editorial approval |
| Totally Free Tools | https://totallyfreetools.com/submit | HTTP 201, submission **603**, `status: pending` | Pending editorial approval |
| FreeNoSignup | https://freenosignup.com/submit/ | Google Forms confirmation: “আপনার প্রতিক্রিয়া রেকর্ড করা হয়েছে৷” (Your response has been recorded.) | Submitted; public placement unverified |
| TechTools Launchpad | https://techtools.cz/tools/launchpad/?tool=10440 | HTTP 201; public listing **10440** retrieved successfully afterward through its public API | Published directory listing; search indexing unverified |
| PostLaunchKit | https://postlaunchkit.com/directory/quickbillfree/ | HTTP 200, status reference `bb301087`; reviewed 17 Nov 2026 | Approved and live; published directory listing with outbound link button |
| Startup Collections | https://startupcollections.com/submit-product/ | HTTP 403 | Failed; no accepted submission |

Raw receipts are saved in [submissions.json](submissions.json). Six submissions were accepted: five await public placement verification, and TechTools Launchpad has a publicly retrievable listing. A published listing does not establish Google indexing, ranking value or referral traffic. No payment was made and no account was created. The public business contact already present in the repository was used for submissions requiring contact details. Earlier accepted applications were not resubmitted.

A limited live-site accessibility check and additional route findings are saved in [traffic-check.md](traffic-check.md). Search Console and Analytics metrics were unavailable, so no cause of low traffic or traffic improvement is asserted.

## Existing-link verification

- 284 unique URLs extracted from the historical report.
- HTML anchors to QuickBillFree observed on 103 pages across four domains: 76 Telegraph pages, 25 Rentry pages, one GitHub repository and one Netcraft diagnostic page.
- Netcraft returned a `noindex, nofollow` robots directive.
- 80 archive-search URLs do not prove that a snapshot exists.
- 50 responses contained no observed backlink; 38 returned HTTP errors; 12 requests failed; one returned a non-HTML response.
- Blocked, failed and non-HTML responses remain unverified. A missing backlink in fetched HTML is not proof that a rendered page could never contain one.
- These observations do not establish search indexing, ranking value, independent editorial approval or domain authority.

Recheck from the repository root using the path to the privately archived Markdown report:

```sh
python3 scripts/audit-backlinks.py /path/to/private/backlinks-report.md
```

The script generates `backlink-work/audit.md` and `backlink-work/audit.json` with each URL, observed target links, `rel` attributes, response status and robots metadata. Git ignores both reports. The command audits the listed pages without publishing or submitting anything.

## Other routes checked

| Route | Finding / next dependency |
| --- | --- |
| Fr. Tools | Its contact page JavaScript prevents submission and displays success after a timer; no network submission is implemented in that handler. Do not treat that as a sent message. Direct email is an alternative, but no email-sending connection is available. |
| AllToolsDirectory | Submission redirects to sign-in. |
| Launching Next | HTTP 403 on the submission page. |
| Startup Stash | HTTP 403 on the submission page. |
| Joinly | Submission requires agreement to terms and a thumbnail; no submission made. |
| Phyco | HTTP 403 on the submission page. |
| SoMuch | HTTP 403 on the submission page. |
| NoUploadTools | Submission-page request timed out. |
| Gampangin / alatbantu.online | Submission-page request timed out. |
| Bluebird | HTTP 403 on the submission page. |
| Ignlab Launch | Submission code requires an anti-bot math challenge; no attempt to solve or bypass it. |
| Tool Commons | Requires no ads/tracking and an OSI-approved license. Current advertising/analytics and missing root LICENSE make this a poor fit. |
| Awesome Invoicing | Relevant free-generator category; submission requires a GitHub contribution and authenticated access. |

GitHub push access was checked with a dry run and failed because no username/credential was available. Chrome computer access was denied. No repository changes were pushed, and no authenticated social posting was performed.

## Prepared material

[listing-copy.json](listing-copy.json) contains reusable, factual listing descriptions. The tool is not presented as an AI product, legally certified billing software, or a tracking-free website. The repository declares MIT in its README but lacks a root LICENSE file; no license file has been invented or added on the owner's behalf.

Prefer relevant reviewed listings and useful contributions. Google identifies links created primarily to manipulate ranking, including automated link creation and low-quality directory links, as link spam: https://developers.google.com/search/docs/essentials/spam-policies#link-spam

## Follow-through

TechTools Launchpad listing 10440 was verified using `GET https://techtools.cz/launchpad-api/tools/10440` after publication. The public API returns QuickBillFree's website and description. A crawlable HTML backlink and Google indexing have not been verified. The other five accepted submissions remain pending public placement verification. Their receipts are retained to avoid duplicate applications.

QuestStack's availability check returned HTTP 403 during the latest batch; no listing or paid extra was submitted there. No votes, reviews or usage figures were fabricated.

## November 17 follow-through

- CareerFlora's public HTML now contains QuickBillFree's product card, official website URL and description. This upgrades its earlier pending status; a browser visit encountered a browser-check interstitial. No Google indexing or referral traffic is established.
- Submitted QuickBillFree to PostLaunchKit as an authorized agent in Finance and money / Web / Free. On 17 Nov 2026, PostLaunchKit marked the submission as “Approved and live.” The live listing page is published at https://postlaunchkit.com/directory/quickbillfree/ with product metadata, schema.org markup, and a direct outbound button to https://quickbillfree.com/ (with `rel="ugc nofollow noopener noreferrer"`). This upgrades its status from pending review to published.
- No QuickBillFree text was observed in the fetched homepages of Lorik Roo, FreeNoSignup or Totally Free Tools. That limited check does not prove rejection or absence elsewhere. Existing applications were not duplicated.
- Verified the new A4 PDF download is live (HTTP 200 and valid PDF header).

The campaign now has seven accepted submissions overall: CareerFlora has a public HTML entry, TechTools has a publicly retrievable API listing, PostLaunchKit has a verified live directory page, and four submissions await public placement verification. These are distribution placements/applications, not measured new users or guaranteed ranking gains.

## December 10 OpenSEO backlink check

The [OpenSEO Backlink Checker](https://openseo.so/backlink-checker) reported these DataForSEO figures. The free checker shows up to 15 sample links, one per referring domain. The November check above inspected a list of known campaign URLs, so its totals describe a different set of pages.

| Domain | DataForSEO rank | Backlinks | Referring domains | Broken backlinks |
| --- | ---: | ---: | ---: | ---: |
| quickbillfree.com | 4/100 | 18 | 11 | 0 |
| invoice-generator.com | 44/100 | 3,038 | 1,240 | 8 |

- Confirmed live HTML links from the [DEV build article](https://dev.to/tousif777/why-i-built-a-100-client-side-pdf-invoice-generator-zero-backend-zero-signup-519b), [PostLaunchKit](https://postlaunchkit.com/directory/quickbillfree/), [One’s Vibe](https://onesvibe.app/projects/quickbillfree), and [Safety’s npm package page](https://getsafety.com/packages/npm/quickbill-invoice). The DEV article links to the homepage, blank PDF, VAT calculator, and no-signup comparison. The two directory links are marked nofollow.
- OpenSEO reported a QuickBillFree link in the Awesome Vibe-Coded Apps repository. The current GitHub page returned HTTP 200, but its fetched HTML contained no QuickBillFree link. One’s Vibe still links directly to the site, so the GitHub listing is a possible refresh rather than a confirmed restoration.
- The sample included domain-list pages and pages advertising private blog network links. The outreach drafts focus on resource pages that already help readers choose an invoicing tool.

| Priority | Source | Evidence and matching resource |
| --- | --- | --- |
| 1 | [Awesome Freelance Tools](https://github.com/kleogeos/awesome-freelance-tools/blob/main/CONTRIBUTING.md) | Its maintainer invites pull requests for free freelance tools with maker disclosure. Suggest the freelance invoice editor in **Invoicing & Payments**. |
| 2 | [WP Engine web design invoice guide](https://wpengine.com/blog/web-design-invoice-how-to/) | The live guide links to Invoice Generator. Offer an editable graphic design invoice example with hours, fixed fees, and deposits. |
| 3 | [DEV invoice and quote guide](https://dev.to/chen_stone_e708819da6178a/free-invoice-estimate-and-quote-generators-no-signup-3dmp) | The guide names Invoice Generator and explains document types. Offer the no-signup quote editor as an example readers can try. |

The three proposed QuickBillFree destination pages returned HTTP 200 when checked. The [original outreach copy](../marketing/partner-outreach.md#december-10-drafts) is saved for reference.

### December 10 outreach sent

| Recipient | Submission | Status |
| --- | --- | --- |
| Awesome Freelance Tools | [QuickBillFree listing pull request #29](https://github.com/kleogeos/awesome-freelance-tools/pull/29) | Open for maintainer review. |
| WP Engine | Email sent to its published general contact with a request to forward it to the team that maintains the web design invoice guide. | Gmail confirmed sent. |
| Chen Stone | Email sent to the published BillToPDF contact listed on the site linked from Chen’s DEV profile. | Gmail confirmed sent. |

Placement decisions are pending.

## December 22 follow-up

- Launching Next returned HTTP 403 to the submission page on 15 Nov 2026, but the form loaded and accepted a submission on 22 Dec 2026. Reference **209252**; the confirmation page states “In Queue (Estimated Wait: 4 Months)”. No fast-track payment or account was made. Publication, link type and indexing are not yet verifiable.
- Updated [Awesome Invoicing pull request #38](https://github.com/causa-prima-ai/awesome-invoicing/pull/38) (opened 30 Nov 2026) with the missing comparison-matrix row. The PR remains open for maintainer review.
- Pitchwall advertises a free launch plan with a dofollow link but redirects to an account login before the form, so no submission was made.
- Rechecked the four pending directory domains (Lorik Roo, Totally Free Tools, LaunchPedia, FreeNoSignup) by fetching their homepages: none contained QuickBillFree text. This is a limited check and does not establish rejection or absence elsewhere.
- The Launching Next submission used the public business contact already recorded in [listing-copy.json](listing-copy.json), selected “A side project” and “$0” marketing budget as the closest available answers, and left the newsletter opt-in unchecked.
