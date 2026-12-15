import { createHash } from 'node:crypto'
import { readFileSync, writeFileSync } from 'node:fs'
import { isAbsolute, join, resolve } from 'node:path'
import { normalizePath } from 'vite'
import { defineConfig } from 'vitepress'
import type { DefaultTheme, HeadConfig } from 'vitepress'
import { categories, localizedPath, origin } from '../../scripts/catalog.ts'
import type { CatalogEntry, Language } from '../../scripts/catalog.ts'
import { articleMarkup } from './articleMarkup.ts'

const run = process.env.DOCS_INTERNAL_STAGE
if (!run || !isAbsolute(run)) throw new Error('Use pnpm docs:dev or pnpm docs:build to prepare the publication source')

// GA4 loads only in production builds (Vercel production or DOCS_ANALYTICS=1), never in local or preview builds.
const analyticsId = process.env.VERCEL_ENV === 'production' || process.env.DOCS_ANALYTICS === '1'
  ? process.env.DOCS_GA_ID ?? 'G-6XBB8KK6T0'
  : ''
if (analyticsId && !/^G-[A-Z0-9]{4,16}$/.test(analyticsId)) throw new Error('Invalid DOCS_GA_ID')

const articles = JSON.parse(readFileSync(join(run, 'articles.json'), 'utf8')) as CatalogEntry[]

function theme(lang: Language): DefaultTheme.Config {
  const th = lang === 'th'
  return {
    nav: [
      { text: th ? 'หน้าหลัก' : 'Home', link: localizedPath(lang) },
      {
        text: th ? 'หมวดบริการ' : 'Service categories',
        items: categories.map(category => ({
          text: category[lang], link: localizedPath(lang, '/' + category.slug + '/'),
        })),
      },
      { text: th ? 'บทความทั้งหมด' : 'All articles', link: localizedPath(lang, '/articles/') },
    ],
    sidebar: Object.fromEntries(categories.map(category => {
      const route = localizedPath(lang, '/' + category.slug + '/')
      return [route, [{
        text: category[lang],
        items: [
          { text: th ? 'ภาพรวมหมวด' : 'Category overview', link: route },
          ...articles.filter(article => article.lang === lang && article.category === category.slug)
            .map(article => ({ text: article.title, link: article.route })),
        ],
      }]]
    })),
    outline: { level: [2, 3], label: th ? 'ในหน้านี้' : 'On this page' },
    sidebarMenuLabel: th ? 'สารบัญ' : 'Menu',
    returnToTopLabel: th ? 'กลับด้านบน' : 'Return to top',
    darkModeSwitchLabel: th ? 'ธีม' : 'Appearance',
    langMenuLabel: th ? 'ภาษา' : 'Language',
    skipToContentLabel: th ? 'ข้ามไปยังเนื้อหา' : 'Skip to content',
    docFooter: { prev: th ? 'ก่อนหน้า' : 'Previous', next: th ? 'ถัดไป' : 'Next' },
    footer: {
      message: th ? 'มหาวิทยาลัยเทคโนโลยีราชมงคลล้านนา' : 'Rajamangala University of Technology Lanna',
      copyright: '© 2027 RMUTL Docs, All right reserved. V.1.0.0',
    },
  }
}

export default defineConfig({
  title: 'RMUTL Docs',
  description: 'ศูนย์คู่มือและคลังความรู้ มหาวิทยาลัยเทคโนโลยีราชมงคลล้านนา',
  head: [
    ['link', { rel: 'icon', href: '/favicon.ico', sizes: '48x48' }],
    ['link', { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' }],
    ['link', { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' }],
    ['meta', { name: 'theme-color', content: '#6b3f17' }],
  ],
  srcDir: join(run, 'source'),
  outDir: join(run, 'dist'),
  cacheDir: join(run, 'cache'),
  cleanUrls: true,
  lastUpdated: false,
  markdown: {
    html: false,
    linkify: false,
    gfmAlerts: false,
    attrs: { disable: true },
    externalLinks: { target: '_blank', rel: 'noopener noreferrer' },
    config: articleMarkup,
  },
  vite: {
    define: { __DOCS_GA_ID__: JSON.stringify(analyticsId) },
    resolve: {
      // Language menu links to the same page in the other language (see theme/langs.ts).
      alias: [{ find: /^\.{1,2}\/composables\/langs(?:\.js)?$/, replacement: join(import.meta.dirname, 'theme/langs.ts') }],
    },
    build: { sourcemap: false },
    plugins: [{
      name: 'docs:dev-filesystem-boundary',
      apply: 'serve',
      configResolved(config) {
        // Vite merges allow arrays. Replace VitePress's default workspace-wide entry.
        config.server.fs.strict = true
        config.server.fs.allow = [
          join(run, 'source'),
          join(import.meta.dirname, 'theme'),
          join(import.meta.dirname, '../../scripts/catalog.ts'),
          join(import.meta.dirname, '../../node_modules'),
        ].map(normalizePath)
      },
    }, {
      name: 'docs:client-bundle-manifest',
      apply: 'build',
      generateBundle: {
        order: 'post',
        handler(options, bundle) {
          if (!options.dir || resolve(options.dir) !== join(run, 'dist')) return
          const manifest = Object.fromEntries(Object.values(bundle).map(output => [
            output.fileName,
            createHash('sha256').update(output.type === 'chunk' ? output.code : output.source).digest('hex'),
          ]))
          writeFileSync(join(run, 'rollup.json'), JSON.stringify(manifest), { flag: 'wx' })
        },
      },
    }],
  },
  locales: {
    root: { label: 'ไทย', lang: 'th-TH', themeConfig: theme('th') },
    en: {
      label: 'English', lang: 'en-US', themeConfig: theme('en'),
      description: 'Documentation and knowledge base for Rajamangala University of Technology Lanna',
    },
  },
  themeConfig: {
    i18nRouting: false,
    search: {
      provider: 'local',
      options: {
        disableQueryPersistence: true,
        locales: {
          root: {
            translations: {
              button: { buttonText: 'ค้นหาเอกสาร', buttonAriaLabel: 'ค้นหาเอกสาร' },
              modal: {
                displayDetails: 'แสดงรายละเอียด', resetButtonTitle: 'ล้างคำค้น', backButtonTitle: 'ย้อนกลับ',
                noResultsText: 'ไม่พบผลการค้นหา',
                footer: { selectText: 'เลือก', navigateText: 'เลื่อน', closeText: 'ปิด' },
              },
            },
          },
        },
      },
    },
  },
  transformHead({ pageData, description }) {
    const article = pageData.frontmatter.article
    if (!article) return []
    const route = '/' + pageData.relativePath.replace(/\.md$/, '')
    const tags: HeadConfig[] = [
      ['meta', { name: 'description', content: description }],
      ['link', { rel: 'canonical', href: origin + route }],
    ]
    const lang = article.lang as Language
    const category = categories.find(entry => entry.slug === article.category)
    if (category) {
      // BreadcrumbList structured data mirrors the visible breadcrumb (DocBreadcrumb) plus the page itself.
      const crumbs = [
        { name: lang === 'th' ? 'หน้าหลัก' : 'Home', url: origin + localizedPath(lang) },
        { name: category[lang], url: origin + localizedPath(lang, '/' + category.slug + '/') },
        { name: pageData.title, url: origin + route },
      ]
      tags.push(['script', { type: 'application/ld+json' }, JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: crumbs.map((crumb, index) => ({ '@type': 'ListItem', position: index + 1, name: crumb.name, item: crumb.url })),
      }).replaceAll('<', '\\u003c')])
    }
    if (article.hasTranslation) {
      tags.push(['link', { rel: 'alternate', hreflang: 'th', href: origin + (article.lang === 'th' ? route : article.alternate) }])
      tags.push(['link', { rel: 'alternate', hreflang: 'en', href: origin + (article.lang === 'en' ? route : article.alternate) }])
    }
    return tags
  },
})
