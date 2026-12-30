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

## Digital signature draft illustrations

วันที่ 15 ธันวาคม 2569 เพิ่มแผนภาพ WebP ที่วาดขึ้นใหม่ 8 ภาพ รวม 287,020 ไบต์ ในร่างภาษาไทยเวอร์ชัน 0.1.1 ทั้ง 4 เรื่อง ภาพใช้ชื่อเมนูตามร่างและตัวอย่างเอกสารสมมติ ไม่มีข้อมูลส่วนบุคคล ลายมือชื่อจริง ค่า Fingerprint จริง หรือ EXIF/XMP [RMUTL Help Desk หมวด 7](https://help.rmutl.ac.th/knowledgebase.php?category=7) · [ทะเบียนเนื้อหา](../inventory/content-inventory.csv)

| ร่าง | รหัสต้นทาง | แผนภาพที่เพิ่ม |
| --- | --- | --- |
| DOCS-DSG-HT-001 | H017 | เพิ่ม Digital ID และตรวจข้อมูลใน Certificate Details |
| DOCS-DSG-HT-002 | H018, H013 | เปิดเครื่องมือลงลายมือชื่อและวางกรอบบน PDF |
| DOCS-DSG-HT-003 | H014 | ตรวจ Fingerprint ก่อนนำเข้าและอ่าน Certification Path |
| DOCS-DSG-HT-004 | H019 | ตรวจลายมือชื่อทุกรายการและอ่านสถานะผลตรวจ |

เก็บภาพคู่กับร่างใน `.work/drafts/digital-signature/media/` และอ้างด้วยพาธสัมพัทธ์เพื่อเปิดจากร่างในเครื่อง ตรวจ Markdown และตรวจทั้ง 8 ภาพใน Chromium ที่ 1440 และ 390 px แล้ว ภาพโหลดครบ มีข้อความอธิบายภาพและคำบรรยาย `pnpm content:audit` ตรวจผ่าน 178 ไฟล์ และไม่พบเส้นทางร่างหรือไฟล์ภาพชุดนี้ในรายการเผยแพร่ HTML, index, sitemap และ bundles หลักฐานนี้ครอบคลุมการเตรียมร่างในส่วน DOCS-R05, DOCS-R06 และ DOCS-R25 [RTM](../validation/rtm.csv)

## Digital signature publication review

วันที่ 15 ธันวาคม 2569 ตรวจเนื้อหาและอนุมัติคู่มือภาษาไทย DOCS-DSG-HT-001 ถึง DOCS-DSG-HT-004 เวอร์ชัน 1.0.0 ตาม ADR-010 นำบทความและแผนภาพ WebP ที่จัดทำเอง 8 ภาพเข้า `content/approved/` พร้อมระบุช่องทางติดต่อของงานพัฒนาระบบสารสนเทศ ใช้ H018 เป็นแหล่งหลักของคู่มือลงนามและเก็บ H013 ฉบับปี 2024 เป็นแหล่งอ้างอิงในเรื่องเดียวกันตาม DUP-04 [RMUTL Help Desk หมวด 7](https://help.rmutl.ac.th/knowledgebase.php?category=7) · [ช่องทางติดต่อ ARIT](https://arit.rmutl.ac.th/page/contact) · [ทะเบียนเนื้อหา](../inventory/content-inventory.csv) · [ทะเบียนเนื้อหาซ้ำ](../inventory/duplicate-register.csv)

ตรวจเส้นทางเมนูลงนามและการตรวจลายมือชื่อเทียบกับเอกสาร Adobe ตรวจลิงก์ไฟล์ใบรับรองที่ H014 ระบุด้วยคำขอ HEAD ได้ HTTP 200 คู่มือกำหนดให้ขอค่า Fingerprint ที่ยืนยันแล้วจากผู้ดูแลผ่านอีกช่องทางก่อนนำเข้า การตรวจรอบนี้ใช้ต้นทางสาธารณะและเว็บไซต์ที่ build ในเครื่อง โดยไม่มีการนำเข้าใบรับรองหรือทดสอบลงนามด้วย Digital ID จริง [การลงนามใน Adobe Acrobat](https://helpx.adobe.com/acrobat/desktop/e-sign-documents/fill-sign-documents/add-digital-sign.html) · [การตรวจลายมือชื่อใน Adobe Acrobat](https://helpx.adobe.com/acrobat/desktop/e-sign-documents/manage-digital-signatures/validate-digital-sign.html) · [ต้นทาง H014](https://help.rmutl.ac.th/knowledgebase.php?article=14)

ตรวจ Chromium ที่ 1440 และ 390 px แล้ว หน้าหมวดแสดงครบ 4 เรื่องและทุกภาพโหลดในขอบจอ ตรวจพบทั้ง 4 หน้าใน knowledge index และ sitemap และค้นหาคู่มือผ่าน Local Search ได้ `pnpm content:audit` ตรวจผ่านไฟล์ build 204 ไฟล์ ชุด build มีบทความสาธารณะ 12 หน้าและ assets 37 ไฟล์ หลักฐานนี้ครอบคลุมเอกสารชุดนี้ใน DOCS-R05, DOCS-R06, DOCS-R07, DOCS-R25 และ DOCS-R31 [RTM](../validation/rtm.csv)

Lint, typecheck, unit tests 24 รายการ, metadata validation, build และ artifact audit ผ่าน ชุด Playwright 13 รายการผ่านบน Chromium Headless Shell revision 1255 เมื่อเปิด fixture server แยก เนื่องจากคำสั่งรวมบน Windows ไม่คืนผลหลังรายงานผลทดสอบแต่ละรายการ

## Digital signature support contacts

วันที่ 15 ธันวาคม 2569 ปรับช่องทางติดต่อในคู่มือลายมือชื่อดิจิทัลภาษาไทย DOCS-DSG-HT-001 ถึง DOCS-DSG-HT-004 เป็นเวอร์ชัน 1.0.1 ครอบคลุมต้นทาง H017, H018, H013, H014 และ H019 ใช้เบอร์ 053-921444 ต่อ 1579 ตามที่ผู้ใช้ระบุ และเชื่อมชื่อหน่วยงานที่ดูแลการใช้งานไปยังหน้าติดต่อของสำนักฯ [หน้าติดต่อ ARIT](https://arit.rmutl.ac.th/page/contact) · [ทะเบียนเนื้อหา](../inventory/content-inventory.csv)

ตรวจใน Chromium จาก build ในเครื่องแล้ว ทั้ง 4 หน้าแสดงเบอร์ต่อ 1579 และลิงก์ชื่อหน่วยงานถูกต้อง ดัชนีระบุเวอร์ชัน 1.0.1 การตรวจไฟล์ build ทั้ง 204 ไฟล์และการทดสอบ Playwright ทั้ง 13 รายการผ่าน

### Digital signature plain-text department

วันที่ 15 ธันวาคม 2569 ปรับคู่มือ DOCS-DSG-HT-001 ถึง DOCS-DSG-HT-004 เป็นเวอร์ชัน 1.0.2 ให้แสดงชื่อหน่วยงานที่ดูแลการใช้งานเป็นข้อความธรรมดาตามที่ผู้ใช้ระบุ ช่องทางติดต่อในแต่ละเรื่องใช้เบอร์ต่อ 1579 และมีลิงก์ Help Desk สำหรับแจ้งปัญหา [ทะเบียนเนื้อหา](../inventory/content-inventory.csv)

ตรวจ HTML ใน Chromium จาก build ในเครื่องแล้วทั้ง 4 หน้าแสดงชื่อหน่วยงานเป็นข้อความธรรมดา เบอร์ต่อ 1579 และลิงก์ Help Desk การตรวจไฟล์ build ผ่าน 204 ไฟล์

## Homepage SEO metadata

วันที่ 15 ธันวาคม 2569 เพิ่ม title, description, keywords, ข้อมูลผู้จัดทำ, Open Graph และ X/Twitter Card สำหรับหน้าแรกไทยและอังกฤษ ใช้ canonical ของแต่ละหน้าและ `hreflang` เฉพาะหน้าที่มีคู่ภาษา โดยให้ภาษาไทยเป็น `x-default` เพิ่มภาพ JPEG 1200 × 630 พิกเซลทั้งสองภาษาใน allowlist จากภาพประกอบและเครื่องหมายเดิมของเว็บไซต์ [การตั้งค่า VitePress](../docs/.vitepress/config.ts) · [ข้อมูลหน้าแรกตามภาษา](../scripts/seo.ts) · [VitePress transformPageData](https://vuejs.github.io/vitepress/v1/reference/site-config#transformpagedata)

ใช้ `VERCEL_ENV=production` เปิด `index, follow, max-image-preview:large` สำหรับหน้าที่เผยแพร่ได้ ส่วน build ในเครื่อง หน้า Preview และ 404 ใช้ `noindex, nofollow` เซิร์ฟเวอร์พรีวิวท้องถิ่นส่ง `X-Robots-Tag: noindex, nofollow` ด้วย [Vercel System Environment Variables](https://vercel.com/docs/environment-variables/system-environment-variables#VERCEL_ENV) · [Google Search Central: Robots meta tag](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag)

ตรวจ HTML หน้าแรกทั้งสองภาษาและการอัปเดต metadata เมื่อเปลี่ยนหน้าใน Chromium ตรวจรอบ build แยกในโหมด production แล้วว่าหน้าสาธารณะเปิดให้จัดทำดัชนีและหน้า 404 ใช้ `noindex` ตัวตรวจรับไฟล์ build ผ่าน 206 ไฟล์ และ Playwright ผ่าน 14 รายการ หลักฐานครอบคลุม canonical และการตรวจลิงก์ในส่วนของ DOCS-R18 และ DOCS-R23 [RTM](../validation/rtm.csv)

## Article keyword metadata

วันที่ 15 ธันวาคม 2569 เพิ่ม `keywords` ใน frontmatter ของบทความสาธารณะทั้ง 12 หน้า ครอบคลุมภาษาไทยและอังกฤษ คู่มือรีเซ็ตรหัสผ่านฉบับไทยใช้คำทั้งห้าตามที่ผู้ใช้ให้มา ส่วนบทความอื่นใช้คำตามเนื้อหาและภาษาของแต่ละฉบับ สคีมารองรับบทความเดิมที่ไม่มีฟิลด์นี้และตรวจรูปแบบรายการก่อนส่งออกเป็น `<meta name="keywords">` [ตัวอย่างคู่มือรีเซ็ตรหัสผ่าน](../content/approved/articles/reset-rmutl-account-password.md) · [สคีมา](../schema/metadata.schema.yaml)

ตรวจพบ meta keywords ตรงกับ frontmatter ทั้ง 12 หน้าใน build ท้องถิ่น Unit tests ผ่าน 27 รายการ Playwright ผ่าน 14 รายการ และ `pnpm content:audit` ตรวจผ่าน 206 ไฟล์ หลักฐานนี้ครอบคลุม DOCS-R02 และ DOCS-R31 [RTM](../validation/rtm.csv)

## Homepage JSON-LD

วันที่ 15 ธันวาคม 2569 เพิ่ม structured data ตามที่ผู้ใช้ให้มาใน `<head>` ของหน้าแรกไทยและอังกฤษด้วย `<script type="application/ld+json">` กราฟใช้ ID ชุดเดียวกันสำหรับมหาวิทยาลัย สำนักวิทยบริการและเทคโนโลยีสารสนเทศ และ RMUTL Docs โดยระบุทั้งสองภาษาของเว็บไซต์ [ข้อมูล SEO](../scripts/seo.ts)

ตรวจจาก HTML ที่ build แล้วว่าทั้งสองหน้ามีกราฟเดียวและค่าตรงกับต้นฉบับครบ และหน้าเอกสารยังส่งออก BreadcrumbList การตรวจไฟล์ build ผ่าน 206 ไฟล์ [RTM](../validation/rtm.csv)

## Digital signature English translations

วันที่ 15 ธันวาคม 2569 เพิ่มคู่มือภาษาอังกฤษเวอร์ชัน 1.0.0 ทั้ง 4 เรื่องจากฉบับไทยเวอร์ชัน 1.0.2 ใช้ `doc_id` และรหัสต้นทางเดิม แปลหัวข้อ ขั้นตอน ตาราง คำเตือน และข้อความอธิบายภาพ พร้อมใช้ภาพประกอบเดิมทั้ง 8 ภาพและเบอร์ติดต่อ 053-921444 ต่อ 1579 [ทะเบียนเนื้อหา](../inventory/content-inventory.csv)

| รหัสคู่มือ | แหล่งต้นทาง | ฉบับอังกฤษ |
| --- | --- | --- |
| DOCS-DSG-HT-001 | H017 | [Prepare Adobe Acrobat for digital signing](../content/approved/articles/prepare-adobe-acrobat-digital-id-en.md) |
| DOCS-DSG-HT-002 | H018, H013 | [Digitally sign a PDF in Adobe Acrobat](../content/approved/articles/sign-pdf-adobe-acrobat-en.md) |
| DOCS-DSG-HT-003 | H014 | [Set up trust for TUC-CA certificates in Adobe Acrobat](../content/approved/articles/trust-tuc-ca-certificate-en.md) |
| DOCS-DSG-HT-004 | H019 | [Validate and troubleshoot digital signatures in Adobe Acrobat](../content/approved/articles/validate-signature-troubleshooting-en.md) |

ตัวตรวจอ่านดัชนี Local Search ได้ทั้งแบบสตริงปกติและ template literal ที่ไม่มีการแทรกนิพจน์ เพื่อรองรับรูปแบบที่ตัว minify เลือกใช้กับดัชนีภาษาอังกฤษหลังเพิ่มคำแปล แล้วตรวจ URL กับรายการบทความอนุมัติในแต่ละภาษา [RTM](../validation/rtm.csv)

ตรวจโครงสร้างของคำแปลเทียบกับฉบับไทยทั้ง 4 เรื่องแล้ว หัวข้อ ขั้นตอน ตาราง คำเตือน ลิงก์ และภาพประกอบครบ ใน build ท้องถิ่น หน้าหมวดแสดงครบทั้งสองภาษาและสลับฉบับได้ทั้งสองทิศทาง ตรวจพบคู่ภาษาใน sitemap และ knowledge index และค้นหาด้วย Local Search ภาษาอังกฤษได้ Unit tests ผ่าน 27 รายการ Playwright ผ่าน 14 รายการ และตัวตรวจรับไฟล์ build ผ่าน 222 ไฟล์

## e-Profile authentication login

วันที่ 29 ธันวาคม 2569 เพิ่ม DOCS-SYS-HT-002 ฉบับไทย 1.0.0 จากไฟล์ Markdown ที่ผู้ใช้ให้ โดยทวนกับบทความสาธารณะ e-Profile RMUTL ที่อ่านได้ HTTP 200 ใช้ inventory ID A061 และ SRC-04 เป็นรายการเพิ่มเติมหลัง baseline WP01 ตรวจพบขั้นตอนทั้ง 7 และปุ่มสุดท้ายใช้ข้อความ **ยอมรับ** ตามต้นทาง จึงปรับคำในไฟล์แนบให้ตรงกัน [ต้นทาง A061](https://e-profile.rmutl.ac.th/blog/1c1f36bc-591a-11ee-a2e9-506b8da904ed) · [บทความที่จัดทำ](../content/approved/articles/e-profile-authentication-login.md)

ภาพจากต้นทางที่วางหลังขั้นตอน 3 มีช่องชื่อบัญชีและรหัสผ่านว่าง ใช้ไฟล์ต้นทางโดยเก็บข้อมูลภาพเดิมและนำ metadata ประกอบออก ภาพหลังขั้นตอน 5 มีข้อมูลบุคลากร จึงสร้างภาพประกอบใหม่จากต้นฉบับด้วยข้อมูลตัวอย่างและข้อความแนะนำให้อ่านเงื่อนไขจากระบบจริง ตรวจรูปที่สร้างแล้วว่าแสดงตัวอย่างและไม่มีชื่อบุคลากรจริง

| ภาพ | แหล่งภาพต้นทาง | SHA-256 ของ asset PNG ก่อนแปลงเป็น WebP |
| --- | --- | --- |
| Step 3 | [ภาพเข้าสู่ระบบ](https://s1.rmutl.ac.th/e-profile/blog/2026/12/20261229111510_5N1bhQJqRr0.png) | 349abf32ef7dfc012f57cfe711a6ef6f7dc434aa86e0cc8650cddebeb7b47060 |
| Step 5 | [ภาพประกอบต้นฉบับสำหรับสร้างภาพตัวอย่าง](https://s1.rmutl.ac.th/e-profile/blog/2026/12/20261229111545_Vfusglj54z0.png) | 5f65e37b3b22e87da7fa61665df24269c8e5c0ea963814ab25eee3c57109860a |

การตรวจในรอบนี้ครอบคลุมเอกสารต้นทางสาธารณะและการตรวจบทความตาม ADR-010 การทดสอบขั้นตอนจริงด้วยบัญชีบุคลากรและการยอมรับเงื่อนไขยังไม่ได้ดำเนินการ
หลักฐานส่วนนี้เชื่อม DOCS-R05, DOCS-R06, DOCS-R07, DOCS-R19, DOCS-R25 และ DOCS-R31 ใน [RTM](../validation/rtm.csv)

ผลตรวจ `pnpm verify` บน Node.js 24.23.0 / pnpm 11.29.0 ผ่าน lint, typecheck, unit tests 57 รายการ และ Playwright 15 รายการ สร้าง static build 236 ไฟล์ มีบทความ 18 หน้าและ assets 39 ไฟล์ ตรวจบทความจริงจากหมวดระบบสารสนเทศใน Edge ที่ 1440 และ 390 พิกเซลแล้ว ภาพทั้งสองโหลดจาก local media มี alt text และอยู่ในขอบจอ พบบทความใน knowledge index, sitemap และผล Local Search

ปรับช่องทางติดต่อของ DOCS-SYS-HT-002 ให้ระบุชื่อหน่วยงานและโทรศัพท์ 053-921444 ต่อ 1579 ตามข้อความที่ผู้ใช้ระบุ

นำหัวข้อแหล่งอ้างอิงออกจากหน้าบทความ DOCS-SYS-HT-002 ตามที่ผู้ใช้ระบุ โดยใช้รหัส A061 ใน metadata และหลักฐานต้นทางในทะเบียนของโครงการ

เพิ่มลิงก์ RMUTL Help Desk ในช่องทางติดต่อของ DOCS-SYS-HT-002 ตามข้อความที่ผู้ใช้ระบุ

## System subcategories

จัดหมวดระบบสารสนเทศตามระบบย่อย เริ่มจาก e-Profile โดยเชื่อมบทความ DOCS-SYS-HT-002 (A061) ด้วย `subcategory: e-profile` และสร้างหน้า `/systems/e-profile/` กับ `/en/systems/e-profile/` จากทะเบียนหมวดย่อยใน `scripts/catalog.ts` ลิงก์บทความเดิม `/systems/e-profile-authentication-login` ยังเป็น canonical URL

ตรวจ build จริงแล้ว หน้าแม่แสดง 1 บทความใน e-Profile สารบัญและ breadcrumb ของบทความลิงก์ไปยังหมวดย่อย และ knowledge index มี `category: systems` และ `subcategory: e-profile` ของ DOCS-SYS-HT-002

ผล `pnpm verify` ผ่าน lint, typecheck, unit tests 60 รายการ และ Playwright 16 รายการ โดยเพิ่มการทดสอบหมวดย่อย สารบัญ breadcrumb, sitemap, knowledge index, ภาษาอังกฤษเมื่อยังไม่มีคำแปล และ layout กับ WCAG AA ที่ความกว้าง 320 พิกเซล ผล artifact audit ตรวจ 242 ไฟล์ ประกอบด้วยบทความ 18 หน้าและ assets 39 ไฟล์ ตรวจสอบได้ตาม allowlist ของ ADR-009/010

อ้าง DOCS-R01, DOCS-R02, DOCS-R03, DOCS-R08, DOCS-R09 และ DOCS-R19 ใน [RTM](../validation/rtm.csv) และ [Acceptance](../validation/acceptance.csv)

## e-Profile English translation

วันที่ 29 ธันวาคม 2569 เพิ่ม [RMUTL e-Profile Authentication and Login Guide](../content/approved/articles/e-profile-authentication-login-en.md) ฉบับภาษาอังกฤษ 1.0.0 จาก [ฉบับไทย 1.0.0](../content/approved/articles/e-profile-authentication-login.md) โดยใช้ DOCS-SYS-HT-002, A061, หมวดย่อย e-Profile และภาพประกอบที่ผ่านการตรวจเดิมทั้งสองภาพ พร้อมคำบรรยายและ alt text ภาษาอังกฤษ ลิงก์รีเซ็ตรหัสผ่านชี้ไปยังคู่มือฉบับภาษาอังกฤษ เบอร์ติดต่อ 053-921444 ต่อ 1579 และ RMUTL Help Desk ตรงกับฉบับไทย

ตรวจคำแปลเทียบฉบับไทยครบ 7 ขั้นตอน ข้อควรระวัง คำถามที่พบบ่อย ลิงก์ และช่องทางติดต่อ ผล `pnpm verify` ผ่าน lint, typecheck, unit tests 60 รายการ และ Playwright 16 รายการ Artifact audit ผ่าน 246 ไฟล์ มีบทความ 19 หน้าและ assets 39 ไฟล์

ตรวจบทความจริงบน Edge จาก build ท้องถิ่นที่ความกว้าง 1440 และ 390 พิกเซล เปิดจากหมวดย่อยภาษาอังกฤษ ภาพทั้งสองโหลดพร้อม alt text สลับภาษาไทยและอังกฤษได้ ค้นหาชื่อคู่มือใน Local Search ภาษาอังกฤษพบผลลัพธ์ และตรวจคู่ภาษาใน knowledge index กับ sitemap แล้ว อ้าง DOCS-R05/R06/R08/R19/R25/R31 ใน [Acceptance](../validation/acceptance.csv)

## e-Profile WebP illustrations

แปลงภาพประกอบของ DOCS-SYS-HT-002 (A061) ทั้งไทยและอังกฤษเป็น WebP แบบ lossless ตรวจความละเอียดและข้อมูลพิกเซล RGBA เทียบ PNG ก่อนแปลงแล้วตรงกันทุกพิกเซล ลดขนาดรวมจาก 2,965,467 เป็น 1,929,884 ไบต์ (34.9%)

| Asset ที่ใช้งาน | ความละเอียด | SHA-256 |
| --- | --- | --- |
| `e-profile-authentication-login-step-03.webp` | 1781 × 883 | 0997164bd3a0c04616c64780dff1130bd8e5c01b650eba28da897df7ad95cc90 |
| `e-profile-authentication-login-step-05.webp` | 1571 × 1001 | c9cc3cadf94d8103ab687be8b272dc7893d97e02f0f5b30b7a6a64f6ea609971 |

ทั้งสองภาษาชี้ไปยัง WebP สองไฟล์เดิมร่วมกัน และย้าย PNG ก่อนแปลงไปเก็บใน `.work/e-profile-source/` ซึ่งอยู่นอก publication source

ผล `pnpm verify` ผ่าน 60 unit tests และ 16 Playwright tests พร้อม artifact audit 246 ไฟล์ ตรวจหน้าไทยและอังกฤษจาก build จริงบน Edge ที่ 390 พิกเซล ภาพโหลดครบที่ขนาดเดิมพร้อม alt text, HTTP 200 และ Content-Type `image/webp` ส่วน URL ของ PNG เดิมตอบ HTTP 404

## Vercel automatic branch deployment

วันที่ 30 ธันวาคม 2569 ตรวจ Project Settings ของ Vercel `teendoistudio/rmutl-docs` พบ Production Branch เป็น `prod` พร้อมโดเมน `docs.rmutl.ac.th` ส่วน Preview มี Branch Tracking เปิดใช้งานและโดเมน `docs-preview.rmutl.app` ผูกกับ `main` เชื่อมต่อ GitHub repository `sakchaicm/rmutl-docs`

ตามคำขอผู้ใช้ ปรับ `vercel.json` ให้ `git.deploymentEnabled` เปิดเฉพาะ `main` และ `prod` โดยกำหนด pattern `**` เป็น `false` เพื่อครอบคลุม branch ที่มี `/` ด้วย Vercel อนุญาตให้ deploy เมื่อมีอย่างน้อยหนึ่งกฎที่ตรงกับ branch และตั้งเป็น `true` ตาม [Vercel Git Configuration](https://vercel.com/docs/project-configuration/git-configuration#branches-matching-multiple-rules)

ตรวจ JSON และจำลองกฎด้วย Node.js แล้ว `main` และ `prod` ผ่าน ส่วน `dev`, `feature/guide`, `release/v1.0`, `main/test`, `prod-hotfix` และ `fix/nested/test` ถูกปิด การทำงานบน Vercel จะเกิดขึ้นเมื่อ config ถูกส่งไป GitHub ใน branch ที่เกี่ยวข้อง การตรวจจริงของ WP08 ยังรอการทดสอบ deploy บน cloud อ้าง DOCS-R17 และ CR-09

ผล `pnpm verify` ผ่าน 60 unit tests, 16 Playwright tests รวมถึง artifact audit 246 ไฟล์ (19 บทความ, 39 assets)

## ISO 29110 knowledge article

วันที่ 30 ธันวาคม 2569 ทบทวน [DOCS-DEV-KB-001](../content/approved/articles/iso-29110-software-development-process.md) จากร่าง 0.1.0 โดยเปิด [บทความต้นทาง A062](https://e-profile.rmutl.ac.th/blog/rmutl-iso-29110-software-development-process) ได้ HTTP 200 ตรวจชื่อเรื่อง หน่วยงานผู้จัดทำ และวันที่เผยแพร่ 21 กันยายน 2569 ตรงกับข้อมูลในร่าง จึงเพิ่ม A062 และ SRC-05 ในทะเบียนแหล่งข้อมูลจริง

ตรวจเทียบวงจร 11 ช่วง ตาราง Work Product, Verification/Validation, การทดสอบ การควบคุมการเปลี่ยนแปลง RTM โครงสร้าง Repository และตัวอย่าง RMUTL e-Asset กับต้นทางแล้ว สาระตรงกัน บทความให้ภาพรวมและระบุข้อจำกัดของ Profile/Part ตามข้อมูลที่ต้นทางเปิดเผย โดยไม่มีการอ้างผลรับรองมาตรฐาน ตรวจบริบททั่วไปประกอบกับ [ISO/IEC 29110-4-1:2018](https://www.iso.org/standard/67223.html) และ [ISO/IEC 29110-5-1-2:2025](https://www.iso.org/standard/82669.html)

อนุมัติฉบับไทย 1.0.0 ตาม ADR-010 ระบุวันทบทวนถัดไป 30 ธันวาคม 2570 หมวด `developer` ประเภท `KB` เพื่อแสดงบนหน้าคลังความรู้ เนื้อหาเป็นข้อความสาธารณะ ไม่มีไฟล์หรือภาพจากงานภายใน อ้าง DOCS-R06/R07/R08/R19/R31 และ CR-05/07 ใน [Acceptance](../validation/acceptance.csv)

ผล `pnpm verify` บน main ผ่าน 60 unit tests และ 16 Playwright tests พร้อม artifact audit 249 ไฟล์ (20 หน้าบทความ 39 assets) ตรวจหน้า `/knowledge/` และ `/developer/` เปิดบทความได้ ค้นคำ ISO/IEC 29110 พบผล Local Search ตรวจ knowledge index, sitemap, ลิงก์ต้นทาง และหน้าจอ 390 พิกเซลจาก public build แล้ว

## Account and digital signature publication versions

วันที่ 30 ธันวาคม 2569 ปรับประวัติการแก้ไขของ DOCS-ACC-HT-001 ถึง 005 และ DOCS-DSG-HT-001 ถึง 004 ตามคำขอผู้ใช้ รวม 17 หน้า (ไทย 9 หน้า อังกฤษ 8 หน้า) ให้เหลือเวอร์ชัน 1.0.0 พร้อมรายละเอียด “อนุมัติสำหรับเผยแพร่ใน RMUTL Docs” หรือ “Approved for publication in RMUTL Docs” ตามภาษาของบทความ ใช้วันที่ในรายการ 1.0.0 เดิมของแต่ละหน้า

ปรับ `version` และ `translated_from_version` ของคู่แปลให้ตรงกับเวอร์ชันที่แสดง เนื้อหา ขั้นตอน ภาพประกอบ รหัสต้นทาง วันทบทวน และสถานะการเผยแพร่เดิมได้รับการรักษาไว้ ประวัติการตรวจเนื้อหาเวอร์ชันเดิมอ้างได้จากหลักฐานก่อนหน้าและ Git อ้าง DOCS-R08/R11/R19/R31 และ CR-05/07

ผล `pnpm verify` ผ่าน 60 unit tests และ 16 Playwright tests พร้อม artifact audit 249 ไฟล์ ตรวจตารางประวัติใน HTML และ knowledge index ของบทความเป้าหมายครบ 17 หน้าแล้ว พบเวอร์ชัน 1.0.0 และรายการประวัติหนึ่งแถวทุกหน้า

## e-Profile and ISO 29110 publication versions

ปรับประวัติการแก้ไข DOCS-SYS-HT-002 (ภาษาไทยและอังกฤษ, A061) และ DOCS-DEV-KB-001 (ภาษาไทย, A062) ให้เหลือเวอร์ชัน 1.0.0 หนึ่งรายการ ใช้รายละเอียด “อนุมัติสำหรับเผยแพร่ใน RMUTL Docs” หรือ “Approved for publication in RMUTL Docs” ตามภาษาของเอกสาร โดยรักษาวันที่ของรายการ 1.0.0 เดิม (29 และ 30 ธันวาคม 2569) metadata และเนื้อหาบทความเดิม หลักฐานที่มาของบทความและการอนุมัติก่อนหน้ายังคงบันทึกในส่วนที่เกี่ยวข้อง อ้าง DOCS-R11/R19/R31 และ CR-05/07

ผล `pnpm verify` ผ่าน 60 unit tests และ 16 Playwright tests พร้อม artifact audit 249 ไฟล์ ตรวจตารางประวัติและเวอร์ชันใน knowledge index ของบทความสาธารณะทั้งหมด 20 หน้าแล้ว พบรายการประวัติ 1.0.0 เพียงหนึ่งแถวทุกหน้า
