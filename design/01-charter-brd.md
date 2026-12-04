# Charter & BRD
## Business case
ปัจจุบันคู่มือกระจายในเว็บไซต์ ARIT และ HESK. ต้องการลดเวลาในการค้นหาและลดคำถามซ้ำ โดยยังรักษา ticket escalation. ไม่สมมติปริมาณ ticket หรือสถิติเดิม.
## Stakeholders
Sponsor/ARIT director (เสนอ), Knowledge Manager, System Owner, Help Desk, IT Security/DPO, Platform Engineer, Translator, students/staff/lecturers. เจ้าของจริงและผู้อนุมัติรอแต่งตั้ง.
## Business requirements
BR01 ศูนย์กลางคู่มือสาธารณะค้นหาได้; BR02 ย้ายของเก่าพร้อม provenance และลดความซ้ำ; BR03 ภาษาไทยหลัก/อังกฤษ; BR04 เจ้าของระบบรับรองและทบทวน; BR05 สถิติแบบ privacy-preserving; BR06 hosting/rollback ที่ดูแลได้; BR07 เชื่อม ecosystem ด้วย stable links.
## Scope / exclusions
MVP public articles, downloads approved, categories, local search, bilingual UI, analytics opt-in, external support. Exclude private help tickets, internal SOP, identity credentials, backend CMS, live AI and protected data. เป้าหมาย pilot 40 ฉบับภาษาไทย (planning only), English เฉพาะ priority; actual count after approval.
## KPI
Top-5 search hit rate ≥90% on labeled query suite; 100% approved pages with source/owner; 0 broken internal links; track page views, searches, support-click ratio; compare ticket volume only after baseline and seasonality review. No causal claim from click ratio.
## Exit
Owner approves scope and design, rights and cloud approval; validation plus WP09 runtime acceptance before release.
