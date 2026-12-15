# Evidence sources (observed 2026-12-04)
Primary source listings: [ARIT](https://arit.rmutl.ac.th/page/how-to), [HESK](https://help.rmutl.ac.th/knowledgebase.php). Category URLs: https://help.rmutl.ac.th/knowledgebase.php?category=4, =5, =6, =7 (append `?category=` to base). Exact article URLs in inventory. ARIT exact target only recorded when observed; no synthetic URLs.
PDF sample: A031, A036, A043 (exact URLs in inventory). Cover screenshot successful A036/A043; A031 failed, text excerpt available. No source bytes in kit. Inaccessible target does not mean broken link. No Word original or full media verification.

Technical references consulted:
- https://vitepress.dev/guide/i18n — root locale and alternate locale
- https://vitepress.dev/guide/frontmatter — YAML metadata
- https://vitepress.dev/reference/default-theme-search — local MiniSearch
- https://vercel.com/docs/git — preview and deployment behavior
- https://vercel.com/docs/deployment-protection — protection scope
- https://vercel.com/docs/plans/hobby — plan eligibility concern
- https://vercel.com/docs/domains/working-with-domains/deploying-and-redirecting — domain linkage
- https://developers.google.com/analytics/devguides/collection/ga4/single-page-applications — navigation measurement
- https://support.google.com/analytics/answer/6004245 — PII and privacy

Source names summarized as inventory labels; not a reproduction of manuals. Owner-authorized local acquisition and hash required in WP05.

## System architecture snapshot (2026-12-15)

The [offline HTML](../diagrams/rmutl-docs-system-architecture.html) and its [2744 × 1566 Chromium export](../diagrams/rmutl-docs-system-architecture.png) describe implementation at `113e540`. Chromium rendered the HTML offline with its embedded icons and fonts. The [README architecture section](../README.md#สถาปัตยกรรมระบบ-stack-diagram) links to both formats. The [RTM](../validation/rtm.csv) uses the requirement IDs below.

| Diagram element | Requirement IDs | Evidence |
| --- | --- | --- |
| Static frontend and local search | DOCS-R04, DOCS-R08 | [Pinned VitePress, Vue and Vite](../package.json), [Thai and English routes and local search](../docs/.vitepress/config.ts) |
| Publication gate, static files and audit | DOCS-R02, DOCS-R10, DOCS-R19, DOCS-R24 | [Approval policy](../adr/ADR-010.md), [publication rules](../scripts/publication.ts), [generated routes and indexes](../scripts/stage.ts), [artifact allowlist and bundle hashes](../scripts/audit.ts) |
| Local preview, CI and configured hosting | DOCS-R17, DOCS-R18, DOCS-R27, DOCS-R28 | [Loopback static preview](../scripts/site.ts), [GitHub Actions](../.github/workflows/verify.yml), [Vercel build configuration](../vercel.json), [canonical domain](../scripts/catalog.ts). Production reachability and hosted preview protection remain unverified. |
| Browser telemetry | DOCS-R14, DOCS-R26 | [Build-time analytics flag](../docs/.vitepress/config.ts), [consent and page views](../docs/.vitepress/theme/analytics.ts), [analytics tests](../tests/unit/analytics.test.ts) |

The architecture serves public pages without reader accounts or a database. The RMUTL Account guides cover a separate university service and entered the static build from existing inventory IDs H005, H006, H016 and H008. [Architecture](../ARCHITECTURE.md) · [Content inventory](../inventory/content-inventory.csv)

## README project overview

On 2026-12-15, `node scripts/site.ts validate` accepted eight public article files in the working tree. They are the Thai and English versions of DOCS-ACC-HT-001 through DOCS-ACC-HT-004, mapped to H005, H006, H016 and H008 respectively. The local build and audit verified 137 output files for those articles and the site. This run provides local evidence for DOCS-R02, DOCS-R08 and DOCS-R24. [Approved articles](../content/approved/articles/) · [Source evidence](source-evidence.csv) · [RTM](../validation/rtm.csv)

The [README](../README.md) summarizes the project scope and local workflow using the [charter](../design/01-charter-brd.md), [installation guide](../guides/installation.md), and [developer guide](../guides/development.md).
