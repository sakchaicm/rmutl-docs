import type { Category, Language } from '../../../../scripts/catalog.ts'

// One-line scope notes for the categories that have one; shown on the home shortcuts and category pages.
export const categoryNotes: Partial<Record<Category, Record<Language, string>>> = {
  account: {
    th: 'บัญชีผู้ใช้ การเข้าสู่ระบบ และการยืนยันตัวตน',
    en: 'User accounts, sign-in and identity',
  },
  network: {
    th: 'การเชื่อมต่อเครือข่ายและอินเทอร์เน็ตของมหาวิทยาลัย',
    en: 'Connecting to the university network and internet',
  },
  systems: {
    th: 'คู่มือระบบสารสนเทศของมหาวิทยาลัย',
    en: 'Guides for university information systems',
  },
  support: {
    th: 'ช่องทางขอความช่วยเหลือและการสนับสนุน',
    en: 'Where to get help and support',
  },
}
