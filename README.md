# RMUTL Docs & Knowledge Base Platform

DOCS-WP02 VitePress Foundation v1.0 · 4 ธันวาคม 2569

RMUTL Docs คือศูนย์รวมคู่มือการใช้บริการดิจิทัลของมหาวิทยาลัยเทคโนโลยีราชมงคลล้านนา สำหรับนักศึกษา อาจารย์ และบุคลากร ผู้อ่านใช้เว็บเพื่อค้นหาวิธีใช้งานและแก้ปัญหาเบื้องต้น ส่วน Help Desk รับแจ้งปัญหาและติดตาม ticket ตามเดิม

## ความสามารถและสถานะปัจจุบัน

- เว็บไซต์จัดคู่มือเป็น 12 หมวดบริการ มีหน้าไทยที่ `/` หน้าอังกฤษที่ `/en/` และค้นหาบทความในเบราว์เซอร์ด้วย VitePress Local Search
- ใน repository มีคู่มือ RMUTL Account ที่ผ่านการตรวจ 4 เรื่อง ได้แก่ สมัครบัญชี รีเซ็ตรหัสผ่าน เปลี่ยนรหัสผ่านและเปิด 2FA และอัปเดตข้อมูลส่วนตัว แต่ละเรื่องมีฉบับไทยและอังกฤษ รวม 8 ไฟล์ [ดูต้นฉบับ Markdown](content/approved/articles/) · [หลักฐานแหล่งที่มาและสถานะ](evidence/references.md#readme-project-overview)
- สำหรับ build ที่เปิดใช้ Analytics ระบบส่งข้อมูลการเปิดหน้าไปยัง Google Analytics 4 เมื่อผู้อ่านให้ความยินยอม

## เริ่มต้นพัฒนาในเครื่อง

ใช้ Node.js `24.23.0` ตาม [.node-version](.node-version) และ pnpm `11.29.0` ตาม [package.json](package.json)

```sh
pnpm install --frozen-lockfile
pnpm docs:dev
```

เปิดหน้าไทยที่ `http://127.0.0.1:5173/` และหน้าอังกฤษที่ `http://127.0.0.1:5173/en/`
ใช้ `pnpm docs:build` เพื่อสร้างไฟล์เว็บใน `docs/.vitepress/dist` แล้วใช้ `pnpm docs:preview` เพื่อดูผลที่ `http://127.0.0.1:4173/`
ก่อนส่ง PR ให้รัน `pnpm verify` ซึ่งรวมการตรวจ Markdown และ TypeScript การทดสอบ และการตรวจไฟล์ที่สร้าง

- [ติดตั้งและเปิดเว็บในเครื่อง](guides/installation.md)
- [คู่มือนักพัฒนาและ publication gate](guides/development.md)
- [แผน WP02](governance/wp02/implementation-plan.md) และ [ส่งต่องาน WP03](governance/wp02/wp03-handoff.md)
- [สถานะโครงการ](PROJECT-STATUS.md) และ [หลักฐานการตรวจ](governance/wp02/validation-record.md)

## การจัดการเนื้อหา

บทความใช้ Markdown พร้อม YAML frontmatter ตาม [metadata schema](schema/metadata.schema.yaml) ฉบับไทยและอังกฤษใช้ `doc_id` และ slug เดียวกัน เมื่ออ้างอิงคู่มือจากระบบต้นทาง ให้ใช้ `source_ids` จาก [ทะเบียนแหล่งเนื้อหา](inventory/content-inventory.csv)

นักพัฒนาตรวจบทความก่อนตั้ง `visibility: public`, `status: approved` หรือ `published` และระบุ `reviewed_at` ตาม [ADR-010](adr/ADR-010.md) ขั้นตอน build คัดเฉพาะบทความและไฟล์ประกอบที่ผ่านเกณฑ์ แล้วตรวจหน้าเว็บ ไฟล์ static, sitemap, ดัชนีค้นหา และ bundles ก่อนส่งออก

## สถาปัตยกรรมระบบ (stack-diagram)

แผนภาพที่สร้างด้วย `stack-diagram` แสดงขั้นตอนตรวจเนื้อหาตาม [ADR-010](adr/ADR-010.md) การสร้างเว็บ static ด้วย VitePress และ Vue 3 และการตรวจไฟล์ก่อนเปิด local preview ด้วย Node.js
เว็บสาธารณะไม่มี application backend ฐานข้อมูล หรือระบบลงชื่อเข้าใช้สำหรับผู้อ่าน
GitHub Actions รัน `pnpm verify` นักพัฒนา deploy ไป Vercel ได้เองเมื่อการตรวจผ่าน โครงการกำหนดโดเมนไว้ที่ `docs.rmutl.ac.th` และสถานะ production จริงยังไม่ได้รับการยืนยัน

[เปิดแผนภาพ HTML แบบออฟไลน์](diagrams/rmutl-docs-system-architecture.html) · [ดาวน์โหลด PNG](diagrams/rmutl-docs-system-architecture.png)

![แผนภาพสถาปัตยกรรม RMUTL Docs แสดงการสร้างเว็บ static, CI, local preview และการตั้งค่า Vercel](diagrams/rmutl-docs-system-architecture.png)

[เอกสารสถาปัตยกรรม](ARCHITECTURE.md) · [หลักฐานและข้อกำหนดที่เกี่ยวข้อง](evidence/references.md#system-architecture-snapshot-2026-12-15)

## DOCS-WP03

สถานะการเผยแพร่ production สำหรับ WP03 คือ **HOLD**

- [Showcase research และ Design Reference Matrix](governance/design/showcase-research.md)
- [UI/UX และ design system](governance/design/design-system.md) · [รายการส่วนประกอบ](governance/design/component-inventory.md)
- [ผลตรวจและภาพก่อน–หลัง](governance/design/validation-record.md) · [ส่งต่องาน](governance/design/next-work-package.md)

## โครงสร้าง repository

| ตำแหน่ง | ใช้สำหรับ |
| --- | --- |
| [`content/approved/`](content/approved/) | บทความและไฟล์ประกอบที่เข้าสู่กระบวนการตรวจเพื่อเผยแพร่ |
| [`docs/.vitepress/`](docs/.vitepress/) | การตั้งค่า VitePress, Vue theme และ Local Search |
| [`scripts/`](scripts/) | ตรวจเนื้อหา สร้างเว็บ และตรวจไฟล์ใน build |
| [`tests/`](tests/) | การทดสอบด้วย Vitest และ Playwright |
| [`inventory/`](inventory/) และ [`validation/`](validation/) | ทะเบียนต้นทาง ข้อกำหนด และบันทึกผลการตรวจ |

## เอกสารออกแบบ DOCS-WP01

- [CONTEXT](CONTEXT.md) • [AGENTS](AGENTS.md) • [PROJECT-STATUS](PROJECT-STATUS.md)
- [Charter/BRD](design/01-charter-brd.md) • [Discovery](design/02-discovery.md) • [SRS](REQUIREMENTS.md) • [SAD](ARCHITECTURE.md)
- [Information architecture](design/03-information-architecture.md) • [Content standard](standards/content-standard.md) • [Governance](standards/governance.md)
- [Migration](design/04-migration.md) • [Search & language](design/05-search-i18n.md) • [UI](design/06-ui-ux.md) • [Deploy](design/07-deployment.md) • [Analytics](design/08-analytics.md) • [Security](design/09-security.md)
- [Roadmap and WP02](design/10-roadmap-handoff.md) • [ADR](adr/README.md) • [Sources](evidence/references.md)
- inventory/, schema/, templates/, diagrams/, validation/, scripts/, evidence/

Inventory ของ WP01 มี 74 รายการจาก ARIT link IDs 60 รายการและบทความ Help Desk 14 รายการ
ARIT มี 62 ตำแหน่งลิงก์ โดยตำแหน่ง 2 และ 26 ปรากฏซ้ำ
WP01 ยืนยัน URL เดียวกันข้ามแหล่ง 1 รายการ รายการซ้ำอื่นรอตรวจ
หลักฐานระดับ listing และผลเปิดปลายทางอยู่ใน `evidence/source-evidence.csv`

## ตรวจสอบ baseline WP01

`SHA256SUMS.txt` เป็น manifest เดิมของ WP01 ใช้ตรวจไฟล์ใน ZIP ต้นฉบับ
รัน `python scripts/verify-wp01.py /path/to/DOCS-WP01-Documentation-Kit-v1.0.zip --replay` เพื่อยืนยัน archive และรัน validator เดิมจากสำเนาทดสอบ
เทมเพลตของ WP01 เป็น draft สำหรับการเตรียมเนื้อหา
