# SRS v1.0 (proposed)

ทุก requirement รอการตรวจรับโดยผู้มีอำนาจ MUST ใช้กับ phase ที่ระบุ ยกเว้น future
ผล runtime ระดับ WP02 สำหรับ DOCS-R02 และ DOCS-R24 อยู่ใน `validation/rtm.csv` และ `validation/acceptance.csv`
BR mappings อยู่ใน Charter

| ID | Type | Requirement | Acceptance | WP |
|---|---|---|---|---|
| DOCS-R01 | FR | Homepage and 12 service categories | homepage/category routes render and navigation usable | WP03 |
| DOCS-R02 | FR | Markdown with typed metadata | valid fixture builds and invalid rejected | WP02 |
| DOCS-R03 | FR | Article TOC breadcrumbs previous next related | article keyboard navigation and links tested | WP03 |
| DOCS-R04 | FR | Search Thai and English | ≥90% top-5 on frozen 30-query suite | WP06 |
| DOCS-R05 | FR | Approved media/download/video | approved assets accessible; restricted assets absent | WP05 |
| DOCS-R06 | FR | Source inventory and provenance | each migrated doc links source ID and review evidence | WP05 |
| DOCS-R07 | FR | Duplicate and legacy decision | each candidate has approved decision before publishing | WP05 |
| DOCS-R08 | FR | Thai root and English /en/ | same doc_id paired; missing translation clear fallback | WP06 |
| DOCS-R09 | FR | Responsive clean UI light/dark | 320/768/1440 viewport no horizontal overflow except code | WP03 |
| DOCS-R10 | FR | Developer PR workflow | draft or restricted content cannot release; PR passes checks (ADR-010) | WP04 |
| DOCS-R11 | FR | Status/review/date/version | valid approved metadata displays verified review date | WP04 |
| DOCS-R12 | FR | Review reminders and archival | due list produced; retired path mapped or 410 policy | WP04 |
| DOCS-R13 | FR | Report issue and feedback | support link and anonymous enum feedback only | WP07 |
| DOCS-R14 | FR | GA4 page_view | initial + each route exactly once when opted in | WP07 |
| DOCS-R15 | FR | GA4 content events | allowlisted events/parameters only; no raw query | WP07 |
| DOCS-R16 | FR | Looker Studio report | restricted dashboard; actual data only | WP07 |
| DOCS-R17 | FR | Static CI build and deployment | approved commit reproducible from frozen lockfile | WP08 |
| DOCS-R18 | FR | Domain HTTPS and canonical | assigned DNS record, valid cert, redirect, canonical | WP08 |
| DOCS-R19 | FR | Stable links and knowledge index | only public approved ID/URL/version/language | WP09 |
| DOCS-R20 | FR | Help Desk and ONE RMUTL links | no action against ticket system; approved URLs work | WP09 |
| DOCS-R21 | NFR | Accessibility WCAG 2.2 AA target | axe + manual keyboard, focus and screenreader review | WP09 |
| DOCS-R22 | NFR | Performance CWV targets | LCP≤2.5s INP≤200ms CLS≤0.1 p75; field data later | WP09 |
| DOCS-R23 | NFR | Internal links zero broken | build/link audit zero failures | WP09 |
| DOCS-R24 | NFR | Fail closed public build | draft/restricted/sensitive fixture absent in HTML/assets/index/map | WP02 |
| DOCS-R25 | NFR | Content privacy | redacted test screenshots; no personal data, QR secrets, tokens | WP05 |
| DOCS-R26 | NFR | Consent and no PII | denied/no consent no GA requests; strip query/referrer | WP07 |
| DOCS-R27 | NFR | Preview isolated and protected | unauthorized request denied; no GA real property | WP08 |
| DOCS-R28 | NFR | Supply chain integrity | locked dependency, action SHA pin, audit and secret scan | WP08 |
| DOCS-R29 | NFR | Recovery and portability | restore known approved build on local NGINX; rollback exercise | WP09 |
| DOCS-R30 | NFR | Availability target 99.9% | monitor externally after release; not guaranteed by design | WP10 |
| DOCS-R31 | NFR | Metadata completeness | 100% approved docs valid with evidence reference | WP04 |
| DOCS-R32 | NFR | No private data in future AI | retrieval authorization test before any internal integration | FUTURE |
