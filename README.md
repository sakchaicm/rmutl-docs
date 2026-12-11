# RMUTL Docs & Knowledge Base Platform

DOCS-WP02 VitePress Foundation v1.0 · 4 ธันวาคม 2569 · **Production HOLD**

## VitePress Foundation

- [ติดตั้งและเปิดเว็บในเครื่อง](guides/installation.md)
- [คู่มือนักพัฒนาและ publication gate](guides/development.md)
- [แผน WP02](governance/wp02/implementation-plan.md) และ [ส่งต่องาน WP03](governance/wp02/wp03-handoff.md)
- [สถานะโครงการ](PROJECT-STATUS.md) และ [หลักฐานการตรวจ](governance/wp02/validation-record.md)

## สถาปัตยกรรมระบบ

ไดอะแกรมแสดงเส้นทางตั้งแต่การตรวจลายเซ็นเอกสารและสร้างเว็บด้วย VitePress จนถึงการเปิดเว็บผ่าน local preview ด้วย Node.js
GitHub Actions ใช้ตรวจ build และ Vercel มีการตั้งค่าสำหรับ preview ที่ได้รับอนุญาต

![สถาปัตยกรรม RMUTL Docs ตั้งแต่ตรวจเอกสารและสร้างเว็บ static จนถึงเบราว์เซอร์](diagrams/rmutl-docs-system-architecture.png)

[เปิดไดอะแกรม HTML แบบออฟไลน์](diagrams/rmutl-docs-system-architecture.html) · [ดาวน์โหลด PNG](diagrams/rmutl-docs-system-architecture.png) · [เอกสารสถาปัตยกรรม](ARCHITECTURE.md)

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
