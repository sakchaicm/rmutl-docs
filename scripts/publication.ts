import { createHash, createPublicKey, verify } from 'node:crypto'
import { lstatSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import MarkdownIt from 'markdown-it'
import { localizedPath, shellRoutes } from './catalog.ts'
import { readMarkdown } from './metadata.ts'
import type { Metadata } from './metadata.ts'

const safeMarkdown = /^[a-z0-9]+(?:-[a-z0-9]+)*\.md$/
const safeImage = /^[a-z0-9]+(?:-[a-z0-9]+)*\.(png|webp)$/
const sha256 = /^[a-f0-9]{64}$/
const b64url = /^[A-Za-z0-9_-]+$/
const id = /^DOCS-[A-Z]+-[A-Z]+-[0-9]{3}$/
const markdown = new MarkdownIt({ html: true })
type Mode = 'publication' | 'test'

interface Grant {
  schema: 1
  mode: Mode
  file: string
  doc_id: string
  lang: 'th' | 'en'
  approval_ref: string
  sha256: string
  assets: Record<string, string>
}
interface Signer {
  key: string
  owner: string
  categories: string[]
}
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
  approvalFile?: string
  mode?: Mode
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

function record(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === 'object' && !Array.isArray(value)
}

function stringMatches(value: unknown, pattern: RegExp): value is string {
  return typeof value === 'string' && pattern.test(value)
}

function validGrant(value: unknown, mode: Mode): value is Grant {
  return record(value) && Object.keys(value).length === 8 &&
    value.schema === 1 && value.mode === mode && stringMatches(value.file, safeMarkdown) &&
    stringMatches(value.doc_id, id) && (value.lang === 'th' || value.lang === 'en') &&
    stringMatches(value.approval_ref, /^[A-Za-z0-9][A-Za-z0-9._-]{0,127}$/) &&
    stringMatches(value.sha256, sha256) && record(value.assets) &&
    Object.entries(value.assets).every(([name, hash]) => safeImage.test(name) && stringMatches(hash, sha256))
}

function approvals(path: string, trusted: unknown, mode: Mode) {
  const items = readJson(path)
  if (!Array.isArray(items) || !record(trusted)) throw new Error('Invalid approval manifest or signer registry')
  const verified = new Map<string, { grant: Grant; signer: Signer }>()
  for (const item of items as unknown[]) {
    if (!record(item) || Object.keys(item).length !== 3 ||
        !stringMatches(item.signer, /^[a-z][a-z0-9-]{0,63}$/) ||
        !stringMatches(item.payload, b64url) || !stringMatches(item.signature, b64url)) {
      throw new Error('Invalid signed approval envelope')
    }
    const signer = Object.hasOwn(trusted, item.signer) && trusted[item.signer]
    if (!record(signer) || typeof signer.key !== 'string' || typeof signer.owner !== 'string' ||
        !Array.isArray(signer.categories) || !signer.categories.every(category => typeof category === 'string')) {
      throw new Error('Unknown or invalid approval signer: ' + item.signer)
    }
    const key = createPublicKey(signer.key)
    const payload = Buffer.from(item.payload, 'base64url')
    if (key.asymmetricKeyType !== 'ed25519' || !verify(null, payload, key, Buffer.from(item.signature, 'base64url'))) {
      throw new Error('Invalid approval signature')
    }
    const grant: unknown = JSON.parse(payload.toString('utf8'))
    if (!validGrant(grant, mode) || verified.has(grant.file)) {
      throw new Error('Invalid or duplicate approval payload')
    }
    verified.set(grant.file, { grant, signer: { key: signer.key, owner: signer.owner, categories: signer.categories } })
  }
  return verified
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

function imageBytes(path: string, name: string, expectedHash: string) {
  assertPath(path, 'file')
  const bytes = readFileSync(path)
  const png = bytes.subarray(0, 8).equals(Buffer.from('89504e470d0a1a0a', 'hex'))
  const webp = bytes.subarray(0, 4).toString() === 'RIFF' && bytes.subarray(8, 12).toString() === 'WEBP'
  if (bytes.length > 5_000_000 || (name.endsWith('.png') ? !png : !webp) || digest(bytes) !== expectedHash) {
    throw new Error('Asset format or digest mismatch: ' + name)
  }
  return bytes
}

export function readPublication(root: string, trusted: unknown, options: PublicationOptions = {}): Publication {
  const mode = options.mode ?? 'publication'
  const grants = approvals(options.approvalFile ?? join(root, 'approvals.json'), trusted, mode)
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
      if (!safeMarkdown.test(file)) throw new Error('Unexpected file in approval candidates: ' + file)
      const path = join(articlesDir, file)
      assertPath(path, 'file')
      const bytes = readFileSync(path)
      if (bytes.length > 500_000) throw new Error('Article exceeds the WP02 size limit: ' + file)
      const { metadata, body } = readMarkdown(new TextDecoder('utf-8', { fatal: true }).decode(bytes), file)
      if (metadata.visibility !== 'public' || !['approved', 'published'].includes(metadata.status)) continue
      const authorization = grants.get(file)
      if (!authorization) throw new Error('Missing approval: ' + file)
      const { grant, signer } = authorization
      if (grant.doc_id !== metadata.doc_id || grant.lang !== metadata.lang ||
          grant.approval_ref !== metadata.approval_ref || signer.owner !== metadata.owner ||
          !signer.categories.includes(metadata.category)) {
        throw new Error('Missing or mismatched approval: ' + file)
      }
      if (digest(bytes) !== grant.sha256) throw new Error('Approved article digest mismatch: ' + file)
      if (!metadata.owner?.trim() || !metadata.reviewer?.trim() ||
          metadata.owner.trim().toLowerCase() === metadata.reviewer.trim().toLowerCase() ||
          metadata.source_ids.some(source => !options.sourceIds?.has(source))) {
        throw new Error('Unverified reviewer or source metadata: ' + file)
      }
      const references = reviewBody(body, file)
      if (references.images.size !== Object.keys(grant.assets).length ||
          [...references.images].some(name => !Object.hasOwn(grant.assets, name))) {
        throw new Error('Referenced assets do not match signed asset list: ' + file)
      }
      if (references.images.size) assertPath(assetsDir, 'directory')
      for (const name of references.images) {
        const bytes = imageBytes(join(assetsDir, name), name, grant.assets[name])
        const existing = assets.get(name)
        if (existing && !existing.equals(bytes)) throw new Error('Conflicting asset: ' + name)
        assets.set(name, bytes)
      }

      const route = localizedPath(metadata.lang, '/' + metadata.category + '/' + metadata.slug)
      const identity = metadata.doc_id + ':' + metadata.lang
      if (metadata.slug === 'index' || routes.has(route) || identities.has(identity)) {
        throw new Error('Duplicate or reserved article route or language: ' + file)
      }
      routes.add(route)
      identities.add(identity)
      links.set(route, references.links)
      articles.push({ metadata, route, body })
      grants.delete(file)
    }
  }
  if (grants.size) throw new Error('Approval references excluded or missing candidates')
  for (const { metadata, route } of articles) {
    if (metadata.lang !== 'en') continue
    const source = articles.find(entry => entry.metadata.doc_id === metadata.doc_id && entry.metadata.lang === 'th')
    if (!source || source.metadata.version !== metadata.translated_from_version || source.route !== route.slice(3)) {
      throw new Error('English article does not match its current Thai source: ' + route)
    }
  }
  // Links never read from disk. The build validates anchors and generated routes again.
  for (const [route, targets] of links) {
    for (const target of targets) {
      if (!routes.has(target) && !shellRoutes.includes(target)) throw new Error('Unpublished internal link from ' + route)
    }
  }
  articles.sort((a, b) => a.route < b.route ? -1 : 1)
  return { articles, assets }
}
