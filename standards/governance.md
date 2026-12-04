# Content governance / role matrix
A=accountable, R=responsible, C=consulted. Role assignment pending.

| Activity | Author | KM | Owner | Security/DPO | Publisher/Platform |
|---|---|---|---|---|---|
| Inventory/classify | R | A | C | C | C |
| Draft and convert | R | A | C | C | C |
| Verify current process and rights | C | R | A | C | C |
| Privacy and security review | C | R | C | A | C |
| Translate | R | A | C | C | C |
| Approve public release | C | R | A | C | R |
| Build and deploy | C | C | C | C | A/R |
| Monitor and rollback | C | R | C | C | A/R |

No self-approval. Author opens PR only after offline review; designated owner signs exact content/asset digest; independent reviewer validates. Security/DPO review required for personal information, identity, certificates, VPN and analytics. Publisher checks all gates and signed release authorization; emergency retract first, correct, reapprove. Record corrections in correction register; preserve old source under access control, not published history. Request feedback via Help Desk or anonymous fixed enum; no public private GitHub edit link.

Content rights review: creator/owner, copyright/license, consent for screenshots, external links/branding, distribution scope, validity and expiration. Approval status evidence must remain internal. Maintain record of reviewers, version, commit/hash, dates, decisions. ISO/IEC 29110 evidence: requirements/design/baseline/verification/change records; ISO/IEC 27001:2022 alignment topics access, information classification, supplier, change, backup, privacy. Mapping is proposed not certification claim.
