import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import type { HeadConfig } from 'vitepress'
import { categories, guidePages, knowledgeTypes, locales, localizedPath, origin, shellRoutes, subcategories, subcategoryPath } from './catalog.ts'
import type { CatalogEntry, Language } from './catalog.ts'
import type { Publication, PublishedArticle } from './publication.ts'
import { shareImagePaths } from './seo.ts'

// Audit admits exactly these site brand files, byte for byte.
export const brandDirectory = join(import.meta.dirname, '../docs/.vitepress/theme/brand')
export const brandFiles = ['favicon.svg', 'favicon.ico', 'apple-touch-icon.png', ...Object.values(shareImagePaths)] as const
// Site guide pages written in Markdown (docs/guide/<slug>.<lang>.md); the rest of guidePages are listing pages.
export const guideDirectory = join(import.meta.dirname, '../docs/guide')
const proseGuides = new Set(['getting-started'])
const recommendedIds = ['DOCS-ACC-HT-001', 'DOCS-ACC-HT-002']
const faqIds = new Set(['DOCS-ACC-HT-002', 'DOCS-ACC-HT-003'])

export function knowledgeIndex(articles: PublishedArticle[]) {
  return {
    schemaVersion: 1,
    documents: articles.map(({ metadata, route }) => ({
      doc_id: metadata.doc_id,
      url: origin + route,
      category: metadata.category,
      ...(metadata.subcategory ? { subcategory: metadata.subcategory } : {}),
      type: metadata.type,
      language: metadata.lang,
      version: metadata.version,
      tags: metadata.tags,
    })),
  }
}

export function pageName(route: string): string {
  return route.slice(1) + (route.endsWith('/') ? 'index' : '')
}

function sitemapEntry(route: string, alternates: Partial<Record<Language, string>>, lastmod?: string | null) {
  const lines = ['  <url>', '    <loc>' + origin + route + '</loc>']
  if (lastmod) lines.push('    <lastmod>' + lastmod + '</lastmod>')
  if (alternates.th && alternates.en) {
    for (const lang of locales) {
      lines.push('    <xhtml:link rel="alternate" hreflang="' + lang + '" href="' + origin + alternates[lang] + '"/>')
    }
  }
  lines.push('  </url>')
  return lines.join('\n')
}

// Lists every public page: homepages, category pages and published articles, with Thai/English alternates.
export function sitemap(articles: PublishedArticle[]) {
  const shells = shellRoutes.map(route => {
    const base = route.startsWith('/en/') ? route.slice(3) : route
    return sitemapEntry(route, { th: base, en: localizedPath('en', base) })
  })
  const pages = articles.map(({ metadata, route }) => {
    const alternates: Partial<Record<Language, string>> = { [metadata.lang]: route }
    for (const other of articles) {
      if (other.metadata.doc_id === metadata.doc_id) alternates[other.metadata.lang] = other.route
    }
    return sitemapEntry(route, alternates, metadata.reviewed_at)
  })
  return ['<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...shells, ...pages, '</urlset>', ''].join('\n')
}

export function robots() {
  return ['User-agent: *', 'Allow: /', '', 'Sitemap: ' + origin + '/sitemap.xml', ''].join('\n')
}

function frontmatter(data: Record<string, unknown>) {
  return '---\n' + JSON.stringify(data) + '\n---\n'
}

function markdownText(text: string) {
  return text.replace(/[\\<>{}\x60*_[\]#~]/g, '\\$&')
}

export function stageSite(run: string, publication: Publication, articleViews?: ReadonlyMap<string, number>) {
  const source = join(run, 'source')
  mkdirSync(source)
  const articles: CatalogEntry[] = publication.articles.map(({ metadata, route }) => ({
    id: metadata.doc_id, lang: metadata.lang, category: metadata.category, subcategory: metadata.subcategory,
    title: metadata.title, description: metadata.description, route, reviewed: metadata.reviewed_at,
    type: metadata.type, version: metadata.version, audience: metadata.audience,
  }))
  writeFileSync(join(run, 'articles.json'), JSON.stringify(articles))

  function write(relative: string, content: string | Buffer) {
    const file = join(source, relative)
    mkdirSync(dirname(file), { recursive: true })
    writeFileSync(file, content, { flag: 'wx' })
  }

  for (const lang of locales) {
    const home = localizedPath(lang)
    const local = articles.filter(entry => entry.lang === lang)
    const recent = [...local].filter(entry => entry.reviewed)
      .sort((a, b) => (b.reviewed ?? '').localeCompare(a.reviewed ?? '') || a.route.localeCompare(b.route))
    const recommended = recommendedIds.flatMap(id => local.filter(entry => entry.id === id))
    write(pageName(home) + '.md', frontmatter({
      title: lang === 'th' ? 'ศูนย์กลางคู่มือและคลังความรู้' : 'Documentation & Knowledge Base',
      search: false, layout: 'home', catalogLanguage: lang, markdownStyles: false,
      recommended, recent: recent.slice(0, 4),
    }))
    for (const category of categories) {
      const route = localizedPath(lang, '/' + category.slug + '/')
      const entries = local.filter(entry => entry.category === category.slug)
      if (lang === 'en') {
        entries.push(...articles.filter(entry => entry.lang === 'th' && entry.category === category.slug &&
          !local.some(translation => translation.id === entry.id)))
      }
      write(pageName(route) + '.md', frontmatter({
        title: category[lang], search: false, layout: 'page', sidebar: false,
        catalogLanguage: lang, catalogPage: category.slug, entries,
      }))
      for (const subcategory of subcategories.filter(entry => entry.category === category.slug)) {
        write(pageName(subcategoryPath(lang, subcategory)) + '.md', frontmatter({
          title: subcategory[lang], search: false, layout: 'page', sidebar: false,
          catalogLanguage: lang, catalogPage: category.slug, subcategory: subcategory.slug,
          entries: entries.filter(entry => entry.subcategory === subcategory.slug),
        }))
      }
    }
    for (const guide of guidePages) {
      if (proseGuides.has(guide.slug)) {
        const links = categories.map(category =>
          '- [' + markdownText(category[lang]) + '](' + localizedPath(lang, '/' + category.slug + '/') + ')').join('\n')
        const body = readFileSync(join(guideDirectory, guide.slug + '.' + lang + '.md'), 'utf8')
          .replace(/\r\n/g, '\n').replace('[[categories]]', links)
        write(pageName(localizedPath(lang, '/' + guide.slug + '/')) + '.md', frontmatter({
          title: guide[lang], search: false, layout: 'doc', catalogLanguage: lang, guide: guide.slug,
        }) + '\n' + body)
        continue
      }
      write(pageName(localizedPath(lang, '/' + guide.slug + '/')) + '.md', frontmatter({
        title: guide[lang], search: false, layout: 'page', sidebar: false,
        catalogLanguage: lang, catalogPage: guide.slug,
        entries: guide.slug === 'articles' ? local
          : guide.slug === 'knowledge' ? local.filter(entry => (knowledgeTypes as readonly string[]).includes(entry.type))
            : local.filter(entry => faqIds.has(entry.id)),
        ...(guide.slug === 'knowledge' ? { faq: local.filter(entry => faqIds.has(entry.id)) } : {}),
      }))
    }
  }

  for (const { route, metadata, body } of publication.articles) {
    const alternate = articles.find(entry => entry.id === metadata.doc_id && entry.lang !== metadata.lang)
    const subcategory = subcategories.find(entry => entry.category === metadata.category && entry.slug === metadata.subcategory)
    const head: HeadConfig[] | undefined = metadata.keywords?.length
      ? [['meta', { name: 'keywords', content: metadata.keywords.join(', ') }]]
      : undefined
    write(pageName(route) + '.md', frontmatter({
      title: metadata.title, description: metadata.description,
      head,
      related: articles.filter(entry => entry.category === metadata.category &&
        (!subcategory || entry.subcategory === subcategory.slug) &&
        entry.lang === metadata.lang && entry.route !== route).slice(0, 3),
      article: {
        id: metadata.doc_id, category: metadata.category, subcategory: metadata.subcategory, lang: metadata.lang,
        views: articleViews?.get(metadata.doc_id),
        version: metadata.version, reviewed: metadata.reviewed_at, nextReview: metadata.next_review_at,
        type: metadata.type, audience: metadata.audience,
        alternate: alternate?.route ?? (subcategory ? subcategoryPath('en', subcategory) : localizedPath('en', '/' + metadata.category + '/')),
        hasTranslation: !!alternate,
      },
    }) + '\n# ' + markdownText(metadata.title) + '\n\n' + body)
  }

  for (const [name, bytes] of publication.assets) write('public/media/' + name, bytes)
  for (const name of brandFiles) write('public/' + name, readFileSync(join(brandDirectory, name)))
  write('public/knowledge-index.json', JSON.stringify(knowledgeIndex(publication.articles), null, 2) + '\n')
  write('public/sitemap.xml', sitemap(publication.articles))
  write('public/robots.txt', robots())
}
