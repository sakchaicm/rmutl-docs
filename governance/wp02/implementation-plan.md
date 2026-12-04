# แผน DOCS-WP02

- ตรวจ SHA-256, CRC, manifest, จำนวนรายการ และความต่างของ ZIP กับ workspace
- DOCS-R02 ตรวจ frontmatter ด้วย schema WP01 และทดสอบข้อมูลผิดรูปแบบ
- DOCS-R24 ตรวจลายเซ็น Ed25519, digest และ allowlist ก่อนสร้าง staging แล้วตรวจ static artifact หลัง build
- สร้างโครงเว็บภาษาไทยและอังกฤษ 12 หมวดด้วย VitePress พร้อม layout บทความและ Local Search
- ทดสอบ build เปล่าและ build สังเคราะห์แยกกัน เชื่อมผลกับ RTM, correction register และ WP03 handoff
- เตรียม CI และสัญญา Vercel แบบ Production HOLD พร้อม source ZIP และ SHA-256
