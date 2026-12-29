import { createHash } from 'node:crypto'
import { lstatSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import MarkdownIt from 'markdown-it'
import { localizedPath, shellRoutes } from './catalog.ts'
import { readMarkdown } from './metadata.ts'
import type { Metadata } from './metadata.ts'

const safeMarkdown = /^[a-z0-9]+(?:-[a-z0-9]+)*\.md$/
const safeImage = /^[a-z0-9]+(?:-[a-z0-9]+)*\.(png|webp)$/
const markdown = new MarkdownIt({ html: true })

export interface PublishedArticle {
  metadata: Metadata
  route: string
  body: string
}
export interface Publication {
  articles: PublishedArticle[]
  assets: Map<string, Buffer>
}
interface PublicationOptions {
  sourceIds?: ReadonlySet<string>
}

export function digest(bytes: Buffer) {
  return createHash('sha256').update(bytes).digest('hex')
}

export function assertPath(path: string, type: 'file' | 'directory', optional = false) {
  const status = lstatSync(path, { throwIfNoEntry: false })
  if (!status && optional) return false
  if (!status || status.isSymbolicLink() || (type === 'file' ? !status.isFile() : !status.isDirectory())) {
    throw new Error('Invalid ' + type + ' (links are disallowed): ' + path)
  }
  return true
}

export function readJson(path: string): unknown {
  assertPath(path, 'file')
  return JSON.parse(readFileSync(path, 'utf8'))
}

function reviewBody(body: string, name: string) {
  // VitePress can otherwise interpret include directives, code imports and Vue bindings.
  if (/<<<|\{\{|\}\}|<!--|^\s*:::|\]\s*\(\s*(?:javascript|vbscript|data|file):/imu.test(markdown.utils.unescapeAll(body))) {
    throw new Error('Unsupported Markdown markup: ' + name)
  }
  const blocks = markdown.parse(body, {})
  const images = new Set<string>()
  const links = new Set<string>()
  for (const token of blocks.flatMap(block => [block, ...(block.children ?? [])])) {
    if (token.type === 'fence' && !/^[a-z0-9+-]{0,32}$/i.test(token.info.trim())) {
      throw new Error('Unsupported code fence markup: ' + name)
    }
    if (token.type === 'html_block' || token.type === 'html_inline') {
      throw new Error('Raw HTML markup is prohibited: ' + name)
    }
    if (token.type === 'image') {
      const source = token.attrGet('src') ?? ''
      const filename = source.slice('/media/'.length)
      if (!source.startsWith('/media/') || !safeImage.test(filename) || !token.content.trim()) {
        throw new Error('Invalid image asset or missing alt text: ' + name)
      }
      images.add(filename)
    }
    if (token.type === 'link_open') {
      const href = token.attrGet('href') ?? ''
      if (href.startsWith('#')) continue
      if (/^\/(?:[a-z0-9-]+\/)*(?:[a-z0-9-]+)?(?:#[^\s]+)?$/u.test(href)) {
        links.add(href.split('#')[0])
        continue
      }
      const url = URL.parse(href)
      if (url?.protocol !== 'https:' || url.username || url.password || href.includes('\\')) {
        throw new Error('Invalid Markdown link: ' + name)
      }
    }
  }
  return { images, links }
}

function imageBytes(path: string, name: string) {
  assertPath(path, 'file')
  const bytes = readFileSync(path)
  const png = bytes.subarray(0, 8).equals(Buffer.from('89504e470d0a1a0a', 'hex'))
  const webp = bytes.subarray(0, 4).toString() === 'RIFF' && bytes.subarray(8, 12).toString() === 'WEBP'
  if (bytes.length > 5_000_000 || (name.endsWith('.png') ? !png : !webp)) {
    throw new Error('Asset format mismatch: ' + name)
  }
  return bytes
}

// Developers publish an article by setting status approved (or published) and visibility public.
export function readPublication(root: string, options: PublicationOptions = {}): Publication {
  const available = assertPath(root, 'directory', true)
  const articlesDir = join(root, 'articles')
  const assetsDir = join(root, 'assets')
  const articles: PublishedArticle[] = []
  const assets = new Map<string, Buffer>()
  const links = new Map<string, Set<string>>()
  const identities = new Set<string>()
  const routes = new Set<string>()

  if (available && assertPath(articlesDir, 'directory', true)) {
    for (const file of readdirSync(articlesDir).sort()) {
      if (!safeMarkdown.test(file)) throw new Error('Unexpected file in publication candidates: ' + file)
      const path = join(articlesDir, file)
      assertPath(path, 'file')
      const bytes = readFileSync(path)
      if (bytes.length > 500_000) throw new Error('Article exceeds the WP02 size limit: ' + file)
      const { metadata, body } = readMarkdown(new TextDecoder('utf-8', { fatal: true }).decode(bytes), file)
      if (metadata.visibility !== 'public' || !['approved', 'published'].includes(metadata.status)) continue
      if (metadata.source_ids.some(source => !options.sourceIds?.has(source))) {
        throw new Error('Unknown inventory source ID: ' + file)
      }
      const references = reviewBody(body, file)
      if (references.images.size) assertPath(assetsDir, 'directory')
      for (const name of references.images) {
        const bytes = imageBytes(join(assetsDir, name), name)
        const existing = assets.get(name)
        if (existing && !existing.equals(bytes)) throw new Error('Conflicting asset: ' + name)
        assets.set(name, bytes)
      }

      const route = localizedPath(metadata.lang, '/' + metadata.category + '/' + metadata.slug)
      const identity = metadata.doc_id + ':' + metadata.lang
      if (metadata.slug === 'index' || shellRoutes.includes(route + '/') || routes.has(route) || identities.has(identity)) {
        throw new Error('Duplicate or reserved article route or language: ' + file)
      }
      routes.add(route)
      identities.add(identity)
      links.set(route, references.links)
      articles.push({ metadata, route, body })
    }
  }
  for (const { metadata, route } of articles) {
    if (metadata.lang !== 'en') continue
    const source = articles.find(entry => entry.metadata.doc_id === metadata.doc_id && entry.metadata.lang === 'th')
    if (!source || source.metadata.version !== metadata.translated_from_version || source.route !== route.slice(3) ||
        source.metadata.subcategory !== metadata.subcategory) {
      throw new Error('English article does not match its current Thai source: ' + route)
    }
  }
  // Links never read from disk. The build validates anchors and generated routes again.
  for (const [route, targets] of links) {
    for (const target of targets) {
      if (!routes.has(target) && !shellRoutes.includes(target)) throw new Error('Unpublished internal link from ' + route)
    }
  }
  // Category pages, the sidebar and indexes list articles in doc_id order (DOCS-ACC-HT-001 before 002), Thai before English.
  const rank = (article: PublishedArticle) => [article.metadata.doc_id, article.metadata.lang === 'th' ? 0 : 1] as const
  articles.sort((a, b) => {
    const [aId, aLang] = rank(a)
    const [bId, bLang] = rank(b)
    return aId === bId ? aLang - bLang : aId < bId ? -1 : 1
  })
  return { articles, assets }
}
