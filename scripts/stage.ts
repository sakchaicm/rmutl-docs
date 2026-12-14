import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { categories, locales, localizedPath, origin, shellRoutes } from './catalog.ts'
import type { Language } from './catalog.ts'
import type { Publication, PublishedArticle } from './publication.ts'

// Site brand files from the design canvas (Logo & Favicon page). Audit admits exactly these, byte for byte.
export const brandDirectory = join(import.meta.dirname, '../docs/.vitepress/theme/brand')
export const brandFiles = ['favicon.svg', 'favicon.ico', 'apple-touch-icon.png'] as const

export function knowledgeIndex(articles: PublishedArticle[]) {
  return {
    schemaVersion: 1,
    documents: articles.map(({ metadata, route }) => ({
      doc_id: metadata.doc_id,
      url: origin + route,
      category: metadata.category,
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

export function stageSite(run: string, publication: Publication) {
  const source = join(run, 'source')
  mkdirSync(source)
  const articles = publication.articles.map(({ metadata, route }) => ({
    id: metadata.doc_id, lang: metadata.lang, category: metadata.category,
    title: metadata.title, route,
  }))
  writeFileSync(join(run, 'articles.json'), JSON.stringify(articles))

  function write(relative: string, content: string | Buffer) {
    const file = join(source, relative)
    mkdirSync(dirname(file), { recursive: true })
    writeFileSync(file, content, { flag: 'wx' })
  }

  for (const lang of locales) {
    const home = localizedPath(lang)
    write(pageName(home) + '.md', frontmatter({
      title: lang === 'th' ? 'ศูนย์กลางคู่มือและคลังความรู้' : 'Documentation & Knowledge Base',
      search: false, layout: 'home', catalogLanguage: lang, markdownStyles: false,
    }))
    for (const category of categories) {
      const route = localizedPath(lang, '/' + category.slug + '/')
      const entries = articles.filter(entry => entry.lang === lang && entry.category === category.slug)
        .map(entry => '- [' + markdownText(entry.title) + '](' + entry.route + ')')
      if (lang === 'en') {
        entries.push(...articles.filter(entry => entry.lang === 'th' && entry.category === category.slug &&
          !articles.some(translation => translation.id === entry.id && translation.lang === 'en'))
          .map(entry => '- [' + markdownText(entry.title) + ' (Read in Thai)](' + entry.route + ')'))
      }
      const listing = entries.length
        ? entries.join('\n')
        : lang === 'th' ? 'หมวดนี้ยังไม่มีบทความเผยแพร่' : 'No articles are published in this category yet.'
      write(pageName(route) + '.md', frontmatter({
        title: category[lang], search: false, layout: 'doc', sidebar: true,
      }) + '\n# ' + markdownText(category[lang]) + '\n\n' + listing + '\n')
    }
  }

  for (const { route, metadata, body } of publication.articles) {
    const alternate = articles.find(entry => entry.id === metadata.doc_id && entry.lang !== metadata.lang)
    write(pageName(route) + '.md', frontmatter({
      title: metadata.title, description: metadata.description,
      article: {
        id: metadata.doc_id, category: metadata.category, lang: metadata.lang,
        version: metadata.version, reviewed: metadata.reviewed_at,
        alternate: alternate?.route ?? localizedPath('en', '/' + metadata.category + '/'),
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
