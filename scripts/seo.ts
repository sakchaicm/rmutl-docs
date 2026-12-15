import type { HeadConfig } from 'vitepress'
import { origin } from './catalog.ts'
import type { Language } from './catalog.ts'

export const shareImagePaths = {
  th: 'images/og-image-th.jpg',
  en: 'images/og-image-en.jpg',
} as const satisfies Record<Language, string>

const homeMetadata = {
  th: {
    title: 'RMUTL Docs - ศูนย์กลางคู่มือและคลังความรู้ มทร.ล้านนา',
    description: 'รวมคู่มือการใช้งานระบบสารสนเทศ บริการดิจิทัล ขั้นตอนการปฏิบัติงาน และวิธีแก้ไขปัญหาของ มทร.ล้านนา ค้นหาง่าย เข้าถึงสะดวก เรียนรู้ได้ทุกเวลา',
    keywords: 'RMUTL Docs, RMUTL Knowledge Base, มทร.ล้านนา, คู่มือการใช้งาน, คู่มือระบบสารสนเทศ, บริการดิจิทัล, คลังความรู้, RMUTL Account, ONE RMUTL, Microsoft 365, VPN, Wi-Fi, Digital Signature, User Manual, How-to, SOP, FAQ, IT Support',
    socialTitle: 'RMUTL Docs | ศูนย์กลางคู่มือและคลังความรู้',
    socialDescription: 'รวมคู่มือระบบสารสนเทศ บริการดิจิทัล และองค์ความรู้ของ มทร.ล้านนา ไว้ในที่เดียว ค้นหาง่าย เข้าถึงสะดวก เรียนรู้ได้ทุกเวลา',
    imageAlt: 'RMUTL Docs ศูนย์กลางคู่มือและคลังความรู้ มทร.ล้านนา',
    twitterDescription: 'คู่มือระบบสารสนเทศ บริการดิจิทัล และองค์ความรู้ของมหาวิทยาลัย ค้นหาง่าย เข้าถึงสะดวก',
    twitterImageAlt: 'RMUTL Docs - ศูนย์กลางคู่มือและคลังความรู้',
    locale: 'th_TH',
  },
  en: {
    title: 'RMUTL Docs - Documentation and Knowledge Base',
    description: 'Find guides for RMUTL information systems, digital services, work procedures, and troubleshooting at Rajamangala University of Technology Lanna.',
    keywords: 'RMUTL Docs, RMUTL Knowledge Base, RMUTL Account, ONE RMUTL, Microsoft 365, VPN, Wi-Fi, Digital Signature, User Manual, How-to, SOP, FAQ, IT Support',
    socialTitle: 'RMUTL Docs | Documentation & Knowledge Base',
    socialDescription: 'Guides for the information systems and digital services of Rajamangala University of Technology Lanna, all in one searchable knowledge base.',
    imageAlt: 'RMUTL Docs documentation and knowledge base for Rajamangala University of Technology Lanna',
    twitterDescription: 'Find guides for RMUTL information systems and digital services in the university knowledge base.',
    twitterImageAlt: 'RMUTL Docs - Documentation and Knowledge Base',
    locale: 'en_US',
  },
}

const universityUrl = 'https://www.rmutl.ac.th/'
const aritUrl = 'https://arit.rmutl.ac.th/'
const universityId = universityUrl + '#organization'
const aritId = aritUrl + '#organization'

const homepageStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'CollegeOrUniversity',
      '@id': universityId,
      name: 'มหาวิทยาลัยเทคโนโลยีราชมงคลล้านนา',
      alternateName: [
        'Rajamangala University of Technology Lanna',
        'RMUTL',
        'มทร.ล้านนา',
      ],
      url: universityUrl,
    },
    {
      '@type': 'Organization',
      '@id': aritId,
      name: 'สำนักวิทยบริการและเทคโนโลยีสารสนเทศ',
      alternateName: 'Office of Academic Resources and Information Technology',
      url: aritUrl,
      parentOrganization: { '@id': universityId },
    },
    {
      '@type': 'WebSite',
      '@id': origin + '/#website',
      name: 'RMUTL Docs',
      alternateName: 'ศูนย์กลางคู่มือและคลังความรู้ มทร.ล้านนา',
      url: origin + '/',
      description: 'ศูนย์กลางคู่มือการใช้งานระบบสารสนเทศ บริการดิจิทัล และองค์ความรู้ของมหาวิทยาลัย',
      inLanguage: ['th-TH', 'en-US'],
      publisher: { '@id': aritId },
    },
  ],
}

export function jsonLd(data: Record<string, unknown>): HeadConfig {
  return ['script', { type: 'application/ld+json' }, JSON.stringify(data).replaceAll('<', '\\u003c')]
}

export function homeSeo(lang: Language, route: string) {
  const metadata = homeMetadata[lang]
  const image = origin + '/' + shareImagePaths[lang]
  const head: HeadConfig[] = [
    ['meta', { name: 'keywords', content: metadata.keywords }],
    ['meta', { property: 'og:site_name', content: 'RMUTL Docs' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:locale', content: metadata.locale }],
    ['meta', { property: 'og:locale:alternate', content: homeMetadata[lang === 'th' ? 'en' : 'th'].locale }],
    ['meta', { property: 'og:title', content: metadata.socialTitle }],
    ['meta', { property: 'og:description', content: metadata.socialDescription }],
    ['meta', { property: 'og:url', content: origin + route }],
    ['meta', { property: 'og:image', content: image }],
    ['meta', { property: 'og:image:secure_url', content: image }],
    ['meta', { property: 'og:image:type', content: 'image/jpeg' }],
    ['meta', { property: 'og:image:width', content: '1200' }],
    ['meta', { property: 'og:image:height', content: '630' }],
    ['meta', { property: 'og:image:alt', content: metadata.imageAlt }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:title', content: metadata.socialTitle }],
    ['meta', { name: 'twitter:description', content: metadata.twitterDescription }],
    ['meta', { name: 'twitter:image', content: image }],
    ['meta', { name: 'twitter:image:alt', content: metadata.twitterImageAlt }],
    jsonLd(homepageStructuredData),
  ]
  return { title: metadata.title, description: metadata.description, head }
}
