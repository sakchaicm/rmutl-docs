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

## RMUTL Account support contacts

ตรวจเมื่อ 15 ธันวาคม 2569 หน้า RMUTL Account ระบุสำนักวิทยบริการและเทคโนโลยีสารสนเทศเป็นช่องทางช่วยเหลือผู้ใช้ระบบ พร้อมเบอร์ 053-921444 ต่อ 1581 หน้า RMUTL Help Desk มีช่องแจ้งปัญหาและติดตามคำร้อง [หน้าระบบ RMUTL Account](https://account.rmutl.ac.th/) · [RMUTL Help Desk](https://help.rmutl.ac.th/)

ใช้ข้อมูลนี้ในหัวข้อช่องทางติดต่อของ DOCS-ACC-HT-001 ถึง DOCS-ACC-HT-004 ทั้งสองภาษา เวอร์ชัน 1.0.1 โดยอ้างรายการต้นทางเดิม H005, H006, H016 และ H008 ตามลำดับ หลักฐานครอบคลุมช่องทาง Help Desk สำหรับคู่มือชุดนี้ใน DOCS-R20 [ทะเบียนเนื้อหา](../inventory/content-inventory.csv) · [RTM](../validation/rtm.csv)

ตรวจผล build ในเครื่องแล้ว ทั้ง 8 หน้าแสดงหน่วยงาน เบอร์โทรพร้อมเลขต่อ และลิงก์ Help Desk ครบ `pnpm content:audit` ตรวจไฟล์ผลลัพธ์ผ่าน 149 ไฟล์

### Contact revision 1.0.2

ปรับคู่มือ DOCS-ACC-HT-001 ถึง DOCS-ACC-HT-004 ทั้งสองภาษาในวันที่ 15 ธันวาคม 2569 ตามข้อมูลติดต่อที่ผู้ใช้ระบุ ได้แก่ งานพัฒนาระบบสารสนเทศ สำนักวิทยบริการและเทคโนโลยีสารสนเทศ และ 053-921444 ต่อ 1582, 1579 โดยใช้ลิงก์ Help Desk และรหัสต้นทาง H005, H006, H016 และ H008 ตามเดิม [ทะเบียนเนื้อหา](../inventory/content-inventory.csv)

ตรวจ HTML ที่ build แล้วครบ 8 หน้า พบชื่องาน เบอร์ต่อ และลิงก์ Help Desk ตามที่ระบุ `pnpm content:audit` ผ่าน 149 ไฟล์

## RMUTL Account registration images

วันที่ 15 ธันวาคม 2569 ตรวจภาพ PNG ที่ฝังในต้นทาง H005 จำนวน 6 ภาพตามขั้นตอน 1–6 ภาพใช้ข้อมูลตัวอย่าง หมายเลขประจำตัวกับเบอร์โทรแสดงเป็น X ช่อง OTP กรอกตัวอย่างไม่ครบหกหลัก และช่องรหัสผ่านแสดงสัญลักษณ์ปิดบัง เข้ารหัสภาพเป็น WebP โดยคงขนาดพิกเซลเดิมและตัด EXIF/XMP ออก [ต้นทาง H005](https://help.rmutl.ac.th/knowledgebase.php?article=5)

คู่มือ DOCS-ACC-HT-001 ฉบับไทยเวอร์ชัน 1.0.3 ใช้ภาพ `register-rmutl-account-step-01.webp` ถึง `register-rmutl-account-step-06.webp` ฉบับอังกฤษอ้างเวอร์ชันต้นฉบับล่าสุดเพราะขั้นตอนที่แปลตรงกัน หลักฐานนี้ครอบคลุมรูปประกอบของ DOCS-R05, DOCS-R06 และ DOCS-R25 สำหรับคู่มือนี้ [บทความภาษาไทย](../content/approved/articles/register-rmutl-account.md) · [RTM](../validation/rtm.csv)

ไฟล์ WebP รวม 228,604 ไบต์ ตรวจหน้าเว็บที่ 1440 และ 390 px แล้ว ภาพทั้งหกโหลดด้วย `image/webp` อยู่ใต้ขั้นตอนที่ตรงกัน มีข้อความอธิบายภาพ และอยู่ในขอบจอ `pnpm content:audit` ตรวจผ่าน 155 ไฟล์

## RMUTL Account password reset images

วันที่ 15 ธันวาคม 2569 ตรวจภาพ PNG ที่ฝังในต้นทาง H006 ทั้ง 6 ภาพ ชื่อบัญชีตรงกับชื่อที่บทความต้นทางระบุว่าเป็นตัวอย่าง เบอร์โทรและส่วนหน้าของอีเมลสำรองใช้ X ช่อง OTP แสดงเลขตัวอย่างไม่ครบหกหลัก และช่องรหัสผ่านแสดงสัญลักษณ์ปิดบัง เข้ารหัสเป็น WebP โดยคงขนาดพิกเซลเดิมและตัด EXIF/XMP ออก [ต้นทาง H006](https://help.rmutl.ac.th/knowledgebase.php?article=6)

คู่มือ DOCS-ACC-HT-002 ฉบับไทยเวอร์ชัน 1.0.3 ใช้ภาพ `reset-rmutl-account-password-step-01.webp` ถึง `reset-rmutl-account-password-step-06.webp` รวม 222,070 ไบต์ ฉบับอังกฤษอ้างเวอร์ชันต้นฉบับล่าสุดเพราะขั้นตอนที่แปลตรงกัน หลักฐานนี้ครอบคลุม DOCS-R05, DOCS-R06 และ DOCS-R25 ในส่วนรูปประกอบของคู่มือนี้ [บทความภาษาไทย](../content/approved/articles/reset-rmutl-account-password.md) · [RTM](../validation/rtm.csv)

ตรวจหน้าเว็บใน Chromium ที่ 1440 และ 390 px ภาพทั้ง 6 โหลดด้วย `image/webp` อยู่ใต้ขั้นตอนที่ตรงกัน มีข้อความอธิบายภาพ และอยู่ในขอบจอ `pnpm content:audit` ตรวจผ่าน 161 ไฟล์

## RMUTL Account password change and 2FA images

วันที่ 15 ธันวาคม 2569 ตรวจภาพ PNG ต้นทาง H016 ทั้ง 6 ภาพ ตัดส่วนหัวที่แสดงชื่อบัญชีและอีเมลออกจากภาพแรก และแทนที่พื้นที่ QR Code ทั้งหมดด้วยข้อความระบุว่าปิดบัง QR Code แล้ว ภาพยืนยันรหัสผ่านแสดงอักขระปิดบังและภาพ OTP แสดงตัวอย่างไม่ครบหกหลัก ไฟล์ WebP ที่ส่งเข้า build ไม่มี EXIF/XMP [ต้นทาง H016](https://help.rmutl.ac.th/knowledgebase.php?article=16)

คู่มือ DOCS-ACC-HT-003 ฉบับไทยเวอร์ชัน 1.0.3 ใช้ภาพ `change-password-and-enable-2fa-step-01.webp` ถึง `change-password-and-enable-2fa-step-06.webp` รวม 146,304 ไบต์ ฉบับอังกฤษอ้างเวอร์ชันต้นฉบับล่าสุดเพราะขั้นตอนที่แปลตรงกัน หลักฐานนี้ครอบคลุม DOCS-R05, DOCS-R06 และ DOCS-R25 ในส่วนรูปประกอบของคู่มือนี้ [บทความภาษาไทย](../content/approved/articles/change-password-and-enable-2fa.md) · [RTM](../validation/rtm.csv)

ตรวจหน้าเว็บใน Chromium ที่ 1440 และ 390 px ภาพทั้ง 6 โหลดด้วย `image/webp` อยู่ใต้ขั้นตอนที่ตรงกัน มีข้อความอธิบายภาพ และอยู่ในขอบจอ `pnpm content:audit` ตรวจผ่าน 167 ไฟล์และพบเฉพาะภาพ WebP ที่เตรียมไว้สำหรับคู่มือนี้ในรายการไฟล์เผยแพร่

## RMUTL Account profile update images

วันที่ 15 ธันวาคม 2569 ตรวจภาพ PNG ต้นทาง H008 ทั้ง 11 ภาพ ตัดส่วนหัวที่แสดงชื่อบัญชีและอีเมลออกจากภาพหน้าโปรไฟล์ แทนค่าข้อมูลในโปรไฟล์ด้วยขีด และแทนชื่อผู้ใช้ ตัวเลือกชื่อที่แสดง และอีเมลสำรองด้วยข้อความตัวอย่าง ต้นทางปิดบังเบอร์โทรศัพท์และรหัสอ้างอิงด้วย X และภาพ OTP แสดงตัวอย่างไม่ครบหกหลัก ไฟล์ WebP สำหรับเผยแพร่ไม่มี EXIF/XMP [ต้นทาง H008](https://help.rmutl.ac.th/knowledgebase.php?article=8)

คู่มือ DOCS-ACC-HT-004 ฉบับไทยเวอร์ชัน 1.0.3 ใช้ภาพ `update-rmutl-account-profile-step-01.webp` ถึง `update-rmutl-account-profile-step-11.webp` รวม 224,322 ไบต์ ฉบับอังกฤษอ้างเวอร์ชันต้นฉบับล่าสุดเพราะขั้นตอนที่แปลตรงกัน หลักฐานนี้ครอบคลุม DOCS-R05, DOCS-R06 และ DOCS-R25 ในส่วนรูปประกอบของคู่มือนี้ [บทความภาษาไทย](../content/approved/articles/update-rmutl-account-profile.md) · [RTM](../validation/rtm.csv)

ตรวจหน้าเว็บใน Chromium ที่ 1440 และ 390 px ภาพทั้ง 11 โหลดด้วย `image/webp` อยู่ใต้ขั้นตอนที่ตรงกัน มีข้อความอธิบายภาพ และอยู่ในขอบจอ `pnpm content:audit` ตรวจผ่าน 178 ไฟล์และพบเฉพาะ WebP ที่เตรียมไว้ 11 ไฟล์สำหรับคู่มือนี้ในรายการไฟล์เผยแพร่
