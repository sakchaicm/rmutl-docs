export const origin = 'https://docs.rmutl.ac.th'
export const locales = ['th', 'en'] as const
export type Language = typeof locales[number]

export const categories = [
  { code: 'ACC', slug: 'account', th: 'บัญชีและตัวตน', en: 'Account & Identity' },
  { code: 'NET', slug: 'network', th: 'เครือข่ายและอินเทอร์เน็ต', en: 'Network & Internet' },
  { code: 'COL', slug: 'collaboration', th: 'อีเมลและการทำงานร่วมกัน', en: 'Email & Collaboration' },
  { code: 'SYS', slug: 'systems', th: 'ระบบสารสนเทศ', en: 'Information Systems' },
  { code: 'DSG', slug: 'digital-signature', th: 'ลายมือชื่อดิจิทัล', en: 'Digital Signature' },
  { code: 'SW', slug: 'software', th: 'ซอฟต์แวร์และสิทธิการใช้งาน', en: 'Software & Licenses' },
  { code: 'ERP', slug: 'erp', th: 'ERP และการเงิน', en: 'ERP & Finance' },
  { code: 'SEC', slug: 'security', th: 'ความมั่นคงปลอดภัยไซเบอร์', en: 'Cybersecurity' },
  { code: 'LRN', slug: 'learning', th: 'การเรียนรู้ดิจิทัล', en: 'Digital Learning' },
  { code: 'COM', slug: 'communication', th: 'การสื่อสาร', en: 'Communication' },
  { code: 'DEV', slug: 'developer', th: 'เอกสารสำหรับนักพัฒนา', en: 'Developer Documentation' },
  { code: 'SUP', slug: 'support', th: 'ความช่วยเหลือและการสนับสนุน', en: 'Help & Support' },
] as const

export type Category = typeof categories[number]['slug']

export interface Subcategory {
  category: Category
  slug: string
  th: string
  en: string
}

export const subcategories: readonly Subcategory[] = [
  { category: 'systems', slug: 'e-profile', th: 'e-Profile', en: 'e-Profile' },
]

export interface CatalogEntry {
  id: string
  lang: Language
  category: Category
  subcategory?: string
  title: string
  description: string
  route: string
  reviewed: string | null
  type: string
  version: string
  audience: string[]
}

// Document types listed on the Knowledge Base page; the other types are step-by-step guides.
export const knowledgeTypes = ['KB', 'FAQ', 'TS', 'REF'] as const

export const guidePages = [
  { slug: 'getting-started', th: 'เริ่มต้นใช้งาน', en: 'Getting started' },
  { slug: 'articles', th: 'บทความทั้งหมด', en: 'All articles' },
  { slug: 'knowledge', th: 'คลังความรู้', en: 'Knowledge Base' },
  { slug: 'faq', th: 'คำถามที่พบบ่อยและการแก้ปัญหา', en: 'FAQ and troubleshooting' },
] as const

export function localizedPath(lang: Language, path = '/') {
  return lang === 'en' ? '/en' + path : path
}

export function subcategoryPath(lang: Language, subcategory: Subcategory) {
  return localizedPath(lang, `/${subcategory.category}/${subcategory.slug}/`)
}

export const shellRoutes = locales.flatMap(lang => [
  localizedPath(lang),
  ...categories.map(category => localizedPath(lang, '/' + category.slug + '/')),
  ...subcategories.map(subcategory => subcategoryPath(lang, subcategory)),
  ...guidePages.map(page => localizedPath(lang, '/' + page.slug + '/')),
])
