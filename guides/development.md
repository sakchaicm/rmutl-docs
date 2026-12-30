# คู่มือนักพัฒนา WP02

## คำสั่งประจำโครงการ

| คำสั่ง | ผลลัพธ์ |
| --- | --- |
| `pnpm lint` | ตรวจ Markdown ในขอบเขต WP02 |
| `pnpm typecheck` | ตรวจ TypeScript และ Vue SFC แบบ strict |
| `pnpm test` | รัน Vitest ตรวจ metadata, กฎ Markdown, asset และผล build |
| `pnpm content:validate` | ตรวจ metadata และเนื้อหาของบทความที่จะเผยแพร่ |
| `pnpm content:prepare` | สร้าง staging ใหม่และพิมพ์ path สำหรับตรวจสอบ |
| `pnpm docs:build` | สร้าง staging, build และ audit ก่อนแทนที่ dist |
| `pnpm content:audit` | ตรวจ dist ที่มีอยู่เทียบกับ build receipt และ publication inputs ปัจจุบัน |
| `pnpm test:e2e` | สร้างเว็บใน test workspace และรัน Playwright/axe |
| `pnpm verify` | รัน lint, type check, unit, validate, build, audit และ E2E |

## สัญญาการเผยแพร่

- วาง Markdown ที่เข้าเกณฑ์เสนอเผยแพร่ใน `content/approved/articles/` และภาพที่อ้างถึงใน `content/approved/assets/`
- ใช้ [metadata schema ของ WP01](../schema/metadata.schema.yaml) และ [เทมเพลต KB](../templates/kb.md) เอกสารจริงที่มาจากระบบต้นทางอ้าง `inventory_id` ของรายการเดิม
- นักพัฒนาเป็นผู้อนุมัติ: ตรวจเนื้อหาแล้วตั้ง `status: approved`, `visibility: public` และ `reviewed_at` เป็นวันที่ตรวจ ไม่ต้องมี `owner`, `reviewer`, `approval_ref` หรือลายเซ็น (ADR-010)
- Build ข้ามบทความ draft, in_review, internal และ restricted โดยไม่ออก error
- `source_ids` ต้องมีอยู่ใน `inventory/content-inventory.csv` ลิงก์ภายในต้องชี้ถึงบทความที่เผยแพร่ในรอบเดียวกัน และภาพที่อ้างถึงต้องมีไฟล์จริงใน `content/approved/assets/`
- เอกสารคู่แปลใช้ ID, slug และหมวดเดียวกัน ภาษาอังกฤษระบุเวอร์ชันไทยปัจจุบัน เอกสารไทยที่ขาดคู่แปลมีลิงก์ไปยังหมวดภาษาอังกฤษ
- หมวดย่อยกำหนดใน `subcategories` ของ `scripts/catalog.ts` เช่น ระบบสารสนเทศมี e-Profile (`/systems/e-profile/`) บทความในระบบใช้ `category: systems` และ `subcategory: e-profile` ใน metadata รวมถึงฉบับแปลถ้ามี URL บทความยังใช้ `/<category>/<slug>` ตามเดิม และหน้าแสดงรายการรวมบทความตามหมวดย่อยโดยอัตโนมัติ
- Markdown บทความใช้ลิงก์แบบ root-relative, anchor หรือ HTTPS ไฟล์รูปใช้ PNG/WebP ผ่าน `/media/` พร้อม alt text ฟิลด์ที่แสดงเป็นข้อความธรรมดาและรั้วโค้ดรับเฉพาะชื่อภาษา ส่วนหน้าเว็บไซต์และ component อยู่ในโค้ดที่ review แยกกัน
- ทุกบทความสาธารณะต้องมีหัวข้อ **ช่องทางติดต่อ** หรือ **Contact** ระบุหน่วยงานหรืองานที่ดูแลบริการ พร้อมช่องทางทางการอย่างน้อยหนึ่งช่องทาง ก่อนใส่เบอร์โทรและเลขต่อให้ตรวจจากหน้าบริการหรือประกาศของหน่วยงาน แล้วบันทึกแหล่งอ้างอิงให้ตรวจย้อนกลับได้

ชุดทดสอบใช้ข้อมูลสังเคราะห์ใน fixture workspace ที่แยกจาก output สำหรับส่งมอบ

## ธีมและรายการบทความ

- เพิ่มหรือแก้ชื่อหมวดและ shell route ใน `scripts/catalog.ts` แล้วตรวจหน้าไทยและอังกฤษ `scripts/stage.ts` สร้างหน้าหมวดและรายการจากบทความที่ผ่านการตรวจ
- เรียงบทความล่าสุดตาม `reviewed_at` รายการแนะนำอ้าง `doc_id` ใน staging และแสดงเมื่อมีบทความภาษานั้นใน build
- ใช้ component และ CSS tokens ใน `docs/.vitepress/theme/` หน้า article เน้น Markdown ที่ผ่าน gate โดยใช้หัวข้อและลำดับขั้นแทนการฝัง Vue หรือ HTML จากเนื้อหา
- ดัชนีสำหรับเครื่องมืออยู่ที่ `/knowledge-index.json` ใช้ URL จากผล build และ `doc_id` ร่วมกับภาษาเพื่อระบุฉบับเอกสาร [Design system](../governance/design/design-system.md)

## Google Analytics

ติดตั้ง GA4 (`G-6XBB8KK6T0`) ตาม [design/08-analytics.md](../design/08-analytics.md) ใน `docs/.vitepress/theme/analytics.ts` และ `AnalyticsConsent.vue`

- โหลดเฉพาะ build ที่ `VERCEL_ENV=production` หรือ `DOCS_ANALYTICS=1` ส่วน local, test และ Vercel Preview ไม่โหลด เปลี่ยน ID ได้ด้วย `DOCS_GA_ID`
- ไม่ส่งข้อมูลจนกว่าผู้ใช้กด "ยอมรับ" ในแถบแจ้งการใช้คุกกี้ เปลี่ยนใจได้จากปุ่ม "ตั้งค่าคุกกี้วิเคราะห์" ท้ายหน้า เมื่อไม่ยอมรับจะหยุดส่งและลบคุกกี้ `_ga`
- ส่ง `page_view` เองหนึ่งครั้งต่อหน้า พร้อม `locale` และ `doc_id`, `doc_category`, `content_version` ของบทความ ตัด query string และ fragment ออกจาก `page_location` และ `page_referrer` ปิด Google signals และ ad personalization
- ใน GA Admin ต้องปิด Enhanced measurement ข้อ "Page changes based on browser history events", "Site search", "File downloads" และ "Outbound clicks" เพื่อไม่ให้นับซ้ำและไม่เก็บคำค้นหา

### ยอดเข้าชมในกล่องข้อมูลบทความ

เปิด Google Analytics Data API ใน Google Cloud แล้วเพิ่มอีเมลของ service account เป็น **Viewer** ใน GA4 Property ของ RMUTL Docs ตาม [คู่มือ Google Analytics Data API](https://developers.google.com/analytics/devguides/reporting/data/v1/quickstart)

ตั้งค่าใน Vercel สำหรับ **Production** เท่านั้น

| ตัวแปร | ค่า |
| --- | --- |
| `DOCS_GA4_PROPERTY_ID` | เลข GA4 Property ID ในหน้า Admin ของ GA4 |
| `DOCS_GA4_SERVICE_ACCOUNT_JSON` | JSON ของ service account ซึ่งเก็บเป็น Sensitive Environment Variable ของ Vercel |

แต่ละ Production build ดึงยอด **Views** จาก GA4 เฉพาะ URL บทความสาธารณะบน `docs.rmutl.ac.th` และรวมหน้าภาษาไทยกับอังกฤษตาม `doc_id` ยอดทั้งสองหน้าจึงตรงกัน ตัวเลขอัปเดตเมื่อ build ใหม่และอ้างอิงเฉพาะการเปิดหน้าที่ GA4 บันทึกไว้ [นิยาม Views ของ GA4](https://developers.google.com/analytics/devguides/reporting/data/v1/api-schema)

หากยังไม่ได้ตั้งค่า หรือ GA4 ส่งรายงานไม่ครบ build จะข้ามการแสดงยอดและแจ้งเหตุผลใน log ฝั่ง build รายงานที่สมบูรณ์และไม่มีการเข้าชมจะแสดง 0 ครั้ง ตัวเลขรวมต่อบทความเป็นข้อมูลเดียวจากรายงานที่เข้าสู่หน้าเว็บ ให้เก็บ JSON ของ service account ไว้ในตัวแปรลับฝั่ง build เท่านั้น

## CI และ Preview

GitHub Actions ใช้ checkout และ setup-node ที่ pin ด้วย commit SHA แล้วติดตั้ง frozen lockfile และรัน `pnpm verify` ภายใต้สิทธิ์ read-only
เมื่อเชื่อม repo ให้ตั้ง required checks และ independent review ตามนโยบายโครงการ

Vercel config เปิด Automatic Git Deployment เฉพาะ branch `main` สำหรับ Preview (`docs-preview.rmutl.app`) และ `prod` สำหรับ Production (`docs.rmutl.ac.th`) โดยใช้ Production Branch ที่กำหนดใน Vercel และปิดการ deploy อัตโนมัติสำหรับ branch อื่นรวมถึงชื่อ branch ที่มี `/` นักพัฒนารัน `pnpm verify` ก่อนส่ง commit ไปยัง branch ที่จะ deploy ตาม ADR-010
ไฟล์ config มี header พื้นฐาน ไม่ส่ง noindex เพื่อให้ search engine index เว็บ production ได้ การยืนยัน cloud protection และ CSP สำหรับ production อยู่ใน WP08
อ้างอิง [Vercel Git Configuration](https://vercel.com/docs/project-configuration/git-configuration) และ [Deployment Protection](https://vercel.com/docs/deployment-protection)

## ตรวจและส่งมอบ ZIP

```sh
python scripts/verify-wp01.py /path/to/DOCS-WP01-Documentation-Kit-v1.0.zip
python scripts/verify-wp01.py /path/to/DOCS-WP01-Documentation-Kit-v1.0.zip --replay
python scripts/package-wp02.py
```

ใช้ Python 3 และติดตั้ง PyYAML 6.0.3 กับ jsonschema 4.26.0 เมื่อใช้ `--replay`
ZIP ของ WP02 อยู่ใน `deliverables/` พร้อม external checksum และ manifest รายไฟล์
