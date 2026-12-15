# บันทึกการตรวจ DOCS-WP02 v1.0

วันที่ 4 ธันวาคม 2569 · Local lab · **Production HOLD**

## DOCS-WP01 baseline

ตรวจ ZIP ต้นฉบับที่ `E:/Downloads/DOCS-WP01-Documentation-Kit-v1.0.zip`
SHA-256 ตรงค่า `e7ef771ac101587930a097cf5baf752186e53085d2f5e99b966c8171d20d5cb6` ผ่าน CRC และ manifest ทั้ง 69 digest
ก่อนเริ่มงานไฟล์จาก archive ตรงกับ workspace ทั้ง 70 ไฟล์
ยืนยัน inventory 74 รายการ, requirements และ acceptance อย่างละ 32, เทมเพลตเอกสาร 15, ADR 8, corrections 12 และ search cases 30
รัน validator ต้นฉบับจากสำเนา archive ได้ 15/15 ผลอยู่ใน [baseline replay](evidence/wp01-replay.log)

## ผลตรวจ runtime

| Requirement | หลักฐานใน WP02 | สถานะ |
| --- | --- | --- |
| DOCS-R02 / AC02 | schema เดิมตรวจข้อมูลสังเคราะห์ ยอมรับข้อมูลถูกต้องและปฏิเสธ metadata ผิดรูปแบบหรือวันที่ไม่ถูกต้อง | Local PASS |
| DOCS-R24 / AC24 | ปฏิเสธ approval ที่ขาดหรือไม่ตรง digest, signer, owner หรือ mode และตรวจ draft/restricted/sentinel ใน HTML, bundles, Local Search, sitemap และ knowledge index | Local PASS |
| DOCS-R01, R03, R08, R09 | Browser lab ครอบคลุมหน้าไทย/อังกฤษ, 12 หมวด, sidebar, คู่แปล, ทางเลือกเมื่อขาดคำแปล และ responsive ที่ 320/768/1440px | หลักฐานบางส่วนสำหรับ WP03/WP06 |
| DOCS-R04 | ทดสอบว่า Local Search หาบทความ fixture ได้แยกภาษา | 30-query Hit@5 ยัง NOT_RUN |
| DOCS-R17, R19, R21, R23, R27, R28 | ตรวจ frozen install, indexes, axe หน้าแรก, ลิงก์ใน artifact, audit และ Vercel HOLD แบบจำลอง | หลักฐานบางส่วนสำหรับ WP08/WP09 |

ผลคำสั่งอยู่ใน [verify](evidence/local-verify.log), [toolchain และ frozen install](evidence/toolchain-install.log), [dependency audit](evidence/dependency-audit.log) และ [runtime smoke](evidence/runtime-smoke.log)
ระบบปกติส่งออก 104 ไฟล์โดยมีบทความจริงและรูปบทความ 0 รายการ
ชุดสังเคราะห์ส่งออก 114 ไฟล์ มีบทความลงนามใน test mode 3 รายการและภาพสังเคราะห์ 1 ภาพ
การตรวจ GitHub Actions และ Vercel deployment จริงอยู่ใน WP08

## การตรวจอิสระและ security corrections

ผู้ตรวจอิสระตรวจโค้ด WP02 และ API ของ VitePress รุ่นที่ติดตั้ง พบความต่างระหว่าง Markdown validator กับ renderer, การใช้ metadata ใน HTML, การยอมรับ bundle จากรูปแบบชื่อ, การกำหนดขอบเขต signer และความคงเส้นคงวาของ preview
แก้โดยปิด Markdown attributes และ GFM alerts พร้อมจำกัดไวยากรณ์ที่เกี่ยวข้อง ตรวจ metadata ก่อน staging ใช้ HTML attribute escaping จาก renderer เทียบ manifest ของ Rollup และตรวจลายเซ็นเทียบ owner/category จาก registry นอก PR
Preview ตรวจ SHA-256 ของไฟล์ก่อนส่งและการโปรโมต dist คืนค่ารอบก่อนเมื่อเขียน receipt ล้มเหลว
Dev server อนุญาต staging กับโมดูลที่ต้องใช้ในเบราว์เซอร์ และปฏิเสธไฟล์สถานะโครงการที่อยู่นอก allowlist
รายละเอียดสถาปัตยกรรมอยู่ใน [ADR-009](../../adr/ADR-009.md)

dependency audit รอบแรกพบ advisory ใน Vite 5.4.21 และเครื่องมือทดสอบเดิม
WP02 เลือก VitePress stable 1.6.4 กับ Vite 6.4.6 ที่ pin เป็น override และตรวจเข้ากันได้ผ่าน build และ browser lab
รอบสุดท้าย `pnpm audit --json` รายงาน 0 advisories สำหรับ lockfile 319 รายการ
อ้างอิง [VitePress 1.6.4](https://github.com/vuejs/vitepress/releases/tag/v1.6.4) และ [Vite 6.4.6](https://github.com/vitejs/vite/releases/tag/v6.4.6)
ใช้ [Node.js 24.23.0 LTS](https://nodejs.org/en/blog/release/v24.23.0) และ [pnpm 11.29.0](https://github.com/pnpm/pnpm/releases/tag/v11.29.0) สำหรับผลบันทึกสุดท้าย

CR-06 คง OPEN รอ Platform ลงผลตรวจรับใน repo และ CR-12 รอการยืนยัน CI identity กับผู้ดูแล Registry
OD-01 ถึง OD-06 คง PENDING เอกสารต้นทางทั้งหมดใน inventory ยัง HOLD
ผล axe เป็น automated lab coverage หน้าแรก ส่วน keyboard, screen reader, brand และ WCAG acceptance อยู่ใน WP03/WP09

## ปรับธีมตามแบบ Design canvas (2026-12-11)

แบบอ้างอิงคือ Design canvas "RMUTL Docs — หน้า Home" ซึ่งยังเป็น design candidate ที่รอ signed review; DOCS-R09 คง design_status PROPOSED
ตรวจแบบสว่าง มืด และมือถือ 375 px ด้วยชุดบทความสังเคราะห์ใน browser lab แล้ว `markdownlint`, `vue-tsc`, unit 14 รายการ, validate, build, audit และ e2e 4 รายการ (รวม axe หน้าแรก) ผ่าน
e2e รันกับ Edge ของเครื่องผ่าน `DOCS_E2E_CHANNEL=msedge` เพราะยังไม่ได้ติดตั้ง browser ของ Playwright
กล่อง tip/warning/danger ในแบบต้องใช้ `:::` container ซึ่ง publication allowlist ปฏิเสธ (ADR-009) จึงยังไม่เปิดใช้; ตราสัญลักษณ์รอ owner อนุมัติ asset
ฟอนต์ใช้ชุดเดียวกับ ARIT NET 11 (`E:/arit-net-11` TYPOGRAPHY.md): `@fontsource-variable/anuphan` 5.3.0 สำหรับหัวข้อ, `@fontsource-variable/noto-sans-thai` 5.3.0 สำหรับอักษรไทย และ Inter จาก VitePress สำหรับละตินและตัวเลข; IBM Plex Mono 5.2.7 สำหรับโค้ด ทั้งหมด pin ใน lockfile (SIL OFL 1.1) เฉพาะ woff2; audit ผ่านและ build ไม่มีการอ้าง Google Fonts; การใช้ฟอนต์ยังเป็น PROPOSED รอ owner รับรองตาม design/06-ui-ux.md
ตรา RMUTL Docs จาก Design canvas หน้า Logo & Favicon (ตัวเลือก C) เป็นตราของเว็บ ไม่ใช่ตรามหาวิทยาลัย; header ใช้ inline SVG ส่วน `favicon.svg`, `favicon.ico` และ `apple-touch-icon.png` อยู่ใน `docs/.vitepress/theme/brand/` และ audit ยอมรับเฉพาะไฟล์ที่ตรงกับต้นฉบับ (unit test ใหม่ตรวจไฟล์ถูกแก้)
ICO render จาก SVG ด้วย Edge และไอคอน 180 ย่อจากไฟล์ 192 ของแบบ; ภาพแชร์ OG และ web manifest ยังไม่ได้เพิ่ม; การใช้ตรายังเป็น PROPOSED รอ owner รับรอง

## ข้อความหน้าแรกภาษาไทย (2026-12-14)

CR-10 · DOCS-R01 / DOCS-AC01 · ตรวจชื่อเว็บ หัวเรื่อง และคำอธิบายใน HTML ที่ build สำหรับหน้า `/` ตรงตามข้อความที่ผู้ใช้ระบุ
`pnpm docs:build` และ `pnpm content:audit` ตรวจไฟล์ 112 ไฟล์ผ่าน รวมไฟล์ static, search index, knowledge index, sitemap และ bundles
[Playwright](../../tests/e2e/site.spec.ts) บน Edge ผ่าน 5/5 รวมการนำทางและการตรวจการล้นแนวนอนของหน้าแรกที่ 320, 768 และ 1440 px ผลนี้ใช้เป็นหลักฐานบางส่วนสำหรับ DOCS-AC01

## Footer (2026-12-14)

CR-10 · DOCS-R09 / DOCS-AC09 · ตรวจ HTML ที่ build จาก `docs/.vitepress/config.ts` บน `/` และ `/en/` พบข้อความ `© 2027 RMUTL Docs, All right reserved. V.1.0.0` ตรงกัน
ตรวจไฟล์ build ผ่าน 112 ไฟล์ และรัน `pnpm test:e2e` ซ้ำด้วย Edge ผ่าน 5/5 รวมการตรวจข้อความและการแสดงผลหน้าแรกทั้งสองภาษาที่ 320, 768 และ 1440 px โดยไม่มีการเลื่อนแนวนอน
ผลจาก [Playwright](../../tests/e2e/site.spec.ts) เป็นหลักฐานเฉพาะหน้าแรกในเครื่อง สถานะตรวจรับ WP03 คงเดิม

## ร่างคู่มือหมวดลายมือชื่อดิจิทัล (2026-12-14)

อ่านบทความต้นทางทั้ง 5 รายการในหมวด category=7 ของ RMUTL Help Desk แบบอ่านอย่างเดียว ไม่ login และไม่ดาวน์โหลดไฟล์แนบ ได้แก่ H013, H014, H017, H018 และ H019 (ข้อความบทความระบุปรับปรุง 2026-10-20 ยกเว้น H013 ฉบับอัปเดต 2024)
เขียนร่างใหม่ด้วยถ้อยคำของโครงการตามแม่แบบ HT ได้ 4 ไฟล์ เก็บใน `.work/drafts/digital-signature/` ซึ่งอยู่นอก Git และนอก build context ตาม ADR-003; ไม่มีไฟล์ใดอยู่ใน `content/` จึงไม่เข้า public build

| ร่าง (slug) | doc_id ที่เสนอ | source_ids |
| --- | --- | --- |
| prepare-adobe-acrobat-digital-id | DOCS-DSG-HT-001 | H017 |
| sign-pdf-adobe-acrobat | DOCS-DSG-HT-002 | H018, H013 |
| trust-tuc-ca-certificate | DOCS-DSG-HT-003 | H014 |
| validate-signature-troubleshooting | DOCS-DSG-HT-004 | H019 |

ทุกไฟล์มี status draft และ owner, reviewer, approval_ref เป็น null; doc_id เป็นค่าเสนอจนกว่า Knowledge Manager จะจัดสรร
ตรวจ metadata ด้วย `readMarkdown` (schema) และกฎ body ของ publication (ไม่มี HTML, `:::`, H1 หรือรูป; ลิงก์ภายนอกเป็น https; ลิงก์ภายในชี้ถึงร่างในชุดเดียวกัน) แล้วผ่านทั้ง 4 ไฟล์ และ `markdownlint` ผ่าน 0 issues
ไม่ได้คัดลอกภาพหน้าจอหรือ PDF จากต้นทาง ภาพประกอบต้นทาง (ภาพที่ 1–10) ยังต้องถ่ายใหม่จากโปรแกรมรุ่นปัจจุบันโดยไม่มีข้อมูลจริง
DUP-04 (H013, H018) เสนอรวมเป็น DOCS-DSG-HT-002 โดยแสดงชื่อตัวเลือกรูปแบบลายมือชื่อทั้งสองรุ่นของ Adobe Acrobat; สถานะใน duplicate-register คง OPEN รอ owner ตัดสิน
ประเด็นที่ owner ต้องยืนยันก่อน in_review: ช่องทางเผยแพร่ค่า Fingerprint ของ CA ที่ต้นทางให้ตรวจแต่ไม่ได้ระบุค่า, ลิงก์ `TUCTrustedCert.fdf` บน e-office, ชื่อเมนูกับ Adobe Acrobat รุ่นปัจจุบัน, audience และ visibility, ลิงก์วิดีโอ YouTube ของต้นทางที่ร่างยังไม่ได้ใส่
inventory, migration-decision และ owner_approval ของ H013, H014, H017, H018, H019 คง PENDING/HOLD

## ร่างคู่มือหมวด Adobe Creative Cloud (2026-12-14)

อ่านบทความต้นทางทั้ง 2 รายการในหมวด category=6 ของ RMUTL Help Desk แบบอ่านอย่างเดียว ไม่ login และไม่ดาวน์โหลดตัวติดตั้ง ได้แก่ H010 และ H011 (ต้นทางไม่ระบุวันที่ปรับปรุง)
เขียนร่างใหม่ตามแม่แบบ HT ได้ 2 ไฟล์ในหมวด software ของเว็บ เก็บใน `.work/drafts/software/` ซึ่งอยู่นอก Git และนอก build context ตาม ADR-003

| ร่าง (slug) | doc_id ที่เสนอ | source_ids |
| --- | --- | --- |
| install-adobe-creative-cloud-macos | DOCS-SW-HT-001 | H010 |
| uninstall-adobe-creative-cloud-macos | DOCS-SW-HT-002 | H011 |

ทุกไฟล์มี status draft และ owner, reviewer, approval_ref เป็น null; doc_id เป็นค่าเสนอจนกว่า Knowledge Manager จะจัดสรร; A035 ชี้ปลายทางเดียวกับ H010 (DUP-03) จึงอ้างเฉพาะ H010
ตรวจ metadata (schema) และกฎ body ของ publication ผ่านทั้ง 2 ไฟล์ และ `markdownlint` ผ่าน 0 issues; ไม่ได้คัดลอกภาพหน้าจอจากต้นทาง
ส่วนที่ผู้ร่างเพิ่มเอง ไม่ได้มาจากต้นทาง และต้องให้ owner ตรวจ: ตารางปัญหาที่พบบ่อยทั้งสองไฟล์, คำเตือนให้ใช้ Open Anyway กับไฟล์จาก download.rmutl.ac.th เท่านั้น, คำเตือนว่า Cleaner Tool แบบ All ลบโปรแกรม Adobe ทุกตัว, การเขียนเส้นทาง `/Library/Application Support/Adobe/OOBE/Configs` ตามตัวพิมพ์ของ Adobe (ต้นทางใช้ตัวพิมพ์เล็ก)
ประเด็นที่ owner ต้องยืนยันก่อน in_review: ชื่อเมนูและชื่อไฟล์ตัวติดตั้งรุ่นปัจจุบันบน download.rmutl.ac.th, ขั้นตอนบน macOS รุ่นล่าสุด, กลุ่มผู้ใช้ที่มีสิทธิ SDL (audience ตั้งเป็น staff และ lecturer), เบอร์ติดต่อกลุ่มงานบริการการศึกษายังใช้อยู่หรือไม่, H011 ยังมีสถานะ REVIEW ใน migration-decision
inventory, migration-decision และ owner_approval ของ H010, H011 คง PENDING/HOLD

## ร่างคู่มือหมวด RMUTL Account (2026-12-14)

อ่านบทความต้นทางทั้ง 4 รายการในหมวด category=4 ของ RMUTL Help Desk แบบอ่านอย่างเดียว ไม่ login และไม่ทดสอบระบบ account.rmutl.ac.th ได้แก่ H005, H006, H016 และ H008 (ต้นทางไม่ระบุวันที่ปรับปรุง)
เขียนร่างใหม่ตามแม่แบบ HT ได้ 4 ไฟล์ในหมวด account ของเว็บ เก็บใน `.work/drafts/account/` ซึ่งอยู่นอก Git และนอก build context ตาม ADR-003

| ร่าง (slug) | doc_id ที่เสนอ | source_ids |
| --- | --- | --- |
| register-rmutl-account | DOCS-ACC-HT-001 | H005 |
| reset-rmutl-account-password | DOCS-ACC-HT-002 | H006 |
| change-password-and-enable-2fa | DOCS-ACC-HT-003 | H016 |
| update-rmutl-account-profile | DOCS-ACC-HT-004 | H008 |

ทุกไฟล์มี status draft และ owner, reviewer, approval_ref เป็น null; doc_id เป็นค่าเสนอจนกว่า Knowledge Manager จะจัดสรร
ตรวจ metadata (schema) และกฎ body ของ publication ผ่านทั้ง 4 ไฟล์ ลิงก์ภายใน 16 ลิงก์ชี้ถึงกันครบ และ `markdownlint` ผ่าน 0 issues; ไม่ได้คัดลอกภาพหน้าจอ และตัดตัวอย่างชื่อผู้ใช้จากต้นทางออก (prerequisite redact ใน migration-decision)
คำค้นใน search-cases SQ01–SQ05 (ลืมรหัสผ่าน, สมัครบัญชี, เปลี่ยนรหัส, แก้เบอร์โทร, 2FA) อยู่ใน title, description หรือ tags ของร่างที่ตรงกัน; ยังไม่ได้รันค้นหาจริง สถานะ NOT_RUN คงเดิม
DUP-06 (A031, H016): ร่าง DOCS-ACC-HT-003 ระบุว่า 2FA ของ RMUTL Account แยกจาก MFA ของ Microsoft 365 ตาม action ใน duplicate-register; สถานะ DUP-06 คง OPEN
ส่วนที่ผู้ร่างเพิ่มเอง ไม่ได้มาจากต้นทาง และต้องให้ owner ตรวจ: ตารางปัญหาที่พบบ่อยทั้ง 4 ไฟล์, คำเตือนห้ามบอกรหัส OTP และข้อความว่าเจ้าหน้าที่จะไม่ขอ OTP, คำเตือนห้ามถ่ายภาพหรือส่ง QR Code, กรณีโทรศัพท์หายหรือลบแอปให้ติดต่อ Help Desk, กรณีเบอร์และอีเมลสำรองใช้ไม่ได้ให้ติดต่อ Help Desk, คำแนะนำตั้งเวลาโทรศัพท์อัตโนมัติ, ข้อความให้แจ้งหน่วยงานที่ดูแลข้อมูลเมื่อข้อมูลฐานข้อมูลกลางไม่ถูกต้อง, หมายเหตุแยก 2FA จาก Microsoft MFA
ประเด็นที่ owner ต้องยืนยันก่อน in_review: ขั้นตอนและชื่อปุ่มปัจจุบันของ account.rmutl.ac.th, ความหมายของ "ขอรหัส OTP ใหม่ได้ภายใน 2 นาที" ในต้นทาง H005, ช่องทางกู้บัญชีเมื่อเบอร์และอีเมลสำรองใช้ไม่ได้หรือเข้าแอปยืนยันตัวตนไม่ได้, ช่องทางติดต่อเฉพาะของงานบัญชีผู้ใช้ (ร่างใช้ลิงก์ Help Desk เท่านั้นเพราะต้นทางไม่ระบุ), หน่วยงานที่รับแก้ข้อมูลในฐานข้อมูลกลาง, audience (ตั้งเป็น student, staff, lecturer)
inventory, migration-decision และ owner_approval ของ H005, H006, H016, H008 คง PENDING/HOLD

CR-05 · DOCS-R06 / DOCS-R10 / DOCS-R31 · จัดทำแบบเสนอให้เจ้าของเนื้อหาตรวจ H005, H006, H016 และ H008 ไว้ที่ `.work/reviews/rmutl-account-owner-review.md` พร้อม SHA-256 ของร่างและประเด็นให้ยืนยัน
ตรวจข้อมูลกำกับ 4 ไฟล์และลิงก์ภายใน 16 จุดซ้ำแล้ว ผล `content:validate` พบเอกสาร public ที่ได้รับอนุมัติ 0 รายการ และ `content:audit` ผ่าน 112 ไฟล์
14 ธันวาคม 2569 · ผู้ขอเผยแพร่ระบุให้งานพัฒนาระบบสารสนเทศเป็นเจ้าของเนื้อหาหมวด RMUTL Account และขอให้เผยแพร่เฉพาะ H005, H006, H016 และ H008
OD-02 รอหลักฐานยืนยันผู้มีอำนาจลงนามและสิทธิ์เผยแพร่ พร้อมผลตรวจฉบับลงนามของทั้ง 4 เรื่อง OD-06 รอหลักฐานลงนามอนุญาตให้นำชุดนี้ขึ้น Production

CR-05 · เตรียมตัวอย่าง HTML สำหรับตรวจร่าง RMUTL Account ในเครื่องที่ `.work/reviews/rmutl-account-preview.html` ครอบคลุม H005, H006, H016 และ H008 ตรวจว่าลิงก์ในรายการชี้ถึงทั้ง 4 เรื่อง ไฟล์นี้อยู่ในพื้นที่ทำงานที่ Git ข้าม และ `content:audit` ของเว็บเผยแพร่ยังผ่าน 112 ไฟล์
พื้นหลังหน้าตัวอย่างใช้สีขาวตาม `--vp-c-bg` ของธีมสว่าง RMUTL Docs ผลตรวจเทมเพลตด้วย Impeccable ผ่านโดยไม่เพิ่มข้อยกเว้น

## ร่างคู่มือหมวดระบบสารสนเทศของ Help Desk (2026-12-14)

อ่านบทความต้นทางทั้ง 2 รายการในหมวด category=5 ของ RMUTL Help Desk แบบอ่านอย่างเดียว ไม่ login ไม่ติดตั้งแอป และไม่สแกน QR Code ได้แก่ H003 และ H015 (ต้นทางไม่ระบุวันที่ปรับปรุง)
แยกหมวดของเว็บตาม content-inventory: H003 อยู่หมวด systems ร่างเก็บใน `.work/drafts/systems/` และ H015 อยู่หมวด communication ร่างเก็บใน `.work/drafts/communication/` ทั้งสองโฟลเดอร์อยู่นอก Git และนอก build context ตาม ADR-003

| ร่าง (slug) | doc_id ที่เสนอ | source_ids |
| --- | --- | --- |
| install-rmutl-checkin-ios | DOCS-SYS-HT-001 | H003 |
| connect-one-rmutl-line-oa | DOCS-COM-HT-001 | H015 |

ทุกไฟล์มี status draft และ owner, reviewer, approval_ref เป็น null; doc_id เป็นค่าเสนอจนกว่า Knowledge Manager จะจัดสรร
ตรวจ metadata (schema) และกฎ body ของ publication ผ่านทั้ง 2 ไฟล์ ลิงก์ภายในชี้ไปร่างหมวด account ได้ครบ (ตรวจรวมกับร่าง account) และ `markdownlint` ผ่าน 0 issues; ไม่ได้คัดลอกภาพหน้าจอหรือ QR Code จากต้นทาง
คำค้น SQ25 (LINE แจ้งเตือน) และ SQ26 (TestFlight) อยู่ใน tags หรือ title ของร่างที่ตรงกัน; ยังไม่ได้รันค้นหาจริง สถานะ NOT_RUN คงเดิม
ลิงก์ TestFlight ใน App Store (`https://apps.apple.com/app/testflight/id899247664`) ผู้ร่างเพิ่มเองและเปิดตรวจแล้วว่าเป็นแอป TestFlight
ส่วนที่ผู้ร่างเพิ่มเอง ไม่ได้มาจากต้นทาง และต้องให้ owner ตรวจ: ตารางปัญหาที่พบบ่อยทั้งสองไฟล์, ลิงก์ TestFlight ใน App Store, กรณีรุ่นทดสอบ TestFlight หมดอายุ, คำเตือนให้กรอกรหัสผ่านเฉพาะหน้าที่เปิดจาก Rich menu ของ ONE RMUTL, การตรวจชื่อบัญชี ONE RMUTL ก่อนเพิ่มเพื่อน
ประเด็นที่ owner ต้องยืนยันก่อน in_review: H003 มีสถานะ REVIEW ใน migration-decision; QR Code หรือลิงก์ TestFlight สำหรับติดตั้ง RMUTL Checkin ที่เผยแพร่สาธารณะได้ (ร่างไม่ใส่เพราะต้นทางเป็นภาพ); RMUTL Checkin บน Android และกลุ่มผู้ใช้ (audience ตั้งเป็น staff และ lecturer แต่ต้นทางกล่าวถึงประตูหอสมุดซึ่งนักศึกษาอาจใช้ด้วย); QR Code ทางการของ ONE RMUTL; รายการระบบที่ส่งการแจ้งเตือนนอกจาก e-Office; ช่องทางติดต่อของ H015 (ต้นทางไม่ระบุ ร่างใช้ลิงก์ Help Desk); เบอร์งานพัฒนาระบบสารสนเทศ 053-921444 ต่อ 1579 ยังใช้อยู่หรือไม่
inventory, migration-decision และ owner_approval ของ H003, H015 คง PENDING/HOLD

## ร่างคู่มือแก้ปัญหาติดตั้ง Office 2021 (2026-12-14)

อ่านบทความต้นทาง H009 แบบอ่านอย่างเดียว ไม่ login และไม่ดาวน์โหลดตัวติดตั้งหรือเครื่องมือถอนการติดตั้ง บทความนี้ไม่อยู่ในหมวดใดบนหน้า Knowledgebase และไม่ระบุวันที่ปรับปรุง
เขียนร่างตามแม่แบบ TS เพราะต้นทางเป็นการแก้ปัญหา ไม่ใช่ขั้นตอนติดตั้ง เก็บใน `.work/drafts/software/` ซึ่งอยู่นอก Git และนอก build context ตาม ADR-003

| ร่าง (slug) | doc_id ที่เสนอ | source_ids |
| --- | --- | --- |
| office-2021-install-fails | DOCS-SW-TS-001 | H009 |

status draft และ owner, reviewer, approval_ref เป็น null; doc_id เป็นค่าเสนอจนกว่า Knowledge Manager จะจัดสรร
ตรวจ metadata (schema) และกฎ body ของ publication ผ่าน และ `markdownlint` ผ่าน 0 issues; คำค้น SQ23 (office2021 ลงไม่ได้) อยู่ใน tags และ title ของร่าง สถานะ NOT_RUN คงเดิม
ตามการตัดสิน UPDATE ร่างจัดเนื้อหาใหม่เป็นอาการ สาเหตุ วิธีวิเคราะห์ วิธีแก้ และยืนยันผล; ลิงก์ "เครื่องมือสนับสนุนการถอนการติดตั้ง" ในต้นทางไม่มี URL ที่อ่านได้ ผู้ร่างจึงชี้ไปหน้า Uninstall Microsoft 365 or Office from a PC ของ Microsoft ซึ่งเปิดตรวจแล้วว่าใช้กับ Office 2021
ส่วนที่ผู้ร่างเพิ่มเอง ไม่ได้มาจากต้นทาง และต้องให้ owner ตรวจ: วิธีตรวจพื้นที่ว่างและรายการ Office ที่ติดตั้ง, คำเตือนให้บันทึกงานก่อนถอน, การรีสตาร์ตหลังถอน, หัวข้อยืนยันผล, ข้อมูลที่ต้องแนบเมื่อแจ้ง Help Desk, ลิงก์หน้า Microsoft
ประเด็นที่ owner ต้องยืนยันก่อน in_review: แหล่งตัวติดตั้ง Office 2021 ของมหาวิทยาลัยและกลุ่มผู้มีสิทธิ (audience ตั้งเป็น staff และ lecturer), ชื่อเมนูบน Windows 10 ที่ต่างจาก Windows 11, ขั้นตอนถอนผ่าน Microsoft Store ยังตรงกับรุ่นปัจจุบันหรือไม่, ช่องทางติดต่อเฉพาะ (ต้นทางไม่ระบุ ร่างใช้ลิงก์ Help Desk)
inventory, migration-decision และ owner_approval ของ H009 คง PENDING/HOLD

## ร่างคู่มือจาก ARIT how-to (2026-12-14)

เลือกเฉพาะรายการ SRC-01 ที่ migration-decision เป็น MIGRATE หรือ UPDATE และมีปลายทางเป็น PDF ไม่รวม ARCHIVE, REFERENCE, RESTRICTED, REVIEW, patch ที่เป็นไฟล์ปฏิบัติการ (A001–A012) และลิงก์ logout (A025, A026)
ผู้ใช้อนุญาตให้ดาวน์โหลด PDF 11 ไฟล์จาก e-cms.rmutl.ac.th ลงโฟลเดอร์ชั่วคราวนอก repo เพื่อดึงข้อความด้วย `pdftotext`; ไม่ login ไม่เปิดลิงก์ login/logout และไม่คัดลอกภาพหน้าจอจาก PDF ลบไฟล์ PDF และข้อความที่ดึงออกหลังร่างเสร็จ
SHA-256 ของไฟล์ต้นทางที่อ่าน (เก็บเป็นหลักฐาน ยังไม่ได้แก้ evidence/source-evidence.csv):

| ID | ไฟล์ | SHA-256 |
| --- | --- | --- |
| A018 | 20160705154749_90551.pdf | 91f52c16f04fe1279abb55faac31be75e7ee474f429bf704ce77fcfd380a4c51 |
| A019 | 20160705154802_65453.pdf | e602a883a5a97a48acc642dd2286b0f0c55649b92e1617cc1643ade0afb14eab |
| A023 | 20160705154852_87287.pdf | 22f6cfde764dd97b0daf68a4f2a7473571c0274e72716fe631a24528dc761fe4 |
| A027 | 20161005091125_26945.pdf | 3a73f71fadd24a93516a8ebf04626190062f97d13f5e3223dab447078741924c |
| A030 | 20250921172017_36632.pdf | f1c1d9720cb35c479e2cc6a5b3572fd88857a36684cfe1d96e98e3e211b9121d |
| A031 | 20260210114803_28386.pdf | 0a09712bf6cca29c96dbe950a445ca581a56b4c5407940917352e80e736b725f |
| A036 | 20201016152655_58203.pdf | 6629424a15dc62ee6830ca451f6c14a6f096f6a6e9bccb3a3b26c17383d2bf04 |
| A039 | 20250929141109_76038.pdf | cdaa68fdb54b323bb6f6360c76bc93159d365a68c2b316da64c59b4f75e8fd72 |
| A043 | 20260410092307_13476.pdf | 454bd4b09aebdd586b3162b5923133059bf401da7c57f9ff0c8c4c38f4d56cfe |
| A054 | 20160901092001_44665.pdf | 8fb5c9f2ab3e744c8e4c5b4a01aeae081baaec28c8c8be9cb770ba04af48964b |
| A059 | 20220902152517_19608.pdf | 0d2a55fe990999c864056b8bd8f048d3ca6842d37d04c3f92b4474ff0439b5d5 |

ร่างใหม่ 9 ไฟล์ เก็บใน `.work/drafts/<category>/` นอก Git และนอก build context ตาม ADR-003

| ร่าง (slug) | doc_id ที่เสนอ | source_ids |
| --- | --- | --- |
| network/connect-forticlient-vpn-windows | DOCS-NET-HT-001 | A043 |
| network/connect-wifi-internet-rmutl | DOCS-NET-HT-002 | A018, A019, A023 |
| network/connect-eduroam | DOCS-NET-HT-003 | A027 |
| network/lan-internet-authentication | DOCS-NET-HT-004 | A030 |
| network/find-device-mac-address | DOCS-NET-HT-005 | A039 |
| account/set-up-microsoft-mfa | DOCS-ACC-HT-005 | A031 |
| software/install-adobe-creative-cloud-windows | DOCS-SW-HT-003 | A036 |
| software/autodesk-education-download | DOCS-SW-HT-004 | A059 |
| collaboration/connect-university-email-mobile | DOCS-COL-HT-001 | A054 |

ทุกไฟล์มี status draft และ owner, reviewer, approval_ref เป็น null; doc_id เป็นค่าเสนอจนกว่า Knowledge Manager จะจัดสรร
ตรวจ metadata (schema) และกฎ body ของ publication ผ่านทั้ง 22 ร่างในพื้นที่ทำงาน ไม่มี doc_id ซ้ำ ลิงก์ภายใน 67 ลิงก์ชี้ถึงกันครบ และ `markdownlint` ผ่าน 0 issues; ลิงก์ภายนอกใหม่เปิดได้ (helpx.adobe.com และ autodesk.com ตรวจผ่านเบราว์เซอร์เพราะปฏิเสธ curl)
คำค้น SQ06, SQ07, SQ11–SQ15, SQ21, SQ24, SQ30 อยู่ใน title, description หรือ tags ของร่างที่ตรงกัน; ยังไม่ได้รันค้นหาจริง สถานะ NOT_RUN คงเดิม
ข้อเสนอรวม: A018, A019, A023 (Wi-Fi แยกตามระบบปฏิบัติการ) รวมเป็น DOCS-NET-HT-002 เพราะขั้นตอนเหมือนกันเกือบทั้งหมด; ยังไม่ได้เพิ่มใน duplicate-register รอ owner ตัดสิน
DUP-05 (A043, A044): ร่างจาก A043 เท่านั้น ไม่ได้อ่านหรือรวม A044 ตาม action "do not auto merge"; DUP-06 (A031, H016): ร่าง MFA ระบุว่าแยกจาก 2FA ของ RMUTL Account; สถานะ DUP คง OPEN
ส่วนที่ผู้ร่างตัดออกจากต้นทาง: A031 วิธีที่ 2 (ตั้งค่า Google Authenticator กับบัญชี Gmail ซึ่งไม่ใช่บัญชี Microsoft ของมหาวิทยาลัย) และตัวอย่างเบอร์โทรศัพท์; A039 วิธีดูผ่าน Router, Firewall, PBX และตัวอย่าง IP Address; A054 ประกาศย้ายระบบปี 2558, ลิงก์ http และข้อจำกัดของแอป Outlook บนมือถือ; A059 ตัวอย่างอีเมล
ส่วนที่ผู้ร่างเพิ่มเอง ไม่ได้มาจากต้นทาง และต้องให้ owner ตรวจ: ตารางปัญหาที่พบบ่อยทุกไฟล์, คำเตือนให้ดาวน์โหลด FortiClient จาก Fortinet เท่านั้น, คำเตือนตรวจที่อยู่เว็บก่อนกรอกรหัสผ่าน LAN, คำเตือน IMAP/POP3 ก่อนลบบัญชีอีเมล (ต้นทางมีเป็นหมายเหตุ), คำเตือนอัปโหลดเอกสารเฉพาะ autodesk.com, ข้อแนะนำปิด Private MAC address, ขั้นตอน Add method ของ Microsoft Authenticator ที่ต้นทางไม่ได้เขียนชัด, ลิงก์ helpx และ eduroam.rmutl.ac.th แบบ https (ต้นทางเป็น http), ลิงก์ outlook.office365.com สำหรับเข้าอีเมลผ่านเว็บ
ประเด็นที่ owner ต้องยืนยันก่อน in_review: Wi-Fi และ eduroam ใช้บัญชีใด (ต้นทางปี 2016 เขียนว่า "ชื่อผู้ใช้งานของ wifi เดิม") และขั้นตอนบนระบบปฏิบัติการปัจจุบัน; ลิงก์สั้น `rmutl.link/login` และ `rmutl.link/logout` ของ A030 (ร่างใส่เป็นข้อความ ไม่ทำเป็นลิงก์) และวิทยาเขตที่ใช้; กลุ่มผู้มีสิทธิใช้ VPN; ขั้นตอนลงทะเบียนอุปกรณ์ที่ใช้ MAC Address; A036 ใช้การเข้าสู่ระบบด้วยอีเมล ขัดกับ H010 ที่เป็น Shared Device License; ขั้นตอน Autodesk Education ปัจจุบันและสิทธิของบุคลากร; แอปอีเมลที่แนะนำบนมือถือ; เบอร์ 053-921444 ต่อ 1576 และชื่อ ARITRMUTL.OFFICIAL
inventory, migration-decision และ owner_approval ของรายการทั้ง 11 คง PENDING/HOLD; evidence_level ใน content-inventory ยังไม่ได้ปรับ (เสนอปรับเป็น PDF_TEXT_EXTRACTED พร้อม hash เมื่อ owner เห็นชอบ)

## ร่างคู่มือ FortiClient VPN ระบบอื่นจาก ARIT how-to (2026-12-14)

ผู้ใช้อนุญาตให้ดาวน์โหลด PDF 4 ไฟล์ของกลุ่ม FortiClient VPN ซึ่งยังมีสถานะ REVIEW ใน migration-decision ลงโฟลเดอร์ชั่วคราวนอก repo ดึงข้อความด้วย `pdftotext` แล้วลบไฟล์หลังร่างเสร็จ; ร่างเป็นข้อเสนอจนกว่า owner ตัดสินการย้าย

| ID | ไฟล์ | SHA-256 |
| --- | --- | --- |
| A040 | 20260410092135_12827.pdf | 636599a64091591c0076e74cf73595dd6348de563d14919ddb88443806d3ebd7 |
| A041 | 20260410092157_89415.pdf | 7157e4d834b962f681936c0aeff10508694f9ec55bc72c161cfd6410310dd65d |
| A042 | 20260410092218_45141.pdf | ddd932b20d8178f6371d989584c1ed643149915049740536c2bdbbd2d1e2f0b6 |
| A044 | 20240422152234_88618.pdf | 454bd4b09aebdd586b3162b5923133059bf401da7c57f9ff0c8c4c38f4d56cfe |

DUP-05 (A043, A044): SHA-256 ของสองไฟล์ตรงกันทุกไบต์ เนื้อหาเหมือนกัน จึงไม่ทำร่างแยกให้ A044 และระบุไว้ในประวัติของ DOCS-NET-HT-001; เสนอให้ owner ปิด DUP-05 แบบรวม แต่สถานะใน duplicate-register คง OPEN

| ร่าง (slug) | doc_id ที่เสนอ | source_ids |
| --- | --- | --- |
| network/connect-forticlient-vpn-android | DOCS-NET-HT-006 | A040 |
| network/connect-forticlient-vpn-ios | DOCS-NET-HT-007 | A041 |
| network/connect-forticlient-vpn-macos | DOCS-NET-HT-008 | A042 |

เพิ่มลิงก์ไปร่างทั้งสามในส่วนเอกสารที่เกี่ยวข้องของ DOCS-NET-HT-001
ตรวจ metadata และกฎ body ผ่านทั้ง 25 ร่างในพื้นที่ทำงาน ไม่มี doc_id ซ้ำ ลิงก์ภายใน 81 ลิงก์ชี้ถึงกันครบ และ `markdownlint` ผ่าน 0 issues; คำค้น SQ09 (VPN iOS) และ SQ10 (VPN Mac) อยู่ใน title และ tags สถานะ NOT_RUN คงเดิม
ส่วนที่ผู้ร่างตัดหรือเปลี่ยนจากต้นทาง: ไม่ใส่ลิงก์สั้น `rmutl.link/FORTIVPN`; ไม่ใส่คำแนะนำให้เลือก "Don't warn me when opening applications on this disk image" ของ A042 เพราะลดการป้องกันของ macOS โดยให้ตรวจแหล่งไฟล์แล้วคลิก Open แทน; A041 เขียนว่า "View in Mac App Store" ร่างเขียนเป็นแตะ Get ใน App Store
ส่วนที่ผู้ร่างเพิ่มเอง ต้องให้ owner ตรวจ: ตารางปัญหาที่พบบ่อย, เส้นทาง VPN & Device Management บน iOS, เส้นทาง Login Items & Extensions บน macOS, การกรอกรหัสผ่านเครื่องตอนติดตั้งบน macOS
ประเด็นที่ owner ต้องยืนยันก่อน in_review: ตัดสินการย้าย A040–A042 จาก REVIEW, กลุ่มผู้มีสิทธิใช้ VPN, ปลายทางของ `rmutl.link/FORTIVPN`, รูปแบบ Remote Gateway ที่ต่างกันระหว่างระบบ (`sslvpn.rmutl.ac.th` กับพอร์ต 443 บน Windows, `https://sslvpn.rmutl.ac.th:443` บน iOS, `https://sslvpn.rmutl.ac.th` บน macOS)
inventory, migration-decision และ owner_approval ของ A040, A041, A042, A044 คง PENDING/HOLD

## ร่างคู่มือจาก ARIT how-to กลุ่ม REVIEW ที่ไม่ใช่ ERP (2026-12-14)

ผู้ใช้อนุญาตให้ดาวน์โหลด PDF 6 ไฟล์ซึ่งยังมีสถานะ REVIEW ลงโฟลเดอร์ชั่วคราวนอก repo ดึงข้อความด้วย `pdftotext` แล้วลบไฟล์หลังร่างเสร็จ; ร่างเป็นข้อเสนอจนกว่า owner ตัดสินการย้าย

| ID | ไฟล์ | SHA-256 |
| --- | --- | --- |
| A013 | 20170314092457_58486.pdf | 7a0c55f8aa90fbd6a1249f504254691ff9dd5679c96f1a14574524517a7ad4cc |
| A014 | rmutl-website-doc-update.pdf | 2ce517b53d418c3dca106e793b554c631ae962fa8e455fabea89b684e5dd81e1 |
| A017 | 20240612142338_48804.pdf | 31b0c77b507c898837bb0a1ed1e50ff44fc60807e971180843168954dbd77dad |
| A029 | 20200129152500_56590.pdf | 23149dc5ff8d115a952f9a10ace159e727d24a8969b7ffd95b3ffd68ec3a64d0 |
| A032 | 20250122170508_45902.pdf | c2dbe4b89c619bf4704ded2dbde87bf92a5c463e1639c0bd15da08f3739e1339 |
| A033 | 20250122170536_79264.pdf | b5b2806c94a1859050fe97e179830a3dc8a05c2e3e9e5673b4a25a76b16a8ee0 |

A014 เดิมบันทึกเป็น ACCESS_FAILED ใน source-evidence แต่ครั้งนี้ดาวน์โหลดได้ (HTTP 200); ยังไม่ได้แก้ evidence/source-evidence.csv เสนอให้ปรับเมื่อ owner เห็นชอบ

| ร่าง (slug) | doc_id ที่เสนอ | source_ids |
| --- | --- | --- |
| systems/register-digital-card | DOCS-SYS-HT-002 | A017 |
| network/connect-iot-devices | DOCS-NET-HT-009 | A029 |
| communication/use-ip-phone | DOCS-COM-HT-002 | A032, A033 |
| systems/web-cms-quick-start | DOCS-SYS-HT-003 | A014 |

A013 (เอกสารอบรมการใช้งานระบบสารสนเทศ มี.ค. 2560) ไม่ได้ร่าง: เป็นเอกสารประกอบการอบรมรวมหลายระบบ อ้างเมนูสมัครใช้บริการและเปลี่ยนรหัสผ่านบนเว็บ ARIT ซึ่งปัจจุบันใช้ account.rmutl.ac.th แทน และอ้าง regis2015.rmutl.ac.th; เสนอให้ owner พิจารณาเปลี่ยนเป็น ARCHIVE
ตรวจ metadata และกฎ body ผ่านทั้ง 29 ร่างในพื้นที่ทำงาน ไม่มี doc_id ซ้ำ ลิงก์ภายใน 85 ลิงก์ชี้ถึงกันครบ และ `markdownlint` ผ่าน 0 issues
ข้อมูลที่ไม่ได้นำเข้าร่างเพราะเป็นข้อมูลภายในหรือรหัสผ่าน: รหัสเข้าโหมดตั้งค่าของ IP Phone, ที่อยู่ IP ของ Call Server, ชื่อผู้ใช้ผู้ดูแลหน้าเว็บของเครื่อง, ขั้นตอนตั้งค่าเครือข่ายและลงทะเบียนเลขหมาย, ฟังก์ชันบันทึกเสียงที่ต้องเข้าหน้าเว็บผู้ดูแล; ตัวอย่างรหัสคำขอใน A029; เสนอให้ owner แยกส่วนตั้งค่า IP Phone เป็นเอกสาร internal สำหรับเจ้าหน้าที่
ลิงก์ในต้นทางที่ตรวจ: `webs.rmutl.ac.th/login` ใน A014 redirect ไป `https://e-cms.rmutl.ac.th/login` ร่างจึงใช้ปลายทางใหม่; `noc.rmutl.ac.th` ใน A029 เชื่อมต่อไม่ได้ทั้ง http และ https ขณะร่าง ผู้ร่างจึงเสนอให้แจ้งผ่าน Help Desk แทน
ส่วนที่ผู้ร่างเพิ่มเอง ต้องให้ owner ตรวจ: ตารางปัญหาที่พบบ่อย, ช่องทางแจ้งขอเชื่อมต่อ IoT ผ่าน Help Desk, การปิดสุ่ม MAC Address ในร่าง IoT, ลิงก์ไปคู่มือ RMUTL Checkin ในร่าง Digital Card
ประเด็นที่ owner ต้องยืนยันก่อน in_review: ตัดสินการย้าย A014, A017, A029, A032, A033 จาก REVIEW; LINE ID หรือ QR Code ของ Digital Card RMUTL และกลุ่มผู้ใช้ (audience ตั้งรวม public เพราะต้นทางมีบัตรบุคคลทั่วไป); ช่องทางขอเชื่อมต่อ IoT ปัจจุบัน; รหัสโทรออกสายนอกและรหัสโทรข้ามวิทยาเขตของ IP Phone (ต้นทางเป็นภาพ ดึงข้อความไม่ได้); รหัสรับสายแทน Pick-up Direct (ต้นทางเขียน `*2` แต่ตัวอย่างใช้ `*1`); เมนูตั้งปุ่มโทรด่วนและเสียงเรียกเข้าที่ต้นทางระบุเป็น Menu แล้วกด 2 เหมือนกัน; การแยกคู่มือระบบจัดการเว็บไซต์รายเมนู
inventory, migration-decision และ owner_approval ของรายการทั้ง 6 คง PENDING/HOLD

## ร่างคู่มือ Microsoft 365 จากลิงก์ goo.gl และประเมินคู่มือ ERP (2026-12-14)

ลิงก์ goo.gl ของ A055–A057 ยัง redirect ได้ (301 ไป https แล้ว 302) ไปยังหน้าข่าว ARIT ปี 2559 ได้แก่ news/1244, news/1340 และ news/1450 ซึ่งไม่มีเนื้อหาเป็นข้อความ แต่ฝัง PDF ไว้; ผู้ใช้อนุญาตให้ดาวน์โหลด PDF 3 ไฟล์นั้นพร้อม PDF กลุ่ม ERP 9 ไฟล์ลงโฟลเดอร์ชั่วคราวนอก repo ดึงข้อความด้วย `pdftotext` แล้วลบไฟล์หลังร่างเสร็จ
การดาวน์โหลด A055 ครั้งแรกได้หน้า HTML ขนาด 2,373 ไบต์แทน PDF; ดาวน์โหลดซ้ำหนึ่งครั้งได้ PDF 15 หน้า hash ด้านล่างเป็นของไฟล์ PDF ที่ใช้ร่าง

| ID | ไฟล์ | SHA-256 |
| --- | --- | --- |
| A045 | 20160705150721_63444.pdf | 5dfb064b79b3a4686921ed51a052d288b490c60ad19509ba4fa9b77f2316377c |
| A046 | 20160705150750_89372.pdf | 8ed0074fbe710813460e7f1c1824f66efc16935204101e4b23d248bb7e76d4f6 |
| A047 | 20160705150819_78816.pdf | 121405e6920b9a2ae82a55f308d90978c2e9d88af6f1a7485a6c6db75e504dbd |
| A048 | 20160705150955_21310.pdf | 982e1e6d1b78666c9f68d1ab4670251ab2957d4157382f3c616c6d3ea61a0353 |
| A049 | 20160705151011_59893.pdf | 69c8e70d5b074879628cda26fa63a933b33b00ac8b903a23bd3d5aef4ae99b0c |
| A050 | 20160705151026_89850.pdf | 047d980fbe7ff9ad984939bfdc7da96591b31bdef1d341a19fdc4af453545554 |
| A051 | 20160705151040_42222.pdf | 77d310ed9026e1a2ef01cd9f0b02237e4074b1bdb089956d89f215df357dd487 |
| A052 | 20200724094301_54809.pdf | 24b1bd87f2108dce24c0e3aef2c4ca4c664fc15027a805d2435f3f4ebbe0e909 |
| A053 | 20200911123147_18343.pdf | 9030b6ba73be8096bbe2c62955b8f4b3ec6dc4d8388579456c3caefc4f14cb16 |
| A055 | 20160707090338_61010.pdf (ฝังใน news/1244) | 6309f34f1da116fa4f9de4b75a45acf2f4f7d3453b89629fb56c6039d7aeff98 |
| A056 | 20160708152917_96168.pdf (ฝังใน news/1340) | f6d6054019ea9a6663d4b5ccf8dfb5e9ccb7518658e7c71fa602b8952b6671a3 |
| A057 | 20160721123040_99482.pdf (ฝังใน news/1450) | 3333d7e392389034623116a8174a985ccb57041914ff760981fa11480bddb00f |

| ร่าง (slug) | doc_id ที่เสนอ | source_ids |
| --- | --- | --- |
| collaboration/create-microsoft-forms | DOCS-COL-HT-002 | A055 |
| collaboration/schedule-meetings-outlook-calendar | DOCS-COL-HT-003 | A056 |
| collaboration/use-outlook-mobile-app | DOCS-COL-HT-004 | A057 |

แก้ร่าง collaboration/connect-university-email-mobile เพิ่มลิงก์ไปร่าง use-outlook-mobile-app ในเอกสารที่เกี่ยวข้อง
ตรวจ metadata และกฎ body ผ่านทั้ง 32 ร่างในพื้นที่ทำงาน ไม่มี doc_id ซ้ำ ลิงก์ภายใน 95 ลิงก์ชี้ถึงกันครบ และ `markdownlint` ผ่าน 0 issues; `forms.office.com` redirect ไป `forms.cloud.microsoft` ร่างยังใช้ชื่อโดเมนเดิมซึ่งใช้ได้
ส่วนที่ไม่ได้นำเข้าร่าง: แอป OWA สำหรับ iOS และ Android ใน A056 ซึ่ง Microsoft เลิกให้บริการแล้ว (ร่างชี้ไปแอป Outlook แทน); ขั้นตอนกรอกรหัสผ่าน Apple ID; เบอร์ภายในของผู้จัดทำเดิม
ส่วนที่ผู้ร่างเพิ่มเอง ต้องให้ owner ตรวจ: Quiz และคำเตือนข้อมูลส่วนบุคคลในร่าง Forms, การดาวน์โหลดคำตอบเป็น Excel, การยกเลิกนัดหมายและการดูปฏิทินผู้อื่นแบบปัจจุบัน, การตรวจผู้พัฒนาแอป, ตารางปัญหาที่พบบ่อย; ชื่อเมนูทั้งหมดอิงหน้าจอปี 2016 และต้องตรวจกับหน้าจอปัจจุบัน

ERP (A045–A053) ไม่ได้ร่าง เหตุผลและข้อเสนอ:

- A045–A051 เป็นคู่มือผู้ใช้ระบบ ERP (Microsoft Dynamics AX) ปี 2016 ที่บริษัทผู้รับจ้างพัฒนาระบบจัดทำ รวม 451 หน้า ครอบคลุมระบบเจ้าหนี้ รับเงินและกระทบยอดธนาคาร สินทรัพย์ถาวร สินค้าคงคลัง ลูกหนี้เงินยืม บัญชีแยกประเภท และงบประมาณ; ผู้ใช้เป็นเจ้าหน้าที่การเงินและพัสดุ ต้องให้ owner ยืนยันก่อนว่าระบบยังใช้งาน และยืนยันสิทธิเผยแพร่เนื้อหาที่ผู้รับจ้างจัดทำ
- เสนอโครง ถ้า owner ยืนยันว่ายังใช้: หน้า ERP ภาพรวม 1 หน้า (visibility internal) ลิงก์ไปคู่มือต้นฉบับรายระบบ แทนการเขียนใหม่ทั้ง 451 หน้า; แยก HT สั้นเฉพาะงานที่ผู้ใช้ทั่วไปทำบ่อย เช่น ตรวจงบประมาณคงเหลือ จองเงินงบประมาณ และเบิกวัสดุ; ถ้าไม่ใช้แล้ว เสนอ ARCHIVE ทั้ง 7 รายการ
- A052 (แก้ Logon error ปี 2020) ให้ผู้ใช้ตั้ง DNS ของเครื่องเป็นที่อยู่ IP ภายในด้วยตนเอง เป็นวิธีแก้เฉพาะหน้าที่เปลี่ยนการตั้งค่าเครือข่ายของเครื่อง และเปิดเผยที่อยู่ภายใน; ไม่ควรเผยแพร่สาธารณะ เสนอ ARCHIVE หรือเขียนใหม่เป็น TS internal ที่ให้ติดต่อเจ้าหน้าที่
- A053 (เพิ่มรายชื่อคณะกรรมการตรวจรับ ปี 2020) มี 1 หน้า เป็นภาพทั้งหมด ดึงข้อความได้เพียงชื่อเรื่อง จึงร่างจากหลักฐานไม่ได้ ต้องให้ owner ส่งขั้นตอนเป็นข้อความ
- ICDL (A015, A016) เป็น .rar ซึ่งเครื่องนี้ไม่มีเครื่องมือเปิด และ MATLAB (A037) เป็น .zip ยังไม่ได้ดาวน์โหลด

inventory, migration-decision และ owner_approval ของรายการทั้ง 12 คง PENDING/HOLD

## ร่างคู่มือหมวด security จาก ARIT how-to (2026-12-14)

หัวข้อ "วิธีป้องกันมัลแวร์ WannaCrypt" ในหน้า ARIT how-to ปี 2017 มี 12 รายการ; อ่านเฉพาะปลายทางของลิงก์จากหน้าอ้างอิง ไม่เปิดปลายทาง
A001–A006 ชี้ไปไฟล์ `.exe` และ `.msu` ของ KB4012598 บน download.windowsupdate.com ผ่าน http สำหรับ Windows XP, Windows 8 และ Server 2003; ไม่ดาวน์โหลดตามข้อห้าม fetch executable patch; ต้นทางมีป้ายกำกับผิด คือ "Windows Server 2003 SP 2(32bit)" ปรากฏสองครั้ง และครั้งที่สองชี้ไปไฟล์ x64 ซึ่งเป็นไฟล์เดียวกับ XP SP2(64bit); เสนอ ARCHIVE ตาม migration-decision
A007–A009, A011, A012 เป็น PDF วิธีอัปเดต XP, 7, 8/8.1, Server 2008 R2 และ Server 2012 R2 ปี 2017 ซึ่งระบบปฏิบัติการสิ้นสุดการสนับสนุนแล้ว; ไม่ดาวน์โหลดและเสนอ ARCHIVE ตาม migration-decision
ผู้ใช้อนุญาตให้ดาวน์โหลด A010 ไฟล์เดียวลงโฟลเดอร์ชั่วคราวนอก repo ดึงข้อความด้วย `pdftotext` แล้วลบไฟล์หลังร่างเสร็จ

| ID | ไฟล์ | SHA-256 |
| --- | --- | --- |
| A010 | 20170515125516_54335.pdf | 2aa013ebdd89b4af000cfe4d50a1418d057c5ba491b38a1b3d14217cf745b137 |

| ร่าง (slug) | doc_id ที่เสนอ | source_ids |
| --- | --- | --- |
| security/update-windows | DOCS-SEC-HT-001 | A010 |

ตรวจ metadata และกฎ body ผ่านทั้ง 33 ร่างในพื้นที่ทำงาน ไม่มี doc_id ซ้ำ ลิงก์ภายในชี้ถึงกันครบ และ `markdownlint` ผ่าน 0 issues
ต้นทาง A010 มีเพียง 3 ขั้นสำหรับ Windows 10; ส่วนที่ผู้ร่างเพิ่มเอง ต้องให้ owner ตรวจ: ขั้นตอน Windows 11, คำเตือนการสิ้นสุดการสนับสนุน Windows 10 เดือนตุลาคม 2025 และ ESU, ตารางปัญหาที่พบบ่อย, ลิงก์ Windows Update FAQ ของ Microsoft
ตรวจรายการอื่นที่ยังไม่มีร่างแล้วไม่ต้องร่างเพิ่ม: A035 นับรวมกับ H010 แล้ว (DUP-03); ลิงก์ออกจากระบบ A025, A026 เป็น REFERENCE และร่าง lan-internet-authentication ครอบคลุมแล้ว โดยไม่ได้เปิดลิงก์ออกจากระบบ
inventory, migration-decision และ owner_approval ของ A001–A012 คง PENDING/HOLD

## ร่างเนื้อหาเสนอใหม่ P002 วิธีแจ้งปัญหา (2026-12-14)

ผู้ใช้สั่งให้ร่าง P002 ซึ่งเป็นรายการ PROPOSED ใน `inventory/proposed-content.csv` ไม่มีเอกสารต้นทางใน inventory; ร่างนี้จึงเป็นเนื้อหาเสนอใหม่ ไม่ใช่การย้ายเอกสาร และตั้ง `source_ids: []` กับ `original_author_ref: null` โดยไม่อ้าง inventory ID ใด

| ร่าง (slug) | doc_id ที่เสนอ | proposal_id |
| --- | --- | --- |
| support/report-it-problem | DOCS-SUP-HT-001 | P002 |

หลักฐานที่ใช้: เปิดอ่านอย่างเดียวหน้าแรก, หน้าเลือกหมวด `index.php?a=add`, แบบฟอร์มหมวดอินเทอร์เน็ต `index.php?a=add&category=3` และหน้า `ticket.php` ของ RMUTL Help Desk (ระบบ HESK) ในวันที่ร่าง ไม่ได้ส่งแบบฟอร์ม ไม่ได้ขอ Tracking ID และไม่ได้ login; เบอร์โทรและอีเมลติดต่อมาจาก footer เว็บไซต์สำนักวิทยบริการฯ
ตรวจ metadata และกฎ body ผ่านทั้ง 34 ร่างในพื้นที่ทำงาน ไม่มี doc_id ซ้ำ ลิงก์ภายใน 96 ลิงก์ชี้ถึงกันครบ และ `markdownlint` ผ่าน 0 issues
ส่วนที่ผู้ร่างเขียนเอง ต้องให้ owner ตรวจ: ตัวอย่างเรื่องในแต่ละหมวด, เกณฑ์เลือกความสำคัญ, คำเตือนห้ามส่งรหัสผ่าน OTP และ QR Code, ตารางปัญหาที่พบบ่อย; ฟอร์มที่ตรวจเป็นของหมวดอินเทอร์เน็ตเท่านั้น หมวดอื่นอาจมีช่องต่างกัน
ประเด็นที่ owner ต้องยืนยันก่อน in_review: ตัวเลือกเขตพื้นที่ในแบบฟอร์มมีเพียง เชียงใหม่ เจ็ดยอด จอมทอง และดอยสะเก็ด ไม่มีเชียงราย น่าน ตาก พิษณุโลก และลำปาง ต้องยืนยันว่าเขตพื้นที่อื่นแจ้งผ่าน Help Desk นี้หรือช่องทางอื่น; ระยะเวลาตอบกลับ; เบอร์ติดต่อที่ใช้ในคู่มือ; ก่อนเปลี่ยนเป็น approved ต้องกำหนด `original_author_ref` เพราะ schema กำหนดให้มี source_ids หรือ original_author_ref อย่างใดอย่างหนึ่ง
เสนอให้ owner ปรับสถานะ P002 ใน proposed-content จาก NOT_AUTHORED เป็นสถานะที่ระบุว่ามีร่างแล้ว; ยังไม่ได้แก้ไฟล์ inventory

## ร่างเนื้อหาเสนอใหม่ P003 ศูนย์รวมบริการดิจิทัล (2026-12-14)

ผู้ใช้สั่งให้ร่าง P003 "ONE RMUTL service catalog help" ซึ่งเป็นรายการ PROPOSED ไม่มีเอกสารต้นทางใน inventory; ร่างนี้เป็นเนื้อหาเสนอใหม่ ตั้ง `source_ids: []` และ `original_author_ref: null`
หลักฐานสาธารณะของชื่อ ONE RMUTL ที่พบมีเพียง LINE OA `@onermutl` (H015); one.rmutl.ac.th และ onermutl.rmutl.ac.th เชื่อมต่อไม่ได้; service.rmutl.ac.th เป็นระบบแจ้งซ่อมของกองพัฒนาอาคารสถานที่; ศูนย์รวมบริการที่พบคือ RMUTL e-Service (`https://e-service.rmutl.ac.th/`) ซึ่งพบจากลิงก์ PhoneBook บนหน้าแรก `www.rmutl.ac.th` และมี 35 บริการในวันที่ร่าง ร่างจึงอธิบาย RMUTL e-Service

| ร่าง (slug) | doc_id ที่เสนอ | proposal_id |
| --- | --- | --- |
| systems/find-services-rmutl-e-service | DOCS-SYS-HT-004 | P003 |

หลักฐานที่ใช้: เปิดอ่าน RMUTL e-Service แบบไม่ login; เลือก "ดูทั้งหมด" ในหน้าต่างถามกลุ่มผู้ใช้ ซึ่งระบบเก็บค่าไว้ใน localStorage ของเบราว์เซอร์ทดสอบ (`rmutl_portal_audience`); เปิดหน้าต่างรายละเอียดของ RMUTL Account เพื่อดูปุ่ม "ไปที่บริการ" (`/portal/go/account`) และ "คู่มือการใช้งาน" (Help Desk article 5) โดยไม่คลิกไปบริการ ไม่กดถูกใจ และไม่เปิดหน้าสถิติ; หน้าเว็บตั้ง cookie Google Analytics ของระบบเอง
ไม่ได้นำจำนวนการเข้าใช้ของแต่ละบริการเข้าร่าง เพราะเปลี่ยนตลอด; ตารางตัวอย่างบริการเลือกจาก 35 รายการ; ชื่อ "QR Code Genarator" ในต้นทางสะกดผิด ร่างใช้ "QR Code Generator"
แก้ร่าง support/report-it-problem (P002): พบบริการ "แจ้งปัญหาการใช้งาน เชียงราย" แยกใน RMUTL e-Service จึงเพิ่มคำแนะนำในตารางปัญหาที่พบบ่อยกรณีไม่พบเขตพื้นที่ และเพิ่มลิงก์ไปร่าง P003; เขตพื้นที่อื่นที่ไม่อยู่ในแบบฟอร์ม Help Desk ยังต้องให้ owner ยืนยัน
ตรวจ metadata และกฎ body ผ่านทั้ง 35 ร่างในพื้นที่ทำงาน ไม่มี doc_id ซ้ำ ลิงก์ภายใน 102 ลิงก์ชี้ถึงกันครบ และ `markdownlint` ผ่าน 0 issues
ส่วนที่ผู้ร่างเขียนเอง ต้องให้ owner ตรวจ: การจัดกลุ่มตารางตัวอย่างบริการ, การเก็บรายการโปรดในเบราว์เซอร์ (ยืนยันเฉพาะกลุ่มผู้ใช้; รายการโปรดยังไม่ได้ทดสอบ), ตารางปัญหาที่พบบ่อย
ประเด็นที่ owner ต้องยืนยันก่อน in_review: RMUTL e-Service คือ service catalog ที่ P003 และ ARCHITECTURE.md หมายถึงหรือไม่ และสัมพันธ์กับชื่อ ONE RMUTL อย่างไร; owner ของ RMUTL e-Service; ก่อนเปลี่ยนเป็น approved ต้องกำหนด `original_author_ref`
เสนอให้ owner ปรับสถานะ P003 ใน proposed-content จาก NOT_AUTHORED; ยังไม่ได้แก้ไฟล์ inventory

## ร่างเนื้อหาเสนอใหม่ P004 การรับมือฟิชชิ่ง (2026-12-14)

ผู้ใช้สั่งให้ร่าง P004 "Phishing awareness" ซึ่งเป็นรายการ PROPOSED ไม่มีเอกสารต้นทางใน inventory; ร่างนี้เป็นเนื้อหาเสนอใหม่ ตั้ง `source_ids: []` และ `original_author_ref: null`

| ร่าง (slug) | doc_id ที่เสนอ | proposal_id |
| --- | --- | --- |
| security/recognize-phishing-email | DOCS-SEC-HT-002 | P004 |

หลักฐานที่ใช้: เปิดอ่านอย่างเดียวหมวดข่าว "ความปลอดภัยไซเบอร์" ของเว็บไซต์สำนักวิทยบริการฯ และข่าว `arit.rmutl.ac.th/news/34409` "เตือนภัยระวังฟิชชิ่ง (Phishing)! หลอกระงับบัญชีอีเมลบุคลากรและนักศึกษา มทร.ล้านนา" ลงวันที่ 15 ตุลาคม 2569 รายงานโดยงานรักษาความปลอดภัยทางไซเบอร์; จุดสังเกต แนวทางปฏิบัติ และขั้นตอนเมื่อเผลอกรอกรหัสผ่านในร่างมาจากข่าวนี้; ข่าวนี้ไม่อยู่ใน inventory เสนอให้ owner พิจารณาเพิ่มเป็นรายการต้นทาง
ไม่นำเข้าร่าง: ที่อยู่อีเมลผู้ส่ง โดเมนลิงก์ย่อ และหัวข้ออีเมลของผู้โจมตีที่ปรากฏในข่าว (อาจเป็นบัญชีของบุคคลอื่นที่ถูกยึด และเปลี่ยนได้ตลอด); ลิงก์คู่มือ MFA ในข่าว (news/31704) ร่างชี้ไปร่าง account/set-up-microsoft-mfa แทน
ส่วนที่ผู้ร่างเขียนเอง ต้องให้ owner ตรวจ: คำอธิบายความหมายของฟิชชิ่ง, คำแนะนำให้พิมพ์ที่อยู่เว็บไซต์ทางการเองแทนกดลิงก์, ตารางปัญหาที่พบบ่อย รวมกรณีได้รับคำขอ MFA ที่ไม่ได้เริ่มเอง
ประเด็นที่ owner ต้องยืนยันก่อน in_review: มหาวิทยาลัยต้องการให้ผู้ใช้รายงานอีเมลฟิชชิ่งด้วยปุ่ม Report ของ Outlook หรือส่งต่อไปยังที่อยู่ใด นอกจากลบอีเมล; ก่อนเปลี่ยนเป็น approved ต้องกำหนด `original_author_ref`
ตรวจ metadata และกฎ body ผ่านทั้ง 36 ร่างในพื้นที่ทำงาน ไม่มี doc_id ซ้ำ ลิงก์ภายในชี้ถึงกันครบ และ `markdownlint` ผ่าน 0 issues
เสนอให้ owner ปรับสถานะ P004 ใน proposed-content จาก NOT_AUTHORED; ยังไม่ได้แก้ไฟล์ inventory

## ตรวจหลักฐานสำหรับเนื้อหาเสนอใหม่ P001 Open API (2026-12-14)

ผู้ใช้สั่งให้ร่าง P001 "Open API getting started" ยังไม่ได้ร่าง เพราะไม่พบเอกสาร API สาธารณะของมหาวิทยาลัย; คู่มือเริ่มต้นใช้ API ต้องระบุ base URL วิธียืนยันตัวตน วิธีขอสิทธิ endpoint และข้อจำกัด ซึ่งถ้าเขียนโดยไม่มีหลักฐานจะเป็นการสร้างข้อมูลต้นทางสมมติ
ตรวจแบบอ่านอย่างเดียว: `api.rmutl.ac.th`, `openapi.rmutl.ac.th`, `developer.rmutl.ac.th` และ `data.rmutl.ac.th` เชื่อมต่อไม่ได้; `e-service.rmutl.ac.th/api` ตอบ 404; `dev.rmutl.ac.th` เป็นหน้าแนะนำงานพัฒนาระบบสารสนเทศ สำนักวิทยบริการฯ กล่าวถึง API เฉพาะโครงการเชื่อมต่อภายใน (LINE Messaging API, API Direct Link Payment, API UApp RMUTL) ไม่มีเอกสารสำหรับนักพัฒนาภายนอก; `e-data.rmutl.ac.th` เป็นระบบศูนย์กลางข้อมูลสารสนเทศ ไม่ได้ตรวจหาเอกสาร API ในระบบ
สิ่งที่ owner ต้องให้ก่อนร่าง P001: ยืนยันว่ามี Open API ที่เปิดให้ใช้สาธารณะ, OpenAPI specification หรือเอกสาร API, base URL, วิธีขอและยืนยันสิทธิ (API key หรือ OAuth), เงื่อนไขการใช้ข้อมูลและ rate limit, ผู้ดูแลและช่องทางติดต่อ; P001 คง NOT_AUTHORED

## ชุดตรวจ pilot รอบที่ 1 (2026-12-14)

CR-05 · DOCS-R06 / DOCS-R10 / DOCS-R31 · จัดทำดัชนี `.work/reviews/pilot-01-index.md` รวมร่าง 9 เรื่องในกลุ่มสำคัญตามแผน migration และแบบเสนอตรวจเพิ่ม 4 ชุด: Microsoft 365 MFA (A031), FortiClient VPN บน Windows (A043), ลายมือชื่อดิจิทัล (H017, H018, H013) และ Office 2021 (H009) พร้อม SHA-256 ของร่างและประเด็นให้ยืนยัน; แบบเสนอตรวจ RMUTL Account เดิมใช้ต่อ เพราะ SHA-256 ของร่างทั้ง 4 เรื่องยังตรงกับไฟล์ปัจจุบัน
ร่าง DOCS-ACC-HT-005, DOCS-NET-HT-001, DOCS-DSG-HT-001 และ 002 มีลิงก์ไปบทความนอกชุด ต้องเพิ่มเข้าชุดหรือแก้ลิงก์ก่อนลงนาม
ขอบเขตต้องยืนยัน: ผู้ขอเผยแพร่เคยขอเฉพาะ 4 เรื่องของ RMUTL Account; เจ้าของเนื้อหาของอีก 4 หมวดยังไม่มีผู้ระบุ (OD-02); สถานะ owner_approval ของทุกรายการคง PENDING/HOLD

## ยกเลิกขั้นตอนลงนามและอนุมัติ (2026-12-14)

ADR-010 · OD-06 DECIDED · CR-12 CLOSED · DOCS-R10 · ผู้ดูแลโครงการสั่งให้จบการอนุมัติและ deploy ที่นักพัฒนา
ลบการตรวจลายเซ็น Ed25519, `content/manifests/` และ Production HOLD จาก `scripts/publication.ts` และ `scripts/site.ts`; schema ให้ status approved/published ต้องมีเพียง `reviewed_at`
ปรับ unit test และ E2E fixture ให้ไม่ใช้กุญแจ เพิ่มกรณีเผยแพร่โดยไม่มี owner/reviewer, ต้องมี `reviewed_at`, source ID ที่ไม่มีใน inventory, ภาพที่ไม่มีไฟล์ และลิงก์ภายในที่ไม่มีปลายทาง
แบบเสนอตรวจใน `.work/reviews/` ไม่จำเป็นต่อการเผยแพร่อีกต่อไป ใช้เป็นรายการตรวจของนักพัฒนาได้
เอา header `X-Robots-Tag: noindex, nofollow` ออกจาก `vercel.json` ตามคำสั่งผู้ดูแลโครงการ เพื่อให้ search engine index เว็บ production ได้; header ความปลอดภัยอื่นคงเดิม
เพิ่ม `robots.txt` (อนุญาตทุก crawler และชี้ไป `sitemap.xml`) และขยาย sitemap ให้รวมหน้าแรกกับหน้าหมวดทั้งสองภาษา (26 หน้า) บวกบทความที่เผยแพร่ พร้อม `lastmod` และ hreflang; artifact audit เทียบทั้งสองไฟล์กับค่าที่คาดไว้ ผ่าน unit 17 tests และ E2E 5 tests (รันบน Microsoft Edge เพราะ Chromium 1255 ของ Playwright ยังไม่ติดตั้ง)

## ติดตั้ง Google Analytics 4 (2026-12-14)

DOCS-R14 / DOCS-R26 · ADR-006 · ผู้ดูแลโครงการให้ measurement ID `G-6XBB8KK6T0`; snippet ที่ได้รับใช้ URL `gtm.js?id=G-…` ซึ่งเป็นของ Google Tag Manager และไม่มีคำสั่ง `config` จึงติดตั้งด้วย `gtag/js` ตาม design/08-analytics.md แทน
ใช้ opt-in: ไม่มี request ไป Google ก่อนยอมรับ, `page_view` แบบ manual หนึ่งครั้งต่อ route, ตัด query/fragment, ปิด Google signals และ ad personalization, ไม่ยอมรับแล้วหยุดส่งและลบคุกกี้ `_ga`; local, test และ preview ไม่โหลด GA
ยังค้าง: OD-05 (PDPA) และ CR-08 การตรวจของ DPO, หน้าประกาศความเป็นส่วนตัว, การปิด Enhanced measurement ใน GA Admin และการตรวจใน DebugView

## เผยแพร่คู่มือ RMUTL Account (2026-12-14)

ADR-010 · CR-05 · DOCS-R31 · ผู้ดูแลโครงการสั่งเผยแพร่ H005, H006, H016, H008 ในฐานะนักพัฒนา
ย้ายร่างไปไว้ที่ `content/approved/articles/` เป็น DOCS-ACC-HT-001 ถึง 004 เวอร์ชัน 1.0.0, `status: approved`, `reviewed_at: 2026-12-14`, `next_review_at: 2027-12-14`; แก้แถวประวัติเวอร์ชันจาก "ร่างแรก รอ owner ยืนยัน" เป็น "เผยแพร่ครั้งแรก"
content-inventory: owner_approval เป็น NOT_REQUIRED และ publication เป็น APPROVED; migration-decision เป็น APPROVED; ลิงก์ภายในชี้กันเองภายในชุด ไม่มีภาพ และค้นหาข้อมูลส่วนบุคคลแล้วไม่พบ
ยังไม่ได้ทดสอบขั้นตอนกับ account.rmutl.ac.th จริง ประเด็นในแบบเสนอตรวจ `.work/reviews/rmutl-account-owner-review.md` ยังไม่มีคำตอบ ให้ใช้เป็นรายการตรวจหลังเผยแพร่

## แปลคู่มือ Account & Identity เป็นภาษาอังกฤษ (2026-12-15)

DOCS-R02 / DOCS-R03 · ADR-002 · ADR-010 · เพิ่ม `*-en.md` 4 ไฟล์ใน `content/approved/articles/` แปลจาก DOCS-ACC-HT-001 ถึง 004 ฉบับไทย 1.0.0 (`translated_from_version: '1.0.0'`, source_ids เดิม H005, H006, H016, H008) ระบบบัญชีมีหน้าจอภาษาไทย จึงคงชื่อปุ่มภาษาไทยและวงเล็บคำแปล; ชื่อหน่วยงานใช้ "Office of Academic Resources and Information Technology, RMUTL" ซึ่งควรเทียบกับชื่อทางการอีกครั้ง
เมนูสลับภาษาเดิมตั้ง `i18nRouting: false` จึงพาไปหน้าแรกของอีกภาษาเสมอ แทน `useLangs` ของ theme-default ด้วย `docs/.vitepress/theme/langs.ts` (Vite alias) ให้ใช้ `article.alternate` ที่ staging คำนวณ และสลับหน้าแรกหรือหน้าหมวดคู่กัน บทความไทยที่ไม่มีคำแปลยังไปหมวดภาษาอังกฤษตาม design/05-search-i18n.md
ผ่าน lint, typecheck, unit 21 tests, validate 8 บทความ, build/audit 137 ไฟล์ และ E2E 7 tests (เพิ่มเทสต์ลิงก์เมนูภาษา); ตรวจในเบราว์เซอร์ทั้งเดสก์ท็อปและมือถือ ยังไม่มีผู้แปลที่เป็นมนุษย์ตรวจคำแปลตาม design/05
