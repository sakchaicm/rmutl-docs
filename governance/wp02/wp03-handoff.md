# ส่งต่องาน DOCS-WP03

WP03 รับผิดชอบ design system และ custom theme สำหรับ DOCS-R01, R03 และ R09
ใช้ `docs/.vitepress/theme/` และ `scripts/catalog.ts` เป็นจุดเริ่มต้นของ component, design tokens และรายการบริการ 12 หมวด
ตรวจ Thai/English navigation, sidebar, article outline, keyboard/focus, light/dark, การพิมพ์ และ viewport 320/768/1440px ในชุด synthetic

ก่อนยืนยัน Corporate Identity ให้เจ้าของ OD-03 ตรวจสี ตัวอักษร ตราสัญลักษณ์และ contrast
เพิ่มข้อมูลตัวอย่างผ่าน test fixtures ชุดเดิม ออกแบบสถานะหมวดว่างและบทความที่ขาดคำแปลจากผล build จริง
ถ้าต้องขยาย Markdown syntax สำหรับ callouts หรือ component ให้ปรับ shared validation และทดสอบผล render พร้อม static audit

WP04 รับช่วง signer enrollment, periodic review และ content workflow
WP06 ใช้ 30 กรณีจาก `validation/search-cases.csv` กับ approved corpus และวัด Hit@5 ตาม DOCS-R04
WP08 ตรวจ protection และ deployment controls ก่อนเชื่อม GitHub/Vercel จริง
