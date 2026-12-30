# Changelog

## Component library Phase 1

- KnowledgeHero มีช่องค้นหาที่เปิด Local Search ตัวเดียวกับแถบนำทาง คำค้นไม่ออกนอกหน้าและไม่ส่งไป GA
- หน้าบทความมี BreadcrumbList JSON-LD ตรงกับ breadcrumb ที่แสดง (หน้าหลัก, หมวด, บทความ)
- design/11 บันทึกว่า Phase 1 เสร็จ ArticleCard และ ServiceCard รวมอยู่ใน ArticleList และ ServiceShortcuts ตาม component inventory

## DOCS-WP02 Foundation v1.0

- เพิ่ม VitePress, Thai/English locale, 12 หมวดบริการ, layout บทความ และ Local Search
- เพิ่ม schema validation, signed publication manifest, staging, static audit และ knowledge index
- เพิ่มชุดทดสอบสังเคราะห์, CI template, Vercel preview config, คู่มือติดตั้ง และ handoff

## หน้า Home ตาม Design System

- ปรับหน้า Home เป็น hero, การ์ดทางลัด, คู่มือตามหมวดบริการพร้อมจำนวนบทความ และแถบความช่วยเหลือ
- ใช้ token สีโหมดสว่างและมืดของ RMUTL Docs Design System กับ header, footer และหน้าเอกสาร
- ปรับหน้าเอกสารตามแบบ Design canvas: sidebar พื้นหลังเข้ม รายการที่เปิดอยู่เน้นสีแบรนด์, หัวข้อ h1–h3, ตารางเต็มความกว้าง, โค้ด, outline และ pager
- ช่องค้นหาใน header กว้างตามแบบและใช้ป้าย "ค้นหาเอกสาร"; blockquote แสดงเป็นกล่องหมายเหตุ เพราะ publication allowlist ไม่รับ `:::` container
- ใช้ชุดฟอนต์เดียวกับ ARIT NET 11: Anuphan (หัวข้อ), Inter + Noto Sans Thai (เนื้อหา) และ IBM Plex Mono (โค้ด) self-host จาก `@fontsource` ที่ pin เวอร์ชัน (SIL OFL 1.1) เฉพาะ woff2 ไม่เรียก Google Fonts; Inter มากับ VitePress
- เพิ่มตรา RMUTL Docs (ตัวเลือก C "R บนหน้ากระดาษ" จากหน้า Logo & Favicon ใน Design canvas) ใน header ทั้งโหมดสว่างและมืด พร้อม `favicon.svg` (สลับสีตามโหมดระบบ), `favicon.ico` 16/32/48 และ `apple-touch-icon.png` 180
- static audit รับไฟล์ตราเฉพาะ 3 ไฟล์ที่ตรงกับต้นฉบับใน `docs/.vitepress/theme/brand/` แบบ byte ต่อ byte
- เพิ่ม hero image (แบบ B คลังเอกสาร) ข้างข้อความ hero บนจอกว้างตั้งแต่ 960px เป็น SVG ในหน้า มีสีสำหรับโหมดสว่างและมืด

## คู่มือ Account & Identity ภาษาอังกฤษ

- เพิ่มฉบับภาษาอังกฤษของ DOCS-ACC-HT-001 ถึง 004 แปลจากฉบับไทย 1.0.0 ใช้ doc_id และ slug เดียวกันที่ `/en/account/` ชื่อปุ่มของระบบบัญชีแสดงเป็นภาษาไทยพร้อมคำแปล
- เมนูสลับภาษาเปิดหน้าเดียวกันในอีกภาษา: บทความไปยังฉบับแปล (ถ้าไม่มีไปหมวดภาษาอังกฤษ) และหน้าแรกหรือหน้าหมวดไปยังหน้าคู่กัน แทนการกลับไปหน้าแรกของภาษา

## ไอคอนสลับภาษาและลำดับบทความ

- เรียงบทความในหน้าหมวด, sidebar, sitemap และ knowledge index ตาม doc_id แทน URL หมวดบัญชีและตัวตนจึงเรียง สมัคร, รีเซ็ตรหัสผ่าน, เปลี่ยนรหัสผ่าน, อัปเดตข้อมูลส่วนตัว
- เปลี่ยนไอคอนสลับภาษาจากตัว 文A ของ VitePress เป็นลูกโลกพร้อมรหัสภาษาปัจจุบัน (TH / EN) ในแถบเมนู ส่วนเมนูมือถือแสดงลูกโลกคู่กับชื่อภาษา

## เผยแพร่คู่มือ RMUTL Account

- เผยแพร่ DOCS-ACC-HT-001 ถึง 004 (สมัครใช้งาน, รีเซ็ตรหัสผ่าน, เปลี่ยนรหัสผ่านและ 2FA, อัปเดตข้อมูลส่วนตัว) เวอร์ชัน 1.0.0 จาก RMUTL Help Desk H005, H006, H016, H008

## Google Analytics 4

- ติดตั้ง GA4 `G-6XBB8KK6T0` แบบ opt-in: แสดงแถบขอความยินยอมภาษาไทย/อังกฤษ และโหลด `gtag.js` หลังผู้ใช้ยอมรับเท่านั้น เปลี่ยนใจได้จากปุ่มท้ายหน้า
- ส่ง `page_view` เองหนึ่งครั้งต่อหน้า ตัด query string และ fragment ปิด Google signals และ ad personalization
- โหลดเฉพาะ production build (`VERCEL_ENV=production` หรือ `DOCS_ANALYTICS=1`); local, test และ preview ไม่โหลด

## นักพัฒนาอนุมัติและ deploy เอง (ADR-010)

- ยกเลิกการลงนาม Ed25519, approval manifest, signer registry และ Production HOLD ใน build
- บทความ public ที่ status เป็น approved หรือ published และมี `reviewed_at` เผยแพร่ได้ทันที ไม่ต้องมี owner, reviewer หรือ approval_ref
- คงการกันร่างและเนื้อหาจำกัด, กฎ Markdown, ตรวจลิงก์ภายใน, ตรวจภาพ และ artifact audit
- เอา header `X-Robots-Tag: noindex, nofollow` ออกจาก `vercel.json` เพื่อให้ search engine index เว็บ production ได้
- เพิ่ม `robots.txt` ที่ชี้ไป sitemap และขยาย `sitemap.xml` ให้มีหน้าแรก หน้าหมวดทั้งสองภาษา, `lastmod` จาก `reviewed_at` และลิงก์ hreflang ไทย/อังกฤษ; audit ตรวจทั้งสองไฟล์ทุกไบต์

## ร่างคู่มือลายมือชื่อดิจิทัล (PROPOSED)

- ร่างคู่มือ HT 4 เรื่องจาก RMUTL Help Desk หมวดลายมือชื่อดิจิทัล: เตรียม Digital ID, ลงนาม PDF, ตั้งค่าความเชื่อถือ TUC-CA และตรวจสอบลายมือชื่อ/แก้ปัญหา (source H013, H014, H017, H018, H019)
- ร่างอยู่ในพื้นที่ทำงานนอก Git `.work/drafts/digital-signature/` สถานะ draft; ยังไม่เข้า `content/` หรือ public build จนกว่า owner ตรวจและลงนามอนุมัติ

## ร่างคู่มือ Adobe Creative Cloud (PROPOSED)

- ร่างคู่มือ HT 2 เรื่องจาก RMUTL Help Desk หมวด Adobe Creative Cloud: ติดตั้ง Creative Cloud Desktop บน macOS และถอนการติดตั้งด้วย Cleaner Tool (source H010, H011)
- ร่างอยู่ใน `.work/drafts/software/` สถานะ draft; ยังไม่เข้า `content/` หรือ public build จนกว่า owner ตรวจและลงนามอนุมัติ

## ร่างคู่มือ RMUTL Account (PROPOSED)

- ร่างคู่มือ HT 4 เรื่องจาก RMUTL Help Desk หมวด RMUTL Account: สมัครใช้งาน, รีเซ็ตรหัสผ่านเมื่อลืม, เปลี่ยนรหัสผ่านและเปิด 2FA, อัปเดตข้อมูลส่วนตัว (source H005, H006, H016, H008)
- ร่างอยู่ใน `.work/drafts/account/` สถานะ draft; ยังไม่เข้า `content/` หรือ public build จนกว่า owner ตรวจและลงนามอนุมัติ

## ร่างคู่มือ RMUTL Checkin และ ONE RMUTL LINE OA (PROPOSED)

- ร่างคู่มือ HT 2 เรื่องจาก RMUTL Help Desk หมวดระบบสารสนเทศ: ติดตั้ง RMUTL Checkin บน iPhone ผ่าน TestFlight (source H003) และเชื่อมต่อ LINE OA ONE RMUTL เพื่อรับการแจ้งเตือน (source H015)
- ร่างอยู่ใน `.work/drafts/systems/` และ `.work/drafts/communication/` สถานะ draft; ยังไม่เข้า `content/` หรือ public build จนกว่า owner ตรวจและลงนามอนุมัติ

## ร่างคู่มือแก้ปัญหาติดตั้ง Office 2021 (PROPOSED)

- ร่างคู่มือ TS จาก RMUTL Help Desk บทความ "การติดตั้ง office2021 ไม่ได้" (source H009) ตามการตัดสิน UPDATE
- ร่างอยู่ใน `.work/drafts/software/` สถานะ draft; ยังไม่เข้า `content/` หรือ public build จนกว่า owner ตรวจและลงนามอนุมัติ

## ร่างคู่มือจาก ARIT how-to (PROPOSED)

- ร่างคู่มือ HT 9 เรื่องจาก PDF ใน ARIT how-to ที่ตัดสิน MIGRATE หรือ UPDATE: FortiClient VPN บน Windows, Wi-Fi @Internet-RMUTL (รวม Android, iPhone, Windows), eduroam, ยืนยันตัวตน LAN, ตรวจ MAC Address, Microsoft MFA, Adobe Creative Cloud บน Windows, Autodesk for Education และอีเมลมหาวิทยาลัยบนมือถือ (source A018, A019, A023, A027, A030, A031, A036, A039, A043, A054, A059)
- ร่างอยู่ใน `.work/drafts/` สถานะ draft; ยังไม่เข้า `content/` หรือ public build จนกว่า owner ตรวจและลงนามอนุมัติ

## ร่างคู่มือ FortiClient VPN บน Android, iOS และ macOS (PROPOSED)

- ร่างคู่มือ HT 3 เรื่องจาก PDF ใน ARIT how-to ที่ยังมีสถานะ REVIEW (source A040, A041, A042); A044 เป็นไฟล์เดียวกับ A043 จึงไม่ทำร่างแยก
- ร่างอยู่ใน `.work/drafts/network/` สถานะ draft; ยังไม่เข้า `content/` หรือ public build จนกว่า owner ตัดสินการย้ายและลงนามอนุมัติ

## ร่างคู่มือ Digital Card, @IoT, IP Phone และระบบจัดการเว็บไซต์ (PROPOSED)

- ร่างคู่มือ HT 4 เรื่องจาก PDF ใน ARIT how-to ที่ยังมีสถานะ REVIEW (source A014, A017, A029, A032, A033); A013 ไม่ได้ร่างและเสนอ ARCHIVE เพราะล้าสมัย
- ร่างอยู่ใน `.work/drafts/` สถานะ draft; ยังไม่เข้า `content/` หรือ public build จนกว่า owner ตัดสินการย้ายและลงนามอนุมัติ

## ร่างคู่มือ Microsoft Forms, ปฏิทิน Outlook และแอป Outlook (PROPOSED)

- ร่างคู่มือ HT 3 เรื่องจาก PDF ปี 2016 ที่ลิงก์ goo.gl ใน ARIT how-to ชี้ไป (source A055, A056, A057)
- ประเมินคู่มือ ERP (A045–A053) แล้วไม่ร่าง เสนอโครงให้ owner ตัดสินใน validation record
- ร่างอยู่ใน `.work/drafts/` สถานะ draft; ยังไม่เข้า `content/` หรือ public build จนกว่า owner ตัดสินการย้ายและลงนามอนุมัติ

## ร่างคู่มืออัปเดต Windows (PROPOSED)

- ร่างคู่มือ HT หมวด security 1 เรื่องจาก PDF ปี 2017 ใน ARIT how-to (source A010); A001–A009, A011, A012 เสนอ ARCHIVE และไม่ดาวน์โหลดไฟล์ patch
- ร่างอยู่ใน `.work/drafts/` สถานะ draft; ยังไม่เข้า `content/` หรือ public build จนกว่า owner ตัดสินการย้ายและลงนามอนุมัติ

## ร่างคู่มือแจ้งปัญหาไอทีผ่าน RMUTL Help Desk (PROPOSED)

- ร่างเนื้อหาเสนอใหม่ P002 เป็นคู่มือ HT หมวด support ไม่มีเอกสารต้นทางใน inventory อ้างอิงหน้า RMUTL Help Desk ที่เปิดอ่านอย่างเดียว
- ร่างอยู่ใน `.work/drafts/` สถานะ draft; ยังไม่เข้า `content/` หรือ public build จนกว่า owner ตรวจและลงนามอนุมัติ

## ร่างคู่มือ RMUTL e-Service ศูนย์รวมบริการดิจิทัล (PROPOSED)

- ร่างเนื้อหาเสนอใหม่ P003 เป็นคู่มือ HT หมวด systems ไม่มีเอกสารต้นทางใน inventory อ้างอิงหน้า RMUTL e-Service ที่เปิดอ่านอย่างเดียว
- เพิ่มคำแนะนำบริการแจ้งปัญหาเขตพื้นที่เชียงรายในร่าง P002
- ร่างอยู่ใน `.work/drafts/` สถานะ draft; ยังไม่เข้า `content/` หรือ public build จนกว่า owner ตรวจและลงนามอนุมัติ

## ร่างคู่มือสังเกตและรับมืออีเมลฟิชชิ่ง (PROPOSED)

- ร่างเนื้อหาเสนอใหม่ P004 เป็นคู่มือ HT หมวด security ไม่มีเอกสารต้นทางใน inventory อ้างอิงข่าวเตือนภัยฟิชชิ่งของสำนักวิทยบริการฯ ที่เปิดอ่านอย่างเดียว
- ร่างอยู่ใน `.work/drafts/` สถานะ draft; ยังไม่เข้า `content/` หรือ public build จนกว่า owner ตรวจและลงนามอนุมัติ

## หน้าหมวดหมู่และหน้าบทความทั้งหมดตาม Design canvas

- หน้าหมวดบริการมีแถบรายชื่อ 12 หมวดพร้อมจำนวนบทความ (จอกว้างตั้งแต่ 960px) คำอธิบายหมวด แถบสรุป ช่องกรอง ตัวเลือกเรียงลำดับ และการ์ดบทความ; หมวดที่ยังไม่มีบทความแสดงกล่องสถานะว่าง
- หน้าบทความทั้งหมดมีตัวกรองหมวดบริการ ประเภทเอกสาร และกลุ่มผู้อ่าน พร้อมช่องค้นหาและบรรทัดสรุปจำนวน; ตัวกรองทำงานใน browser ไม่ส่งข้อมูลออก
- การ์ดบทความแสดงประเภท รหัสเอกสาร เวอร์ชัน วันทบทวน และกลุ่มผู้อ่าน โดย stage ส่ง `type`, `version`, `audience` ของบทความที่เผยแพร่มากับรายการ
- หน้าหมวดบริการไม่ใช้ sidebar ของ VitePress แล้ว; หน้าบทความยังใช้ตามเดิม

## หน้าบทความตาม Design canvas

- เหนือชื่อเรื่องมีป้ายประเภทเอกสารและกลุ่มผู้อ่าน; ใต้ชื่อเรื่องมีคำโปรยและแถบข้อมูล (รหัสเอกสาร เวอร์ชัน วันทบทวนล่าสุด) พร้อมปุ่มภาษาอื่นเมื่อมีฉบับแปล และปุ่มพิมพ์
- `docs/.vitepress/articleMarkup.ts` แปลง Markdown ตอน build: หัวข้อ `### 1. …` เป็นขั้นตอนมีเลขกำกับ และ blockquote ที่ขึ้นต้นด้วยป้ายตัวหนา (หมายเหตุ คำเตือน ข้อควรระวัง คำแนะนำ) เป็นกล่องสีตามชนิด; เนื้อหายังใช้ HTML ดิบไม่ได้ตามเดิม
- ท้ายบทความเรียงเป็น บทความที่เกี่ยวข้อง (การ์ด) แถบ RMUTL Help Desk กล่องข้อมูลเอกสารที่เพิ่มวันทบทวนครั้งถัดไป แล้วจึงปุ่มก่อนหน้า/ถัดไป
- สารบัญ "ในหน้านี้" แสดงหัวข้อระดับ 2 และ 3

## Sidebar พื้นหลังเดียวกับหน้า

- sidebar ของหน้าบทความและแถบหมวดบริการของหน้าหมวดหมู่ใช้พื้นหลังเดียวกับตัวหน้า ไม่มีพื้นสีครีมและเส้นคั่นขวา ตาม Design canvas

## หน้าเริ่มต้นใช้งาน

- เพิ่มหน้า `/getting-started/` และ `/en/getting-started/` ตาม artboard หน้าเอกสาร: วิธีค้นหา โครงสร้างของคู่มือ รายชื่อหมวดบริการ ส่วนประกอบของบทความ กล่องข้อความ ภาษา โหมดแสดงผล และการพิมพ์
- เนื้อหาอยู่ใน `docs/guide/getting-started.<lang>.md`; stage เติมรายชื่อหมวดจาก catalog แทนบรรทัด `[[categories]]` และหน้านี้ไม่เข้า Local Search
- ปุ่ม "เริ่มต้นใช้งาน" บนหน้าหลักชี้มาที่หน้านี้ และ sidebar ของหน้ามีลิงก์ไปบทความทั้งหมดและคำถามที่พบบ่อย

## หน้าคลังความรู้ (ต้นแบบ)

- เพิ่มหน้า `/knowledge/` และ `/en/knowledge/` ตาม Design canvas: ส่วนหัวพร้อมปุ่มค้นหาและกล่องเทียบกับคู่มือ การ์ดเลือกตามประเภท รายการบทความ คำถามที่พบบ่อย และลิงก์ตามหมวดบริการ
- คลังความรู้รวมบทความประเภท KB, FAQ, TS และ REF (`knowledgeTypes` ใน `scripts/catalog.ts`); การ์ดประเภทกดเพื่อกรองรายการและแสดงจำนวนจริง
- เพิ่มเมนู "คลังความรู้" ที่แถบด้านบน; ช่วงจอ 768–959px ซ่อนเมนู "หน้าหลัก" เพราะเมนูสี่รายการไม่พอดี (ชื่อเว็บยังลิงก์กลับหน้าหลัก)

## ร่างบทความคลังความรู้ ISO/IEC 29110 (in_review)

- เพิ่ม `content/approved/articles/iso-29110-software-development-process.md` (DOCS-DEV-KB-001 หมวด developer ประเภท KB) สรุปจากบทความ e-Profile RMUTL ที่เผยแพร่ 2026-09-21
- สถานะ `in_review` build จึงยังข้ามบทความนี้; จะเผยแพร่เมื่อผู้ตรวจตั้ง `status: approved` พร้อม `reviewed_at` และ `next_review_at`

## เผยแพร่บทความคลังความรู้ ISO/IEC 29110

- ทบทวน DOCS-DEV-KB-001 เทียบกับต้นทาง A062 และอนุมัติฉบับ 1.0.0 วันที่ 2026-12-30 ให้แสดงใน `/knowledge/` และ `/developer/`

## ปรับมาตรฐานประวัติการแก้ไขคู่มือบัญชีและตัวตนและลายมือชื่อดิจิทัล

- ใช้เวอร์ชันเผยแพร่ 1.0.0 และประวัติการแก้ไขหนึ่งรายการในบทความทั้งภาษาไทยและภาษาอังกฤษรวม 17 หน้า
- ปรับคู่มือ e-Profile ทั้งสองภาษาและบทความ ISO/IEC 29110 อีก 3 หน้าให้ใช้ประวัติการแก้ไขรูปแบบเดียวกัน
