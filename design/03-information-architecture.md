# Information Architecture & site map
Thai root / and English /en/; slug ASCII lower kebab case, no version in canonical route; doc_id stable per semantic document, language composite unique. Redirect aliases maintained separately, no chains; only owner-authorized redirects on legacy systems.

| Code | Path | Scope |
|---|---|---|
| ACC | /account/ | Account, identity, MFA (separate provider scopes) |
| NET | /network/ | Wi-Fi, LAN, VPN, eduroam, IoT |
| COL | /collaboration/ | Email, Microsoft 365, Forms |
| SYS | /systems/ | RMUTL applications, Web CMS |
| DSG | /digital-signature/ | Signing, validation, certificates |
| SW | /software/ | Software and licenses |
| ERP | /erp/ | ERP finance and assets |
| SEC | /security/ | Security awareness, updates |
| LRN | /learning/ | Digital literacy, education |
| COM | /communication/ | IP phone, LINE OA, phonebook |
| DEV | /developer/ | Approved public developer docs |
| SUP | /support/ | FAQ, help, escalation |

Information Systems (`/systems/`) groups articles by system, starting with e-Profile (`/systems/e-profile/`). Each subcategory has Thai and English listing routes and an optional `subcategory` metadata field on articles. Article URLs stay stable; the sidebar, breadcrumbs and sitemap link to the subcategory overview.

Homepage search-first, category index, curated popular only once analytics verified, last reviewed list; sidebar generated from approved metadata. Article: breadcrumb, title, prerequisites, step headings, alt-text illustrations, expected results, troubleshooting, support, metadata, feedback. Search indexes only approved pages; empty category excluded or clearly labeled forthcoming. Archive not indexed by default and never publish historical unsafe steps as current.
