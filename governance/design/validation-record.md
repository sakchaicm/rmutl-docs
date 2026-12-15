# DOCS-WP03 · บันทึกผลตรวจท้องถิ่น

ตรวจที่ working tree ของ `rmutl-docs` วันที่ 15 ธันวาคม 2569 โดยใช้ Node.js 24 และ pnpm 11.29.0 ภาพถ่ายจาก Chromium ที่เปิดเว็บในเครื่องและปิดคำขอไปยังปลายทางภายนอก ชุด Playwright ใช้ fixture สังเคราะห์และ Chromium ที่มีอยู่ในเครื่องผ่าน config ชั่วคราว เพราะ browser revision เริ่มต้นของ Playwright ไม่ได้ติดตั้งในเครื่องนี้ ผลนี้เป็นการตรวจท้องถิ่นสำหรับ WP03

| การตรวจ | ผล |
| --- | --- |
| Lint และ type check | `pnpm lint` ไม่พบข้อผิดพลาด และ `pnpm typecheck` ผ่าน |
| Unit tests | Vitest ผ่าน 21 กรณี รวม publication, asset, sitemap และ analytics |
| Playwright | ผ่าน 9 กรณี ครอบคลุม TH/EN, keyboard search และ Escape, FAQ, support, developer index, 404, locale fallback และการปิด analytics ใน preview |
| Responsive และ dark mode | ตรวจ 24 หน้าหมวดไทยและอังกฤษ และตรวจ 48 กรณีจากหน้าแทน 8 หน้า ที่ 320, 768, 1440 px ทั้ง light และ dark ไม่พบ horizontal overflow ระดับหน้า |
| Accessibility และการอ่านไทย | axe ตาม tag WCAG 2/2.1 AA ผ่านบนหน้าที่ทดสอบ ตรวจ focus ในช่องค้นหา การเปิด FAQ และ TOC ด้วยคีย์บอร์ด พร้อมยืนยันว่าฟอนต์ไทยโหลดในเบราว์เซอร์ |
| Build และ artifact audit | ตรวจ metadata ของ 8 หน้าบทความ สร้างและตรวจ receipt 149 ไฟล์ รวม sitemap 38 URLs, knowledge index 8 รายการ, Local Search แยกภาษา, ลิงก์และ hash ของ bundles |
| ขอบเขตไฟล์สาธารณะ | Fixture ทดสอบ draft, restricted และ media ที่ไม่อนุมัติ ใน build จริงไม่มี `/media/` หรือ source map และไม่มี PNG นอกเหนือจาก brand favicon ที่ allowlist |

ผล responsive และ keyboard เป็นหลักฐาน DOCS-R01, DOCS-R03 และ DOCS-R09 ใน [RTM](../../validation/rtm.csv) ผล axe เป็นหลักฐานเฉพาะหน้าที่ตรวจ เกณฑ์ Hit@5 และ Core Web Vitals ยังรอการวัด การตรวจนี้ไม่ได้ยืนยัน deployment, DNS หรือ preview protection บน Vercel

[ผลคำสั่งตรวจและจับภาพ](evidence/local-checks.txt)

## ภาพก่อน–หลัง

หน้าแรกหลังปรับใช้ hero และการ์ดชุดเดิมตามคำขอล่าสุด ประกอบกับภาพ hero เดิมบนจอกว้าง แถบนำทางยังเปิด Local Search และส่วนท้ายหน้าเพิ่มรายการแนะนำและอัปเดตจาก metadata หน้าบทความรักษาตำแหน่ง sidebar และ TOC พร้อมเพิ่มรายการที่เกี่ยวข้อง

| Viewport | ก่อน | หลัง |
| --- | --- | --- |
| Desktop 1440×1000, ไทย light | [หน้าแรก](screenshots/before-desktop.png) | [หน้าแรก](screenshots/after-desktop.png) |
| Tablet 768×1024, อังกฤษ light | [หน้าแรก](screenshots/before-tablet.png) | [หน้าแรก](screenshots/after-tablet.png) |
| Mobile 390×844, ไทย dark | [หน้าแรก](screenshots/before-mobile.png) | [หน้าแรก](screenshots/after-mobile.png) |
| Desktop 1440×1000, ไทย light | [บทความ](screenshots/before-article.png) | [บทความ](screenshots/after-article.png) |

[หน้าหมวด](screenshots/after-category.png) · [รวมบทความ](screenshots/after-articles.png) · [ค้นหา](screenshots/after-search.png) · [FAQ](screenshots/after-faq.png) · [นักพัฒนา](screenshots/after-developer.png) · [ช่วยเหลือ](screenshots/after-support.png) · [404](screenshots/after-not-found.png)

## การตัดบรรทัดหัวข้อ Hero ภาษาอังกฤษ

ตรวจ `/en/` ใน Chrome ที่ 1440, 390 และ 320 px พบว่า “Documentation &” อยู่บรรทัดแรกและ “Knowledge Base” อยู่ด้วยกันในบรรทัดถัดไป ภาพ Hero ยังแสดง และการ์ดทางลัดสี่ใบเรียงแถวเดียวที่ 1440 px ส่วนที่ 390 และ 320 px การ์ดเรียงคอลัมน์เดียวและหัวข้ออยู่ในพื้นที่ Hero

Playwright ผ่านทั้ง 9 กรณี โดยเพิ่มการวัดว่าคำว่า “Knowledge Base” อยู่บรรทัดเดียวที่ 320, 768 และ 1440 px ตาม DOCS-R09 ผลตรวจ static build และ artifact audit ผ่าน 149 ไฟล์

Production Release Status สำหรับ WP03 คือ **HOLD**

## Component library Phase 1 (2026-12-15)

เพิ่มช่องค้นหาใน `KnowledgeHero` ที่กดเปิด Local Search ตัวเดียวกับแถบนำทาง และ BreadcrumbList JSON-LD ในหน้าบทความผ่าน `transformHead` ใน `docs/.vitepress/config.ts` ตาม [design/11](../../design/11-component-library.md)
ผ่าน lint, typecheck, unit 21 กรณี, validate 8 บทความ, build/audit 149 ไฟล์ และ Playwright 10 กรณี (เพิ่มกรณีช่องค้นหาใน hero และ JSON-LD) ตรวจในเบราว์เซอร์ที่ 1440 px light และ 320 px dark ไม่มี horizontal overflow ค้นหา "รีเซ็ต" จากช่องใน hero พบคู่มือรีเซ็ตรหัสผ่าน และ JSON-LD ของ `/en/account/reset-rmutl-account-password` มี Home, Account & Identity และชื่อบทความ
