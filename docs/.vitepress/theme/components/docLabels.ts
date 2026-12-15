import type { Language } from '../../../../scripts/catalog.ts'

// Document types of standards/content-standard.md and audiences of schema/metadata.schema.yaml.
export const typeNames: Record<string, Record<Language, string>> = {
  UM: { th: 'คู่มือผู้ใช้', en: 'User manual' },
  HT: { th: 'วิธีทำ', en: 'How-to' },
  QS: { th: 'เริ่มต้นอย่างรวดเร็ว', en: 'Quick start' },
  SOP: { th: 'ขั้นตอนปฏิบัติงาน', en: 'Procedure' },
  WI: { th: 'วิธีปฏิบัติงาน', en: 'Work instruction' },
  FAQ: { th: 'คำถามที่พบบ่อย', en: 'FAQ' },
  TS: { th: 'การแก้ปัญหา', en: 'Troubleshooting' },
  KB: { th: 'บทความความรู้', en: 'Knowledge article' },
  REF: { th: 'เอกสารอ้างอิง', en: 'Reference' },
  STD: { th: 'มาตรฐาน', en: 'Standard' },
  API: { th: 'API', en: 'API' },
  VD: { th: 'วิดีโอ', en: 'Video' },
  FORM: { th: 'แบบฟอร์ม', en: 'Form' },
  RN: { th: 'บันทึกการเผยแพร่', en: 'Release note' },
  ARC: { th: 'เอกสารเก็บถาวร', en: 'Archive' },
}
export const audienceNames: Record<string, Record<Language, string>> = {
  student: { th: 'นักศึกษา', en: 'Students' },
  staff: { th: 'บุคลากร', en: 'Staff' },
  lecturer: { th: 'อาจารย์', en: 'Lecturers' },
  developer: { th: 'นักพัฒนา', en: 'Developers' },
  public: { th: 'บุคคลทั่วไป', en: 'General public' },
}
export const typeName = (type: string, language: Language) => typeNames[type]?.[language] ?? type
export const audienceName = (audience: string, language: Language) => audienceNames[audience]?.[language] ?? audience
