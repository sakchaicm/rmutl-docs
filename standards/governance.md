# Content governance / role matrix
A=accountable, R=responsible, C=consulted. Role assignment pending.

| Activity | Author | KM | Owner | Security/DPO | Publisher/Platform |
|---|---|---|---|---|---|
| Inventory/classify | R | A | C | C | C |
| Draft and convert | R | A | C | C | C |
| Verify current process and rights | C | R | A | C | C |
| Privacy and security review | C | R | C | A | C |
| Translate | R | A | C | C | C |
| Approve public release | C | C | C | C | A/R |
| Build and deploy | C | C | C | C | A/R |
| Monitor and rollback | C | R | C | C | A/R |

Developer approval (ADR-010): the developer reviews the content, sets status approved and deploys once `pnpm verify` passes. No owner signature, digest manifest or separate release authorization is required. Owner, KM and Security/DPO consultation is optional and advisory. Emergency retract first, correct, redeploy. Record corrections in correction register; preserve old source under access control, not published history. Request feedback via Help Desk or anonymous fixed enum; no public private GitHub edit link.

Content rights review: creator/owner, copyright/license, consent for screenshots, external links/branding, distribution scope, validity and expiration. Approval status evidence must remain internal. Maintain record of reviewers, version, commit/hash, dates, decisions. ISO/IEC 29110 evidence: requirements/design/baseline/verification/change records; ISO/IEC 27001:2022 alignment topics access, information classification, supplier, change, backup, privacy. Mapping is proposed not certification claim.
