# คู่มือนักพัฒนา WP02

## คำสั่งประจำโครงการ

| คำสั่ง | ผลลัพธ์ |
| --- | --- |
| `pnpm lint` | ตรวจ Markdown ในขอบเขต WP02 |
| `pnpm typecheck` | ตรวจ TypeScript และ Vue SFC แบบ strict |
| `pnpm test` | รัน Vitest ตรวจ metadata, signature, asset และผล build |
| `pnpm content:validate` | ตรวจ candidate และสิทธิ์ตาม manifest |
| `pnpm content:prepare` | สร้าง staging ใหม่และพิมพ์ path สำหรับตรวจสอบ |
| `pnpm docs:build` | สร้าง staging, build และ audit ก่อนแทนที่ dist |
| `pnpm content:audit` | ตรวจ dist ที่มีอยู่เทียบกับ build receipt และ publication inputs ปัจจุบัน |
| `pnpm test:e2e` | สร้างเว็บใน test workspace และรัน Playwright/axe |
| `pnpm verify` | รัน lint, type check, unit, validate, build, audit และ E2E |

## สัญญาการเผยแพร่

- วาง Markdown ที่เข้าเกณฑ์เสนอเผยแพร่ใน `content/approved/articles/` และภาพที่อ้างถึงใน `content/approved/assets/`
- ใช้ [metadata schema ของ WP01](../schema/metadata.schema.yaml) และ [เทมเพลต KB](../templates/kb.md) เอกสารจริงที่มาจากระบบต้นทางอ้าง `inventory_id` ของรายการเดิม
- การอนุมัติใช้ JSON array ใน `content/manifests/approvals.json` แต่ละ envelope มี `signer`, `payload` และ `signature`
- Payload คือ UTF-8 JSON ที่เข้ารหัส base64url มีฟิลด์ `schema: 1`, `mode: publication`, `file`, `doc_id`, `lang`, `approval_ref`, `sha256` และ `assets` ที่ map ชื่อไฟล์ไป SHA-256
- `signature` คือ base64url ของลายเซ็น Ed25519 บน payload bytes เดิม Owner เก็บ private key และหลักฐานฉบับเต็มไว้ในพื้นที่ที่ได้รับอนุญาต
- Build อ่าน public keys จาก `DOCS_TRUSTED_SIGNERS` ในสภาพแวดล้อมที่ดูแลแยกจาก PR ค่า JSON map signer ID ไปยัง `key` (PEM), `owner` และ `categories` (category slugs)
- เอกสารคู่แปลใช้ ID, slug และหมวดเดียวกัน ภาษาอังกฤษระบุเวอร์ชันไทยปัจจุบัน เอกสารไทยที่ขาดคู่แปลมีลิงก์ไปยังหมวดภาษาอังกฤษ
- Markdown บทความใช้ลิงก์แบบ root-relative, anchor หรือ HTTPS ไฟล์รูปใช้ PNG/WebP ผ่าน `/media/` พร้อม alt text ฟิลด์ที่แสดงเป็นข้อความธรรมดาและรั้วโค้ดรับเฉพาะชื่อภาษา ส่วนหน้าเว็บไซต์และ component อยู่ในโค้ดที่ review แยกกัน

ชุดทดสอบสร้างกุญแจชั่วคราวและใช้ mode `test` ใน fixture workspace ที่แยกจาก output สำหรับส่งมอบ
ผู้ดูแลต้องมี owner ที่แต่งตั้งและ branch protection ก่อนนำ signer registry ไปใช้กับเอกสารจริง

## CI และ Preview

GitHub Actions ใช้ checkout และ setup-node ที่ pin ด้วย commit SHA แล้วติดตั้ง frozen lockfile และรัน `pnpm verify` ภายใต้สิทธิ์ read-only
เมื่อเชื่อม repo ให้ตั้ง required checks และ independent review ตามนโยบายโครงการ

Vercel config ปิด Git deployments ค่า build ยอมรับเฉพาะ Vercel Preview ที่ตั้ง `DOCS_PROTECTED_PREVIEW=1`
ตั้งค่านี้หลังตรวจ Deployment Protection จากบัญชีที่มีสิทธิ์ แล้วตรวจว่า request ที่ไม่ยืนยันตัวตนถูกปฏิเสธ
ไฟล์ config มี header พื้นฐานและ noindex การยืนยัน cloud protection และ CSP สำหรับ production อยู่ใน WP08
อ้างอิง [Vercel Git Configuration](https://vercel.com/docs/project-configuration/git-configuration) และ [Deployment Protection](https://vercel.com/docs/deployment-protection)

## ตรวจและส่งมอบ ZIP

```sh
python scripts/verify-wp01.py /path/to/DOCS-WP01-Documentation-Kit-v1.0.zip
python scripts/verify-wp01.py /path/to/DOCS-WP01-Documentation-Kit-v1.0.zip --replay
python scripts/package-wp02.py
```

ใช้ Python 3 และติดตั้ง PyYAML 6.0.3 กับ jsonschema 4.26.0 เมื่อใช้ `--replay`
ZIP ของ WP02 อยู่ใน `deliverables/` พร้อม external checksum และ manifest รายไฟล์
