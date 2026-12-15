# DOCS-WP03 · Component inventory

| ส่วนประกอบ | สถานะและหน้าที่ |
| --- | --- |
| `KnowledgeHero` | ใช้จริง รับชื่อหน้าและภาษา แสดงหัวข้อ ช่องค้นหาที่เปิด Local Search ตัวเดียวกับแถบนำทาง และปุ่มสามปุ่มตามแบบเดิม พร้อมภาพประกอบผ่าน slot |
| `ServiceCategoryGrid` | ใช้จริง แสดงรายการหมวดและจำนวนบทความจาก sidebar ที่ staging สร้าง |
| `ServiceShortcuts` | ใช้จริง แสดงการ์ดทางลัดสี่ใบในแบบที่ผู้ใช้ยืนยัน |
| `ArticleList` | ใช้จริงในหน้าแรก หน้าหมวด หน้ารวมบทความ และบทความที่เกี่ยวข้อง ใช้แถวลิงก์ร่วมแทน component แยกตามชนิดการ์ด |
| `CatalogPage`, `FaqAccordion` | ใช้จริงสำหรับหน้าหมวด รายการบทความ FAQ นักพัฒนาและความช่วยเหลือ FAQ ใช้ native disclosure |
| `DocBreadcrumb`, `DocMetadata` | ใช้จริงใน layout เพื่อแสดงตำแหน่ง รหัส เวอร์ชัน วันที่ตรวจ และคู่แปล หน้าบทความมี BreadcrumbList JSON-LD จาก `transformHead` ตรงกับ breadcrumb ที่แสดง |
| `SupportBanner` | ใช้จริงบนหน้าแรกและหน้าความช่วยเหลือ ลิงก์ Help Desk ใช้ปลายทางที่มีในคู่มือที่ตรวจแล้ว H005, H006, H016, H008 |
| `DocIcon` | ใช้ชุดเส้นขนาด 20 px โดยไม่เพิ่มแพ็กเกจ UI |
| `Recommended`, `RecentlyUpdated`, `RelatedArticles` | เป็น section ใน `Layout.vue` ที่ประกอบจาก `ArticleList` แต่ละชุดรับรายการที่สร้างตอน build |
| `StepGuide`, `DocImage` | ตอนนี้ใช้หัวข้อ ordered list และภาพ Markdown มาตรฐานพร้อม alt และ allowlist เดิม |
| `ImageViewer`, `FileDownload`, `PlatformTabs`, `VideoEmbed` | ข้อเสนอสำหรับ WP05 เมื่อมีไฟล์หรือสื่อที่ตรวจสิทธิ์ และมีกรณีใช้งานที่ต้องแสดงผลแบบพิเศษ |
| `PopularArticles`, `ArticleFeedback` | ข้อเสนอสำหรับ WP07 เมื่อมีข้อมูลจริงและอนุมัติการเก็บข้อมูลที่เกี่ยวข้อง ช่องทางแจ้งปัญหาปัจจุบันคือ Help Desk |

## การเพิ่มข้อมูล

แก้บทความที่ `content/approved/articles/` และตรวจด้วย `pnpm content:validate` ตาม [คู่มือนักพัฒนา](../../guides/development.md) staging สร้างรายการแนะนำและรายการอัปเดตจากข้อมูลที่ผ่าน gate และคัดเฉพาะภาษาที่ใช้ เว้นแต่หน้าหมวดอังกฤษแสดงคู่มือไทยที่ยังไม่มีคู่แปลและระบุภาษาไว้ชัดเจน
