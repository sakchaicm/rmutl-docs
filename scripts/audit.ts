import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { isDeepStrictEqual } from 'node:util'
import ts from 'typescript'
import { origin, shellRoutes } from './catalog.ts'
import { assertPath, digest } from './publication.ts'
import type { Publication } from './publication.ts'
import { brandDirectory, brandFiles, knowledgeIndex, pageName, robots, sitemap } from './stage.ts'

const bundleName = /^assets\/(?:chunks\/)?(@?[a-zA-Z0-9_-]+(?:\.md)?|[a-zA-Z0-9_-]+-italic)\.[\w-]{8}(?:\.lean)?\.(?:js|css|woff2)$/
const secretLike = /-----BEGIN (?:[A-Z]+ )*PRIVATE KEY-----|\b(?:gh[pousr]_[A-Za-z0-9_]{30,}|github_pat_[A-Za-z0-9_]{30,}|AKIA[0-9A-Z]{16})\b/u

function files(root: string, parent = ''): string[] {
  const directory = join(root, parent)
  assertPath(directory, 'directory')
  return readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    const path = parent + entry.name
    if (entry.isDirectory() && !entry.isSymbolicLink()) return files(root, path + '/')
    assertPath(join(root, path), 'file')
    return [path]
  }).sort()
}

function auditSearch(bundle: string, path: string, publication: Publication) {
  // VitePress emits MiniSearch JSON as a quoted string or a template literal without substitutions.
  // Read either literal without executing the bundle.
  const script = ts.createSourceFile(path, bundle, ts.ScriptTarget.ESNext, false, ts.ScriptKind.JS)
  const declaration = script.statements[0]
  const value = declaration && ts.isVariableStatement(declaration)
    ? declaration.declarationList.declarations[0]?.initializer
    : undefined
  if (!value || !ts.isStringLiteralLike(value)) throw new Error('Unknown Local Search bundle format: ' + path)
  const index = JSON.parse(value.text) as { documentIds: Record<string, string> }
  const english = path.startsWith('assets/chunks/@localSearchIndexen.')
  const routes = new Set(publication.articles.filter(article => (article.metadata.lang === 'en') === english).map(article => article.route))
  const found = new Set(Object.values(index.documentIds).map(value => value.split('#')[0]))
  if (!isDeepStrictEqual(found, routes)) throw new Error('Local Search routes differ from published routes: ' + path)
}

function auditLinks(html: Map<string, string>, fileSet: Set<string>) {
  for (const [page, body] of html) {
    for (const match of body.matchAll(/<(a|img|script|link)\b[^>]*?\s(?:href|src)="([^"]+)"/gu)) {
      const link = match[2].replaceAll('&amp;', '&')
      if (match[1] === 'img' && !link.startsWith('/media/')) throw new Error('Image outside approved media: ' + page)
      if (!link.startsWith('/') && !link.startsWith('#') && !link.startsWith(origin + '/')) continue
      const pageUrl = '/' + page.replace(/(^|\/)index\.html$/, '$1').replace(/\.html$/, '')
      const url = new URL(link, origin + pageUrl)
      if (url.origin !== origin) throw new Error('Unexpected outbound relative URL: ' + link)
      const path = decodeURIComponent(url.pathname).slice(1)
      if (fileSet.has(path)) continue
      const target = (path === '' || path.endsWith('/')) ? path + 'index.html' : path + '.html'
      const targetHtml = html.get(target)
      if (targetHtml === undefined) throw new Error('Broken artifact link from ' + page + ' to ' + link)
      if (url.hash && !targetHtml.includes('id="' + decodeURIComponent(url.hash.slice(1)) + '"')) {
        throw new Error('Missing artifact anchor from ' + page + ' to ' + link)
      }
    }
  }
}

export function auditSite(root: string, publication: Publication, markers: string[] = [], bundles: Record<string, string> = {}) {
  const contentPages = [...shellRoutes, ...publication.articles.map(article => article.route)]
  const htmlPaths = new Set([...contentPages.map(route => pageName(route) + '.html'), '404.html'])
  const fixedPaths = new Set([...htmlPaths, ...brandFiles, 'knowledge-index.json', 'sitemap.xml', 'robots.txt', 'hashmap.json', 'vp-icons.css'])
  const hashes: Record<string, string> = {}
  const html = new Map<string, string>()
  const search = new Set<string>()
  for (const path of files(root)) {
    const bytes = readFileSync(join(root, path))
    if (path.startsWith('media/')) {
      const approved = publication.assets.get(path.slice('media/'.length))
      if (!approved?.equals(bytes)) throw new Error('Unexpected artifact asset or digest mismatch: ' + path)
    } else if ((brandFiles as readonly string[]).includes(path)) {
      if (!readFileSync(join(brandDirectory, path)).equals(bytes)) throw new Error('Brand file differs from source: ' + path)
    } else {
      if (!fixedPaths.has(path) && (!bundleName.test(path) || !Object.hasOwn(bundles, path))) {
        throw new Error('Unexpected artifact: ' + path)
      }
      if (Object.hasOwn(bundles, path) && digest(bytes) !== bundles[path]) {
        throw new Error('Bundle digest does not match Rollup output: ' + path)
      }
      if (!path.endsWith('.woff2')) {
        const text = bytes.toString('utf8')
        if (secretLike.test(text) || markers.some(marker => text.includes(marker))) {
          throw new Error('Prohibited marker or secret in artifact: ' + path)
        }
        if (htmlPaths.has(path)) html.set(path, text)
        if (/^assets\/chunks\/@localSearchIndex(?:root|en)\./.test(path)) {
          auditSearch(text, path, publication)
          search.add(path.includes('@localSearchIndexen.') ? 'en' : 'th')
        }
        if (path === 'knowledge-index.json' && !isDeepStrictEqual(JSON.parse(text), knowledgeIndex(publication.articles))) {
          throw new Error('Unexpected knowledge index')
        }
        if (path === 'sitemap.xml' && text !== sitemap(publication.articles)) throw new Error('Unexpected sitemap')
        if (path === 'robots.txt' && text !== robots()) throw new Error('Unexpected robots.txt')
        if (path === 'hashmap.json') {
          const map = JSON.parse(text) as Record<string, string>
          const pageKeys = contentPages.map(route => pageName(route).replaceAll('/', '_') + '.md').sort()
          if (!isDeepStrictEqual(Object.keys(map).sort(), pageKeys) ||
              pageKeys.some(key => !/^[\w-]{8}$/.test(map[key]) ||
                !Object.hasOwn(bundles, 'assets/' + key + '.' + map[key] + '.js') ||
                !Object.hasOwn(bundles, 'assets/' + key + '.' + map[key] + '.lean.js'))) {
            throw new Error('Unexpected page chunk map')
          }
        }
      }
    }
    hashes[path] = digest(bytes)
  }
  for (const path of [...fixedPaths, ...Object.keys(bundles), ...[...publication.assets.keys()].map(name => 'media/' + name)]) {
    if (!Object.hasOwn(hashes, path)) throw new Error('Missing artifact: ' + path)
  }
  if (search.size !== 2) throw new Error('Missing locale Local Search indexes')
  auditLinks(html, new Set(Object.keys(hashes)))
  return hashes
}
