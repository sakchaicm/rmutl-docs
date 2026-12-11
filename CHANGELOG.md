# Changelog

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
