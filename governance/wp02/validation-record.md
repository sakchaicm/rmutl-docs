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
